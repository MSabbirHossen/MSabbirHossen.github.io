/**
 * Visitor paths for the hero "I'm here as" switch.
 *
 * Each path tailors the hero summary card to one kind of visitor. Entries stay
 * English-first; `i18n.ar` / `i18n.bn` override the fields shown (see
 * `src/lib/localize.js`). Actions are resolved to links in VisitorPanel:
 *   - resume:  downloads the CV
 *   - section: scrolls to a homepage section (target = section id)
 *   - link:    opens an external URL (href)
 */
export const visitorPaths = [
  {
    id: 'recruiter',
    label: 'Recruiter',
    eyebrow: 'For recruiters',
    title: 'The 30-second read',
    rows: [
      { label: 'Role', value: 'Junior MERN Stack Developer' },
      { label: 'Based in', value: 'Madinah, Saudi Arabia · open to remote and relocation' },
      { label: 'Open to', value: 'Remote roles, internships, junior full-stack' },
      { label: 'Languages', value: 'Bengali, English, Arabic' },
    ],
    actions: [
      { type: 'resume', label: 'Download CV' },
      { type: 'section', target: 'contact', label: 'Send a hiring note' },
    ],
    i18n: {
      ar: {
        label: 'مسؤول توظيف',
        eyebrow: 'لمسؤولي التوظيف',
        title: 'الخلاصة في 30 ثانية',
        rows: [
          { label: 'الدور', value: 'مطوّر MERN Stack مبتدئ' },
          {
            label: 'المقر',
            value: 'المدينة المنورة، السعودية · منفتح على العمل عن بُعد والانتقال',
          },
          { label: 'متاح لـ', value: 'وظائف عن بُعد، تدريب، وظائف Full-Stack للمبتدئين' },
          { label: 'اللغات', value: 'البنغالية، الإنجليزية، العربية' },
        ],
        actions: [
          { type: 'resume', label: 'تنزيل السيرة الذاتية' },
          { type: 'section', target: 'contact', label: 'أرسل رسالة توظيف' },
        ],
      },
      bn: {
        label: 'রিক্রুটার',
        eyebrow: 'রিক্রুটারদের জন্য',
        title: '৩০ সেকেন্ডে সারসংক্ষেপ',
        rows: [
          { label: 'পদ', value: 'জুনিয়র MERN স্ট্যাক ডেভেলপার' },
          { label: 'অবস্থান', value: 'মদিনা, সৌদি আরব · রিমোট ও রিলোকেশনে আগ্রহী' },
          { label: 'আগ্রহ', value: 'রিমোট চাকরি, ইন্টার্নশিপ, জুনিয়র ফুল-স্ট্যাক' },
          { label: 'ভাষা', value: 'বাংলা, ইংরেজি, আরবি' },
        ],
        actions: [
          { type: 'resume', label: 'সিভি ডাউনলোড করুন' },
          { type: 'section', target: 'contact', label: 'হায়ারিং নোট পাঠান' },
        ],
      },
    },
  },
  {
    id: 'engineer',
    label: 'Engineer',
    eyebrow: 'For engineers',
    title: 'Where the depth is',
    rows: [
      { label: 'Concurrency', value: 'Optimistic locking with revision counters (Report BD)' },
      { label: 'Integrity', value: 'Server-authoritative exams (ETA)' },
      { label: 'Data', value: 'MongoDB aggregation pipelines (Life OS)' },
      { label: 'Boundaries', value: 'Zod validation and typed monorepo packages' },
    ],
    actions: [
      { type: 'section', target: 'projects', label: 'Read the case studies' },
      { type: 'link', href: 'https://github.com/MSabbirHossen', label: 'GitHub profile' },
    ],
    i18n: {
      ar: {
        label: 'مهندس',
        eyebrow: 'للمهندسين',
        title: 'أين يكمن العمق',
        rows: [
          { label: 'التزامن', value: 'قفل تفاؤلي بعدّادات المراجعة (Report BD)' },
          { label: 'النزاهة', value: 'اختبارات يحسمها الخادم (ETA)' },
          { label: 'البيانات', value: 'خطوط تجميع MongoDB (Life OS)' },
          { label: 'الحدود', value: 'تحقق Zod وحزم monorepo مكتوبة الأنواع' },
        ],
        actions: [
          { type: 'section', target: 'projects', label: 'اقرأ دراسات الحالة' },
          { type: 'link', href: 'https://github.com/MSabbirHossen', label: 'حساب GitHub' },
        ],
      },
      bn: {
        label: 'ইঞ্জিনিয়ার',
        eyebrow: 'ইঞ্জিনিয়ারদের জন্য',
        title: 'গভীরতা কোথায়',
        rows: [
          { label: 'কনকারেন্সি', value: 'রিভিশন কাউন্টারসহ অপটিমিস্টিক লকিং (Report BD)' },
          { label: 'ইন্টেগ্রিটি', value: 'সার্ভার-নিয়ন্ত্রিত পরীক্ষা (ETA)' },
          { label: 'ডেটা', value: 'MongoDB অ্যাগ্রিগেশন পাইপলাইন (Life OS)' },
          { label: 'বাউন্ডারি', value: 'Zod ভ্যালিডেশন ও টাইপড মনোরেপো প্যাকেজ' },
        ],
        actions: [
          { type: 'section', target: 'projects', label: 'কেস স্টাডি পড়ুন' },
          { type: 'link', href: 'https://github.com/MSabbirHossen', label: 'GitHub প্রোফাইল' },
        ],
      },
    },
  },
  {
    id: 'community',
    label: 'Community',
    eyebrow: 'Community',
    title: 'Mentorship with numbers',
    rows: [
      { label: 'Community', value: '8,000+ member scholarship group' },
      { label: '2026 cycle', value: '~350 applicants guided' },
      { label: 'Outcome', value: '51 selected and 15 visas across the community' },
      { label: 'Languages', value: 'Bengali, English, Arabic' },
    ],
    actions: [
      { type: 'section', target: 'contact', label: 'Start a conversation' },
      { type: 'link', href: 'https://www.linkedin.com/in/sabb1rhossen/', label: 'LinkedIn' },
    ],
    i18n: {
      ar: {
        label: 'المجتمع',
        eyebrow: 'المجتمع',
        title: 'إرشاد بالأرقام',
        rows: [
          { label: 'المجتمع', value: 'مجموعة منح دراسية تضم أكثر من 8,000 عضو' },
          { label: 'دورة 2026', value: 'إرشاد نحو 350 متقدمًا' },
          { label: 'النتيجة', value: '51 مقبولًا و15 تأشيرة على مستوى المجتمع' },
          { label: 'اللغات', value: 'البنغالية، الإنجليزية، العربية' },
        ],
        actions: [
          { type: 'section', target: 'contact', label: 'ابدأ محادثة' },
          { type: 'link', href: 'https://www.linkedin.com/in/sabb1rhossen/', label: 'LinkedIn' },
        ],
      },
      bn: {
        label: 'কমিউনিটি',
        eyebrow: 'কমিউনিটি',
        title: 'সংখ্যায় মেন্টরশিপ',
        rows: [
          { label: 'কমিউনিটি', value: '৮,০০০+ সদস্যের স্কলারশিপ গ্রুপ' },
          { label: '২০২৬ সাইকেল', value: '~৩৫০ জন আবেদনকারীকে গাইড' },
          { label: 'ফলাফল', value: 'পুরো কমিউনিটিতে ৫১ জন নির্বাচিত, ১৫টি ভিসা' },
          { label: 'ভাষা', value: 'বাংলা, ইংরেজি, আরবি' },
        ],
        actions: [
          { type: 'section', target: 'contact', label: 'কথা শুরু করুন' },
          { type: 'link', href: 'https://www.linkedin.com/in/sabb1rhossen/', label: 'LinkedIn' },
        ],
      },
    },
  },
];
