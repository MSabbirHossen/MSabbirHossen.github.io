import { featuredApps } from './home';
import { localize } from '../lib/localize';

// Short, plain copy for the project list and the top of each case study.
// The full technical notes stay in the matching file under data/projects.
const otherApps = [
  {
    projectId: 'madinah-prep',
    title: 'Madinah Prep',
    summary: 'A packing checklist for new students going to Madinah.',
    build:
      'TypeScript, React 19 and Tailwind CSS. Everything is saved in your browser, so there is no account and no server.',
    alt: 'Madinah Prep dashboard: overall progress and a progress bar for each category',
    i18n: {
      ar: {
        summary: 'قائمة تجهيز للطلاب الجدد المسافرين إلى المدينة المنورة.',
        build:
          'مبني بـ TypeScript وReact 19 وTailwind CSS. يُحفظ كل شيء في متصفحك، فلا حساب ولا خادم.',
        alt: 'لوحة Madinah Prep: التقدّم العام وشريط تقدّم لكل فئة',
      },
      bn: {
        summary: 'মদিনায় পড়তে যাওয়া নতুন শিক্ষার্থীদের জন্য গোছগাছের চেকলিস্ট।',
        build:
          'TypeScript, React 19 ও Tailwind CSS। সবকিছু ব্রাউজারেই সংরক্ষিত থাকে, তাই অ্যাকাউন্ট বা সার্ভার লাগে না।',
        alt: 'Madinah Prep ড্যাশবোর্ড: মোট অগ্রগতি ও প্রতিটি বিভাগের অগ্রগতির বার',
      },
    },
  },
  {
    projectId: 'communication-system',
    title: 'Communication System',
    summary: 'Private chat that only the two people in it can read. Still in progress.',
    build:
      'TypeScript, React 19 and Matrix, a tested open standard for encrypted chat. More than 300 automated tests. There is no public version yet.',
    alt: 'Communication System welcome screen: Private messaging, end to end',
    i18n: {
      ar: {
        summary: 'تطبيق محادثة خاصة لا يقرؤها إلا طرفاها. ما زال قيد التطوير.',
        build:
          'مبني بـ TypeScript وReact 19 وMatrix، وهو معيار مفتوح ومجرَّب للمحادثات المشفّرة. عليه أكثر من 300 اختبار آلي. لا توجد نسخة عامة بعد.',
        alt: 'شاشة الترحيب في Communication System: مراسلة خاصة مشفّرة من طرف إلى طرف',
      },
      bn: {
        summary: 'ব্যক্তিগত চ্যাট, যা কথোপকথনের দুজন ছাড়া আর কেউ পড়তে পারে না। কাজ এখনো চলছে।',
        build:
          'TypeScript, React 19 ও Matrix দিয়ে তৈরি। Matrix হলো এনক্রিপ্টেড চ্যাটের পরীক্ষিত উন্মুক্ত মান। ৩০০টির বেশি স্বয়ংক্রিয় টেস্ট আছে। এখনো সবার জন্য চালু হয়নি।',
        alt: 'Communication System-এর প্রথম স্ক্রিন: এন্ড-টু-এন্ড এনক্রিপ্টেড ব্যক্তিগত মেসেজিং',
      },
    },
  },
  {
    projectId: 'digital-life-lessons',
    title: 'Digital Life Lessons',
    summary: 'A place to write and share short life lessons.',
    build:
      'React, Express, MongoDB, Firebase login and Stripe. Premium opens only after the server confirms the payment.',
    i18n: {
      ar: {
        summary: 'مكان لكتابة دروس قصيرة من الحياة ومشاركتها.',
        build:
          'مبني بـ React وExpress وMongoDB، مع تسجيل دخول Firebase ودفع Stripe. لا تُفعَّل عضوية Premium إلا بعد أن يؤكد الخادم الدفع.',
      },
      bn: {
        summary: 'জীবনের ছোট ছোট শিক্ষা লেখা ও শেয়ার করার জায়গা।',
        build:
          'React, Express, MongoDB, Firebase লগইন ও Stripe। সার্ভার পেমেন্ট নিশ্চিত করলে তবেই Premium চালু হয়।',
      },
    },
  },
  {
    projectId: 'export-import-project',
    title: 'ImportHub',
    summary: 'A marketplace that connects exporters with importers.',
    build:
      'React, Express and MongoDB. Two people cannot order the same last item, because the server takes stock in one step.',
    i18n: {
      ar: {
        summary: 'سوق يربط المصدّرين بالمستوردين.',
        build:
          'مبني بـ React وExpress وMongoDB. لا يمكن لشخصين طلب آخر قطعة نفسها، لأن الخادم يحجز المخزون في خطوة واحدة.',
      },
      bn: {
        summary: 'রপ্তানিকারক ও আমদানিকারকদের যুক্ত করার মার্কেটপ্লেস।',
        build:
          'React, Express ও MongoDB। সার্ভার এক ধাপেই স্টক ধরে রাখে, তাই দুজন একই শেষ পণ্যটি অর্ডার করতে পারে না।',
      },
    },
  },
  {
    projectId: 'movie-explorer',
    title: 'MovieExplorer',
    summary: 'Search films and TV shows, and keep a watchlist.',
    build:
      'React 19 and Tailwind CSS, with data from the TVMaze API. Search waits until you pause typing, so it makes fewer requests.',
    i18n: {
      ar: {
        summary: 'ابحث عن الأفلام والمسلسلات واحتفظ بقائمة مشاهدة.',
        build:
          'مبني بـ React 19 وTailwind CSS، والبيانات من TVMaze API. ينتظر البحث حتى تتوقف عن الكتابة، فيرسل طلبات أقل.',
      },
      bn: {
        summary: 'সিনেমা ও টিভি শো খুঁজুন, পছন্দেরগুলো তালিকায় রাখুন।',
        build:
          'React 19 ও Tailwind CSS, তথ্য আসে TVMaze API থেকে। টাইপ করা থামালে তবেই সার্চ চলে, তাই রিকোয়েস্ট কম লাগে।',
      },
    },
  },
  {
    projectId: 'online-game-library',
    title: 'GameHub',
    summary: 'Find a mobile game, compare it and open it in the store.',
    build:
      'React 19, Tailwind CSS and Firebase login. The games are part of the site itself, so it needs no database.',
    i18n: {
      ar: {
        summary: 'ابحث عن لعبة للهاتف وقارنها وافتحها في المتجر.',
        build:
          'مبني بـ React 19 وTailwind CSS وتسجيل دخول Firebase. الألعاب جزء من الموقع نفسه، فلا يحتاج إلى قاعدة بيانات.',
      },
      bn: {
        summary: 'মোবাইল গেম খুঁজুন, তুলনা করুন ও স্টোরে খুলুন।',
        build:
          'React 19, Tailwind CSS ও Firebase লগইন। গেমগুলো সাইটের ভেতরেই থাকে, তাই ডাটাবেস লাগে না।',
      },
    },
  },
  {
    projectId: 'personal-app-store',
    title: 'Personal App Store',
    summary: 'Find apps, install them and see them all in one list.',
    build:
      'React 19 and Firebase login. Installed apps are saved in your browser, so it needs no backend.',
    i18n: {
      ar: {
        summary: 'ابحث عن التطبيقات وثبّتها وشاهدها كلها في قائمة واحدة.',
        build:
          'مبني بـ React 19 وتسجيل دخول Firebase. تُحفظ التطبيقات المثبتة في متصفحك، فلا يحتاج إلى خادم.',
      },
      bn: {
        summary: 'অ্যাপ খুঁজুন, ইনস্টল করুন, সব এক তালিকায় দেখুন।',
        build:
          'React 19 ও Firebase লগইন। ইনস্টল করা অ্যাপ ব্রাউজারেই সংরক্ষিত থাকে, তাই ব্যাকএন্ড লাগে না।',
      },
    },
  },
];

