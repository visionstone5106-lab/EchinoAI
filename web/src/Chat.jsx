// "Ask EchinoAI": a grounded helper chatbot. It answers ONLY from the guide below (WHO-IWGE stages, treatment
// pathways, how EchinoAI works) and from the case on screen. No LLM, nothing is sent anywhere, so it cannot
// invent facts. Sources: WHO-IWGE ultrasound classification and the WHO-IWGE expert consensus
// (Brunetti E, Kern P, Vuitton DA. Acta Tropica 2010;114:1-16).
import React, { useEffect, useRef, useState } from 'react'
import { lang, pick, t } from './i18n.js'

const STAGE = {
  CL: 'CL: a single fluid-filled cyst with no visible wall. Not yet a confirmed echinococcal cyst (stage undetermined). Needs follow-up imaging, serology or a second look.',
  CE1: 'CE1 (active): a single fluid-filled cyst with a visible double-line wall, sometimes with floating "hydatid sand" (snowflake sign).',
  CE2: 'CE2 (active): a cyst full of daughter cysts with septa, giving a honeycomb or rosette look.',
  CE3A: 'CE3a (transitional): the inner membrane has come away from the wall and floats in the fluid (water-lily sign).',
  CE3B: 'CE3b (transitional, often still active): daughter cysts sitting inside a solid matrix.',
  CE4: 'CE4 (inactive): mixed solid contents with no daughter cysts, often a "ball of wool" look.',
  CE5: 'CE5 (inactive): like CE4 but with a thick, arch-shaped calcified wall that casts a shadow.',
}
const TREAT = 'WHO-IWGE stage-based options (for the doctor to decide): CE1 and CE3a under 5 cm: albendazole alone. CE1 and CE3a over 5 cm: PAIR plus albendazole. CE2 and CE3b: non-PAIR percutaneous treatment, surgery or albendazole. CE4 and CE5 with no symptoms: watch and wait with regular scans. Complicated cysts (rupture, infection, biliary communication) usually need surgery. Dose and duration follow the guideline and the treating doctor.'

