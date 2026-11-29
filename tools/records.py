"""How many records EchinoAI has stored, on the Pi and on AWS. Read-only: changes nothing.

    .venv/bin/python tools/records.py                 # on the Pi
    python3 tools/records.py --base https://echinoai.taild2872f.ts.net
"""
import argparse
import json
import urllib.error
import urllib.request


def get(base, path, timeout=30):
    with urllib.request.urlopen(base + path, timeout=timeout) as r:
        return json.loads(r.read())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://localhost:8000")
    base = ap.parse_args().base.rstrip("/")
    h = get(base, "/api/health")
    st = h.get("storage", {})
    rm = st.get("report_memory") or {}
    disk = st.get("disk") or {}
    audit = get(base, "/api/audit?limit=1000000")
    approved = sum(1 for r in audit if r.get("decision") == "Accept")
    overridden = sum(1 for r in audit if r.get("decision") == "Override")

    line = "-" * 62
    print(line)
    print(" EchinoAI records   server", base, "  time", h.get("time"))
    print(line)
    print(" ON THE RASPBERRY PI")
    print(f"  Doctor sign-offs (audit log) ........ {len(audit):>7}   ({approved} approved, {overridden} overridden)")
    print(f"  Cases learned after doctor approval .. {h.get('n_learned', 0):>7}")
    print(f"  Hopfield report memory patterns ...... {str(rm.get('patterns', '?')):>7}   (1,680 built-in reference cases + learned ones, cap {rm.get('cap', 5000)})")
    for m, v in (st.get("scan_memories") or {}).items():
        print(f"  Scan memory, {m:<11} ............ {v.get('confirmed', 0):>7}   (cap {st.get('caps', {}).get('scan_memory_per_type', 2000)})")
    print(f"  Report model version in use .......... {h.get('model_version')!s:>7}")
    print(f"  Memory folder size ................... {st.get('memory_store_mb', 0):>7} MB")
    print(f"  Logs folder size ..................... {st.get('logs_mb', 0):>7} MB")
    if disk:
        print(f"  Storage free ......................... {disk.get('free_gb', '?'):>7} GB of {disk.get('total_gb', '?')} GB")
    print(line)
    c = h.get("cloud") or {}
    print(" ON AWS")
    if not c.get("enabled"):
        print("  AWS link is OFF on this Pi (sign-offs stay on the Pi only).")
    else:
        print(f"  Waiting to upload (offline queue) .... {c.get('pending', 0):>7}")
        print(f"  Uploaded since the server started .... {c.get('uploaded', c.get('sent', 0))!s:>7}")
        try:
            rows = get(base, "/api/cloud/signoffs?limit=1000", timeout=60)
            print(f"  Sign-offs in DynamoDB (latest 1000) .. {len(rows):>7}")
            if rows:
                r = rows[0]
                print(f"  Newest: {r.get('time', '?')}  {r.get('final_stage', '?')}  {r.get('decision', '?')}  by {r.get('clinician', '?')}")
        except urllib.error.HTTPError as e:
            print(f"  DynamoDB not reachable right now ({e.code}).")
        except Exception as e:
            print(f"  DynamoDB not reachable right now ({type(e).__name__}).")
        print(f"  Case files bucket (S3) ............... {c.get('bucket', '?')}")
    print(line)


if __name__ == "__main__":
    main()
