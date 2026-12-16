/** Logo Porovnávača granúl: značka (dva stĺpce = porovnanie) + názov a riadok „nástroj od Granula.sk“. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 34 34" aria-hidden="true" focusable="false">
      <rect width="34" height="34" rx="7" fill="#0047BB" />
      <rect x="8" y="14" width="7" height="12" rx="1.5" fill="#FF6900" />
      <rect x="19" y="8" width="7" height="18" rx="1.5" fill="#FFFFFF" />
      <rect x="6" y="27.5" width="22" height="2" rx="1" fill="#FFFFFF" opacity=".55" />
    </svg>
  );
}

export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? 'pg-logo pg-logo-sm' : 'pg-logo'}>
      <LogoMark size={small ? 28 : 34} />
      <span className="pg-logo-text">
        <span className="pg-logo-name">Porovnávač granúl</span>
        <span className="pg-logo-by">nástroj od Granula.sk</span>
      </span>
    </span>
  );
}
