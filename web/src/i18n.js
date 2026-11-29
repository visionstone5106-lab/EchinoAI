// EchinoAI website languages: English, Tamil, Hindi, Urdu (Urdu is right to left).
// The imaging report itself must stay in English: the staging model reads English reports.
// WHO stage codes (CL, CE1 to CE5) are the same in every language.
export const LANGS = [['en', 'English'], ['ta', 'தமிழ்'], ['hi', 'हिन्दी'], ['ur', 'اردو']]
export const RTL = { ur: true }

const T = {
  stage: ['New case', 'புதிய கேஸ்', 'नया केस', 'نیا کیس'],
  about: ['About', 'பற்றி', 'परिचय', 'تعارف'],
  learning: ['Learning', 'கற்றல்', 'सीखना', 'سیکھنا'],
  connected: ['Connected', 'இணைக்கப்பட்டது', 'कनेक्टेड', 'منسلک'],
  notConnected: ['Not connected', 'இணைப்பு இல்லை', 'कनेक्ट नहीं', 'منسلک نہیں'],
  connecting: ['Connecting', 'இணைக்கிறது', 'कनेक्ट हो रहा है', 'منسلک ہو رہا ہے'],
  language: ['Language', 'மொழி', 'भाषा', 'زبان'],
  eyebrow: ['WHO-IWGE · cystic echinococcosis', 'WHO-IWGE · ஹைடாடிட் நீர்க்கட்டி', 'WHO-IWGE · हाइडेटिड सिस्ट', 'WHO-IWGE · ہائیڈیٹڈ سسٹ'],
  h1a: ['Stage the cyst.', 'நீர்க்கட்டியின் நிலையை அறியுங்கள்.', 'सिस्ट का स्टेज जानें।', 'سسٹ کا مرحلہ جانیں۔'],
  h1b: ['Show the ', '', '', ''],
  h1em: ['evidence.', 'ஆதாரத்துடன்.', 'सबूत के साथ।', 'ثبوت کے ساتھ۔'],
  h1c: ['Let the doctor decide.', 'முடிவு மருத்துவருடையது.', 'फ़ैसला डॉक्टर का।', 'فیصلہ ڈاکٹر کا۔'],
  lead: ["EchinoAI reads an imaging report, finds the WHO signs, and gives a stage with an honest measure of how sure it is. When it isn't sure, it says so and tells you what would settle it.",
    'EchinoAI இமேஜிங் அறிக்கையைப் படித்து, WHO அறிகுறிகளைக் கண்டறிந்து, எவ்வளவு உறுதியாக உள்ளது என்பதை நேர்மையாகக் கூறி நிலையைத் தருகிறது. உறுதியில்லாதபோது அதைச் சொல்லி, எது தெளிவுபடுத்தும் என்றும் கூறுகிறது.',
    'EchinoAI इमेजिंग रिपोर्ट पढ़ता है, WHO के संकेत ढूँढता है और स्टेज बताता है, साथ में यह भी कि वह कितना निश्चित है। जब निश्चित न हो, तो साफ़ बताता है और यह भी कि कौन सी जाँच इसे तय करेगी।',
    'EchinoAI امیجنگ رپورٹ پڑھتا ہے، WHO کی علامات تلاش کرتا ہے اور مرحلہ بتاتا ہے، ساتھ یہ بھی کہ وہ کتنا یقینی ہے۔ جب یقین نہ ہو تو صاف بتاتا ہے اور یہ بھی کہ کون سی جانچ فیصلہ کرے گی۔'],
  scanType: ['Scan type', 'ஸ்கேன் வகை', 'स्कैन का प्रकार', 'اسکین کی قسم'],
  Ultrasound: ['Ultrasound', 'அல்ட்ரா சவுண்ட்', 'अल्ट्रासाउंड', 'الٹراساؤنڈ'],
  'CT scan': ['CT scan', 'சிடி ஸ்கேன்', 'सीटी स्कैन', 'سی ٹی اسکین'],
  MRI: ['MRI', 'எம்ஆர்ஐ', 'एमआरआई', 'ایم آر آئی'],
  upload: ['Upload the scan image', 'ஸ்கேன் படத்தைப் பதிவேற்றவும்', 'स्कैन की इमेज अपलोड करें', 'اسکین کی تصویر اپ لوڈ کریں'],
  tap: ['Tap to choose', 'தேர்வு செய்ய தட்டவும்', 'चुनने के लिए टैप करें', 'منتخب کرنے کے لیے ٹیپ کریں'],
  drop: ['or drop a file here', 'அல்லது கோப்பை இங்கே இழுத்து விடவும்', 'या फ़ाइल यहाँ छोड़ें', 'یا فائل یہاں چھوڑیں'],
  remove: ['Remove', 'நீக்கு', 'हटाएँ', 'ہٹائیں'],
  veyra: ['VEYRA device report', 'VEYRA சாதன அறிக்கை', 'VEYRA डिवाइस रिपोर्ट', 'VEYRA ڈیوائس رپورٹ'],
  veyraHint: ["(PDF from the patient's VEYRA wearable, optional)", '(நோயாளியின் VEYRA அணிகலனிலிருந்து PDF, விருப்பத்தேர்வு)', '(मरीज़ के VEYRA वियरेबल से PDF, वैकल्पिक)', '(مریض کے VEYRA ویئرایبل سے PDF، اختیاری)'],
  veyraTap: ['Tap to choose the VEYRA report PDF', 'VEYRA அறிக்கை PDF-ஐத் தேர்வு செய்ய தட்டவும்', 'VEYRA रिपोर्ट PDF चुनने के लिए टैप करें', 'VEYRA رپورٹ PDF منتخب کرنے کے لیے ٹیپ کریں'],
  report: ['Imaging report', 'இமேஜிங் அறிக்கை', 'इमेजिंग रिपोर्ट', 'امیجنگ رپورٹ'],
  inEnglish: ['', '(ஆங்கிலத்தில்)', '(अंग्रेज़ी में)', '(انگریزی میں)'],
  size: ['Size (cm, optional)', 'அளவு (செ.மீ., விருப்பத்தேர்வு)', 'आकार (सेमी, वैकल्पिक)', 'سائز (سینٹی میٹر، اختیاری)'],
  complication: ['Complication', 'சிக்கல்', 'जटिलता', 'پیچیدگی'],
  none: ['None reported', 'எதுவும் இல்லை', 'कोई नहीं', 'کوئی نہیں'],
  rupture: ['Rupture', 'வெடிப்பு', 'फटना', 'پھٹنا'],
  infection: ['Infection', 'தொற்று', 'संक्रमण', 'انفیکشن'],
  biliary: ['Biliary communication', 'பித்த நாளத் தொடர்பு', 'पित्त नली से जुड़ाव', 'صفراوی نالی سے رابطہ'],
  analyse: ['Analyse', 'பகுப்பாய்வு செய்', 'विश्लेषण करें', 'تجزیہ کریں'],
  reading: ['Reading the report…', 'அறிக்கையைப் படிக்கிறது…', 'रिपोर्ट पढ़ी जा रही है…', 'رپورٹ پڑھی جا رہی ہے…'],
  howTo: ['How to use it', 'எப்படிப் பயன்படுத்துவது', 'इस्तेमाल कैसे करें', 'استعمال کیسے کریں'],
  s1t: ['Add the case', 'கேஸைச் சேர்க்கவும்', 'केस जोड़ें', 'کیس شامل کریں'],
  s1d: ['Choose the scan type, paste the report, and add the scan image or the VEYRA report PDF if you have them.',
    'ஸ்கேன் வகையைத் தேர்ந்தெடுத்து, அறிக்கையை ஒட்டி, இருந்தால் ஸ்கேன் படம் அல்லது VEYRA அறிக்கை PDF-ஐச் சேர்க்கவும்.',
    'स्कैन का प्रकार चुनें, रिपोर्ट पेस्ट करें, और अगर हो तो स्कैन इमेज या VEYRA रिपोर्ट PDF जोड़ें।',
    'اسکین کی قسم چنیں، رپورٹ پیسٹ کریں، اور اگر ہو تو اسکین کی تصویر یا VEYRA رپورٹ PDF شامل کریں۔'],
  s2t: ['Read the answer', 'பதிலைப் படிக்கவும்', 'जवाब पढ़ें', 'جواب پڑھیں'],
  s2d: ['You get the WHO-IWGE stage, how sure EchinoAI is, the treatment options and the words in the report behind them.',
    'WHO-IWGE நிலை, EchinoAI எவ்வளவு உறுதியாக உள்ளது, சிகிச்சை வாய்ப்புகள், அதற்கான அறிக்கை வார்த்தைகள் கிடைக்கும்.',
    'आपको WHO-IWGE स्टेज, EchinoAI कितना निश्चित है, इलाज के विकल्प और रिपोर्ट के वे शब्द मिलते हैं जिन पर यह आधारित है।',
    'آپ کو WHO-IWGE مرحلہ، EchinoAI کتنا یقینی ہے، علاج کے اختیارات اور رپورٹ کے وہ الفاظ ملتے ہیں جن پر یہ مبنی ہے۔'],
  s3t: ['Approve or override', 'ஒப்புதல் அல்லது மாற்றம்', 'मंज़ूर करें या बदलें', 'منظور کریں یا بدلیں'],
  s3d: ["Nothing is saved to EchinoAI's memory until you approve the stage or override it with your own.",
    'நீங்கள் நிலையை ஒப்புக்கொள்ளும் வரை அல்லது உங்கள் நிலையால் மாற்றும் வரை EchinoAI நினைவகத்தில் எதுவும் சேமிக்கப்படாது.',
    'जब तक आप स्टेज मंज़ूर न करें या अपना स्टेज न दें, EchinoAI की मेमोरी में कुछ भी सेव नहीं होता।',
    'جب تک آپ مرحلہ منظور نہ کریں یا اپنا مرحلہ نہ دیں، EchinoAI کی میموری میں کچھ محفوظ نہیں ہوتا۔'],
  stages7: ['The 7 WHO-IWGE stages', '7 WHO-IWGE நிலைகள்', 'WHO-IWGE के 7 स्टेज', 'WHO-IWGE کے 7 مراحل'],
  active: ['active', 'செயலில்', 'सक्रिय', 'فعال'],
  transitional: ['transitional', 'இடைநிலை', 'संक्रमणकालीन', 'عبوری'],
  inactive: ['inactive', 'செயலற்ற', 'निष्क्रिय', 'غیر فعال'],
  undetermined: ['undetermined', 'உறுதியாகாதது', 'अनिश्चित', 'غیر متعین'],
  whoStage: ['WHO-IWGE stage', 'WHO-IWGE நிலை', 'WHO-IWGE स्टेज', 'WHO-IWGE مرحلہ'],
  suggestion: ['Treat this stage as a suggestion only', 'இந்த நிலையை ஒரு பரிந்துரையாக மட்டும் கருதவும்', 'इस स्टेज को सिर्फ़ सुझाव मानें', 'اس مرحلے کو صرف تجویز سمجھیں'],
  englishNote: ['', 'விரிவான முடிவுகள் ஆங்கிலத்தில் உள்ளன (மருத்துவச் சொற்கள்).', 'विस्तृत नतीजे अंग्रेज़ी में हैं (मेडिकल शब्द)।', 'تفصیلی نتائج انگریزی میں ہیں (طبی اصطلاحات)۔'],
  treat: ['Treatment options', 'சிகிச்சை வாய்ப்புகள்', 'इलाज के विकल्प', 'علاج کے اختیارات'],
  evidence: ['Evidence in the report', 'அறிக்கையில் உள்ள ஆதாரம்', 'रिपोर्ट में सबूत', 'رپورٹ میں ثبوت'],
  scanImage: ['Scan image', 'ஸ்கேன் படம்', 'स्कैन इमेज', 'اسکین کی تصویر'],
  howDecided: ['How EchinoAI decided', 'EchinoAI எப்படி முடிவு செய்தது', 'EchinoAI ने कैसे तय किया', 'EchinoAI نے کیسے فیصلہ کیا'],
  decision: ['Your decision', 'உங்கள் முடிவு', 'आपका फ़ैसला', 'آپ کا فیصلہ'],
  notSaved: ['Not saved yet. EchinoAI keeps nothing in its memory until you approve or override.',
    'இன்னும் சேமிக்கப்படவில்லை. நீங்கள் ஒப்புதல் அளிக்கும் வரை அல்லது மாற்றும் வரை EchinoAI தன் நினைவகத்தில் எதையும் வைத்துக்கொள்ளாது.',
    'अभी सेव नहीं हुआ। जब तक आप मंज़ूर न करें या बदलें, EchinoAI अपनी मेमोरी में कुछ नहीं रखता।',
    'ابھی محفوظ نہیں ہوا۔ جب تک آپ منظور نہ کریں یا بدلیں، EchinoAI اپنی میموری میں کچھ نہیں رکھتا۔'],
  suggested: ['EchinoAI suggests', 'EchinoAI பரிந்துரை', 'EchinoAI का सुझाव', 'EchinoAI کی تجویز'],
  clinician: ['Clinician name / ID', 'மருத்துவர் பெயர் / ஐடி', 'डॉक्टर का नाम / आईडी', 'ڈاکٹر کا نام / آئی ڈی'],
  approve: ['Approve and save', 'ஒப்புதல் அளித்து சேமி', 'मंज़ूर करें और सेव करें', 'منظور کریں اور محفوظ کریں'],
  override: ['Override', 'மாற்று', 'बदलें', 'تبدیل کریں'],
  yourStage: ['Your stage', 'உங்கள் நிலை', 'आपका स्टेज', 'آپ کا مرحلہ'],
  reason: ['Reason (required)', 'காரணம் (அவசியம்)', 'कारण (ज़रूरी)', 'وجہ (ضروری)'],
  confirmOverride: ['Confirm override and save', 'மாற்றத்தை உறுதிசெய்து சேமி', 'बदलाव पक्का करें और सेव करें', 'تبدیلی کی تصدیق کریں اور محفوظ کریں'],
  cancel: ['Cancel', 'ரத்து செய்', 'रद्द करें', 'منسوخ کریں'],
  keepScan: ['Also save the de-identified scan (crop out any printed name first)', 'அடையாளம் நீக்கிய ஸ்கேனையும் சேமி (அச்சிட்ட பெயர் இருந்தால் முதலில் வெட்டி நீக்கவும்)', 'पहचान हटाई गई स्कैन भी सेव करें (छपा हुआ नाम पहले काट दें)', 'شناخت ہٹائی گئی اسکین بھی محفوظ کریں (چھپا ہوا نام پہلے کاٹ دیں)'],
  auditOnly: ['Sign off without saving to memory', 'நினைவகத்தில் சேமிக்காமல் கையொப்பமிடு', 'मेमोरी में सेव किए बिना साइन ऑफ़ करें', 'میموری میں محفوظ کیے بغیر دستخط کریں'],
  saving: ['Saving…', 'சேமிக்கிறது…', 'सेव हो रहा है…', 'محفوظ ہو رہا ہے…'],
  savedMem: ["Saved to EchinoAI's memory after your approval.", 'உங்கள் ஒப்புதலுக்குப் பிறகு EchinoAI நினைவகத்தில் சேமிக்கப்பட்டது.', 'आपकी मंज़ूरी के बाद EchinoAI की मेमोरी में सेव हुआ।', 'آپ کی منظوری کے بعد EchinoAI کی میموری میں محفوظ ہوا۔'],
  savedAudit: ['Signed off. Not saved to memory.', 'கையொப்பமிடப்பட்டது. நினைவகத்தில் சேமிக்கப்படவில்லை.', 'साइन ऑफ़ हुआ। मेमोरी में सेव नहीं हुआ।', 'دستخط ہو گئے۔ میموری میں محفوظ نہیں ہوا۔'],
  download: ['Download case report (PDF)', 'கேஸ் அறிக்கையைப் பதிவிறக்கு (PDF)', 'केस रिपोर्ट डाउनलोड करें (PDF)', 'کیس رپورٹ ڈاؤن لوڈ کریں (PDF)'],
  errName: ['Please enter a clinician name or ID.', 'மருத்துவர் பெயர் அல்லது ஐடியை உள்ளிடவும்.', 'कृपया डॉक्टर का नाम या आईडी लिखें।', 'براہ کرم ڈاکٹر کا نام یا آئی ڈی لکھیں۔'],
  errReason: ['Please give a reason for the override.', 'மாற்றத்திற்கான காரணத்தைக் கூறவும்.', 'कृपया बदलाव का कारण बताएँ।', 'براہ کرم تبدیلی کی وجہ بتائیں۔'],
  notDiag: ['Not a diagnosis.', 'இது நோயறிதல் அல்ல.', 'यह निदान नहीं है।', 'یہ تشخیص نہیں ہے۔'],
  aidTool: ["Only to be used as a doctor's aid tool.", 'மருத்துவருக்கு உதவும் கருவியாக மட்டுமே பயன்படுத்தவும்.', 'केवल डॉक्टर की सहायता के साधन के रूप में इस्तेमाल करें।', 'صرف ڈاکٹر کے مددگار آلے کے طور پر استعمال کریں۔'],
  noCookies: ['No cookies, no tracking.', 'குக்கீகள் இல்லை, கண்காணிப்பு இல்லை.', 'कोई कुकीज़ नहीं, कोई ट्रैकिंग नहीं।', 'کوئی کوکیز نہیں، کوئی ٹریکنگ نہیں۔'],
  privacy: ['Privacy policy', 'தனியுரிமைக் கொள்கை', 'गोपनीयता नीति', 'رازداری کی پالیسی'],
  terms: ['Terms of use', 'பயன்பாட்டு விதிமுறைகள்', 'उपयोग की शर्तें', 'استعمال کی شرائط'],
  chatTitle: ['Ask EchinoAI', 'EchinoAI-யிடம் கேளுங்கள்', 'EchinoAI से पूछें', 'EchinoAI سے پوچھیں'],
  chatHello: ["Hi, I'm the EchinoAI assistant. Ask me about the WHO stages, treatment, how to use EchinoAI, or the case on screen.",
    'வணக்கம், நான் EchinoAI உதவியாளர். WHO நிலைகள், சிகிச்சை, EchinoAI-ஐப் பயன்படுத்துவது அல்லது திரையில் உள்ள கேஸ் பற்றிக் கேளுங்கள்.',
    'नमस्ते, मैं EchinoAI सहायक हूँ। WHO स्टेज, इलाज, EchinoAI के इस्तेमाल या स्क्रीन पर दिख रहे केस के बारे में पूछें।',
    'آداب، میں EchinoAI معاون ہوں۔ WHO مراحل، علاج، EchinoAI کے استعمال یا اسکرین پر موجود کیس کے بارے میں پوچھیں۔'],
  chatPh: ['Type a question…', 'கேள்வியைத் தட்டச்சு செய்யவும்…', 'सवाल लिखें…', 'سوال لکھیں…'],
  send: ['Send', 'அனுப்பு', 'भेजें', 'بھیجیں'],
  close: ['Close', 'மூடு', 'बंद करें', 'بند کریں'],
  chatNote: ["Answers come from EchinoAI's own guide and the case on screen. Nothing leaves this server.",
    'பதில்கள் EchinoAI வழிகாட்டி மற்றும் திரையில் உள்ள கேஸிலிருந்து மட்டுமே. எதுவும் இந்த சர்வரை விட்டு வெளியேறாது.',
    'जवाब EchinoAI की अपनी गाइड और स्क्रीन के केस से आते हैं। कुछ भी इस सर्वर से बाहर नहीं जाता।',
    'جوابات EchinoAI کی اپنی گائیڈ اور اسکرین کے کیس سے آتے ہیں۔ کچھ بھی اس سرور سے باہر نہیں جاتا۔'],
  q_why: ['Why this stage?', 'ஏன் இந்த நிலை?', 'यह स्टेज क्यों?', 'یہ مرحلہ کیوں؟'],
  q_treat: ['Treatment for this case', 'இந்தக் கேஸுக்கான சிகிச்சை', 'इस केस का इलाज', 'اس کیس کا علاج'],
  q_missing: ['What would make it surer?', 'எது உறுதியை அதிகரிக்கும்?', 'क्या इसे और पक्का करेगा?', 'کیا اسے زیادہ یقینی بنائے گا؟'],
  q_stages: ['What are the WHO stages?', 'WHO நிலைகள் என்ன?', 'WHO स्टेज क्या हैं?', 'WHO مراحل کیا ہیں؟'],
  q_sure: ['How sure is EchinoAI?', 'EchinoAI எவ்வளவு உறுதி?', 'EchinoAI कितना निश्चित है?', 'EchinoAI کتنا یقینی ہے؟'],
  q_memory: ['How does the memory learn?', 'நினைவகம் எப்படிக் கற்கிறது?', 'मेमोरी कैसे सीखती है?', 'میموری کیسے سیکھتی ہے؟'],
  q_use: ['How do I use EchinoAI?', 'EchinoAI-ஐ எப்படிப் பயன்படுத்துவது?', 'EchinoAI कैसे इस्तेमाल करें?', 'EchinoAI کیسے استعمال کریں؟'],
  caseIntro: ['For the case on screen:', 'திரையில் உள்ள கேஸுக்கு:', 'स्क्रीन वाले केस के लिए:', 'اسکرین والے کیس کے لیے:'],
  noCase: ['Analyse a case first, then I can explain it.', 'முதலில் ஒரு கேஸைப் பகுப்பாய்வு செய்யுங்கள், பிறகு விளக்குகிறேன்.', 'पहले एक केस का विश्लेषण करें, फिर मैं समझाऊँगा।', 'پہلے ایک کیس کا تجزیہ کریں، پھر میں سمجھاؤں گا۔'],
  dunno: ["I don't have a sure answer for that. Try one of the questions below, or ask about a stage (for example CE3b), treatment, PAIR, albendazole, the memory or the VEYRA report.",
    'அதற்கு உறுதியான பதில் என்னிடம் இல்லை. கீழே உள்ள கேள்விகளில் ஒன்றை முயற்சிக்கவும், அல்லது ஒரு நிலை (எ.கா. CE3b), சிகிச்சை, PAIR, ஆல்பெண்டசோல், நினைவகம் அல்லது VEYRA அறிக்கை பற்றிக் கேளுங்கள்.',
    'इसका पक्का जवाब मेरे पास नहीं है। नीचे दिए सवालों में से एक आज़माएँ, या किसी स्टेज (जैसे CE3b), इलाज, PAIR, एल्बेंडाज़ोल, मेमोरी या VEYRA रिपोर्ट के बारे में पूछें।',
    'اس کا یقینی جواب میرے پاس نہیں ہے۔ نیچے دیے سوالات میں سے ایک آزمائیں، یا کسی مرحلے (مثلاً CE3b)، علاج، PAIR، البینڈازول، میموری یا VEYRA رپورٹ کے بارے میں پوچھیں۔'],
}

const IDX = { en: 0, ta: 1, hi: 2, ur: 3 }
let LANG = (() => { try { return localStorage.getItem('echinoai.lang') || 'en' } catch { return 'en' } })()
if (!(LANG in IDX)) LANG = 'en'

export const lang = () => LANG
export const langIdx = () => IDX[LANG]
export function setLang(l) {
  LANG = l in IDX ? l : 'en'
  try { localStorage.setItem('echinoai.lang', LANG) } catch { /* private mode */ }
  applyDir()
}
export function applyDir() {
  document.documentElement.lang = LANG
  document.documentElement.dir = RTL[LANG] ? 'rtl' : 'ltr'
}
// t('key') -> text in the current language, English if a translation is missing
export function t(key) {
  const row = T[key]
  if (!row) return key
  return row[IDX[LANG]] ?? row[0]
}
// pick([en, ta, hi, ur]) for longer texts kept next to where they are used (chatbot answers)
export const pick = row => row[IDX[LANG]] || row[0]
