import { portfolioData } from './index';

const { email, github, linkedin, facebook } = portfolioData.personalInfo;

// Every way to reach or follow Sabbir besides WhatsApp, which leads the page.
export const channels = [
  { name: 'Email', handle: email, href: `mailto:${email}`, canCopy: true },
  { name: 'LinkedIn', handle: 'in/sabb1rhossen', href: linkedin },
  { name: 'GitHub', handle: 'MSabbirHossen', href: github },
  { name: 'Telegram', handle: '@sabb1rhossen', href: 'https://t.me/sabb1rhossen' },
  { name: 'YouTube', handle: '@sabb1rhossen', href: 'https://youtube.com/@sabb1rhossen' },
  { name: 'Facebook', handle: 'sabb1rhossen', href: facebook },
  {
    name: 'Discord',
    handle: 'sabb1rhossen',
    href: 'https://discord.com/users/1330872545330860154',
  },
];
