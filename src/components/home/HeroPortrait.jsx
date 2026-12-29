import portrait from '../../assets/portrait-cutout.webp';
import { useTranslation } from '../../i18n';

/** Ring of small capitals around a signature. Decoration only: the name is in the header. */
function Stamp() {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="absolute -right-[5%] -top-[7%] w-[24%]"
    >
      <defs>
        <path id="hero-stamp-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
      </defs>
      <text className="fill-on-navy text-[10.5px] font-semibold" direction="ltr">
        <textPath href="#hero-stamp-ring" textLength="284" lengthAdjust="spacing">
          SABBIR HOSSEN • MERN DEVELOPER •
        </textPath>
      </text>
      <text
        x="60"
        y="69"
        textAnchor="middle"
        direction="ltr"
        transform="rotate(-8 60 60)"
        className="fill-white font-signature text-[30px]"
      >
        Sabbir.
      </text>
    </svg>
  );
}

/**
 * Black and white cutout inside a thin ring, with his head above its edge.
 * It stays on the left in every language because he looks to the right.
 */
export default function HeroPortrait() {
  const { t } = useTranslation();

  return (
    <div className="relative mx-auto w-full max-w-[24rem] md:order-first md:max-w-[35rem] rtl:md:order-last">
      <div
        aria-hidden="true"
        className="absolute -right-[7%] bottom-[8%] h-[38%] w-[34%] bg-[radial-gradient(circle,var(--color-navy-line)_2px,transparent_2.5px)] bg-size-[1.25rem_1.25rem]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[-2.5%] -bottom-[2.3%] aspect-square rounded-full border-2 border-navy-line bg-navy"
      />
      <img
        src={portrait}
        alt={t('site.portraitAlt')}
        width="1120"
        height="1240"
        fetchPriority="high"
        className="relative h-auto w-full"
      />
      <Stamp />
    </div>
  );
}
