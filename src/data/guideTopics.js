import { portfolioData } from './index';
import { resumeHref } from '../lib/links';

const { github, llmsTxtUrl } = portfolioData.personalInfo;

// Every answer the portfolio guide can give. The words live in the locales under
// `askGuide.topics`; `intents` are the intentMatcher keys that lead to a topic.
export const GUIDE_TOPICS = {
  projects: {
    intents: ['projects', 'ai', 'current_focus'],
    links: [{ to: '/projects', labelKey: 'site.seeAllProjects' }],
  },
  skills: {
    intents: ['skills', 'react', 'mern'],
    links: [{ to: '/experience#skills', labelKey: 'askGuide.links.skills' }],
  },
  hire: {
    intents: ['why_hire'],
    message: true,
    links: [{ to: '/recruiter', labelKey: 'site.forRecruiters' }],
  },
  experience: {
    intents: ['experience', 'about'],
    links: [{ to: '/experience', labelKey: 'site.fullExperience' }],
  },
  availability: {
    intents: ['availability'],
    message: true,
    links: [{ href: resumeHref, labelKey: 'site.downloadCv' }],
  },
  contact: {
    intents: ['contact', 'social_links'],
    message: true,
    copyEmail: true,
    links: [{ to: '/developer', labelKey: 'askGuide.links.contact' }],
  },
  architecture: {
    intents: ['architecture', 'typescript', 'security'],
    links: [{ to: '/projects/report-bd#architecture', labelKey: 'askGuide.links.architecture' }],
  },
  education: {
    intents: ['education'],
    links: [{ to: '/education', labelKey: 'navigation.education' }],
  },
  certificates: {
    intents: ['certifications'],
    links: [{ to: '/certifications', labelKey: 'site.certificates' }],
  },
  cv: {
    intents: ['resume'],
    links: [
      { href: resumeHref, labelKey: 'site.downloadCv' },
      { to: '/recruiter', labelKey: 'site.forRecruiters' },
    ],
  },
  code: {
    intents: ['github'],
    links: [{ href: github, labelKey: 'askGuide.links.github' }],
  },
  site: {
    intents: ['guide', 'llms_txt'],
    links: [
      { to: '/guide', labelKey: 'askGuide.links.site' },
      { href: llmsTxtUrl, labelKey: 'askGuide.links.llms' },
    ],
  },
  greeting: { intents: ['greeting'] },
  thanks: { intents: ['thanks'] },
};

export const START_TOPICS = ['projects', 'skills', 'hire', 'experience', 'availability', 'contact'];

// Order in which "More questions" offers topics that have not been opened yet.
export const NEXT_TOPICS = [...START_TOPICS, 'architecture', 'education', 'certificates', 'cv'];
