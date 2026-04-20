import type { KpiResult } from "@/kpis/types";

export function StackedBarsWidget({ result }: { result: KpiResult }) {
  const data = result.stacked ?? [];
  if (data.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  const max = Math.max(
    ...data.map((d) => d.parts.reduce((s, p) => s + p.value, 0)),
    1,
  );
  const keys = data[0].parts.map((p) => ({ key: p.key, color: p.color }));
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-end gap-2 min-h-[160px] pb-2 border-b border-[var(--border)]">
        {data.map((col, i) => {
          const total = col.parts.reduce((s, p) => s + p.value, 0);
          const heightPct = (total / max) * 100;
          return (
            <div key={i} className="flex-1 flex flex-col justify-end">
              <div
                className="flex flex-col rounded overflow-hidden"
                style={{ height: `${heightPct}%` }}
              >
                {col.parts.map((p, j) => {
                  const segPct = total === 0 ? 0 : (p.value / total) * 100;
                  return (
                    <div
                      key={j}
                      style={{
                        height: `${segPct}%`,
                        background: p.color,
                        minHeight: p.value > 0 ? 2 : 0,
                      }}
                      title={`${p.key}: ${p.value}`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-2 mt-2">
        {data.map((col, i) => (
          <div
            key={i}
            className="flex-1 text-center text-[10px] text-[var(--ink-soft)] font-mono"
          >
            {col.label}
          </div>
        ))}
      </div>
      <div
        className="mt-2 flex flex-wrap"
        style={{
          gap: "14px",
          fontSize: 11,
          color: "var(--ink-mid)",
          paddingLeft: 0,
        }}
      >
        {keys.map((k, i) => (
          <span
            key={i}
            className="inline-flex items-center"
            style={{ gap: 6 }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: k.color,
                display: "inline-block",
              }}
            />
            {k.key}
          </span>
        ))}
      </div>
    </div>
  );
}
