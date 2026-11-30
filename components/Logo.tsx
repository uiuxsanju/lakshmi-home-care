/**
 * LCS badge, redrawn as vector so it stays sharp at any size.
 * `full` adds the "Clean spaces · Better living" line (use it at 96px and up).
 */
const NAVY = "#172f6e";
const GREEN = "#4ea53a";

function Sparkle({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const k = r * 0.22;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
    />
  );
}

export default function Logo({ size = 48, full = false, className }: { size?: number; full?: boolean; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role="img"
      aria-label="Lakshmi Home Care Services logo"
      style={{ fontFamily: "var(--font-sans), Manrope, Arial, sans-serif" }}
    >
      <circle cx="256" cy="256" r="250" fill="#fff" />
      <circle cx="256" cy="256" r="236" fill="none" stroke={NAVY} strokeWidth="22" />
      <circle cx="256" cy="256" r="216" fill="none" stroke={GREEN} strokeWidth="5" />

      {/* roof */}
      <path d="M104 214 L256 88 L408 214" fill="none" stroke={NAVY} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 214 L256 126 L364 214" fill="none" stroke={GREEN} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="334" y="100" width="26" height="54" rx="3" fill={NAVY} />
      {/* window */}
      <g fill={NAVY}>
        <rect x="236" y="152" width="18" height="18" rx="2" />
        <rect x="258" y="152" width="18" height="18" rx="2" />
        <rect x="236" y="174" width="18" height="18" rx="2" />
        <rect x="258" y="174" width="18" height="18" rx="2" />
      </g>
      {/* sparkles */}
      <Sparkle x={384} y={112} r={18} fill={NAVY} />
      <Sparkle x={426} y={150} r={12} fill={GREEN} />
      <Sparkle x={118} y={140} r={10} fill={GREEN} />

      {/* letters */}
      <text
        x="256"
        y={full ? 346 : 380}
        textAnchor="middle"
        fontSize={full ? 150 : 172}
        fontWeight="800"
        letterSpacing="-6"
      >
        <tspan fill={NAVY}>L</tspan>
        <tspan fill={GREEN}>C</tspan>
        <tspan fill={NAVY}>S</tspan>
      </text>

      {full ? (
        <>
          <text x="256" y="392" textAnchor="middle" fontSize="19" fontWeight="800" letterSpacing="1">
            <tspan fill={NAVY}>CLEAN SPACES</tspan>
            <tspan fill={GREEN}> • BETTER LIVING</tspan>
          </text>
          <path d="M222 420 Q256 446 290 420" fill="none" stroke={GREEN} strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        <path d="M200 410 Q256 440 312 410" fill="none" stroke={GREEN} strokeWidth="9" strokeLinecap="round" />
      )}
    </svg>
  );
}
