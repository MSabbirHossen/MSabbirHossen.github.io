import { portfolioData } from './index';

const { github, linkedin } = portfolioData.personalInfo;

// Homepage sections and pages shown in the header.
export const HEADER_LINKS = [
  { section: 'projects', labelKey: 'site.work' },
  { section: 'background', labelKey: 'site.background' },
  { to: '/recruiter', labelKey: 'site.recruiters' },
];

// Every other page, listed in the menu.
export const MENU_LINKS = [
  { to: '/projects', labelKey: 'site.allProjects' },
  { to: '/experience', labelKey: 'site.experienceAndSkills' },
  { to: '/education', labelKey: 'navigation.education' },
  { to: '/certifications', labelKey: 'site.certificates' },
  { to: '/recruiter', labelKey: 'site.forRecruiters' },
  { to: '/developer', labelKey: 'navigation.developerHub' },
];

export const FOOTER_LINKS = [
  { href: github, label: 'GitHub' },
  { href: linkedin, label: 'LinkedIn' },
  { to: '/certifications', labelKey: 'site.certificates' },
];
