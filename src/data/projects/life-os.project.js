import {
  FaChartArea,
  FaDatabase,
  FaIcons,
  FaLock,
  SiExpress,
  SiFirebase,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from '../icons';

export const lifeOsProject = {
  id: 'life-os',
  title: 'Life OS',
  category: 'Full-Stack Personal Productivity System',
  overview:
    'Life OS is a production-ready, single-user personal operating system that combines journaling, finance, habits, fitness, goals, Islamic tracking, study management, and reporting into one unified dashboard.',
  recruiterHighlights: [
    'MongoDB aggregation pipelines for habit heatmaps, expense bucketing, and study logs',
    'One-click JSON export for complete user data ownership and backup',
  ],
  // Arabic and Bengali copies of the fields the recruiter dossier shows.
  i18n: {
    ar: {
      category: 'نظام إنتاجية شخصي متكامل',
      status: 'مكتمل',
      overview:
        'Life OS نظام تشغيل شخصي جاهز للإنتاج لمستخدم واحد، يجمع اليوميات والمالية والعادات واللياقة والأهداف والمتابعة الإسلامية وإدارة الدراسة والتقارير في لوحة تحكم واحدة.',
      recruiterHighlights: [
        'خطوط تجميع MongoDB لخرائط العادات الحرارية وتصنيف المصروفات وسجلات الدراسة',
        'تصدير JSON بنقرة واحدة لملكية كاملة للبيانات ونسخها احتياطيًا',
      ],
    },
    bn: {
      category: 'ফুল-স্ট্যাক পার্সোনাল প্রোডাক্টিভিটি সিস্টেম',
      status: 'সম্পন্ন',
      overview:
        'Life OS একটি প্রোডাকশন-রেডি, একক-ব্যবহারকারীর পার্সোনাল অপারেটিং সিস্টেম, যা জার্নাল, অর্থ, অভ্যাস, ফিটনেস, লক্ষ্য, ইসলামিক ট্র্যাকিং, পড়াশোনা ব্যবস্থাপনা ও রিপোর্টিং একটি ড্যাশবোর্ডে একত্র করে।',
      recruiterHighlights: [
        'হ্যাবিট হিটম্যাপ, খরচ বিভাজন ও স্টাডি লগের জন্য MongoDB অ্যাগ্রিগেশন পাইপলাইন',
        'সম্পূর্ণ ডেটা মালিকানা ও ব্যাকআপের জন্য এক ক্লিকে JSON এক্সপোর্ট',
      ],
    },
  },
  technologies: [
    { name: 'React', icon: SiReact },
    { name: 'Vite', icon: SiVite },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Node.js', icon: SiNodedotjs },
    { name: 'Express', icon: SiExpress },
    { name: 'MongoDB', icon: SiMongodb },
    { name: 'Mongoose', icon: FaDatabase },
    { name: 'JWT', icon: SiJsonwebtokens },
    { name: 'bcrypt', icon: FaLock },
    { name: 'Recharts', icon: FaChartArea },
    { name: 'Lucide React', icon: FaIcons },
    { name: 'Firebase', icon: SiFirebase },
    { name: 'Vercel', icon: SiVercel },
  ],
  architecture: [
    'React + Vite powers the responsive frontend, with reusable UI components, theme switching, dashboard cards, and chart-based analytics for personal insights.',
    'Node.js and Express deliver a secure API layer for authentication, CRUD operations, aggregation endpoints, and JSON export workflows.',
    'MongoDB with Mongoose stores user-scoped records for daily logs, habits, finances, study sessions, health entries, and dashboard summaries, using date-indexed collections for performance.',
    'The application follows production-readiness practices with JWT auth, bcrypt password hashing, Helmet security headers, rate limiting, CORS restrictions, and environment-based configuration.',
  ],
  challenges: [
    'Unifying 10 personal management modules into a single dashboard without making daily tracking feel heavy or fragmented.',
    'Ensuring complex logic like habit streaks, Salah progress, calorie calculations, and finance report bucketing remain accurate and resilient under edge cases.',
    'Protecting sensitive personal, health, and financial data while still enabling full export, monitoring, and secure deployment workflows.',
  ],
  lessonsLearned: [
    'A strong product experience depends on empty, loading, and error states being handled intentionally in every module.',
    'Server-side validation and automated tests are essential for data integrity because personal systems have subtle date and calculation edge cases.',
    'For a personal operating system, security, backups, data export, and mobile usability matter just as much as feature richness.',
  ],
  futureImprovements: [
    'Add native mobile support and offline-first synchronization for daily logging on the go.',
    'Integrate third-party calendar providers and optional AI-powered suggestions or insights.',
    'Expand into a more robust multi-user or collaborative personal productivity platform without losing the single-user focus.',
  ],
  githubUrl: 'https://github.com/MSabbirHossen/Life-OS',
  liveUrl: 'https://lifeosclient.vercel.app',
  screenshots: ['/screenshots/life-os-dashboard.png'],
  featured: true,
  status: 'Completed',
  year: '2026',
  role: 'Solo Developer',
  duration: 'Ongoing / Production Ready',
  teamSize: '1',
  client: 'Personal',
  difficulty: 'Advanced',
  featuredOrder: 3,
  features: [
    'Unified daily dashboard aggregating mood, tasks, habits, health, finance, and study progress.',
    'Journal and reflection system with guided prompts and daily logging workflows.',
    'Time tracking, finance tracking, habit heatmaps, fitness and nutrition tracking, and goal management.',
    'Islamic tracker for Salah progress, vows, Quran log, and adhkar summaries.',
    'One-click JSON export for complete user data ownership and backup.',
  ],
  keyFeatures: [
    'Single-user personal dashboard',
    'Advanced analytics and reports',
    'Data export and safety-first workflows',
    'Responsive design for daily use on mobile and desktop',
  ],
  deployment: 'Vercel frontend with secure backend deployment and MongoDB Atlas-ready architecture',
  performanceMetrics: {
    lighthousePerformance: '~90+',
    lighthouseAccessibility: '~95+',
    lighthouseBestPractices: '~92+',
    lighthouseSEO: '~90+',
  },
};
