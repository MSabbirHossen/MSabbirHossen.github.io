/**
 * Multilingual AI Assistant Response Templates for English (en), Arabic (ar), and Bengali (bn).
 * Preserves all technical terms, project names, code identifiers, and URLs verbatim.
 */

export const AI_RESPONSE_TEMPLATES = {
  en: {
    greeting: (name) =>
      `**Assalamu Alaikum! I'm Sabbir's Portfolio Guide.**\nI have prepared answers about ${name}’s projects, skills and contact details.\n\nWhere would you like to begin?`,
    thanks:
      'Happy to help! Feel free to ask about specific projects, system design, code samples, or direct contact whenever you are ready.',
    reportBd:
      '**Report BD (BPS Report)** is Sabbir’s flagship MERN stack application — an institutional mentorship and multi-tenant personal reporting platform built with TypeScript, React 19, Express 4, and MongoDB Atlas.\n\n' +
      '• **Architecture:** npm workspaces monorepo separating shared validation schemas (`@reportbd/shared`), an Express REST API, and a Vite React 19 SPA.\n' +
      '• **Data Integrity & Concurrency:** Optimistic revision locking prevents stale overwrites (`HTTP 409 Conflict`) and deterministic formula engines handle variable month calculations.\n' +
      '• **Security:** Firebase Admin token verification, multi-tenant RBAC (4 system roles, 7 tiers), and recursive server-side audit log sanitization.\n' +
      '• **Other features:** Trilingual i18n (Bengali, English, Arabic RTL) and dedicated A4 printable report layouts with dual signatures.',
    eta: '**Exploratory Training Academy (ETA)** is a multi-tenant academic platform in a Turborepo monorepo.\n\n• **Teaching:** Curriculum planning, attendance and a weighted GPA gradebook.\n• **Exams:** Timing and scoring run on the server, not in the browser.\n• **Ask ETA:** A study assistant that answers from the course material (RAG with OpenAI).\n• **Stack:** TypeScript, Next.js 15, React 19, Express, MongoDB Atlas and Firebase Auth. English and Arabic (RTL).',
    whyHire:
      '**Why consider Md. Sabbir Hossen for your engineering team?**\n\n1. **He finishes projects.** All 8 projects on this site have a live demo and public source code.\n2. **He has worked on hard problems.** Report BD uses revision counters so two people cannot overwrite each other’s edits (`HTTP 409 Conflict`).\n3. **He tests his code.** Report BD has 148 automated tests.\n4. **He works in three languages.** Report BD runs in Bengali, English and Arabic.\n5. **He helps others.** He guided about 350 scholarship applicants in 2026 as a volunteer.\n\nHe is a junior developer and is still studying for his Computer Science degree.',
    architecture:
      '**Sabbir’s approach to architecture:**\n\n' +
      '• **Monorepo Separation:** Packages split cleanly into shared domain logic (`@reportbd/shared`), Express REST APIs, and client SPAs.\n' +
      '• **Contract-First Validation:** Shared Zod schemas ensure client-side forms and server-side endpoints validate against the exact same rules without logic drift.\n' +
      '• **Optimistic Concurrency Control:** Uses revision counters on sensitive records to reject stale edits with explicit `HTTP 409 Conflict` instead of silent data loss.\n' +
      '• **Defensive Security & RBAC:** Multi-tenant role tiers, zero-trust token decoding, and recursive sanitization of audit logs before database insertion.\n' +
      '• **Performance & Accessibility:** Mobile-first responsive layouts, dynamic typography scaling (1.0x–1.30x), trilingual LTR/RTL support, and clean A4 print formatting.',
    typescript:
      '**TypeScript & Schema Validation:**\n\n' +
      'Sabbir uses TypeScript and Zod to keep the frontend and backend in agreement:\n' +
      '• In **Report BD**, data schemas, mathematical calculation formulas, and validation rules are centralized in a shared workspace package (`@reportbd/shared`).\n' +
      '• Both the Vite React 19 frontend and Node.js/Express API consume these contracts directly, eliminating runtime contract drift.\n' +
      '• Zod schema validation guards all mutating endpoints against invalid payloads before hitting MongoDB Atlas.',
    skills:
      '**Technical Stack & Skills:**\n• **Frontend:** React 19, JavaScript (ES6+), TypeScript, Tailwind CSS v4, TanStack Query, Framer Motion.\n• **Backend & DB:** Node.js, Express.js, MongoDB Atlas, REST APIs, Firebase Auth, JWT, Zod Validation.\n• **Tools:** Git, GitHub, Vite, Vercel, Docker basics.',
    contact:
      '**Get in Touch with Sabbir:**\n' +
      'He is actively available for Junior MERN Stack Developer, Full-Stack, Backend, or Frontend roles, internships, and freelance projects.\n' +
      'Feel free to connect directly via WhatsApp or email!',
    experience:
      '**Experience:**\n\n• **Report BD:** Multi-tenant reporting and mentorship platform, built solo with TypeScript, React 19, Express 4, MongoDB Atlas and Zod.\n• **ETA:** Multi-tenant academic platform, built solo with Next.js 15, Express and MongoDB Atlas.\n• **Volunteer mentor:** Helps run a scholarship community of 10,000+ members.',
    currentFocus: '**What Sabbir is Actively Building & Learning Right Now:**',
    education: (latest) =>
      latest
        ? `**Academic Background:**\nCurrently studying **${latest.degree}** at **${latest.institution}** (${latest.period}).\nSpecializing in computer science fundamentals, software engineering, and web systems.`
        : 'Education details are available in the Education section.',
    certifications: (count) =>
      `**Certificates:**\nSabbir has **${count} course certificates**. The main one is the Complete Web Development Course from Programming Hero. The others cover HTML and CSS, Git, VS Code and Google Sheets.`,
    resume:
      '**Resume & Credentials:**\nYou can review Sabbir’s latest software engineering resume instantly via the links below:',
    llmsTxt:
      '**Machine-Readable AI Profile (/llms.txt):**\n\n' +
      'Sabbir has published an official `/llms.txt` file at the root of his portfolio according to the machine-readable standard.\n' +
      'It contains a structured markdown summary of his technical background, project architectures, technology stack, and contact links designed specifically for AI models, coding assistants, and automated web crawlers.',
    github:
      '**GitHub:**\nThe source code for the projects on this site is public. See the stats section or open the profile:',
    guide:
      '**Portfolio Guide:**\n\nThe /guide page explains how the site is organised: projects, skills, education, contact options, keyboard shortcuts and common questions.',
    availability: (text) =>
      `**Availability:**\n${text}\nAvailable immediately for full-time, remote, internship, or freelance opportunities.`,
    unknown:
      "I can guide you through Sabbir's MERN projects (like Report BD & ETA), technical skills, system architecture, certifications, or direct contact options. What would you like to explore?",
    errorFallback:
      'I ran into an issue preparing that response. Please try again, or use the quick actions to navigate projects, skills, or contact details.',
    contextualBackend: (title, tech, arch) =>
      `**${title} Backend Architecture:**\n**Core Stack:** ${tech}${arch}`,
    headlines: {
      mern: 'Here are Sabbir’s flagship MERN stack applications:',
      security:
        'Here are projects where Sabbir implemented zero-trust authentication, audit log sanitization, and optimistic concurrency locking:',
      default: 'Here are Sabbir’s main projects:',
      notFound:
        'I could not find matching project data for that request yet. You can open the Projects section to browse all available work.',
    },
  },

  ar: {
    greeting: (name) =>
      `**السلام عليكم ورحمة الله وبركاته! أنا مرشد بورتفوليو صابر.**\nلدي إجابات معدّة مسبقًا عن مشاريع ${name} ومهاراته ووسائل التواصل معه.\n\nمن أين تفضل أن نبدأ؟`,
    thanks:
      'سعيد جداً بمساعدتك! لا تتردد في سؤالي عن تفاصيل أي مشروع، أو معمارية النظم، أو نماذج الكود، أو خيارات التواصل المباشر في أي وقت.',
    reportBd:
      '**Report BD (BPS Report)** هو تطبيق MERN Stack الرئيسي لصابر — وهو عبارة عن منصة مؤسسية للإبلاغ والتوجيه والمتابعة الشخصية متعددة المستأجرين (Multi-tenant) مبنية باستخدام TypeScript و React 19 و Express 4 و MongoDB Atlas.\n\n' +
      '• **البنية الهندسية:** مستودع أحادي (npm workspaces monorepo) يفصل بوضوح بين حزم مخططات التحقق المشتركة (`@reportbd/shared`)، وواجهة REST API مبنية بـ Express، وتطبيق صفحة واحدة (SPA) بـ Vite و React 19.\n' +
      '• **تكامل البيانات والتزامن:** قفل المراجعة التفاؤلي (Optimistic Revision Locking) لمنع الكتابة المتضاربة المتزامنة (`HTTP 409 Conflict`) ومحركات حسابية دقيقة لمعالجة الأيام التلقائية للأشهر المتغيرة.\n' +
      '• **أمان انعدام الثقة (Zero-Trust):** التحقق من رموز Firebase Admin Token، ونظام صلاحيات متعدد المستأجرين RBAC (4 أدوار و 7 مستويات)، وتطهير متكرر لسجلات التدقيق قبل الحفظ.\n' +
      '• **ميزات إنتاجية متقدمة:** دعم ثلاثي اللغات (العربية RTL، الإنجليزية، البنغالية) وتصميمات طباعة A4 مخصصة للتقارير مع تواقيع مزدوجة.',
    eta: '**Exploratory Training Academy (ETA)** منصة أكاديمية متعددة المستأجرين ضمن مستودع Turborepo واحد.\n\n• **التدريس:** تخطيط المناهج والحضور ودفتر درجات بمعدل موزون.\n• **الاختبارات:** التوقيت والتصحيح يتمان على الخادم لا في المتصفح.\n• **Ask ETA:** مساعد دراسي يجيب من مواد الدورة (RAG مع OpenAI).\n• **التقنيات:** TypeScript وNext.js 15 وReact 19 وExpress وMongoDB Atlas وFirebase Auth، بالإنجليزية والعربية.',
    whyHire:
      '**لماذا يجدر بك اختيار محمد صابر حسين لفريقك الهندسي؟**\n\n1. **ينجز مشاريعه.** للمشاريع الثمانية في هذا الموقع معاينات حية وشيفرة مصدرية عامة.\n2. **عمل على مشكلات صعبة.** يستخدم Report BD عدّادات مراجعة تمنع شخصين من الكتابة فوق تعديلات بعضهما (`HTTP 409 Conflict`).\n3. **يختبر شيفرته.** في Report BD 148 اختبارًا آليًا.\n4. **يبني بثلاث لغات.** يعمل Report BD بالبنغالية والإنجليزية والعربية.\n5. **يساعد الآخرين.** أرشد تطوعًا نحو 350 متقدمًا للمنح في 2026.\n\nهو مطور مبتدئ وما زال يدرس بكالوريوس علوم الحاسب.',
    architecture:
      '**معايير هندسة النظم لدى صابر:**\n\n' +
      '• **فصل المونوريبو (Monorepo Separation):** تقسيم المشاريع بوضوح إلى حزم منطق الأعمال المشتركة (`@reportbd/shared`)، وواجهات REST API، وتطبيقات العميل.\n' +
      '• **التحقق المستند إلى العقود (Contract-First Validation):** تضمن مخططات Zod المشتركة مطابقة البيانات في الواجهة الأمامية والخلفية بنفس القواعد دون أي تعارض.\n' +
      '• **التحكم التفاؤلي في التزامن (Optimistic Concurrency Control):** استخدام أرقام المراجعات (Revisions) للسجلات الحساسة لرفض التعديلات المتزامنة المتضاربة برمز `HTTP 409 Conflict` بدلاً من فقدان البيانات بصمت.\n' +
      '• **الأمان الدفاعي والصلاحيات (RBAC):** مستويات متعددة للأدوار، وفك تشفير الرموز بأمان، وتطهير متكرر لسجلات التدقيق قبل الحفظ في قاعدة البيانات.\n' +
      '• **الأداء وسهولة الوصول:** تصميمات متجاوبة تبدأ من الهاتف، وتحجيم ديناميكي للخطوط (1.0x–1.30x)، ودعم ثلاثي اللغات (RTL/LTR)، وتنسيقات طباعة A4 نظيفة.',
    typescript:
      '**TypeScript والتحقق من المخططات (Schema Validation):**\n\n' +
      'يوظف صابر TypeScript و Zod لضمان أمان تام للأنواع من البداية إلى النهاية:\n' +
      '• في مشروع **Report BD**، تم توحيد مخططات البيانات ومعادلات الحساب وقواعد التحقق في حزمة مشتركة (`@reportbd/shared`).\n' +
      '• تستهلك كل من واجهة React 19 وخلفية Node.js/Express هذه العقود مباشرة، مما يمنع حدوث أي تعارض أثناء التشغيل.\n' +
      '• يحمي التحقق بمخطط Zod جميع نقاط النهاية (Endpoints) ضد البيانات غير الصالحة قبل وصولها إلى MongoDB Atlas.',
    skills:
      '**حزمة التقنيات والمهارات:**\n• **الواجهة الأمامية:** React 19، JavaScript (ES6+)، TypeScript، Tailwind CSS v4، TanStack Query، Framer Motion.\n• **الواجهة الخلفية وقواعد البيانات:** Node.js، Express.js، MongoDB Atlas، REST APIs، Firebase Auth، JWT، Zod Validation.\n• **الأدوات:** Git، GitHub، Vite، Vercel، أساسيات Docker.',
    contact:
      '**تواصل مباشرة مع صابر:**\n' +
      'صابر متاح حالياً للانضمام إلى فرص عمل بدوام كامل أو عن بُعد كمطور MERN Stack مبتدئ (Junior Full-Stack / Backend / Frontend)، أو تدريب عملي، أو مشاريع حرة.\n' +
      'يسعده تواصلك المباشر عبر WhatsApp أو البريد الإلكتروني!',
    experience:
      '**الخبرة:**\n\n• **Report BD:** منصة تقارير وإرشاد متعددة المستأجرين، بناها بمفرده باستخدام TypeScript وReact 19 وExpress 4 وMongoDB Atlas وZod.\n• **ETA:** منصة أكاديمية متعددة المستأجرين، بناها بمفرده باستخدام Next.js 15 وExpress وMongoDB Atlas.\n• **مرشد متطوع:** يشارك في إدارة مجتمع للمنح الدراسية يضم أكثر من 10,000 عضو.',
    currentFocus: '**ما يقوم صابر ببنائه وتعلمه بنشاط في الوقت الحالي:**',
    education: (latest) =>
      latest
        ? `**الخلفية الأكاديمية:**\nطالب جامعي يدرس **${latest.degree}** في **${latest.institution}** (${latest.period}).\nمتخصص في أساسيات علوم الحاسوب، وهندسة البرمجيات، وأنظمة الويب.`
        : 'تفاصيل التعليم متاحة في قسم التعليم.',
    certifications: (count) =>
      `**الشهادات:**\nلدى صابر **${count} شهادات دورات**. أهمها دورة تطوير الويب الكاملة من Programming Hero، والبقية في HTML وCSS وGit وVS Code وGoogle Sheets.`,
    resume:
      '**السيرة الذاتية والمؤهلات:**\nيمكنك مراجعة أحدث سيرة ذاتية هندسية لصابر فوراً عبر الروابط المتاحة أدناه:',
    llmsTxt:
      '**الملف البرمجي المخصص للذكاء الاصطناعي (/llms.txt):**\n\n' +
      'نشر صابر ملف `/llms.txt` رسمي في جذر موقعه وفقاً للمواصفات القياسية لقراءة الأنظمة الذكية.\n' +
      'يحتوي الملف على ملخص منظم بتنسيق Markdown يشرح خلفيته التقنية، ومعماريات مشاريعه، وحزمة التقنيات، وروابط التواصل المباشرة المخصصة لنماذج الذكاء الاصطناعي ومساعدي البرمجة وأدوات الفحص الآلي.',
    github:
      '**GitHub:**\nالشيفرة المصدرية لمشاريع هذا الموقع عامة. اطلع على قسم الإحصائيات أو افتح الملف الشخصي:',
    guide:
      '**دليل الموقع:**\n\nتشرح صفحة /guide كيف نُظم الموقع: المشاريع والمهارات والتعليم ووسائل التواصل واختصارات لوحة المفاتيح والأسئلة الشائعة.',
    availability: (text) =>
      `**التفرغ وفرص العمل:**\n${text}\nمتاح فوراً للانضمام إلى فرص العمل بدوام كامل، أو العمل عن بُعد، أو فترات التدريب العملي، أو المشاريع الحرة.`,
    unknown:
      'يمكنني مساعدتك في استكشاف مشاريع صابر في MERN Stack (مثل Report BD و ETA)، والمهارات التقنية، وهندسة النظم، والشهادات المعتمدة، أو خيارات التواصل المباشر. ماذا تحب أن نستكشف الآن؟',
    errorFallback:
      'واجهت مشكلة بسيطة في إعداد هذه الاستجابة. يرجى المحاولة مرة أخرى، أو استخدام الإجراءات السريعة أدناه لتصفح المشاريع والمهارات وتفاصيل التواصل.',
    contextualBackend: (title, tech, arch) =>
      `**البنية الهندسية للواجهة الخلفية لـ ${title}:**\n**حزمة التقنيات الأساسية:** ${tech}${arch}`,
    headlines: {
      mern: 'إليك مشاريع MERN Stack الرئيسية لصابر:',
      security:
        'إليك المشاريع التي طبق فيها صابر أمان انعدام الثقة (Zero-Trust)، وتطهير سجلات التدقيق، وقفل التزامن التفاؤلي:',
      default: 'إليك أبرز المشاريع المميزة لصابر:',
      notFound:
        'لم أتمكن من العثور على بيانات مشاريع تطابق هذا الطلب حالياً. يمكنك فتح قسم المشاريع لتصفح جميع الأعمال المتاحة.',
    },
  },

  bn: {
    greeting: (name) =>
      `**আসসালামু আলাইকুম! আমি সাব্বিরের পোর্টফোলিও গাইড।**\n${name}-এর প্রজেক্ট, দক্ষতা ও যোগাযোগ নিয়ে আমার কাছে আগে থেকে তৈরি উত্তর আছে।\n\nকোন বিষয়টি দিয়ে আপনি শুরু করতে চান?`,
    thanks:
      'আপনাকে সাহায্য করতে পেরে আনন্দিত! যেকোনো প্রজেক্ট, সিস্টেম ডিজাইন, কোড স্যাম্পল বা যোগাযোগের তথ্যের জন্য নির্দ্বিধায় আমাকে জিজ্ঞাসা করতে পারেন।',
    reportBd:
      '**Report BD (BPS Report)** হলো সাব্বিরের ফ্ল্যাগশিপ MERN স্ট্যাক অ্যাপ্লিকেশন — একটি মাল্টি-টেন্যান্ট প্রাতিষ্ঠানিক রিপোর্টিং ও মেন্টরশিপ প্ল্যাটফর্ম, যা TypeScript, React 19, Express 4 এবং MongoDB Atlas দিয়ে তৈরি।\n\n' +
      '• **আর্কিটেকচার:** npm workspaces দিয়ে গঠিত মোনোরিপো, যা শেয়ার্ড ভ্যালিডেশন স্কিমা প্যাকেজ (`@reportbd/shared`), Express REST API এবং Vite React 19 SPA-কে পৃথক ও সুসংগঠিত রাখে।\n' +
      '• **ডাটা ইন্টিগ্রিটি ও কনকারেন্সি:** অপটিমিস্টিক রিভিশন লকিংয়ের (Optimistic Revision Locking) মাধ্যমে কনকারেন্ট ডেটা ওভাররাইট রোধ (`HTTP 409 Conflict`) এবং পরিবর্তনশীল মাসের জন্য ডিটারমিনিস্টিক ফর্মুলা ইঞ্জিন।\n' +
      '• **জিরো-ট্রাস্ট সিকিউরিটি:** Firebase Admin টোকেন ভ্যালিডেশন, মাল্টি-টেন্যান্ট RBAC (৪টি রোল ও ৭টি টায়ার) এবং সার্ভার-সাইড অডিট লগ স্যানিটাইজেশন।\n' +
      '• **প্রোডাকশন ফিচার:** ত্রিভাষিক i18n সাপোর্ট (বাংলা, ইংরেজি, আরবি RTL) এবং অফিসিয়াল ডুয়েল-স্বাক্ষর সম্বলিত A4 প্রিন্ট লেআউট।',
    eta: '**Exploratory Training Academy (ETA)** একটি Turborepo মনোরিপোতে তৈরি মাল্টি-টেন্যান্ট একাডেমিক প্ল্যাটফর্ম।\n\n• **পাঠদান:** কারিকুলাম পরিকল্পনা, উপস্থিতি ও ওয়েটেড GPA গ্রেডবুক।\n• **পরীক্ষা:** সময় ও নম্বর গণনা ব্রাউজারে নয়, সার্ভারে হয়।\n• **Ask ETA:** কোর্সের বিষয়বস্তু থেকে উত্তর দেয় এমন স্টাডি অ্যাসিস্ট্যান্ট (OpenAI দিয়ে RAG)।\n• **স্ট্যাক:** TypeScript, Next.js 15, React 19, Express, MongoDB Atlas ও Firebase Auth। ইংরেজি ও আরবি (RTL)।',
    whyHire:
      '**কেন আপনার ইঞ্জিনিয়ারিং টিমে মোঃ সাব্বির হোসেনকে বিবেচনা করবেন?**\n\n১. **তিনি প্রজেক্ট শেষ করেন।** এই সাইটের ৮টি প্রজেক্টেরই লাইভ ডেমো ও পাবলিক সোর্স কোড আছে।\n২. **কঠিন সমস্যা নিয়ে কাজ করেছেন।** Report BD-তে রিভিশন কাউন্টার আছে, তাই দুজন একে অন্যের পরিবর্তন মুছে ফেলতে পারে না (`HTTP 409 Conflict`)।\n৩. **কোড টেস্ট করেন।** Report BD-তে ১৪৮টি অটোমেটেড টেস্ট আছে।\n৪. **তিন ভাষায় কাজ করেন।** Report BD বাংলা, ইংরেজি ও আরবিতে চলে।\n৫. **অন্যদের সাহায্য করেন।** ২০২৬ সালে স্বেচ্ছায় প্রায় ৩৫০ জন স্কলারশিপ আবেদনকারীকে গাইড করেছেন।\n\nতিনি একজন জুনিয়র ডেভেলপার এবং এখনও কম্পিউটার সায়েন্সে স্নাতক পড়ছেন।',
    architecture:
      '**সাব্বিরের সিস্টেম আর্কিটেকচার স্ট্যান্ডার্ডসমূহ:**\n\n' +
      '• **মোনোরিপো সেপারেশন:** প্যাকেজসমূহ শেয়ার্ড ডোমেন লজিক (`@reportbd/shared`), Express REST API এবং ক্লায়েন্ট SPA-তে স্পষ্টভাবে বিন্যস্ত।\n' +
      '• **কন্ট্রাক্ট-ফার্স্ট ভ্যালিডেশন:** ক্লায়েন্ট-সাইড ফর্ম এবং সার্ভার-সাইড এন্ডপয়েন্ট একই Zod স্কিমা দিয়ে ভ্যালিডেট হয়, ফলে লজিকের কোনো অমিল থাকে না।\n' +
      '• **অপটিমিস্টিক কনকারেন্সি কন্ট্রোল:** সংবেদনশীল রেকর্ডে রিভিশন কাউন্টার ব্যবহার করে ডেটা হারানোর বদলে তাৎক্ষণিক `HTTP 409 Conflict` রেসপন্স নিশ্চিত করা হয়েছে।\n' +
      '• **ডিফেন্সিভ সিকিউরিটি ও RBAC:** মাল্টি-টেন্যান্ট রোল টায়ার, জিরো-ট্রাস্ট টোকেন ডিকোডিং এবং ডাটাবেজে প্রবেশের পূর্বে অডিট লগের রিকার্সিভ স্যানিটাইজেশন।\n' +
      '• **পারফরম্যান্স ও এক্সেসিবিলিটি:** মোবাইল-ফার্স্ট রেসপনসিভ লেআউট, ডায়নামিক টাইপোগ্রাফি স্কেলিং (1.0x–1.30x), ত্রিভাষিক LTR/RTL সাপোর্ট এবং পরিচ্ছন্ন A4 প্রিন্ট ফরম্যাটিং।',
    typescript:
      '**TypeScript ও স্কিমা ভ্যালিডেশন:**\n\n' +
      'প্রোডাকশনে এন্ড-টু-এন্ড টাইপ সেফটি বজায় রাখতে সাব্বির TypeScript এবং Zod ব্যবহার করেন:\n' +
      '• **Report BD** প্রজেক্টে ডেটা স্কিমা, গাণিতিক হিসাবের সূত্র এবং ভ্যালিডেশন রুলস একটি শেয়ার্ড প্যাকেজে (`@reportbd/shared`) কেন্দ্রীয়ভাবে সংরক্ষিত।\n' +
      '• Vite React 19 ফ্রন্টএন্ড এবং Node.js/Express API উভয়ই এই চুক্তিগুলো সরাসরি ব্যবহার করে, ফলে রানটাইমে কোনো অমিল হয় না।\n' +
      '• MongoDB Atlas-এ ডেটা যাওয়ার আগেই Zod স্কিমা ভ্যালিডেশন সমস্ত মিউটেটিং এন্ডপয়েন্টকে অবৈধ পেলোড থেকে সুরক্ষিত রাখে।',
    skills:
      '**টেকনিক্যাল স্ট্যাক ও দক্ষতাসমূহ:**\n• **ফ্রন্টএন্ড:** React 19, JavaScript (ES6+), TypeScript, Tailwind CSS v4, TanStack Query, Framer Motion।\n• **ব্যাকএন্ড ও ডাটাবেজ:** Node.js, Express.js, MongoDB Atlas, REST APIs, Firebase Auth, JWT, Zod Validation।\n• **টুলস:** Git, GitHub, Vite, Vercel, Docker basics।',
    contact:
      '**সাব্বিরের সাথে যোগাযোগ করুন:**\n' +
      'তিনি বর্তমানে জুনিয়র MERN স্ট্যাক ডেভেলপার, ফুল-স্ট্যাক, ব্যাকএন্ড বা ফ্রন্টএন্ড রোল, ইন্টার্নশিপ এবং ফ্রিল্যান্স প্রজেক্টের জন্য উন্মুক্ত।\n' +
      'সরাসরি হোয়াটসঅ্যাপ বা ইমেইলের মাধ্যমে যোগাযোগ করতে পারেন!',
    experience:
      '**অভিজ্ঞতা:**\n\n• **Report BD:** TypeScript, React 19, Express 4, MongoDB Atlas ও Zod দিয়ে একা তৈরি মাল্টি-টেন্যান্ট রিপোর্টিং ও মেন্টরশিপ প্ল্যাটফর্ম।\n• **ETA:** Next.js 15, Express ও MongoDB Atlas দিয়ে একা তৈরি মাল্টি-টেন্যান্ট একাডেমিক প্ল্যাটফর্ম।\n• **স্বেচ্ছাসেবী মেন্টর:** ১০,০০০+ সদস্যের একটি স্কলারশিপ কমিউনিটি পরিচালনায় সাহায্য করেন।',
    currentFocus: '**সাব্বির বর্তমানে যা সক্রিয়ভাবে তৈরি ও শিখছেন:**',
    education: (latest) =>
      latest
        ? `**শিক্ষাগত ভিত্তি:**\nবর্তমানে **${latest.institution}**-এ **${latest.degree}** নিয়ে পড়াশোনা করছেন (${latest.period})।\nকম্পিউটার সায়েন্স ফান্ডামেন্টালস, সফটওয়্যার ইঞ্জিনিয়ারিং এবং আধুনিক ওয়েব সিস্টেমের ওপর অধ্যয়নরত।`
        : 'শিক্ষা সংক্রান্ত বিস্তারিত তথ্য শিক্ষা সেকশনে রয়েছে।',
    certifications: (count) =>
      `**সার্টিফিকেট:**\nসাব্বিরের **${count}টি কোর্স সার্টিফিকেট** আছে। প্রধানটি প্রোগ্রামিং হিরোর Complete Web Development Course। বাকিগুলো HTML ও CSS, Git, VS Code ও Google Sheets বিষয়ে।`,
    resume:
      '**সিভি ও ক্রেডেনশিয়াল:**\nনিচের লিংকগুলো থেকে সরাসরি সাব্বিরের সর্বশেষ সফটওয়্যার ইঞ্জিনিয়ারিং সিভি দেখতে পারেন:',
    llmsTxt:
      '**মেশিন-রিডেবল এআই প্রোফাইল (/llms.txt):**\n\n' +
      'মেশিন-রিডেবল স্ট্যান্ডার্ড অনুযায়ী সাব্বির তার পোর্টফোলিওর রুটে একটি অফিসিয়াল `/llms.txt` ফাইল যুক্ত করেছেন।\n' +
      'এতে এআই মডেল, কোডিং অ্যাসিস্ট্যান্ট এবং ওয়েব ক্রলারদের জন্য তার টেকনিক্যাল ব্যাকগ্রাউন্ড, প্রজেক্ট আর্কিটেকচার, টেক স্ট্যাক ও কন্টাক্ট লিংকের স্ট্রাকচার্ড সামারি রয়েছে।',
    github:
      '**গিটহাব:**\nএই সাইটের প্রজেক্টগুলোর সোর্স কোড পাবলিক। পরিসংখ্যান সেকশন দেখুন বা প্রোফাইল খুলুন:',
    guide:
      '**পোর্টফোলিও গাইড:**\n\n/guide পেজে সাইটটি কীভাবে সাজানো তা বলা আছে: প্রজেক্ট, দক্ষতা, শিক্ষা, যোগাযোগ, কিবোর্ড শর্টকাট ও সাধারণ প্রশ্ন।',
    availability: (text) =>
      `**কাজের জন্য প্রস্তুতি:**\n${text}\nফুল-টাইম, রিমোট, ইন্টার্নশিপ বা ফ্রিল্যান্স কাজের সুযোগে যুক্ত হওয়ার জন্য অবিলম্বে প্রস্তুত।`,
    unknown:
      'আমি আপনাকে সাব্বিরের MERN প্রজেক্টসমূহ (যেমন Report BD ও ETA), টেকনিক্যাল দক্ষতা, সিস্টেম আর্কিটেকচার, সার্টিফিকেশন অথবা যোগাযোগের উপায়গুলো জানাতে পারি। আপনি কী বিষয়ে জানতে চান?',
    errorFallback:
      'এই উত্তরটি প্রস্তুত করতে একটি সাময়িক ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন, অথবা প্রজেক্ট, দক্ষতা ও যোগাযোগের তথ্য দেখতে নিচের কুইক অ্যাকশনগুলো ব্যবহার করুন।',
    contextualBackend: (title, tech, arch) =>
      `**${title}-এর ব্যাকএন্ড আর্কিটেকচার:**\n**মূল টেক স্ট্যাক:** ${tech}${arch}`,
    headlines: {
      mern: 'এখানে সাব্বিরের ফ্ল্যাগশিপ MERN স্ট্যাক অ্যাপ্লিকেশনসমূহ দেওয়া হলো:',
      security:
        'এখানে এমন কিছু প্রজেক্ট রয়েছে যেখানে সাব্বির জিরো-ট্রাস্ট অথেন্টিকেশন, অডিট লগ স্যানিটাইজেশন এবং অপটিমিস্টিক কনকারেন্সি লকিং প্রয়োগ করেছেন:',
      default: 'এখানে সাব্বিরের প্রধান প্রজেক্টগুলো:',
      notFound:
        'এই অনুরোধের সাথে মিল পাওয়া কোনো প্রজেক্ট ডাটা পাওয়া যায়নি। সকল কাজ দেখতে প্রজেক্ট সেকশনটি ওপেন করতে পারেন।',
    },
  },
};

