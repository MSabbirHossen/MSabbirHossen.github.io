// Homepage sections that now live elsewhere. Old links, the portfolio guide and
// saved bookmarks still use these ids.
const MOVED_SECTIONS = {
  about: '/#background',
  'current-focus': '/#background',
  'github-stats': '/#background',
  experience: '/experience',
  skills: '/experience#skills',
  education: '/education',
  certifications: '/certifications',
};

export function getMovedSectionPath(sectionId) {
  return MOVED_SECTIONS[sectionId] ?? null;
}

export function scrollToSection(sectionId, behavior = 'smooth', retries = 30) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior, block: 'start' });
    return;
  }

  if (retries > 0) {
    setTimeout(() => {
      scrollToSection(sectionId, behavior, retries - 1);
    }, 50);
  }
}

export function navigateToSection({ event, sectionId, location, navigate }) {
  event?.preventDefault();

  const movedTo = getMovedSectionPath(sectionId);
  if (movedTo) {
    navigate(movedTo);
    return;
  }

  if (location.pathname !== '/') {
    navigate('/', { state: { scrollToSection: sectionId } });
    return;
  }

  scrollToSection(sectionId);
}
