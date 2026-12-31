import {
  SiExpress,
  SiFirebase,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiReact,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
  SiVercel,
} from '../icons';

export const etaProject = {
  id: 'eta-digital-education-platform',
  title: 'Exploratory Training Academy (ETA)',
  category: 'Full-Stack EdTech Monorepo',
  overview:
    'An academic and training platform covering curriculum planning, interactive examinations with server-authoritative integrity, live attendance tracking, GPA gradebook publishing, guardian monitoring, tuition billing, public, student and guardian pages in English, Bengali and Arabic (RTL), offline-first PWA, and an educational AI assistant ("Ask ETA") in one Turborepo monorepo.',
  // One-sentence summary for the recruiter dossier (condensed from overview).
  summary:
    'An academic platform in a Turborepo monorepo: curriculum planning, server-authoritative exams, GPA publishing, guardian monitoring and pages in English, Bengali and Arabic (RTL).',
  recruiterHighlights: [
    'Server-authoritative anti-cheating examination platform',
    'Weighted GPA gradebook with cryptographic publishing locks',
  ],
  // Arabic and Bengali copies of the fields the recruiter dossier shows.
  i18n: {
    ar: {
      category: 'منصة تعليمية متكاملة (Monorepo)',
      status: 'مكتمل',
      summary:
        'منصة أكاديمية ضمن مستودع Turborepo موحّد: تخطيط المناهج، واختبارات تُدار من الخادم، ونشر المعدلات التراكمية، ومتابعة أولياء الأمور، وصفحات بالإنجليزية والبنغالية والعربية (من اليمين إلى اليسار).',
      recruiterHighlights: [
        'منصة اختبارات مضادة للغش تُدار بالكامل من الخادم',
        'دفتر درجات بمعدل تراكمي موزون مع أقفال نشر مشفّرة',
      ],
    },
    bn: {
      category: 'ফুল-স্ট্যাক এডটেক মনোরেপো',
      status: 'সম্পন্ন',
      summary:
        'Turborepo মনোরেপোতে একটি একাডেমিক প্ল্যাটফর্ম: কারিকুলাম পরিকল্পনা, সার্ভার-নিয়ন্ত্রিত পরীক্ষা, GPA প্রকাশ, অভিভাবক মনিটরিং এবং ইংরেজি, বাংলা ও আরবি (RTL) পাতা।',
      recruiterHighlights: [
        'সার্ভার-নিয়ন্ত্রিত অ্যান্টি-চিটিং পরীক্ষা প্ল্যাটফর্ম',
        'ক্রিপ্টোগ্রাফিক প্রকাশনা লকসহ ওয়েটেড GPA গ্রেডবুক',
      ],
    },
  },
  technologies: [
    {
      name: 'TypeScript',
      icon: SiTypescript,
    },
    {
      name: 'Next.js 16',
      icon: SiNextdotjs,
    },
    {
      name: 'React 19',
      icon: SiReact,
    },
    {
      name: 'Node.js',
      icon: SiNodedotjs,
    },
    {
      name: 'Express',
      icon: SiExpress,
    },
    {
      name: 'MongoDB Atlas',
      icon: SiMongodb,
    },
    {
      name: 'Firebase Auth',
      icon: SiFirebase,
    },
    {
      name: 'Tailwind CSS v4',
      icon: SiTailwindcss,
    },
    {
      name: 'Turborepo',
      icon: SiTurborepo,
    },
    {
      name: 'Vercel',
      icon: SiVercel,
    },
    {
      name: 'OpenAI (RAG)',
      icon: SiOpenai,
    },
  ],
  architecture: [
    'Turborepo + pnpm monorepo segregating applications (apps/web, apps/api) and shared packages (@eta/types, @eta/config, @eta/validation, @eta/utils)',
    'Next.js 16 App Router with React 19, server-side rendering, streaming hydration, and bidirectional (LTR/RTL) design token system',
    'Modular Express 4 REST API architecture with centralized error envelopes, Helmet security headers, Winston logging, and sliding-window rate limiting',
    'MongoDB Atlas document store utilizing Mongoose 9 compound indexing, cascade protection, and soft-delete retention',
    'Firebase Authentication layer with zero-trust token verification via Firebase Admin SDK and automated role-based user onboarding',
    'Server-authoritative assessment engine with anti-cheat question serialization, tamper-proof countdown timers, and randomized option stability',
    'Context-bounded Educational AI assistant ("Ask ETA") using cosine vector retrieval, strict curriculum chunk bounds, and prompt safety guardrails',
    'Offline-first Progressive Web App (PWA) with Service Worker precaching, background synchronization, and offline fallback routing',
  ],
  features: [
    'Complete Academic Hierarchy: Modular administration of Programs, Courses, Cohort Batches, Subjects, and Prerequisite Modules',
    'Server-Authoritative Assessments: Anti-cheat question serialization (server strips answers/rubrics), synchronized timers, and instant objective grading',
    'Comprehensive Gradebook Engine: Weighted GPA evaluations, percentage scoring, audit trails, and cryptographic grade publishing locks',
    'Live Attendance Tracking: Real-time roll-call recording (Present, Absent, Late, Excused) with automated absence threshold alerts',
    'Admissions Lifecycle: Public applicant registration, document uploads, review workflows, and automated cohort enrollment provisioning',
    'Guardian & Family Engagement: Multi-ward oversight, real-time academic tracking, attendance reporting, and direct instructor messaging',
    'Public CMS & Course Catalog: Dynamic marketing pages, course syllabus discovery, public application forms, and technical blog',
    'Digital Certificate Verification: Cryptographically verifiable graduation credentials accessible at /certificate/verify/[code]',
    'Tuition & Fee Billing: Multi-term invoice tracking, installment schedules, and payment receipt generation',
    'Three languages (i18n): Public, student and guardian pages in English, Bengali and Arabic, with right-to-left layout for Arabic; teacher and office pages in English with localized dates, cookie persistence, and logical CSS properties',
    '"Ask ETA" Educational AI: Grounded RAG study assistant, automated teacher quiz generator, and advisory rubric feedback assistant',
    'Write-Only Immutable Audit Log: Tamper-evident logging of all grade changes, role escalations, and administrative decisions',
  ],
  keyFeatures: [
    'Modular academic hierarchy with cohort capacity controls',
    'Server-authoritative anti-cheating examination platform',
    'Weighted GPA gradebook with cryptographic publishing locks',
    'Real-time student attendance tracking with alert triggers',
    'Multi-student guardian monitoring and messaging portal',
    'Public certificate verification with tamper-evident hashes',
    'Public, student and guardian pages in English, Bengali and Arabic (RTL)',
    'Offline-first PWA with Service Worker background caching',
    'Context-bounded curriculum AI study assistant ("Ask ETA")',
    'Immutable compliance audit logging for sensitive operations',
  ],
  apiEndpoints: [
    'GET /api/v1/courses - List academic course catalog with curriculum metadata',
    'POST /api/v1/enrollments - Register students into cohort batches with capacity validation',
    'POST /api/v1/quizzes/:id/attempts/start - Initialize assessment with server-authoritative timer',
    'POST /api/v1/gradebook/:batchId/publish - Lock and publish cohort gradebook to student records',
    'GET /api/v1/certificates/verify/:code - Publicly verify digital graduation credentials',
    'POST /api/v1/ai/chat - Context-bounded educational RAG assistant for lessons',
    'GET /api/v1/audit-logs - Query immutable administrative and security audit trail',
  ],
  challenges: [
    'Establishing strict assessment integrity in a web client, resolved by implementing server-authoritative timer expiry (min(now + duration, closesAt)) and stripping answer keys server-side before serializing student payloads',
    'Preventing cross-origin and SSR runtime crashes on serverless hosting (Vercel), solved by normalizing CORS origins across trailing slash variations and fail-soft Firebase client initialization during Next.js SSR',
    'Supporting seamless bidirectional Arabic (RTL) and English (LTR) localization without UI layout regressions, accomplished through logical CSS properties and dynamic document direction switching',
    'Grounding educational AI outputs to prevent hallucinations and cheating during active exams, solved via retrieval-context bounding and hard assessment attempt lockouts',
  ],
  lessonsLearned: [
    'Enforcing shared TypeScript types and Zod validation schemas across a Turborepo monorepo eliminates API payload discrepancies between frontend and backend',
    'Isolating serverless function environments requires defensive SSR module loading, especially for client SDKs that rely on browser globals or environment secrets',
    'Academic software demands immutable audit logging for sensitive operations (grading, role escalation) to satisfy institutional compliance and accreditation standards',
  ],
  futureImprovements: [
    'Transition in-memory vector cosine similarity to native MongoDB Atlas Vector Search ($vectorSearch) for 50,000+ curriculum chunks',
    'Introduce WebRTC-powered virtual live classroom streaming with breakout rooms and whiteboard collaboration',
    'Implement LTI 1.3 (Learning Tools Interoperability) protocol for plug-and-play LMS integration with Canvas, Moodle, and Blackboard',
    'Expand guardian engagement with automated WhatsApp and SMS notification dispatchers for urgent attendance warnings',
  ],
  githubUrl: 'https://github.com/MSabbirHossen/ETA',
  liveUrl: 'https://eta-web-omega.vercel.app/',
  screenshots: ['/screenshots/themed/eta-share.jpg'],
  images: {
    light: 'screenshots/themed/eta-light',
    dark: 'screenshots/themed/eta-dark',
  },
  deployment: 'Vercel (Frontend) + Node.js / Docker (Backend API)',
  performanceMetrics: {
    lighthousePerformance: '~94+',
    lighthouseAccessibility: '~98+',
    lighthouseBestPractices: '~96+',
    lighthouseSEO: '~95+',
  },
  featured: true,
  status: 'Completed',
  year: '2026',
  role: 'Solo Full-Stack Developer',
  duration: '4 Weeks',
  teamSize: '1',
  client: 'Personal / Academic Enterprise',
  difficulty: 'Advanced',
  featuredOrder: 2,
};
