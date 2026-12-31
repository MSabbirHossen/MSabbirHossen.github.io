// Homepage copy. Links and screenshots come from the matching project entry.
export const featuredApps = [
  {
    projectId: 'report-bd',
    title: 'BPS Report',
    summary: 'Students log their day and mentors review it, in Bengali, English and Arabic.',
    build:
      'TypeScript, React 19, Express and MongoDB, with 169 automated tests. Two people can work on one report without overwriting each other.',
    alt: 'BPS Report home screen: a green dashboard with a monthly calendar and progress bars',
    i18n: {
      ar: {
        summary: 'يسجّل الطلاب يومهم ويراجعه المشرفون، بالبنغالية والإنجليزية والعربية.',
        build:
          'مبني بـ TypeScript وReact 19 وExpress وMongoDB، مع 169 اختبارًا آليًا. يمكن لشخصين العمل على تقرير واحد دون أن يمحو أحدهما عمل الآخر.',
        alt: 'الشاشة الرئيسية في BPS Report: لوحة خضراء فيها تقويم شهري وأشرطة تقدّم',
      },
      bn: {
        summary: 'শিক্ষার্থীরা দিনের কাজ লেখে, মেন্টররা তা দেখেন। বাংলা, ইংরেজি ও আরবিতে।',
        build:
          'TypeScript, React 19, Express ও MongoDB দিয়ে তৈরি, সঙ্গে ১৬৯টি স্বয়ংক্রিয় টেস্ট। দুজন একই রিপোর্টে কাজ করলেও কারও লেখা মুছে যায় না।',
        alt: 'BPS Report-এর হোম স্ক্রিন: সবুজ ড্যাশবোর্ডে মাসিক ক্যালেন্ডার ও অগ্রগতির বার',
      },
    },
  },
  {
    projectId: 'eta-digital-education-platform',
    title: 'ETA',
    summary: 'Courses, exams and grades for a training academy.',
    build:
      'Next.js 16, Express and MongoDB in one Turborepo. Exam results are decided on the server, not in the browser.',
    alt: 'ETA landing page: a blue banner reading Learn a skill you can use',
    i18n: {
      ar: {
        summary: 'دورات واختبارات ودرجات لأكاديمية تدريب.',
        build:
          'مبني بـ Next.js 16 وExpress وMongoDB في مستودع Turborepo واحد. تُحسب نتائج الاختبارات على الخادم، لا في المتصفح.',
        alt: 'الصفحة الرئيسية لمنصة ETA: لافتة زرقاء عن تعلّم مهارة مفيدة',
      },
      bn: {
        summary: 'একটি ট্রেনিং একাডেমির কোর্স, পরীক্ষা ও গ্রেড।',
        build:
          'একটি Turborepo-তে Next.js 16, Express ও MongoDB। পরীক্ষার ফল ব্রাউজারে নয়, সার্ভারে ঠিক হয়।',
        alt: 'ETA-এর প্রথম পাতা: কাজে লাগার মতো দক্ষতা শেখার নীল ব্যানার',
      },
    },
  },
  {
    projectId: 'life-os',
    title: 'Life OS',
    summary: 'Prayer, money, habits and study on one daily screen.',
    build:
      'React, Node.js, Express and MongoDB. The Android test app is built from the same code as the website.',
    alt: 'Life OS today screen with prayer times, spending and habit cards',
    i18n: {
      ar: {
        summary: 'الصلاة والمال والعادات والدراسة في شاشة يومية واحدة.',
        build:
          'مبني بـ React وNode.js وExpress وMongoDB. تطبيق Android التجريبي مبني من شيفرة الموقع نفسها.',
        alt: 'شاشة اليوم في Life OS وفيها مواقيت الصلاة وبطاقات المصروف والعادات',
      },
      bn: {
        summary: 'নামাজ, টাকা, অভ্যাস ও পড়াশোনা, সব এক দৈনিক স্ক্রিনে।',
        build:
          'React, Node.js, Express ও MongoDB। পরীক্ষামূলক Android অ্যাপটি ওয়েবসাইটের একই কোড থেকে তৈরি।',
        alt: 'Life OS-এর আজকের স্ক্রিন: নামাজের সময়, খরচ ও অভ্যাসের কার্ড',
      },
    },
  },
];

export const backgroundRows = [
  {
    id: 'degree',
    when: '2025 to now',
    title: 'BSc Computer Science',
    detail: 'Islamic University of Madinah',
    i18n: {
      ar: {
        when: '2025 حتى الآن',
        title: 'بكالوريوس علوم الحاسب',
        detail: 'الجامعة الإسلامية بالمدينة المنورة',
      },
      bn: {
        when: '২০২৫ থেকে এখন',
        title: 'কম্পিউটার সায়েন্সে বিএসসি',
        detail: 'ইসলামিক ইউনিভার্সিটি অব মদিনা',
      },
    },
  },
  {
    id: 'mentor',
    when: '2025 to now',
    title: 'Volunteer mentor',
    detail: 'Islamic University of Madina Facebook group, 10,000+ members',
    i18n: {
      ar: {
        when: '2025 حتى الآن',
        title: 'مرشد متطوع',
        detail: 'مجموعة الجامعة الإسلامية بالمدينة المنورة على فيسبوك، أكثر من 10,000 عضو',
      },
      bn: {
        when: '২০২৫ থেকে এখন',
        title: 'স্বেচ্ছাসেবী মেন্টর',
        detail: 'মদিনা ইসলামিক ইউনিভার্সিটি ফেসবুক গ্রুপ, ১০,০০০+ সদস্য',
      },
    },
  },
  {
    id: 'arabic',
    when: '2024 to 2025',
    title: 'Diploma in Arabic',
    detail: 'Islamic University of Madinah',
    i18n: {
      ar: {
        when: '2024 إلى 2025',
        title: 'دبلوم اللغة العربية',
        detail: 'الجامعة الإسلامية بالمدينة المنورة',
      },
      bn: {
        when: '২০২৪ থেকে ২০২৫',
        title: 'আরবি ভাষায় ডিপ্লোমা',
        detail: 'ইসলামিক ইউনিভার্সিটি অব মদিনা',
      },
    },
  },
  {
    id: 'tools',
    when: 'Tools',
    title: 'React, TypeScript, Node.js',
    detail: 'Express, MongoDB, Next.js, Tailwind CSS',
    i18n: { ar: { when: 'الأدوات' }, bn: { when: 'টুলস' } },
  },
];

// Label and message for each choice live in the locales under `site.hiring`.
export const hiringOptions = ['remote', 'internship', 'freelance'];
