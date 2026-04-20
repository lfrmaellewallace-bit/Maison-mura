"use client";
import { useMemo } from "react";
import { kpiRegistry } from "@/kpis";
import { widgetMap } from "@/components/widgets";
import { useStore } from "@/data/store";
import { resolveFilters } from "@/lib/filters";
import { Icon } from "@/components/shell/icon";
import type { KpiResult } from "@/kpis/types";

type ComputeOutcome =
  | { kind: "ok"; result: KpiResult }
  | { kind: "error"; message: string };

export function Tile({
  tileId,
  kpiId,
}: {
  tileId: string;
  kpiId: string;
}) {
  const data = useStore((s) => s.data);
  const rawFilters = useStore(
    (s) => s.layout.views[s.layout.currentView].globalFilters,
  );
  const removeTile = useStore((s) => s.removeTileFromCurrentView);
  const kpi = kpiRegistry[kpiId];

  const outcome = useMemo<ComputeOutcome | null>(() => {
    if (!kpi || !data) return null;
    try {
      const filters = resolveFilters(rawFilters);
      return { kind: "ok", result: kpi.compute(data, filters) };
    } catch (e) {
      return { kind: "error", message: (e as Error).message };
    }
  }, [kpi, data, rawFilters]);

  if (!kpi) {
    return (
      <div className="card h-full p-4 flex flex-col justify-center">
        <div className="text-sm font-semibold text-[var(--danger)]">
          KPI introuvable : {kpiId}
        </div>
        <button
          onClick={() => removeTile(tileId)}
          className="mt-2 text-xs text-[var(--ink-soft)] hover:underline self-start"
        >
          Supprimer ce widget
        </button>
      </div>
    );
  }

  const Widget = widgetMap[kpi.widget];
  const isNumber = kpi.widget === "number" || kpi.widget === "number-spark";

  const closeBtn = (
    <button
      onMouseDown={(e) => e.stopPropagation()}
      onClick={() => removeTile(tileId)}
      aria-label="Supprimer ce widget"
      className="absolute top-2 right-2 w-6 h-6 grid place-items-center rounded text-[var(--ink-faint)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] z-10 transition-colors"
    >
      <Icon name="x" size={12} />
    </button>
  );

  if (isNumber) {
    return (
      <div className="kpi drag-handle cursor-move relative">
        {closeBtn}
        {!data && (
          <div className="text-sm text-[var(--ink-soft)]">
            Données indisponibles
          </div>
        )}
        {data && outcome?.kind === "error" && (
          <div className="text-sm text-[var(--danger)]">
            Erreur : {outcome.message}
          </div>
        )}
        {data && outcome?.kind === "ok" && (
          <Widget title={kpi.title} result={outcome.result} />
        )}
      </div>
    );
  }

  return (
    <div className="card chart-card relative">
      {closeBtn}
      <header className="chart-card__head drag-handle cursor-move pr-8">
        <div>
          <h3 className="chart-card__title">{kpi.title}</h3>
          {kpi.description && (
            <p className="chart-card__subtitle">{kpi.description}</p>
          )}
        </div>
      </header>
      <div className="chart-card__body">
        {!data && (
          <div className="p-3 text-xs text-[var(--ink-soft)]">
            Données indisponibles
          </div>
        )}
        {data && outcome?.kind === "error" && (
          <div className="p-3 text-xs text-[var(--danger)]">
            Erreur : {outcome.message}
          </div>
        )}
        {data && outcome?.kind === "ok" && (
          <Widget result={outcome.result} />
        )}
      </div>
    </div>
  );
}
