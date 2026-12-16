// Ikony vizuálu „Prístroj“: tenká čiara 1,75, ostré spoje, skosené rohy. Farbu berú z textu.
type P = { size?: number; className?: string };
const base = (size = 18) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.75, strokeLinecap: 'square' as const, strokeLinejoin: 'miter' as const, 'aria-hidden': true,
});

export const IconSearch = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M7 3h6l4 4v6l-4 4H7l-4-4V7z" /><path d="M15.5 15.5L21 21" /></svg>
);
export const IconCamera = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 8l2-2h3l2-2h4l2 2h3l2 2v12H3z" /><path d="M10 10h4l2 2v2l-2 2h-4l-2-2v-2z" /></svg>
);
export const IconText = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M9 6h12M9 12h12M9 18h8" /><path d="M4 5l1.5 1L4 7 2.5 6zM4 11l1.5 1L4 13 2.5 12zM4 17l1.5 1L4 19 2.5 18z" /></svg>
);
export const IconCheck = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const IconInfo = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" /><path d="M12 11v6M12 7v1.5" /></svg>
);
export const IconWarn = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 17.5v1" /></svg>
);
export const IconCross = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconClock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" /><path d="M12 7v5l3 3" /></svg>
);
export const IconScale = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 4v16M6 20h12M4 8h16" /><path d="M4 8l-2 6h6zM20 8l-2 6h6z" /></svg>
);
export const IconBowl = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M2 11h20l-3 7-2 2H7l-2-2z" /><path d="M8 7h2M14 7h2" /></svg>
);
export const IconDoc = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 3h10l4 4v14H5z" /><path d="M8 13l3 3 5-5" /></svg>
);
export const IconBook = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 5l2-2h6v18H5l-2-2zM21 5l-2-2h-6v18h6l2-2z" /></svg>
);
export const IconVet = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg>
);
export const IconArrowLeft = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M20 12H5M11 6l-6 6 6 6" /></svg>
);
export const IconArrowRight = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
