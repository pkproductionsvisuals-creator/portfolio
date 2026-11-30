export default function Logo({ size = 40 }) {
  return (
    <svg
      className="logo"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="PK Productions"
    >
      <rect width="48" height="48" rx="12" fill="var(--red)" />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontFamily="Montserrat Variable, Montserrat, sans-serif"
        fontWeight="800"
        fontSize="21"
        fill="#fff"
        letterSpacing="-0.5"
      >
        PK
      </text>
    </svg>
  );
}
