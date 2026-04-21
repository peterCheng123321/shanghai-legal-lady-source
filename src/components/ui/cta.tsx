/**
 * Editorial CTA system — unified across the site.
 *
 * Three variants:
 *   primary — ink-filled rectangle; for the single most important action in a view
 *   ghost   — hairline outline; fills on hover; secondary actions
 *   link    — underlined inline text with trailing arrow; tertiary / in-flow actions
 *
 * Two sizes: default (section-level) and sm (navbar / tight contexts).
 *
 * Plus the shared EditorialArrow SVG — long shaft, 1.25 stroke, editorial feel.
 */

export const EditorialArrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 10"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="square"
    aria-hidden
  >
    <line x1="0" y1="5" x2="30" y2="5" />
    <polyline points="26,1.5 30,5 26,8.5" />
  </svg>
);

/** Standard arrow size to pair with primary/ghost buttons */
export const ARROW_CLS = "w-7 h-2.5 shrink-0 group-hover:translate-x-1 transition-transform duration-300";
/** Smaller arrow for sm-size buttons and inline links */
export const ARROW_CLS_SM = "w-5 h-2 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300";

/* -------------------- PRIMARY -------------------- */

export const ctaPrimary =
  "group inline-flex items-center gap-5 pl-7 pr-6 py-4 " +
  "bg-foreground text-background " +
  "font-body font-medium text-[0.8125rem] tracking-[0.08em] uppercase " +
  "hover:bg-foreground/85 transition-all duration-300 " +
  "disabled:opacity-40 disabled:cursor-not-allowed";

export const ctaPrimarySm =
  "group inline-flex items-center gap-3 pl-5 pr-4 py-2.5 " +
  "bg-foreground text-background " +
  "font-body font-medium text-[0.72rem] tracking-[0.08em] uppercase " +
  "hover:bg-foreground/85 transition-all duration-300";

/* -------------------- GHOST -------------------- */

export const ctaGhost =
  "group inline-flex items-center gap-5 pl-7 pr-6 py-4 " +
  "border border-foreground/40 text-foreground " +
  "font-body font-medium text-[0.8125rem] tracking-[0.08em] uppercase " +
  "hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300";

/* -------------------- LINK -------------------- */

export const ctaLink =
  "group inline-flex items-center gap-2.5 " +
  "font-body font-medium text-xs tracking-[0.06em] uppercase " +
  "text-foreground/70 hover:text-foreground " +
  "border-b border-foreground/30 hover:border-foreground pb-0.5 " +
  "transition-colors";