export const AI_ACTION_LABELS = {
  en: {
    caseStudy: 'Case Study',
    liveDemo: 'Live Demo',
    githubCode: 'GitHub Code',
    openProjects: 'Open Projects Section',
    openSkills: 'Open Skills Section',
    openContact: 'Open Contact Form',
    openAbout: 'Open About Section',
    openEducation: 'Open Education Section',
    educationTimeline: 'Education Timeline',
    openCerts: 'Open Certifications Section',
    viewAllCerts: 'View All Certifications',
    openFocus: 'Open Current Focus',
    openGithubStats: 'Open GitHub Stats',
    openGithubProfile: 'Open GitHub Profile',
    openFullGuide: 'Open Full Guide',
    openLlmsTxt: 'Open /llms.txt',
    viewResume: 'View Resume',
    downloadResume: 'Download Resume',
    resumePdf: 'Open Resume (PDF)',
    resumeDrive: 'Open Resume (Drive)',
    openLinkedIn: 'Open LinkedIn',
    chatWhatsApp: 'Chat on WhatsApp',
    copyEmail: 'Copy Email',
    whyHirePrompt: 'Why Hire Sabbir?',
    contactPrompt: 'Contact Sabbir',
    reportBdPrompt: 'Report BD (Flagship)',
    topProjectsPrompt: 'Top Projects',
    skillsPrompt: 'Tech Stack',
    exploreReportBd: 'Explore Report BD',
    viewReportBd: 'View Report BD',
    reportBdDeepDive: 'Report BD Deep Dive',
    seeSkillsReportBd: 'See Skills in Report BD',
    viewLatestProject: 'View Latest Project',
  },
  ar: {
    caseStudy: 'دراسة الحالة',
    liveDemo: 'معاينة حية',
    githubCode: 'كود GitHub',
    openProjects: 'فتح قسم المشاريع',
    openSkills: 'فتح قسم المهارات',
    openContact: 'فتح نموذج التواصل',
    openAbout: 'فتح قسم من أنا',
    openEducation: 'فتح قسم التعليم',
    educationTimeline: 'الخط الزمني للتعليم',
    openCerts: 'فتح قسم الشهادات',
    viewAllCerts: 'عرض جميع الشهادات',
    openFocus: 'فتح التركيز الحالي',
    openGithubStats: 'إحصائيات GitHub',
    openGithubProfile: 'ملف GitHub',
    openFullGuide: 'دليل البورتفوليو الكامل',
    openLlmsTxt: 'فتح /llms.txt',
    viewResume: 'عرض السيرة الذاتية',
    downloadResume: 'تحميل السيرة الذاتية',
    resumePdf: 'السيرة الذاتية (PDF)',
    resumeDrive: 'السيرة الذاتية (Drive)',
    openLinkedIn: 'فتح LinkedIn',
    chatWhatsApp: 'محادثة عبر WhatsApp',
    copyEmail: 'نسخ البريد الإلكتروني',
    whyHirePrompt: 'لماذا نوظف صابر؟',
    contactPrompt: 'تواصل مع صابر',
    reportBdPrompt: 'Report BD (المشروع الرئيسي)',
    topProjectsPrompt: 'أبرز المشاريع',
    skillsPrompt: 'حزمة التقنيات',
    exploreReportBd: 'استكشف Report BD',
    viewReportBd: 'عرض Report BD',
    reportBdDeepDive: 'تفاصيل Report BD',
    seeSkillsReportBd: 'مهارات Report BD',
    viewLatestProject: 'عرض أحدث مشروع',
  },
  bn: {
    caseStudy: 'কেস স্টাডি',
    liveDemo: 'লাইভ ডেমো',
    githubCode: 'গিটহাব কোড',
    openProjects: 'প্রজেক্ট সেকশন',
    openSkills: 'দক্ষতা সেকশন',
    openContact: 'যোগাযোগ ফরম',
    openAbout: 'পরিচিতি সেকশন',
    openEducation: 'শিক্ষা সেকশন',
    educationTimeline: 'শিক্ষাগত টাইমলাইন',
    openCerts: 'সার্টিফিকেশন সেকশন',
    viewAllCerts: 'সকল সার্টিফিকেশন',
    openFocus: 'বর্তমান ফোকাস',
    openGithubStats: 'গিটহাব পরিসংখ্যান',
    openGithubProfile: 'গিটহাব প্রোফাইল',
    openFullGuide: 'সম্পূর্ণ পোর্টফোলিও গাইড',
    openLlmsTxt: 'ওপেন /llms.txt',
    viewResume: 'সিভি দেখুন',
    downloadResume: 'সিভি ডাউনলোড',
    resumePdf: 'সিভি (PDF)',
    resumeDrive: 'সিভি (Drive)',
    openLinkedIn: 'লিঙ্কডইন',
    chatWhatsApp: 'হোয়াটসঅ্যাপে চ্যাট',
    copyEmail: 'ইমেইল কপি করুন',
    whyHirePrompt: 'কেন সাব্বিরকে নিয়োগ করবেন?',
    contactPrompt: 'সাব্বিরের সাথে যোগাযোগ',
    reportBdPrompt: 'Report BD (ফ্ল্যাগশিপ)',
    topProjectsPrompt: 'শীর্ষ প্রজেক্টসমূহ',
    skillsPrompt: 'টেক স্ট্যাক',
    exploreReportBd: 'Report BD এক্সপ্লোর করুন',
    viewReportBd: 'Report BD দেখুন',
    reportBdDeepDive: 'Report BD বিশ্লেষণ',
    seeSkillsReportBd: 'Report BD-তে ব্যবহৃত দক্ষতা',
    viewLatestProject: 'সর্বশেষ প্রজেক্ট দেখুন',
  },
};

