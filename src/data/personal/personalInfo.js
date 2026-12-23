import { languages } from './languages';
import { values } from './values';
import { vision } from './vision';

const secondaryTitle = 'Full-Stack & Frontend Engineering';

export const personalInfo = {
  name: 'Md. Sabbir Hossen',
  title: 'Junior MERN Stack Developer',
  secondaryTitle,
  availability: ['Remote Roles', 'Internships', 'Junior Full-Stack Opportunities'],
  statusBadge: 'Available for new opportunities',
  brandName: 'Md. Sabbir Hossen',
  brandTagline: 'Junior MERN stack developer in Madinah.',
  mission:
    'Computer Science student at the Islamic University of Madinah who builds full-stack web apps with React, TypeScript, Node.js, Express and MongoDB.',
  tagline: 'Main projects: Report BD, ETA and Life OS.',
  location: 'Madinah, Saudi Arabia (Open to Remote & Relocation)',
  shortLocation: 'Madinah, Saudi Arabia',
  studyingAt: 'Islamic University of Madinah',
  email: 'mshossen724@gmail.com',
  whatsapp: '+8801773511874',
  whatsappUrl: 'https://wa.me/8801773511874',
  github: 'https://github.com/MSabbirHossen',
  linkedin: 'https://www.linkedin.com/in/sabb1rhossen/',
  facebook: 'https://web.facebook.com/sabb1rhossen/',
  resumeUrl: '/resume/Md_Sabbir_Hossen_Resume.pdf',
  llmsTxtUrl: '/llms.txt',
  llmsTxtFullUrl: 'https://msabbirhossen.github.io/llms.txt',
  website: 'https://msabbirhossen.github.io/',
  directContacts: [
    {
      name: 'WhatsApp',
      handle: '+8801773511874',
      subHandle: 'Direct Chat',
      category: 'Direct Chat',
      role: 'Instant Messaging & Voice',
      description:
        'Direct WhatsApp connection for quick project inquiries, instant messaging, and consultations.',
      link: 'https://wa.me/8801773511874',
      color: '#25D366',
      bgBadge: 'bg-[#25D366]/10 text-[#25D366] border-[#25D366]/25',
      actionLabel: 'Chat on WhatsApp',
    },
  ],
  hero: {
    focusTitle: 'Core Stack & Engineering Focus',
    focusItems: ['React 19', 'Node.js & Express', 'MongoDB Atlas', 'TypeScript', 'Tailwind CSS'],
  },
  highlights: [
    {
      metric: '8',
      numericValue: 8,
      title: 'Web apps deployed',
      desc: 'Report BD, ETA and Life OS are the main ones. The other five are smaller builds.',
      category: 'projects',
    },
    {
      metric: 'BS CS',
      title: 'Computer Science Degree',
      desc: 'In progress at the Islamic University of Madinah since 2023.',
      category: 'education',
    },
    {
      metric: '8,000+',
      numericValue: 8000,
      suffix: '+',
      title: 'Community Members',
      desc: 'I guided about 350 applicants in 2026, and 51 people from the community were selected.',
      category: 'community',
    },
    {
      metric: '5',
      numericValue: 5,
      title: 'Course certificates',
      desc: 'Web development, HTML and CSS, Git, VS Code and Google Sheets.',
      category: 'certifications',
    },
  ],
  languages,
  values,
  vision,
  journey:
    'I started with HTML and CSS, then moved into JavaScript and interactive front-end work as my curiosity about the web grew. That path led me into the MERN stack, where I now build full-stack applications with React, Node.js, Express.js, MongoDB, and Firebase. I am also learning AI integration, cybersecurity, OSINT and secure coding.',
};

export const directContacts = personalInfo.directContacts;
