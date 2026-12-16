/** Logo Porovnávača granúl (vizuál „Prístroj“): skosený kobaltový štítok s dvoma trojuholníkmi oproti sebe = porovnanie. */
export function LogoMark({ size = 36, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      {!onDark && <path d="M0 0H31L40 9V40H9L0 31Z" fill="#0047BB" />}
      <path d="M8 12L18 20L8 28Z" fill="#FF6900" />
      <path d="M32 12L22 20L32 28Z" fill="#FFFFFF" />
    </svg>
  );
}

export default function Logo({ small = false, onDark = false }: { small?: boolean; onDark?: boolean }) {
  return (
    <span className={`pg-logo${small ? ' pg-logo-sm' : ''}${onDark ? ' pg-logo-dark' : ''}`}>
      <LogoMark size={small ? 30 : 36} onDark={onDark} />
      <span className="pg-logo-text">
        <span className="pg-logo-name">Porovnávač granúl</span>
        <span className="pg-logo-by">nástroj od Granula.sk</span>
      </span>
    </span>
  );
}