const KB = [
  { k: ['stage', 'stages', 'who', 'classification', 'iwge', 'நிலை', 'स्टेज', 'مرحل'], a: () => ['The WHO-IWGE classification has 7 stages in 3 phases.', STAGE.CL, STAGE.CE1, STAGE.CE2, STAGE.CE3A, STAGE.CE3B, STAGE.CE4, STAGE.CE5] },
  { k: ['treat', 'treatment', 'therapy', 'manage', 'surgery', 'சிகிச்சை', 'इलाज', 'علاج'], a: () => [TREAT] },
  { k: ['pair', 'puncture', 'aspiration'], a: () => ['PAIR means Puncture, Aspiration, Injection of a scolicidal agent and Re-aspiration, done under ultrasound guidance. It suits CE1 and CE3a cysts. It must not be used when the cyst connects to the bile ducts.'] },
  { k: ['albendazole', 'drug', 'medicine', 'tablet'], a: () => ['Albendazole is the main drug for cystic echinococcosis. It is used alone for small CE1 and CE3a cysts and around PAIR or surgery. The dose, duration and liver function checks are set by the treating doctor following the guideline.'] },
  { k: ['hydatid', 'echinococc', 'disease', 'what is', 'cattle', 'dog', 'cause'], a: () => ['Cystic echinococcosis (hydatid disease) is caused by the larval stage of the tapeworm Echinococcus granulosus. People catch it from eggs passed by infected dogs, and it is common where dogs live close to sheep and cattle. It forms slow-growing cysts, mostly in the liver and lungs.'] },
  { k: ['sure', 'confident', 'accuracy', 'accurate', 'review', 'prediction set', 'உறுதி', 'निश्चित', 'یقین'], a: () => [pick([
    'EchinoAI gives every answer a status. "Confident" means all checks agree and only one stage is left. In testing, the report model was right 96.9% of the time when Confident (560 test reports) and right on every Confident answer in our 44 hard cases. "Needs review" means it is not sure, so it shows the stages still possible and what would settle it. The CT image model is experimental (about 46% on patients it never saw) and never sets the stage.',
    'EchinoAI ஒவ்வொரு பதிலுக்கும் ஒரு நிலையைக் காட்டுகிறது. "Confident" என்றால் எல்லா சோதனைகளும் ஒத்துப்போகின்றன. சோதனையில், Confident ஆக இருந்தபோது அறிக்கை மாடல் 96.9% சரியாக இருந்தது (560 அறிக்கைகள்), 44 கடினமான கேஸ்களில் Confident பதில்கள் அனைத்தும் சரி. "Needs review" என்றால் உறுதி இல்லை, அதனால் சாத்தியமான நிலைகளையும் எது தீர்க்கும் என்பதையும் காட்டுகிறது. CT பட மாடல் சோதனை நிலையில் உள்ளது (புதிய நோயாளிகளில் சுமார் 46%), அது நிலையைத் தீர்மானிக்காது.',
    'EchinoAI हर जवाब के साथ एक स्थिति दिखाता है। "Confident" का मतलब है सभी जाँचें सहमत हैं। टेस्ट में Confident होने पर रिपोर्ट मॉडल 96.9% सही था (560 रिपोर्ट), और 44 कठिन केसों में हर Confident जवाब सही था। "Needs review" का मतलब है वह निश्चित नहीं है, इसलिए वह संभावित स्टेज और तय करने वाली जाँच बताता है। CT इमेज मॉडल प्रायोगिक है (नए मरीज़ों पर लगभग 46%) और स्टेज तय नहीं करता।',
    'EchinoAI ہر جواب کے ساتھ ایک حیثیت دکھاتا ہے۔ "Confident" کا مطلب ہے سب جانچیں متفق ہیں۔ ٹیسٹ میں Confident ہونے پر رپورٹ ماڈل 96.9% درست تھا (560 رپورٹس)، اور 44 مشکل کیسز میں ہر Confident جواب درست تھا۔ "Needs review" کا مطلب ہے کہ یقین نہیں، اس لیے ممکنہ مراحل اور فیصلہ کن جانچ بتاتا ہے۔ CT تصویری ماڈل تجرباتی ہے (نئے مریضوں پر تقریباً 46%) اور مرحلہ طے نہیں کرتا۔'])] },
  { k: ['memory', 'hopfield', 'learn', 'save', 'approve', 'override', 'நினைவக', 'मेमोरी', 'میموری'], a: () => [pick([
    'EchinoAI keeps a Hopfield case memory of confirmed cases and finds the most similar ones for every new report. Nothing goes into that memory until the doctor clicks "Approve and save" or overrides the stage with a reason. Approved cases update the memory at once, and the report model is retrained behind a safety gate that only accepts a new version if it is not worse.',
    'EchinoAI உறுதிசெய்யப்பட்ட கேஸ்களின் Hopfield நினைவகத்தை வைத்து, ஒவ்வொரு புதிய அறிக்கைக்கும் ஒத்த கேஸ்களைக் கண்டறிகிறது. மருத்துவர் "ஒப்புதல் அளித்து சேமி" அழுத்தும் வரை அல்லது காரணத்துடன் நிலையை மாற்றும் வரை எதுவும் நினைவகத்தில் சேராது. ஒப்புதல் பெற்ற கேஸ்கள் உடனே நினைவகத்தைப் புதுப்பிக்கின்றன, புதிய மாடல் மோசமாக இல்லையென்றால் மட்டுமே ஏற்கப்படுகிறது.',
    'EchinoAI पुष्टि किए गए केसों की Hopfield मेमोरी रखता है और हर नई रिपोर्ट के लिए सबसे मिलते-जुलते केस ढूँढता है। जब तक डॉक्टर "मंज़ूर करें और सेव करें" न दबाएँ या कारण के साथ स्टेज न बदलें, मेमोरी में कुछ नहीं जाता। मंज़ूर केस तुरंत मेमोरी अपडेट करते हैं, और नया मॉडल तभी लिया जाता है जब वह पहले से खराब न हो।',
    'EchinoAI تصدیق شدہ کیسز کی Hopfield میموری رکھتا ہے اور ہر نئی رپورٹ کے لیے سب سے ملتے جلتے کیس تلاش کرتا ہے۔ جب تک ڈاکٹر "منظور کریں اور محفوظ کریں" نہ دبائیں یا وجہ کے ساتھ مرحلہ نہ بدلیں، میموری میں کچھ نہیں جاتا۔ منظور شدہ کیس فوراً میموری اپ ڈیٹ کرتے ہیں، اور نیا ماڈل تبھی لیا جاتا ہے جب وہ پہلے سے خراب نہ ہو۔'])] },
  { k: ['use', 'how do', 'start', 'upload', 'help', 'பயன்படுத்த', 'इस्तेमाल', 'استعمال'], a: () => [pick([
    '1. Choose the scan type. 2. Paste the imaging report in English, and add the scan image or the VEYRA report PDF if you have them. 3. Press Analyse. 4. Read the stage, how sure EchinoAI is, the evidence and the treatment options. 5. Approve the stage or override it, then download the case report.',
    '1. ஸ்கேன் வகையைத் தேர்ந்தெடுக்கவும். 2. இமேஜிங் அறிக்கையை ஆங்கிலத்தில் ஒட்டவும், இருந்தால் ஸ்கேன் படம் அல்லது VEYRA அறிக்கை PDF-ஐச் சேர்க்கவும். 3. பகுப்பாய்வு செய் அழுத்தவும். 4. நிலை, உறுதி, ஆதாரம், சிகிச்சை வாய்ப்புகளைப் படிக்கவும். 5. நிலையை ஒப்புக்கொள்ளவும் அல்லது மாற்றவும், பிறகு கேஸ் அறிக்கையைப் பதிவிறக்கவும்.',
    '1. स्कैन का प्रकार चुनें। 2. इमेजिंग रिपोर्ट अंग्रेज़ी में पेस्ट करें, और अगर हो तो स्कैन इमेज या VEYRA रिपोर्ट PDF जोड़ें। 3. विश्लेषण करें दबाएँ। 4. स्टेज, निश्चितता, सबूत और इलाज के विकल्प पढ़ें। 5. स्टेज मंज़ूर करें या बदलें, फिर केस रिपोर्ट डाउनलोड करें।',
    '1. اسکین کی قسم چنیں۔ 2. امیجنگ رپورٹ انگریزی میں پیسٹ کریں، اور اگر ہو تو اسکین کی تصویر یا VEYRA رپورٹ PDF شامل کریں۔ 3. تجزیہ کریں دبائیں۔ 4. مرحلہ، یقین، ثبوت اور علاج کے اختیارات پڑھیں۔ 5. مرحلہ منظور کریں یا بدلیں، پھر کیس رپورٹ ڈاؤن لوڈ کریں۔'])] },
  { k: ['veyra', 'wearable', 'device', 'pdf'], a: () => ['VEYRA is a separate wearable. The patient downloads its report PDF and brings it to the doctor, who uploads it here. EchinoAI checks the PDF has not been edited and shows its warning signs as a decision factor around the stage (for example urgency or a possible complication). It never changes the stage itself.'] },
  { k: ['privacy', 'data', 'patient', 'safe', 'secure'], a: () => ['EchinoAI runs on our own server. This helper answers from its built-in guide and the case on screen, so nothing is sent to any outside AI service. Only de-identified report text and scans that a doctor approves are kept in the memory.'] },
  { k: ['image', 'ct', 'mri', 'scan model', 'grad'], a: () => ['The CT image model is an experimental second opinion. On patients it has never seen it picks the exact stage about 46% of the time and tells inactive from active or transitional cysts about 79% of the time, so the stage always comes from the written report. The heat map shows where the model looked. There is no MRI image model because it was not better than guessing on unseen papers.'] },
]

