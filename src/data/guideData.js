import {
  FaCompass,
  FaRoute,
  FaCode,
  FaLaptopCode,
  FaBriefcase,
  FaGraduationCap,
  FaUserTie,
  FaWhatsapp,
} from 'react-icons/fa';
import { portfolioData } from './index';

export const getGuideSteps = () => {
  const { personalInfo, projects, skills, education, certifications } = portfolioData;

  const topProjects = projects.slice(0, 3);
  const coreSkills = skills.slice(0, 4);
  const primaryDegree = education[0];

  return [
    // Step 0: Welcome
    {
      id: 'welcome',
      stepNumber: 1,
      badge: 'Welcome',
      title: 'Welcome to My Portfolio',
      subtitle: `${personalInfo.title} • Full-Stack JavaScript`,
      icon: FaCompass,
      description: 'A short tour of my projects, skills, education and contact details.',
      intentShortcuts: [
        {
          label: 'Recruiter Fast-Track',
          badge: '2 Min',
          stepIndex: 6,
          icon: FaUserTie,
          color: 'emerald',
        },
        {
          label: 'Explore Architecture',
          badge: 'Case Studies',
          stepIndex: 2,
          icon: FaCode,
          color: 'indigo',
        },
        {
          label: 'View Credentials',
          badge: 'B.Sc & Certs',
          stepIndex: 5,
          icon: FaGraduationCap,
          color: 'cyan',
        },
      ],
      primaryAction: {
        label: 'Start Guided Tour',
        type: 'next',
      },
      secondaryAction: {
        label: 'Skip Tour',
        type: 'close',
      },
    },

    // Step 1: Navigation Architecture
    {
      id: 'navigation',
      stepNumber: 2,
      badge: 'Architecture',
      title: 'Navigating the Portfolio',
      subtitle: 'One homepage, plus detail pages',
      icon: FaRoute,
      description: 'The homepage gives an overview. These pages go into more detail.',
      highlights: [
        {
          route: '/#projects',
          label: 'Featured Projects Grid',
          desc: 'The three main projects.',
        },
        {
          route: '/recruiter',
          label: 'Recruiter summary',
          desc: 'One-page summary with CV download.',
        },
        {
          route: '/experience',
          label: 'Experience',
          desc: 'Projects and volunteer mentoring, by date.',
        },
        {
          route: '/education & /certifications',
          label: 'Academic & Training Pages',
          desc: 'Degree details and links to each certificate.',
        },
      ],
      primaryAction: {
        label: 'Next: Featured Projects',
        type: 'next',
      },
      destinationLink: {
        to: '/projects',
        label: 'Browse All Projects Catalog',
      },
    },

    // Step 2: Featured Projects
    {
      id: 'projects',
      stepNumber: 3,
      badge: 'Case Studies',
      title: 'Main projects',
      subtitle: 'Report BD, ETA and Life OS',
      icon: FaCode,
      description: 'Each one has a live demo, source code and a case study.',
      items: topProjects.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        role: p.role,
        overview: p.overview,
        technologies: p.technologies?.slice(0, 4).map((t) => t.name) || [],
        link: `/projects/${p.id}`,
      })),
      primaryAction: {
        label: 'Next: Technical Skills',
        type: 'next',
      },
      destinationLink: {
        to: '/projects/report-bd',
        label: 'Read about Report BD',
      },
    },

    // Step 3: Technical Skills
    {
      id: 'skills',
      stepNumber: 4,
      badge: 'Tech Stack',
      title: 'Skills',
      subtitle: 'Linked to the projects that use them',
      icon: FaLaptopCode,
      description: 'Pick a skill on the homepage to see which projects use it.',
      skillCategories: coreSkills.map((cat) => ({
        category: cat.category,
        count: cat.items.length,
        items: cat.items.slice(0, 5).map((i) => i.name),
      })),
      primaryAction: {
        label: 'Next: Experience & Mentorship',
        type: 'next',
      },
      destinationLink: {
        to: '/#skills',
        label: 'See skills',
      },
    },

    // Step 4: Experience & Leadership
    {
      id: 'experience',
      stepNumber: 5,
      badge: 'Timeline',
      title: 'Experience',
      subtitle: 'Projects and volunteer mentoring',
      icon: FaBriefcase,
      description: 'I build web apps and help run a scholarship community.',
      highlights: [
        {
          title: 'Full-stack projects',
          desc: 'REST APIs, React interfaces and MongoDB databases.',
        },
        {
          title: 'Volunteer mentoring',
          desc: 'Admin & mentor in a scholarship community of 8,000+ members. I guided about 350 applicants in 2026. Across the community, 51 were selected and 15 received visas.',
        },
      ],
      primaryAction: {
        label: 'Next: Academic Qualifications',
        type: 'next',
      },
      destinationLink: {
        to: '/experience',
        label: 'View timeline',
      },
    },

    // Step 5: Education & Certifications
    {
      id: 'education-certifications',
      stepNumber: 6,
      badge: 'Qualifications',
      title: 'Education and certificates',
      subtitle: 'Computer Science degree and course certificates',
      icon: FaGraduationCap,
      description:
        'I am studying at the Islamic University of Madinah and have finished several online courses.',
      highlights: [
        {
          title: primaryDegree?.degree || 'Bachelor of Science in Computer Science',
          institution: primaryDegree?.institution || 'Islamic University of Madinah',
          status: 'In Progress · Undergraduate Degree',
        },
        {
          title: 'Course certificates',
          institution: `${certifications.length} certificates, mainly Programming Hero and Udemy`,
          status: 'Public link for each',
        },
      ],
      primaryAction: {
        label: 'Next: Recruiter Fast-Track',
        type: 'next',
      },
      destinationLink: {
        to: '/certifications',
        label: 'See certificates',
      },
    },

    // Step 6: Recruiter Quick Access
    {
      id: 'recruiter',
      stepNumber: 7,
      badge: 'Recruiter Portal',
      title: 'For recruiters',
      subtitle: 'The short version',
      icon: FaUserTie,
      description: 'One page with my projects, skills, CV and contact details.',
      highlights: [
        {
          title: 'Target Roles',
          desc: 'Junior MERN Stack Developer, Junior Full-Stack Developer, Frontend Engineer (React/TypeScript).',
        },
        {
          title: 'Direct Resume Download',
          desc: 'PDF download.',
        },
      ],
      primaryAction: {
        label: 'Next: Direct Contact',
        type: 'next',
      },
      destinationLink: {
        to: '/recruiter',
        label: 'Open Recruiter summary',
      },
    },

    // Step 7: Contact & Collaboration
    {
      id: 'contact',
      stepNumber: 8,
      badge: 'Connect',
      title: 'Contact',
      subtitle: 'Available for Full-Time Roles, Remote Positions & Relocation',
      icon: FaWhatsapp,
      description: 'Message me about a job, a project or a question.',
      directChannels: [
        {
          label: 'WhatsApp (Fastest Response)',
          handle: personalInfo.whatsapp,
          link: personalInfo.whatsappUrl,
          icon: FaWhatsapp,
        },
        {
          label: 'Direct Email',
          handle: personalInfo.email,
          link: `mailto:${personalInfo.email}`,
        },
      ],
      primaryAction: {
        label: 'Finish & Explore Portfolio',
        type: 'finish',
      },
      destinationLink: {
        to: '/#contact',
        label: 'Open Contact Form',
      },
    },
  ];
};
