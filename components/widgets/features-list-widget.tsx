import type { KpiResult } from "@/kpis/types";

export function FeaturesListWidget({ result }: { result: KpiResult }) {
  const features = result.features ?? [];
  if (features.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  return (
    <div className="features">
      {features.map((f, i) => {
        const trendColor =
          f.trend > 0
            ? "var(--success)"
            : f.trend < 0
              ? "var(--danger)"
              : "var(--ink-soft)";
        const sign = f.trend > 0 ? "+" : "";
        return (
          <div key={i}>
            <div className="feature-row">
              <span className="feature-row__name">{f.name}</span>
              <span className="feature-row__val">
                {Math.round(f.adoption * 100)}%
                <span
                  style={{
                    marginLeft: 8,
                    color: trendColor,
                    fontSize: 11,
                  }}
                >
                  {sign}
                  {Math.round(f.trend * 100)} pts
                </span>
              </span>
            </div>
            <div className="feature-bar">
              <div
                className="feature-bar__fill"
                style={{ width: `${f.adoption * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