function caseAnswer(id, res) {
  if (!res) return [t('noCase')]
  const head = `${t('caseIntro')} ${res.stage || '?'} · ${res.status} · ${res.scan || ''}`
  if (id === 'q_why') {
    const eng = Object.entries(res.engines || {}).map(([k, v]) => `${k}: ${v || 'cannot stage'}`).join(', ')
    return [head, ...(res.reasons?.length ? res.reasons : ['All 3 engines agree and only one stage is left in the prediction set.']),
      `Engines: ${eng}.`, `Stages still possible: ${(res.prediction_set || []).join(', ') || 'none'}.`]
  }
  if (id === 'q_treat') return [head, ...(res.management?.options || []), ...(res.management?.warnings || []).map(w => `Warning: ${w}`)]
  if (id === 'q_missing') return [head, ...(res.missing?.length ? res.missing.map(m => `Not mentioned: ${m.label}. Check it on a repeat scan.`) : ['Nothing important is missing from this report.'])]
  return null
}

function answer(q, res) {
  const s = q.toLowerCase()
  const m = s.match(/\b(cl|ce\s?[1-5]\s?[ab]?)\b/)
  if (m) {
    const key = m[1].replace(/\s/g, '').toUpperCase()
    if (STAGE[key]) return [STAGE[key], TREAT]
    if (key === 'CE3') return [STAGE.CE3A, STAGE.CE3B]
  }
  if (res && /(this case|why|this stage|ஏன்|क्यों|کیوں)/.test(s)) return caseAnswer('q_why', res)
  let best = null, score = 0
  for (const e of KB) {
    const sc = e.k.reduce((n, k) => n + (s.includes(k) ? k.length : 0), 0)
    if (sc > score) { score = sc; best = e }
  }
  return best ? best.a() : [t('dunno')]
}

