import type { KpiResult } from "@/kpis/types";
import { formatEURSigned, formatEUR } from "@/lib/currency";

export function WaterfallWidget({ result }: { result: KpiResult }) {
  const steps = result.waterfall ?? [];
  if (steps.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  const max = Math.max(...steps.map((s) => Math.abs(s.value)), 1);
  return (
    <div className="waterfall">
      <div className="waterfall__chart">
        {steps.map((s, i) => {
          const heightPct = (Math.abs(s.value) / max) * 100;
          return (
            <div key={i} className="waterfall__col">
              <div className="waterfall__val">
                {s.type === "total" ? formatEUR(s.value) : formatEURSigned(s.value)}
              </div>
              <div
                className={`waterfall__bar waterfall__bar--${s.type}`}
                style={{ height: `${heightPct}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="waterfall__labels">
        {steps.map((s, i) => (
          <div key={i} className="waterfall__label">
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}
