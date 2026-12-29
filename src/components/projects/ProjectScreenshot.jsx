import { useTheme } from '../../contexts/ThemeContext';

const toUrl = (path) =>
  path.startsWith('http') ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/**
 * Project screenshot that follows the portfolio theme. Projects whose site has
 * no dark theme only define `images.light`, which is then used in both themes.
 */
export default function ProjectScreenshot({ project, alt = '', ...imgProps }) {
  const { resolvedTheme } = useTheme();
  const { images, screenshots } = project;
  const base = images?.[resolvedTheme] ?? images?.light;

  if (base) {
    const url = toUrl(base);
    return (
      <img
        width="1600"
        height="900"
        decoding="async"
        {...imgProps}
        src={`${url}.webp`}
        srcSet={`${url}-800.webp 800w, ${url}.webp 1600w`}
        alt={alt}
      />
    );
  }

  return screenshots?.[0] ? (
    <img decoding="async" {...imgProps} src={toUrl(screenshots[0])} alt={alt} />
  ) : null;
}