const CHIPS_CASE = ['q_why', 'q_treat', 'q_missing']
const CHIPS = ['q_stages', 'q_sure', 'q_memory', 'q_use']
const CHIP_Q = { q_stages: 'who stages', q_sure: 'how sure accuracy', q_memory: 'memory approve', q_use: 'how do i use' }

export default function Chat({ res }) {
  const [open, setOpen] = useState(false)
  const [log, setLog] = useState([])
  const [q, setQ] = useState('')
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [log, open])

  function ask(text, chip) {
    if (!text.trim()) return
    const a = chip && CHIPS_CASE.includes(chip) ? caseAnswer(chip, res) : answer(chip ? CHIP_Q[chip] : text, res)
    setLog(l => [...l, { me: true, text }, { me: false, lines: a }].slice(-30))
    setQ('')
  }

  return (
    <>
      <button type="button" className="chatfab no-print" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
        <span>{t('chatTitle')}</span>
      </button>
      {open && (
        <section className="chatbox no-print" role="dialog" aria-label={t('chatTitle')}>
          <header><b>{t('chatTitle')}</b><button type="button" className="btn small ghost" onClick={() => setOpen(false)}>{t('close')}</button></header>
          <div className="chatlog" aria-live="polite">
            <div className="bubble bot">{t('chatHello')}</div>
            {log.map((m, i) => m.me ? <div key={i} className="bubble me" dir="auto">{m.text}</div>
              : <div key={i} className="bubble bot">{m.lines.map((l, j) => <p key={j} dir="auto">{l}</p>)}</div>)}
            <div ref={end} />
          </div>
          <div className="chips">
            {(res ? CHIPS_CASE : []).concat(CHIPS).map(c => <button key={c} type="button" className="chip" onClick={() => ask(t(c), c)}>{t(c)}</button>)}
          </div>
          <form className="chatin" onSubmit={e => { e.preventDefault(); ask(q) }}>
            <input type="text" value={q} onChange={e => setQ(e.target.value)} placeholder={t('chatPh')} aria-label={t('chatPh')} dir="auto" />
            <button type="submit" className="btn primary small">{t('send')}</button>
          </form>
          <div className="fine" style={{ padding: '0 .9rem .7rem' }}>{t('chatNote')}{lang() !== 'en' ? ` ${t('englishNote')}` : ''}</div>
        </section>
      )}
    </>
  )
}
