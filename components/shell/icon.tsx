const PATHS: Record<string, JSX.Element> = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  revenue: (
    <>
      <path d="M12 2v20" />
      <path d="M17 6H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
      <path d="M15 20c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5" />
    </>
  ),
  product: (
    <>
      <path d="M12 2 3 7v10l9 5 9-5V7z" />
      <path d="M3 7l9 5 9-5" />
      <path d="M12 12v10" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.5-4.5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v13" />
      <path d="m7 12 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <path d="M3 21v-5h5" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
    </>
  ),
  arrowUp: (
    <>
      <path d="M12 5v14" />
      <path d="m5 12 7-7 7 7" />
    </>
  ),
  arrowDown: (
    <>
      <path d="M12 19V5" />
      <path d="m5 12 7 7 7-7" />
    </>
  ),
  alert: (
    <>
      <path d="M12 9v4" />
      <circle cx="12" cy="17" r=".6" fill="currentColor" />
      <path d="M12 3 2 20h20z" />
    </>
  ),
  activity: (
    <>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12c0 .6-.1 1.1-.2 1.6l1.8 1.4-2 3.4-2.2-.8c-.8.6-1.7 1.1-2.6 1.4L14 21h-4l-.3-2c-.9-.3-1.8-.8-2.6-1.4l-2.2.8-2-3.4 1.8-1.4c-.1-.5-.2-1-.2-1.6s.1-1.1.2-1.6L2.9 9l2-3.4 2.2.8c.8-.6 1.7-1.1 2.6-1.4L10 3h4l.3 2c.9.3 1.8.8 2.6 1.4l2.2-.8 2 3.4-1.8 1.4c.1.5.2 1 .2 1.6z" />
    </>
  ),
  x: (
    <>
      <path d="M6 6l12 12M18 6l-12 12" />
    </>
  ),
};

export function Icon({
  name,
  size = 16,
  className = "",
}: {
  name: keyof typeof PATHS;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
