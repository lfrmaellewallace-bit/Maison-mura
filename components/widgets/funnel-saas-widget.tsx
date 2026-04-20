import type { KpiResult } from "@/kpis/types";
import { formatNumber } from "@/lib/currency";

export function FunnelSaasWidget({ result }: { result: KpiResult }) {
  const steps = result.funnelSteps ?? [];
  if (steps.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  const max = Math.max(...steps.map((s) => s.value), 1);
  return (
    <div className="funnel">
      {steps.map((s, i) => {
        const pct = (s.value / max) * 100;
        const conversion = i === 0 ? 1 : s.value / steps[0].value;
        return (
          <div key={i} className="funnel__step">
            <div>
              <div className="funnel__name">{s.name}</div>
              {s.label && <div className="funnel__sublabel">{s.label}</div>}
            </div>
            <div className="funnel__track">
              <div
                className="funnel__fill"
                style={{ width: `${pct.toFixed(1)}%` }}
              >
                {formatNumber(s.value)}
              </div>
            </div>
            <div className="funnel__meta">
              <span className="funnel__meta-main">
                {Math.round(conversion * 100)}%
              </span>
              {s.median && <span>{s.median}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
