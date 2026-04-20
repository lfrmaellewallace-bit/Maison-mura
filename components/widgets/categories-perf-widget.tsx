import type { KpiResult } from "@/kpis/types";
import { formatEUR } from "@/lib/currency";

export function CategoriesPerfWidget({ result }: { result: KpiResult }) {
  const series = result.series ?? [];
  if (series.length === 0)
    return (
      <div className="p-3 text-sm text-[var(--gray-500)]">Aucune donnée</div>
    );
  const maxCa = Math.max(...series.map((s) => s.value), 1);
  const maxRet = Math.max(
    ...series.map((s) => s.secondaryValue ?? 0),
    0.01,
  );
  return (
    <div className="cat-list">
      {series.map((s, i) => {
        const caPct = (s.value / maxCa) * 70;
        const retPct = ((s.secondaryValue ?? 0) / maxRet) * 20;
        return (
          <div key={i}>
            <div className="cat-row__head">
              <span className="cat-row__name">{s.label}</span>
              <span className="cat-row__meta">
                <span className="cat-row__val-ca">{formatEUR(s.value)}</span>
                <span className="cat-row__val-ret">
                  {((s.secondaryValue ?? 0) * 100).toFixed(1).replace(".", ",")} % retour
                </span>
              </span>
            </div>
            <div className="cat-bar">
              <div
                className="cat-bar__ca"
                style={{ width: `${caPct.toFixed(1)}%` }}
              />
              <div
                className="cat-bar__ret"
                style={{ width: `${retPct.toFixed(1)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
