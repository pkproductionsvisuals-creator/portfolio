import logoUrl from '../assets/brand/logo.png?url';

/** Logo PK Productions (PNG transparente, 479×129). */
export default function Logo({ height = 44 }) {
  return (
    <img
      className="logo"
      src={logoUrl}
      alt="PK Productions"
      width={Math.round((height * 479) / 129)}
      height={height}
      decoding="async"
    />
  );
}
