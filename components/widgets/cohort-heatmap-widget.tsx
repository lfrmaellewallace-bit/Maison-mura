import type { KpiResult } from "@/kpis/types";

function getColor(v: number, max: number, isRevenue: boolean): string {
  // Revenue cohorts : retention can grow > 1 (expansion); use primary scale
  // User cohorts : retention is 0..1 absolute
  const ratio = isRevenue ? v / max : Math.max(0, Math.min(1, v));
  const alpha = 0.1 + ratio * 0.85;
  return `rgba(99, 102, 241, ${alpha.toFixed(2)})`;
}

function formatCell(v: number, isRevenue: boolean): string {
  if (isRevenue) return (v >= 1 ? "+" : "") + Math.round((v - 1) * 100) + "%";
  return Math.round(v * 100) + "%";
}

export function CohortHeatmapWidget({ result }: { result: KpiResult }) {
  const cohorts = result.cohorts ?? [];
  if (cohorts.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  const maxLen = Math.max(...cohorts.map((c) => c.values.length));
  // heuristic : detect revenue cohorts by values > 1
  const isRevenue = cohorts.some((c) => c.values.some((v) => v > 1));
  const maxValue = Math.max(...cohorts.flatMap((c) => c.values));
  const headers = Array.from({ length: maxLen }, (_, i) =>
    isRevenue ? `T${i}` : `S${i}`,
  );
  const colTemplate = `80px 64px repeat(${maxLen}, 1fr)`;

  return (
    <div className="cohort-grid">
      <div
        className="cohort-grid__row cohort-grid__header"
        style={{ gridTemplateColumns: colTemplate }}
      >
        <div className="cohort-grid__cell">Cohorte</div>
        <div className="cohort-grid__cell">{isRevenue ? "Initial" : "Taille"}</div>
        {headers.map((h) => (
          <div key={h} className="cohort-grid__cell">
            {h}
          </div>
        ))}
      </div>
      {cohorts.map((c, i) => (
        <div
          key={i}
          className="cohort-grid__row"
          style={{ gridTemplateColumns: colTemplate }}
        >
          <div className="cohort-grid__rowh">{c.cohort}</div>
          <div className="cohort-grid__size">
            {isRevenue
              ? new Intl.NumberFormat("fr-FR").format(c.size / 1000) + "k€"
              : c.size}
          </div>
          {c.values.map((v, j) => (
            <div
              key={j}
              className="cohort-grid__cell"
              style={{ background: getColor(v, maxValue, isRevenue) }}
            >
              {formatCell(v, isRevenue)}
            </div>
          ))}
          {Array.from({ length: maxLen - c.values.length }).map((_, j) => (
            <div key={`e-${j}`} className="cohort-grid__cell" />
          ))}
        </div>
      ))}
    </div>
  );
}
