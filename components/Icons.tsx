/**
 * The page's icons, drawn once in one grammar: a 24 unit box, square caps,
 * mitred joins, and a stroke that follows the text colour.
 */

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** The studio's mark. Same geometry as the favicon's caret. */
export function Caret({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 16" aria-hidden="true" focusable="false">
      <path
        d="M3 14 L12 3 L21 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Arrow({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  );
}

/** A box being turned about its upright axis. */
export function Turn({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 10.5a8 3.6 0 0 1 15 0" />
      <path d="M16.5 7.6l3 2.9-3.9 1" />
      <path d="M19.5 13.5a8 3.6 0 0 1-15 0" />
      <path d="M7.5 16.4l-3-2.9 3.9-1" />
    </Svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 12.5l5 5 10-11" />
    </Svg>
  );
}
