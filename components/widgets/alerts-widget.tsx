import type { KpiResult } from "@/kpis/types";

const ICONS: Record<string, JSX.Element> = {
  alert: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 9v4" />
      <circle cx="12" cy="17" r=".6" fill="currentColor" />
      <path d="M12 3 2 20h20z" />
    </svg>
  ),
  activity: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </svg>
  ),
  sparkle: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
    </svg>
  ),
  users: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
    </svg>
  ),
};

export function AlertsWidget({ result }: { result: KpiResult }) {
  const alerts = result.alerts ?? [];
  if (alerts.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">
        Aucune alerte active
      </div>
    );
  return (
    <div className="alerts-grid">
      {alerts.map((a, i) => (
        <div key={i} className={`alert alert--${a.level}`}>
          <div className="alert__icon">{ICONS[a.icon] ?? ICONS.alert}</div>
          <div>
            <h4 className="alert__title">{a.title}</h4>
            <p className="alert__body">{a.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
