import type { KpiResult } from "@/kpis/types";
import { formatValue, formatDelta } from "@/lib/currency";

const PLAN_VARIANT: Record<string, string> = {
  Enterprise: "plan-enterprise",
  Pro: "plan-pro",
  Starter: "plan-starter",
};
const HEALTH_VARIANT: Record<string, string> = {
  Sain: "success",
  "À surveiller": "warning",
  Critique: "danger",
};

function renderCell(
  value: string | number,
  key: string,
  format?: "currency" | "percent" | "number",
) {
  if (typeof value === "number") {
    if (key === "trend") {
      const cls =
        value > 0 ? "trend-up" : value < 0 ? "trend-down" : "trend-flat";
      return <span className={`mono ${cls}`}>{formatDelta(value)}</span>;
    }
    return <span className="mono">{formatValue(value, format)}</span>;
  }
  if (key === "plan" && PLAN_VARIANT[value]) {
    return <span className={`badge badge--${PLAN_VARIANT[value]}`}>{value}</span>;
  }
  if (key === "health" && HEALTH_VARIANT[value]) {
    return <span className={`badge badge--${HEALTH_VARIANT[value]}`}>{value}</span>;
  }
  if (key === "name") {
    return <span className="acct-name">{value}</span>;
  }
  return value;
}

export function TableWidget({ result }: { result: KpiResult }) {
  const rows = result.rows ?? [];
  const cols = result.columns ?? [];
  if (cols.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">
        Pas de colonnes définies.
      </div>
    );
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {cols.map((c) => (
                <td key={c.key}>{renderCell(r[c.key], c.key, c.format)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
