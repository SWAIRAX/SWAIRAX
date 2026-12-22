interface BrandLogoProps {
  className?: string;
  /** Tailwind size classes for the "S" mark image. */
  iconClassName?: string;
  /** Tailwind size + color classes for the WAIRAX wordmark SVG. */
  wordmarkClassName?: string;
  /** Margin classes positioning the wordmark relative to the "S" mark. Bigger
   *  logos (e.g. the footer) need a larger negative ml to sit close. */
  wordmarkOffset?: string;
}

/**
 * SWAIRAX lockup: the SWAIRAXLOGO.png "S" mark + a "WAIRAX" wordmark drawn as
 * inline SVG. The wordmark uses `fill="currentColor"`, so it inherits the
 * surrounding text colour — staying clearly visible in BOTH light and dark
 * themes (the old baked-in grey PNG text vanished on dark backgrounds).
 */
const BrandLogo = ({
  className = "",
  iconClassName = "h-12 w-auto",
  wordmarkClassName = "h-5 w-auto text-foreground",
  wordmarkOffset = "-ml-5 mt-3 sm:-ml-5 sm:mt-3",
}: BrandLogoProps) => (
  <span className={`brand-logo inline-flex items-center gap-0 ${className}`} role="img" aria-label="SWAIRAX">
    <span className="brand-logo-mark relative inline-flex">
      <img
        src="/swairax.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        width={305}
        height={312}
        className={`${iconClassName} object-contain dark:hidden`}
      />
      <img
        src="/swairax1.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        width={1024}
        height={1024}
        className={`${iconClassName} hidden object-contain dark:block`}
      />
      <svg className="brand-holiday-hat" viewBox="0 0 80 60" aria-hidden="true">
        <path d="M4 39C15 22 32 9 55 5c6-1 9 3 6 9-5 11 0 18 12 21l1 8c-18 8-42 11-62 7C5 49 1 44 4 39Z" fill="#ed2637" stroke="#981321" strokeWidth="1.5" />
        <path d="M4 38c20 2 47-6 69-5l2 11c-19 8-43 11-62 6C5 48 1 43 4 38Z" fill="#fff" stroke="#d4d7df" strokeWidth="2" />
        <path d="M11 40c18 1 39-5 57-7" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="59" cy="7" r="8" fill="#fff" stroke="#d4d7df" strokeWidth="1.5" /><circle cx="57" cy="5" r="2.5" fill="#fff" />
      </svg>
    </span>
    <svg
      viewBox="0 0 332 72"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${wordmarkOffset} ${wordmarkClassName}`}
    >
      <text
        x="0"
        y="57"
        fill="currentColor"
        fontFamily="'Arial', 'Helvetica Neue', sans-serif"
        fontSize="62"
        fontWeight="800"
        letterSpacing="3"
      >
        WAIRAX
      </text>
    </svg>
  </span>
);

export default BrandLogo;