export const AI_FOLLOW_UPS = {
  en: {
    projects: [
      'Tell me about Report BD',
      'Tell me about ETA (LMS)',
      'What architecture do you use?',
      'Show GitHub code',
    ],
    skills: ['Show MERN stack projects', 'Do you use TypeScript and Zod?', 'Why hire Sabbir?'],
    default: [
      'Tell me about Report BD',
      'Why should we hire Sabbir?',
      'Show MERN skills',
      'How can I contact Sabbir on WhatsApp?',
    ],
    reportBd: [
      'What backend tech is used in Report BD?',
      'Tell me about ETA (LMS)',
      'Why should we hire Sabbir?',
      'How can I contact Sabbir on WhatsApp?',
    ],
    eta: [
      'Tell me about Report BD',
      'Show MERN stack skills',
      'Why should we hire Sabbir?',
      'How can I contact Sabbir?',
    ],
    whyHire: [
      'Tell me about Report BD',
      'What architecture do you use?',
      'How can I contact Sabbir on WhatsApp?',
      'Show certifications',
    ],
    architecture: [
      'Tell me about Report BD',
      'Do you use TypeScript and Zod?',
      'Why should we hire Sabbir?',
    ],
    typescript: ['What architecture do you use?', 'Tell me about ETA (LMS)', 'Why hire Sabbir?'],
    experience: [
      'Tell me about Report BD',
      'Why should we hire Sabbir?',
      'How can I contact Sabbir on WhatsApp?',
    ],
    currentFocus: ['Show projects', 'Show skills', 'How can I contact Sabbir?'],
    education: ['Show certifications', 'Show current focus', 'Contact Sabbir'],
    certifications: ['Show skills', 'Tell me about Report BD', 'How to contact Sabbir'],
    resume: ['Why should we hire Sabbir?', 'Show best projects', 'Contact Sabbir'],
    llmsTxt: ['Tell me about Report BD', 'Show skills', 'How can I contact Sabbir?'],
    github: ['Tell me about Report BD', 'Which stack is strongest?', 'How can I contact Sabbir?'],
    guide: [
      'Tell me about Report BD',
      'Why should we hire Sabbir?',
      'How can I contact Sabbir on WhatsApp?',
    ],
    backend: ['Tell me about ETA (LMS)', 'What about security?', 'How can I contact Sabbir?'],
    availability: [
      'How can I contact Sabbir on WhatsApp?',
      'Why should we hire Sabbir?',
      'Show best projects',
    ],
  },
  ar: {
    projects: [
      'أخبرني عن Report BD',
      'أخبرني عن ETA (LMS)',
      'ما هي البنية الهندسية المستخدمة؟',
      'عرض كود GitHub',
    ],
    skills: ['عرض مشاريع MERN Stack', 'هل تستخدم TypeScript و Zod؟', 'لماذا نوظف صابر؟'],
    default: [
      'أخبرني عن Report BD',
      'لماذا نوظف صابر؟',
      'عرض مهارات MERN',
      'كيف أتواصل مع صابر عبر WhatsApp؟',
    ],
    reportBd: [
      'ما هي تقنيات الواجهة الخلفية في Report BD؟',
      'أخبرني عن ETA (LMS)',
      'لماذا نوظف صابر؟',
      'كيف أتواصل مع صابر عبر WhatsApp؟',
    ],
    eta: [
      'أخبرني عن Report BD',
      'عرض مهارات MERN Stack',
      'لماذا نوظف صابر؟',
      'كيف أتواصل مع صابر؟',
    ],
    whyHire: [
      'أخبرني عن Report BD',
      'ما هي البنية الهندسية المستخدمة؟',
      'كيف أتواصل مع صابر عبر WhatsApp؟',
      'عرض الشهادات المعتمدة',
    ],
    architecture: ['أخبرني عن Report BD', 'هل تستخدم TypeScript و Zod؟', 'لماذا نوظف صابر؟'],
    typescript: ['ما هي البنية الهندسية المستخدمة؟', 'أخبرني عن ETA (LMS)', 'لماذا نوظف صابر؟'],
    experience: ['أخبرني عن Report BD', 'لماذا نوظف صابر؟', 'كيف أتواصل مع صابر عبر WhatsApp؟'],
    currentFocus: ['عرض المشاريع', 'عرض المهارات', 'كيف أتواصل مع صابر؟'],
    education: ['عرض الشهادات', 'عرض التركيز الحالي', 'تواصل مع صابر'],
    certifications: ['عرض المهارات', 'أخبرني عن Report BD', 'كيفية التواصل مع صابر'],
    resume: ['لماذا نوظف صابر؟', 'عرض أفضل المشاريع', 'تواصل مع صابر'],
    llmsTxt: ['أخبرني عن Report BD', 'عرض المهارات', 'كيف أتواصل مع صابر؟'],
    github: ['أخبرني عن Report BD', 'ما هي أقوى تقنياتك؟', 'كيف أتواصل مع صابر؟'],
    guide: ['أخبرني عن Report BD', 'لماذا نوظف صابر؟', 'كيف أتواصل مع صابر عبر WhatsApp؟'],
    backend: ['أخبرني عن ETA (LMS)', 'ماذا عن الأمان والحماية؟', 'كيف أتواصل مع صابر؟'],
    availability: ['كيف أتواصل مع صابر عبر WhatsApp؟', 'لماذا نوظف صابر؟', 'عرض أفضل المشاريع'],
  },
  bn: {
    projects: [
      'Report BD সম্পর্কে বলুন',
      'ETA (LMS) সম্পর্কে বলুন',
      'কী ধরনের আর্কিটেকচার ব্যবহার করা হয়েছে?',
      'গিটহাব কোড দেখুন',
    ],
    skills: [
      'MERN স্ট্যাক প্রজেক্ট দেখুন',
      'TypeScript ও Zod কি ব্যবহার করেন?',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
    ],
    default: [
      'Report BD সম্পর্কে বলুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'MERN স্ট্যাক দক্ষতা দেখুন',
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
    ],
    reportBd: [
      'Report BD-র ব্যাকএন্ড প্রযুক্তি কী?',
      'ETA (LMS) সম্পর্কে বলুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
    ],
    eta: [
      'Report BD সম্পর্কে বলুন',
      'MERN স্ট্যাক দক্ষতা দেখুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'কীভাবে সাব্বিরের সাথে যোগাযোগ করব?',
    ],
    whyHire: [
      'Report BD সম্পর্কে বলুন',
      'কী ধরনের আর্কিটেকচার ব্যবহার করেন?',
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
      'সার্টিফিকেশন দেখুন',
    ],
    architecture: [
      'Report BD সম্পর্কে বলুন',
      'TypeScript ও Zod কি ব্যবহার করেন?',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
    ],
    typescript: [
      'কী ধরনের আর্কিটেকচার ব্যবহার করেন?',
      'ETA (LMS) সম্পর্কে বলুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
    ],
    experience: [
      'Report BD সম্পর্কে বলুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
    ],
    currentFocus: ['প্রজেক্ট দেখুন', 'দক্ষতা দেখুন', 'কীভাবে যোগাযোগ করবেন?'],
    education: ['সার্টিফিকেশন দেখুন', 'বর্তমান ফোকাস দেখুন', 'সাব্বিরের সাথে যোগাযোগ'],
    certifications: ['দক্ষতা দেখুন', 'Report BD সম্পর্কে বলুন', 'কীভাবে যোগাযোগ করবেন'],
    resume: ['কেন সাব্বিরকে নিয়োগ করবেন?', 'সেরা প্রজেক্টসমূহ দেখুন', 'সাব্বিরের সাথে যোগাযোগ'],
    llmsTxt: ['Report BD সম্পর্কে বলুন', 'দক্ষতা দেখুন', 'কীভাবে যোগাযোগ করবেন?'],
    github: ['Report BD সম্পর্কে বলুন', 'কোন স্ট্যাকে সবচেয়ে দক্ষ?', 'কীভাবে যোগাযোগ করবেন?'],
    guide: [
      'Report BD সম্পর্কে বলুন',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
    ],
    backend: ['ETA (LMS) সম্পর্কে বলুন', 'নিরাপত্তা ব্যবস্থা কেমন?', 'কীভাবে যোগাযোগ করবেন?'],
    availability: [
      'কীভাবে হোয়াটসঅ্যাপে যোগাযোগ করবেন?',
      'কেন সাব্বিরকে নিয়োগ করবেন?',
      'সেরা প্রজেক্টসমূহ দেখুন',
    ],
  },
};

