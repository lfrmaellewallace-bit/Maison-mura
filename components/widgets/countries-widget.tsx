import type { KpiResult } from "@/kpis/types";
import { formatNumber } from "@/lib/currency";

export function CountriesWidget({ result }: { result: KpiResult }) {
  const rows = result.rows ?? [];
  if (rows.length === 0)
    return (
      <div className="p-3 text-sm text-[var(--gray-500)]">Aucune donnée</div>
    );
  const max = Math.max(...rows.map((r) => Number(r.value) || 0), 1);
  return (
    <div className="country-list">
      {rows.map((r, i) => {
        const pct = ((Number(r.value) || 0) / max) * 100;
        return (
          <div key={i} className="country-row">
            <span className="country-row__flag">{String(r.flag ?? "🏳️")}</span>
            <span className="country-row__name">{String(r.name)}</span>
            <div className="country-row__track">
              <div
                className="country-row__fill"
                style={{ width: `${pct.toFixed(1)}%` }}
              />
            </div>
            <div className="country-row__val">
              {formatNumber(Number(r.value))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
