"""Stress test for the EchinoAI server (run it ON the Pi, or point it at the public link).

    python3 tools/stress_test.py                                   # http://localhost:8000
    python3 tools/stress_test.py --base https://echinoai.taild2872f.ts.net

It never signs anything off, so nothing is written to the memory or the audit log.
Three tests:
  1. many doctors analysing reports at the same time (1, 5, 10, 20, 50 at once)
  2. CT images uploaded at the same time (1, 3, 5 at once)
  3. a mixed hour-of-clinic estimate from the numbers above
Standard library only, so it runs in the Pi's own Python with nothing to install.
"""
import argparse
import io
import json
import statistics
import struct
import threading
import time
import urllib.request
import uuid
import zlib

REPORTS = [
    "Liver: 6 cm unilocular anechoic cyst with a visible double-line wall.",
    "Right lobe: 8 cm cyst with a detached floating membrane (water-lily sign).",
    "Multivesicular cyst with daughter cysts and septa, honeycomb pattern, 9 cm.",
    "Heterogeneous solid-appearing lesion, ball of wool sign, no daughter cysts.",
    "Thick calcified arch-like wall with posterior acoustic shadowing.",
    "Cyst with daughter vesicles in a solid echogenic matrix, 7 cm.",
    "Simple-looking cyst, wall not clearly seen, 3 cm.",
]


def png_bytes(size=512):
    """A grey test image with a round 'cyst' (only for timing: it is not a real scan)."""
    rows = []
    c = size // 2
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            d = ((x - c) ** 2 + (y - c) ** 2) ** 0.5
            v = 40 if d < size * 0.18 else (200 if d < size * 0.2 else (120 if d < size * 0.45 else 0))
            row.append(v)
        rows.append(bytes(row))
    raw = zlib.compress(b"".join(rows), 6)

    def chunk(t, data):
        return struct.pack(">I", len(data)) + t + data + struct.pack(">I", zlib.crc32(t + data) & 0xFFFFFFFF)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 0, 0, 0, 0))
            + chunk(b"IDAT", raw) + chunk(b"IEND", b""))


def post_json(base, path, body, timeout):
    req = urllib.request.Request(base + path, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read()


def post_image(base, img, timeout):
    b = uuid.uuid4().hex
    body = (f"--{b}\r\nContent-Disposition: form-data; name=\"scan_type\"\r\n\r\nCT scan\r\n"
            f"--{b}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"test.png\"\r\nContent-Type: image/png\r\n\r\n").encode() \
        + img + f"\r\n--{b}--\r\n".encode()
    req = urllib.request.Request(base + "/api/image", data=body, headers={"Content-Type": f"multipart/form-data; boundary={b}"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read()


def burst(n, job):
    """n users press the button at the same moment. Returns (latencies, errors, wall time)."""
    lat, errs, lock = [], [], threading.Lock()
    gate = threading.Barrier(n)

    def run(i):
        gate.wait()
        t = time.perf_counter()
        try:
            st, _ = job(i)
            ok = st == 200
        except Exception as e:                      # timeouts, refused connections, 5xx
            ok, st = False, type(e).__name__
        dt = time.perf_counter() - t
        with lock:
            (lat if ok else errs).append(dt if ok else st)
    ts = [threading.Thread(target=run, args=(i,)) for i in range(n)]
    t0 = time.perf_counter()
    for t in ts:
        t.start()
    for t in ts:
        t.join()
    return lat, errs, time.perf_counter() - t0


def show(name, n, lat, errs, wall):
    if lat:
        lat.sort()
        p95 = lat[min(len(lat) - 1, int(0.95 * len(lat)))]
        print(f"  {name:8s} {n:3d} at once: ok {len(lat):3d}  errors {len(errs):2d}  "
              f"median {statistics.median(lat):6.2f} s  slowest(p95) {p95:6.2f} s  all done in {wall:6.2f} s")
    else:
        print(f"  {name:8s} {n:3d} at once: ALL FAILED {errs[:3]}")
    return statistics.median(lat) if lat else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://localhost:8000")
    ap.add_argument("--users", default="1,5,10,20,50")
    ap.add_argument("--images", default="1,3,5")
    a = ap.parse_args()
    base = a.base.rstrip("/")
    h = json.loads(urllib.request.urlopen(base + "/api/health", timeout=30).read())
    print(f"Server {base}  ok={h.get('ok')}  CT model: {str(h.get('image_models', {}).get('CT scan', ''))[:60]}")

    print("\n1) Reports analysed at the same time")
    rep_t = None
    for n in [int(x) for x in a.users.split(",")]:
        lat, errs, wall = burst(n, lambda i: post_json(base, "/api/analyse", {"report": REPORTS[i % len(REPORTS)], "scan_type": "Ultrasound"}, 120))
        m = show("reports", n, lat, errs, wall)
        rep_t = rep_t or m

    print("\n2) CT images uploaded at the same time (each image waits its turn: one image model run at a time)")
    img = png_bytes()
    img_t = None
    for n in [int(x) for x in a.images.split(",")]:
        lat, errs, wall = burst(n, lambda i: post_image(base, img, 300))
        m = show("images", n, lat, errs, wall)
        img_t = img_t or m

    print("\n3) What that means for a clinic")
    if rep_t:
        print(f"  One report takes about {rep_t:.2f} s -> about {int(3600 / max(rep_t, 1e-3)):,} reports per hour if they arrive one after another.")
    if img_t:
        print(f"  One CT image takes about {img_t:.1f} s -> about {int(3600 / img_t):,} CT images per hour.")
    print("  A doctor spends minutes reading each result, so many doctors can share one Pi; the limit is CT images arriving at the same moment.")


if __name__ == "__main__":
    main()
