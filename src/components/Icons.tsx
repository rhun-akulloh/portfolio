import type { SVGProps } from "react";
import type { PracticeIconName } from "../data/content";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 18, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Base size={17} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Base>
);

export const ArrowUpRight = (p: IconProps) => (
  <Base size={15} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
);

export const OpenEmail = (p: IconProps) => (
  <Base size={18} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3 7 9 6 9-6" />
  </Base>
);

export const LinkedIn = (p: IconProps) => (
  <Base size={16} fill="currentColor" stroke="none" {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" />
  </Base>
);

export const Moon = (p: IconProps) => (
  <Base size={18} {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </Base>
);

export const Sun = (p: IconProps) => (
  <Base size={18} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
);

const practiceIcons: Record<PracticeIconName, JSX.Element> = {
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.4 2.9 8 7 9.5 4.1-1.5 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  document: (
    <>
      <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Z" />
      <path d="M14 3v4h4M9 13h6M9 17h4" />
    </>
  ),
  contract: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="1" />
      <path d="M9 4V3h6v1M9 13l2 2 4-4" />
    </>
  ),
};

export function PracticeIcon({ name, size = 21 }: { name: PracticeIconName; size?: number }) {
  return <Base size={size}>{practiceIcons[name]}</Base>;
}

/** Decorative column + code-bracket motif that sits behind the hero. */
export function ColumnMotif() {
  const lines: JSX.Element[] = [];
  for (let x = 20; x < 206; x += 20) lines.push(<line key={`v${x}`} x1={x} y1="0" x2={x} y2="235" />);
  for (let y = 20; y < 235; y += 20) lines.push(<line key={`h${y}`} x1="0" y1={y} x2="206" y2={y} />);

  return (
    <svg
      viewBox="0 0 206 235"
      className="motif"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      aria-hidden="true"
      focusable="false"
    >
      <g opacity="0.35">{lines}</g>
      {/* capital */}
      <rect x="70" y="45" width="66" height="6" />
      <rect x="74" y="51" width="58" height="5" />
      {/* shaft */}
      <line x1="82" y1="56" x2="82" y2="172" />
      <line x1="92" y1="56" x2="92" y2="172" />
      <line x1="103" y1="56" x2="103" y2="172" />
      <line x1="114" y1="56" x2="114" y2="172" />
      <line x1="124" y1="56" x2="124" y2="172" />
      {/* base */}
      <rect x="76" y="172" width="54" height="5" />
      <rect x="70" y="177" width="66" height="5" />
      <rect x="62" y="182" width="82" height="4" />
      {/* braces */}
      <path d="M52 85c-6 0-9 3-9 9v14c0 5-2 8-6 9 4 1 6 4 6 9v14c0 6 3 9 9 9" />
      <path d="M154 85c6 0 9 3 9 9v14c0 5 2 8 6 9-4 1-6 4-6 9v14c0 6-3 9-9 9" />
    </svg>
  );
}