export function getSafeLanguage(lang) {
  if (lang === 'ar' || lang === 'bn' || lang === 'en') {
    return lang;
  }
  return 'en';
}

export function getTemplate(lang) {
  const safeLang = getSafeLanguage(lang);
  return AI_RESPONSE_TEMPLATES[safeLang] || AI_RESPONSE_TEMPLATES.en;
}

export function getActionLabels(lang) {
  const safeLang = getSafeLanguage(lang);
  return AI_ACTION_LABELS[safeLang] || AI_ACTION_LABELS.en;
}

export function getFollowUps(category, lang) {
  const safeLang = getSafeLanguage(lang);
  const langFollowUps = AI_FOLLOW_UPS[safeLang] || AI_FOLLOW_UPS.en;
  return langFollowUps[category] || langFollowUps.default || AI_FOLLOW_UPS.en.default;
}

export function getCardBadge(isFlagship, isFeatured, fallbackCategory, lang) {
  const safeLang = getSafeLanguage(lang);
  if (safeLang === 'ar') {
    return isFlagship ? 'تطبيق MERN الرئيسي' : isFeatured ? 'مميز' : fallbackCategory;
  }
  if (safeLang === 'bn') {
    return isFlagship ? 'ফ্ল্যাগশিপ MERN' : isFeatured ? 'সেরা নির্বাচিত' : fallbackCategory;
  }
  return isFlagship ? 'Flagship MERN' : isFeatured ? 'Top Featured' : fallbackCategory;
}
