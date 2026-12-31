import { FaIcons, SiFirebase, SiReact, SiReactrouter, SiTailwindcss, SiVite } from '../icons';

export const gameHub = {
  id: 'online-game-library',
  title: 'GameHub',
  category: 'React + Firebase',
  overview:
    'GameHub is a shelf of mobile games. You can browse 22 games by type, compare their App Store rating, download size and requirements, and open each one in the official store. Built with React 19, Vite, Tailwind CSS and Firebase Authentication.',
  technologies: [
    { name: 'React 19', icon: SiReact },
    { name: 'Vite', icon: SiVite },
    { name: 'Tailwind CSS v4', icon: SiTailwindcss },
    { name: 'Firebase Auth', icon: SiFirebase },
    { name: 'React Router', icon: SiReactrouter },
    { name: 'React Icons', icon: FaIcons },
  ],
  architecture: [
    'The games live in a JSON file in the code, so browsing needs no database. A script refreshes ratings, sizes and requirements from the App Store.',
    'Saved games stay on the device, so the shelf works without an account.',
    'Firebase Authentication handles email and Google accounts. Only the profile pages need a login.',
    'The build writes an HTML file for each page, a sitemap and a real 404 page.',
    'Firebase Hosting sets the caching and security headers, including a Content-Security-Policy.',
  ],
  challenges: [
    'Search, filters and sorting had to work together, so their state is kept in the page address and any search can be shared.',
    'Account pages had to cover the whole life of an account: email confirmation, password reset, profile editing and deletion.',
    'Cover artwork for every game had to load fast, so each cover is stored locally in several sizes.',
  ],
  lessonsLearned: [
    'Deepened understanding of Firebase authentication flows with email/password and Google OAuth.',
    'A small, fixed catalogue does not need a database.',
    'Keeping search state in the address makes pages easy to share and to go back to.',
  ],
  futureImprovements: [
    'Add more games',
    'Sync the shelf between devices for people with an account',
  ],
  githubUrl: 'https://github.com/MSabbirHossen/Online-Game-Library',
  liveUrl: 'https://online-game-library.web.app/',
  featured: true,
  screenshots: ['/screenshots/themed/game-library-share.jpg'],
  images: {
    light: 'screenshots/themed/game-library-light',
    dark: 'screenshots/themed/game-library-dark',
  },
  status: 'Completed',
  year: '2026',
  role: 'Solo Developer',
  duration: '2 Weeks',
  teamSize: '1',
  client: 'Personal',
  difficulty: 'Advanced',
  featuredOrder: 8,
  keyFeatures: [
    'Search, filter and sort games, with an address you can share for every search',
    'App Store rating, download size and requirements for each game',
    'Save games to a shelf on your device, with no account needed',
    'Accounts with email or Google: email confirmation, password reset, profile editing and deletion',
    'Light and dark themes that follow the device setting',
    'Official cover artwork for every game',
  ],
  deployment: 'Firebase Hosting',
  performanceMetrics: {
    lighthousePerformance: '~90+',
    lighthouseAccessibility: '~95+',
    lighthouseBestPractices: '~92+',
    lighthouseSEO: '~90+',
  },
};
