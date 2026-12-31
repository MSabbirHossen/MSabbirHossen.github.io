// The site tour: one short stop per page. `badge` names the step for screen readers.
const guideSteps = [
  {
    id: 'welcome',
    badge: 'Welcome',
    title: 'A short tour',
    description: 'Eight quick stops: my projects, skills, education and how to reach me.',
    i18n: {
      ar: {
        badge: 'مرحبًا',
        title: 'جولة قصيرة',
        description: 'ثماني محطات سريعة: مشاريعي ومهاراتي وتعليمي وكيف تتواصل معي.',
      },
      bn: {
        badge: 'স্বাগতম',
        title: 'ছোট একটি ট্যুর',
        description: 'আটটি ছোট ধাপ: আমার প্রজেক্ট, দক্ষতা, শিক্ষা ও যোগাযোগের উপায়।',
      },
    },
  },
  {
    id: 'navigation',
    badge: 'Finding your way',
    title: 'Everything is in the menu',
    description:
      'The homepage gives the short version. The menu at the top lists every other page, plus language and theme.',
    to: '/guide',
    linkLabel: 'See where things are',
    i18n: {
      ar: {
        badge: 'التنقل',
        title: 'كل شيء في القائمة',
        description:
          'الصفحة الرئيسية هي النسخة القصيرة. وفي القائمة أعلى الصفحة تجد بقية الصفحات واللغة والمظهر.',
        linkLabel: 'أين تجد الأشياء',
      },
      bn: {
        badge: 'পথ চেনা',
        title: 'সবকিছু মেনুতে আছে',
        description: 'হোমপেজে আছে সংক্ষিপ্ত রূপ। উপরের মেনুতে পাবেন বাকি সব পাতা, ভাষা ও থিম।',
        linkLabel: 'কোথায় কী আছে দেখুন',
      },
    },
  },
  {
    id: 'projects',
    badge: 'Projects',
    title: 'Projects',
    description:
      'BPS Report, ETA and Life OS are the main ones. You can open each app, read its code and see how it was built.',
    to: '/projects',
    linkLabel: 'See all projects',
    i18n: {
      ar: {
        badge: 'المشاريع',
        title: 'المشاريع',
        description:
          'أهمها BPS Report وETA وLife OS. يمكنك فتح كل تطبيق وقراءة الكود ومعرفة كيف بُني.',
        linkLabel: 'شاهد جميع المشاريع',
      },
      bn: {
        badge: 'প্রজেক্ট',
        title: 'প্রজেক্ট',
        description:
          'প্রধান তিনটি BPS Report, ETA ও Life OS। প্রতিটি অ্যাপ খুলে দেখা, কোড পড়া ও কীভাবে তৈরি তা জানা যায়।',
        linkLabel: 'সব প্রজেক্ট দেখুন',
      },
    },
  },
  {
    id: 'skills',
    badge: 'Skills',
    title: 'Skills',
    description: 'Pick a skill and you see the projects where I used it.',
    to: '/experience#skills',
    linkLabel: 'See skills',
    i18n: {
      ar: {
        badge: 'المهارات',
        title: 'المهارات',
        description: 'اختر مهارة لترى المشاريع التي استخدمتها فيها.',
        linkLabel: 'شاهد المهارات',
      },
      bn: {
        badge: 'দক্ষতা',
        title: 'দক্ষতা',
        description: 'একটি দক্ষতা বেছে নিন, কোন প্রজেক্টে ব্যবহার করেছি তা দেখতে পাবেন।',
        linkLabel: 'দক্ষতা দেখুন',
      },
    },
  },
  {
    id: 'experience',
    badge: 'Experience',
    title: 'Volunteer work',
    description:
      'I help run a scholarship community of 10,000+ members and guided about 350 applicants in 2026.',
    to: '/experience',
    linkLabel: 'See experience',
    i18n: {
      ar: {
        badge: 'الخبرة',
        title: 'العمل التطوعي',
        description:
          'أساعد في إدارة مجتمع للمنح الدراسية يضم أكثر من 10,000 عضو، وأرشدت نحو 350 متقدمًا في 2026.',
        linkLabel: 'شاهد الخبرة',
      },
      bn: {
        badge: 'অভিজ্ঞতা',
        title: 'স্বেচ্ছাসেবী কাজ',
        description:
          '১০,০০০+ সদস্যের একটি স্কলারশিপ কমিউনিটি চালাতে সাহায্য করি। ২০২৬ সালে প্রায় ৩৫০ আবেদনকারীকে নির্দেশনা দিয়েছি।',
        linkLabel: 'অভিজ্ঞতা দেখুন',
      },
    },
  },
  {
    id: 'education-certifications',
    badge: 'Education',
    title: 'Education and certificates',
    description:
      'I study Computer Science at the Islamic University of Madinah. Every course certificate has a public link.',
    to: '/education',
    linkLabel: 'See education',
    i18n: {
      ar: {
        badge: 'التعليم',
        title: 'التعليم والشهادات',
        description: 'أدرس علوم الحاسب في الجامعة الإسلامية بالمدينة المنورة. ولكل شهادة رابط عام.',
        linkLabel: 'شاهد التعليم',
      },
      bn: {
        badge: 'শিক্ষা',
        title: 'শিক্ষা ও সার্টিফিকেট',
        description:
          'ইসলামিক ইউনিভার্সিটি অব মদিনায় কম্পিউটার সায়েন্স পড়ছি। প্রতিটি কোর্স সার্টিফিকেটের পাবলিক লিংক আছে।',
        linkLabel: 'শিক্ষা দেখুন',
      },
    },
  },
  {
    id: 'recruiter',
    badge: 'For recruiters',
    title: 'Hiring?',
    description: 'One page has my projects, skills, education and CV.',
    to: '/recruiter',
    linkLabel: 'Open the recruiter page',
    i18n: {
      ar: {
        badge: 'لمسؤولي التوظيف',
        title: 'هل توظّف؟',
        description: 'صفحة واحدة فيها مشاريعي ومهاراتي وتعليمي وسيرتي الذاتية.',
        linkLabel: 'افتح صفحة التوظيف',
      },
      bn: {
        badge: 'রিক্রুটারদের জন্য',
        title: 'লোক খুঁজছেন?',
        description: 'এক পাতাতেই আছে আমার প্রজেক্ট, দক্ষতা, শিক্ষা ও সিভি।',
        linkLabel: 'রিক্রুটার পাতা খুলুন',
      },
    },
  },
  {
    id: 'contact',
    badge: 'Contact',
    title: 'Say hello',
    description: 'WhatsApp is the quickest way to reach me about a job, a project or a question.',
    isContact: true,
    i18n: {
      ar: {
        badge: 'التواصل',
        title: 'راسلني',
        description: 'واتساب أسرع طريقة للتواصل معي بشأن وظيفة أو مشروع أو سؤال.',
      },
      bn: {
        badge: 'যোগাযোগ',
        title: 'কথা বলুন',
        description: 'চাকরি, প্রজেক্ট বা যেকোনো প্রশ্নে আমাকে পাওয়ার দ্রুততম উপায় হোয়াটসঅ্যাপ।',
      },
    },
  },
];

export const getGuideSteps = () => guideSteps;
