"use client";
import { useState } from "react";
import type { KpiResult } from "@/kpis/types";
import { formatNumber } from "@/lib/currency";

const PALETTE = [
  "#6366F1",
  "#22D3EE",
  "#F59E0B",
  "#EF4444",
  "#10B981",
  "#818CF8",
];

export function DonutWidget({ result }: { result: KpiResult }) {
  const series = result.series ?? [];
  const [hover, setHover] = useState<number | null>(null);
  if (series.length === 0)
    return (
      <div className="p-3 text-xs text-[var(--ink-soft)]">Aucune donnée</div>
    );
  const total = series.reduce((s, x) => s + x.value, 0) || 1;
  const size = 200;
  const r = 80;
  const rIn = 54;
  const c = size / 2;

  let acc = 0;
  const arcs = series.map((s, i) => {
    const color = s.color ?? PALETTE[i % PALETTE.length];
    const frac = s.value / total;
    const start = acc;
    const end = acc + frac;
    acc = end;
    const a0 = start * 2 * Math.PI - Math.PI / 2;
    const a1 = end * 2 * Math.PI - Math.PI / 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = c + r * Math.cos(a0);
    const y0 = c + r * Math.sin(a0);
    const x1 = c + r * Math.cos(a1);
    const y1 = c + r * Math.sin(a1);
    const x0i = c + rIn * Math.cos(a1);
    const y0i = c + rIn * Math.sin(a1);
    const x1i = c + rIn * Math.cos(a0);
    const y1i = c + rIn * Math.sin(a0);
    const d = `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} L ${x0i} ${y0i} A ${rIn} ${rIn} 0 ${large} 0 ${x1i} ${y1i} Z`;
    return {
      d,
      color,
      label: s.label,
      value: s.value,
      pct: frac,
      accounts: s.accounts,
    };
  });

  const focus = hover !== null ? arcs[hover] : null;
  const totalAccts = series.reduce((s, x) => s + (x.accounts ?? 0), 0);

  return (
    <div className="donut-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} width="200" height="200">
        {arcs.map((a, i) => (
          <path
            key={i}
            d={a.d}
            fill={a.color}
            opacity={hover === null || hover === i ? 1 : 0.3}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ transition: "opacity 160ms ease" }}
          />
        ))}
        <text x={c} y={c - 4} textAnchor="middle" className="donut-big">
          {focus ? `${Math.round(focus.pct * 100)}%` : formatNumber(total)}
        </text>
        <text x={c} y={c + 14} textAnchor="middle" className="donut-small">
          {focus ? focus.label : totalAccts > 0 ? "Total accounts" : "Total"}
        </text>
      </svg>
      <div className="donut-legend">
        {arcs.map((a, i) => (
          <button
            key={i}
            className={`donut-legend__item ${hover === i ? "is-active" : ""}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span
              className="legend__dot"
              style={{
                background: a.color,
                width: 10,
                height: 10,
                borderRadius: 2,
              }}
            />
            <span className="donut-legend__name">{a.label}</span>
            {a.accounts !== undefined && (
              <span className="donut-legend__accts">{a.accounts}</span>
            )}
            <span className="donut-legend__pct">
              {Math.round(a.pct * 100)}%
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