// A few things each app does, in the visitor's language.
const points = {
  'report-bd': {
    en: [
      'Fill in one day at a time on a phone, or the whole month in a table on a computer.',
      'Mentors review each month and leave advice in a thread.',
      'Print the month as an A4 report with signature lines.',
      'Android and iPhone apps are built, but not released yet.',
    ],
    ar: [
      'املأ يومًا واحدًا في كل مرة من الهاتف، أو الشهر كله في جدول على الحاسوب.',
      'يراجع المشرفون كل شهر ويتركون نصائحهم في محادثة.',
      'اطبع الشهر كتقرير A4 فيه مكان للتوقيع.',
      'تطبيقا Android وiPhone جاهزان لكن لم يُنشرا بعد.',
    ],
    bn: [
      'ফোনে একদিন করে লিখুন, অথবা কম্পিউটারে পুরো মাস এক টেবিলে।',
      'মেন্টররা প্রতি মাস রিভিউ করেন এবং থ্রেডে পরামর্শ দেন।',
      'স্বাক্ষরের জায়গাসহ পুরো মাস A4 রিপোর্ট হিসেবে প্রিন্ট করুন।',
      'Android ও iPhone অ্যাপ তৈরি হয়েছে, তবে এখনো প্রকাশ হয়নি।',
    ],
  },
  'eta-digital-education-platform': {
    en: [
      'Exams are timed and marked on the server, and the answers never reach the browser.',
      'Teachers publish grades, and guardians can follow their students.',
      'Students and guardians can use it in English, Bengali or Arabic.',
    ],
    ar: [
      'يُضبط وقت الاختبارات وتصحيحها على الخادم، ولا تصل الإجابات إلى المتصفح.',
      'ينشر المعلمون الدرجات، ويتابع أولياء الأمور طلابهم.',
      'يستخدمه الطلاب وأولياء الأمور بالإنجليزية أو البنغالية أو العربية.',
    ],
    bn: [
      'পরীক্ষার সময় ও নম্বর সার্ভারে ঠিক হয়, উত্তর কখনো ব্রাউজারে যায় না।',
      'শিক্ষকরা গ্রেড প্রকাশ করেন, অভিভাবকরা শিক্ষার্থীর খোঁজ রাখতে পারেন।',
      'শিক্ষার্থী ও অভিভাবকরা ইংরেজি, বাংলা বা আরবিতে ব্যবহার করতে পারেন।',
    ],
  },
  'life-os': {
    en: [
      'Ten trackers feed one daily screen, from prayer and habits to money and study.',
      'Plans your workouts and meals each week, and estimates a meal from a photo.',
      'Download everything you saved as a JSON file in one click.',
    ],
    ar: [
      'عشر أدوات متابعة تصب في شاشة يومية واحدة، من الصلاة والعادات إلى المال والدراسة.',
      'يخطّط تمارينك ووجباتك كل أسبوع، ويقدّر قيمة الوجبة الغذائية من صورة.',
      'نزّل كل ما حفظته في ملف JSON بنقرة واحدة.',
    ],
    bn: [
      'নামাজ, অভ্যাস, টাকা, পড়াশোনাসহ দশটি ট্র্যাকার মিলে একটি দৈনিক স্ক্রিন।',
      'প্রতি সপ্তাহের ব্যায়াম ও খাবারের পরিকল্পনা করে, ছবি দেখে খাবারের পুষ্টি অনুমান করে।',
      'এক ক্লিকে আপনার সব তথ্য JSON ফাইলে নামান।',
    ],
  },
  'madinah-prep': {
    en: [
      'Tick off 135 items, from documents to kitchen things, and see what is left.',
      'Works in English, Bengali and Arabic.',
      'Print the list, share your progress as a link, or save a backup.',
    ],
    ar: [
      'أشّر على 135 غرضًا، من الوثائق إلى أدوات المطبخ، وشاهد ما تبقّى.',
      'يعمل بالإنجليزية والبنغالية والعربية.',
      'اطبع القائمة، أو شارك تقدّمك برابط، أو احفظ نسخة احتياطية.',
    ],
    bn: [
      'কাগজপত্র থেকে রান্নাঘরের জিনিস, ১৩৫টি আইটেমে টিক দিন আর দেখুন কী বাকি।',
      'ইংরেজি, বাংলা ও আরবিতে চলে।',
      'তালিকা প্রিন্ট করুন, লিংকে অগ্রগতি শেয়ার করুন, অথবা ব্যাকআপ রাখুন।',
    ],
  },
  'communication-system': {
    en: [
      'Messages are locked on your device. The server cannot read them.',
      'See your devices, verify them, and sign one out from another.',
      'If a message cannot be encrypted, it is not sent.',
    ],
    ar: [
      'تُقفل الرسائل على جهازك، ولا يستطيع الخادم قراءتها.',
      'شاهد أجهزتك وتحقّق منها، وسجّل خروج أحدها من جهاز آخر.',
      'إذا تعذّر تشفير الرسالة فلن تُرسل.',
    ],
    bn: [
      'মেসেজ আপনার ডিভাইসেই এনক্রিপ্ট হয়। সার্ভার তা পড়তে পারে না।',
      'নিজের ডিভাইসগুলো দেখুন, যাচাই করুন, এক ডিভাইস থেকে অন্যটি সাইন আউট করুন।',
      'কোনো মেসেজ এনক্রিপ্ট করা না গেলে তা পাঠানোই হয় না।',
    ],
  },
  'digital-life-lessons': {
    en: [
      'Write lessons and keep each one public or private.',
      'Pay once for Premium to read and publish premium lessons.',
      'Readers can report a lesson, and moderators review it.',
    ],
    ar: [
      'اكتب دروسًا واجعل كلًّا منها عامًا أو خاصًا.',
      'ادفع مرة واحدة لعضوية Premium لقراءة الدروس المميزة ونشرها.',
      'يمكن للقراء الإبلاغ عن درس، فيراجعه المشرفون.',
    ],
    bn: [
      'লেসন লিখুন, প্রতিটি সবার জন্য বা শুধু নিজের জন্য রাখুন।',
      'একবার পেমেন্ট করে Premium নিলে প্রিমিয়াম লেসন পড়া ও প্রকাশ করা যায়।',
      'পাঠক কোনো লেসন রিপোর্ট করলে মডারেটররা তা দেখেন।',
    ],
  },
  'export-import-project': {
    en: [
      'Exporters list products, and importers request them.',
      'Each order moves from pending to confirmed, shipped and delivered.',
      'One account can be an importer, an exporter or both.',
    ],
    ar: [
      'يعرض المصدّرون منتجاتهم، ويطلبها المستوردون.',
      'ينتقل كل طلب من الانتظار إلى التأكيد ثم الشحن ثم التسليم.',
      'يمكن للحساب الواحد أن يكون مستوردًا أو مصدّرًا أو كليهما.',
    ],
    bn: [
      'রপ্তানিকারকরা পণ্য তালিকায় দেন, আমদানিকারকরা তা অর্ডার করেন।',
      'প্রতিটি অর্ডার অপেক্ষমাণ থেকে নিশ্চিত, পাঠানো ও পৌঁছানো পর্যন্ত এগোয়।',
      'একই অ্যাকাউন্টে আমদানিকারক, রপ্তানিকারক বা দুটোই হওয়া যায়।',
    ],
  },
  'movie-explorer': {
    en: [
      'Search for a title and see results as you type.',
      'Filter by genre and status, and sort by rating, date or title.',
      'Save titles to a watchlist that stays in your browser.',
    ],
    ar: [
      'ابحث عن عنوان وشاهد النتائج أثناء الكتابة.',
      'صفِّ حسب النوع والحالة، ورتّب حسب التقييم أو التاريخ أو العنوان.',
      'احفظ العناوين في قائمة مشاهدة تبقى في متصفحك.',
    ],
    bn: [
      'নাম লিখুন, টাইপ করতে করতেই ফল দেখুন।',
      'ধরন ও অবস্থা দিয়ে ফিল্টার করুন, রেটিং, তারিখ বা নামে সাজান।',
      'পছন্দেরগুলো তালিকায় রাখুন, তা ব্রাউজারেই থেকে যায়।',
    ],
  },
  'online-game-library': {
    en: [
      'Search, filter and sort games, then share the result as a link.',
      'Compare App Store rating, download size and requirements.',
      'Save games to a shelf on your device, with no account.',
    ],
    ar: [
      'ابحث عن الألعاب وصفِّها ورتّبها، ثم شارك النتيجة برابط.',
      'قارن تقييم App Store وحجم التنزيل والمتطلبات.',
      'احفظ الألعاب في رف على جهازك دون حساب.',
    ],
    bn: [
      'গেম খুঁজুন, ফিল্টার করুন ও সাজান, তারপর ফলটি লিংক দিয়ে শেয়ার করুন।',
      'App Store রেটিং, ডাউনলোড সাইজ ও কী লাগবে তা তুলনা করুন।',
      'অ্যাকাউন্ট ছাড়াই নিজের ডিভাইসের শেলফে গেম জমিয়ে রাখুন।',
    ],
  },
  'personal-app-store': {
    en: [
      'Search and sort the app catalogue.',
      'Log in with Google, GitHub or email.',
      'Installed apps stay in your list after a refresh.',
    ],
    ar: [
      'ابحث في قائمة التطبيقات ورتّبها.',
      'سجّل الدخول بـ Google أو GitHub أو البريد.',
      'تبقى التطبيقات المثبتة في قائمتك بعد تحديث الصفحة.',
    ],
    bn: [
      'অ্যাপের তালিকায় খুঁজুন ও সাজান।',
      'Google, GitHub বা ইমেইল দিয়ে লগইন করুন।',
      'পেজ রিফ্রেশ করলেও ইনস্টল করা অ্যাপ তালিকায় থাকে।',
    ],
  },
};

export function getProjectCopy(project, language) {
  const entry = [...featuredApps, ...otherApps].find(({ projectId }) => projectId === project.id);
  if (!entry)
    return { title: project.title, summary: project.summary ?? '', build: '', points: [] };

  const projectPoints = points[project.id] ?? {};
  return {
    ...localize(entry, language),
    points: projectPoints[language] ?? projectPoints.en ?? [],
  };
}
