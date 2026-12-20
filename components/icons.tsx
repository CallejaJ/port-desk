type P = { size?: number; className?: string };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const SunIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const MoonIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export const HandshakeIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M11 17l2 2a1 1 0 0 0 1.4 0l4.6-4.6a2 2 0 0 0 0-2.8L15 7.6" />
    <path d="M14 14l-2.5-2.5M11.5 16.5L9 14" />
    <path d="M3 11l5-5 4 1 3 3-3 3-2-2" />
    <path d="M3 11l5 5" />
  </svg>
);
export const StampIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M9 3h6l-1 7h-4z" />
    <path d="M5 14a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3H5z" />
    <path d="M5 21h14" />
  </svg>
);
export const TruckIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M2 6h11v10H2zM13 10h4l3 3v3h-7" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
);
export const BookIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
    <path d="M4 19V5M8 7h7M8 11h5" />
  </svg>
);
