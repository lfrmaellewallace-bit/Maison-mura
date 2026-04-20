"use client";
import { useState } from "react";
import { useStore } from "@/data/store";
import type { ViewId } from "@/data/layout-types";
import type { PersistedFilters } from "@/lib/filters";
import { Icon } from "./icon";
import { kpiList } from "@/kpis";
import type { KpiDefinition } from "@/kpis/types";

const TABS: Array<{ id: ViewId; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "revenue", label: "Revenue" },
  { id: "utilisateurs", label: "Clients" },
  { id: "produit", label: "Campagnes" },
];

const PERIOD_OPTIONS: Array<{
  value: Exclude<PersistedFilters["dateRange"], object>;
  label: string;
}> = [
  { value: "last-30d", label: "30j" },
  { value: "last-year", label: "12m" },
  { value: "all", label: "Tout" },
];

const CATEGORY_LABEL: Record<string, string> = {
  sales: "Ventes",
  products: "Produits",
  customers: "Clients",
  marketing: "Marketing",
};

function WidgetPaletteButton() {
  const [open, setOpen] = useState(false);
  const addTile = useStore((s) => s.addTileToCurrentView);
  const grouped = kpiList().reduce<Record<string, KpiDefinition[]>>(
    (acc, k) => {
      (acc[k.category] ??= []).push(k);
      return acc;
    },
    {},
  );
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="icon-btn"
        aria-label="Ajouter un widget"
        title="Ajouter un widget"
      >
        <Icon name="plus" size={16} />
      </button>
      {open && (
        <div
          role="dialog"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(17, 24, 39, 0.4)" }}
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white p-5 w-full max-w-2xl max-h-[80vh] overflow-auto border"
            style={{
              borderColor: "var(--border)",
              borderRadius: "var(--radius)",
              boxShadow: "0 24px 64px rgba(16,24,40,0.16)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[16px] font-semibold mb-4 text-gray-900">
              Ajouter un widget
            </h2>
            {Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} className="mb-4">
                <div className="text-xs font-medium text-[var(--gray-500)] mb-2">
                  {CATEGORY_LABEL[cat] ?? cat}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {items.map((k) => (
                    <button
                      key={k.id}
                      onClick={async () => {
                        await addTile(k.id, k.defaultSize);
                        setOpen(false);
                      }}
                      className="text-left px-3 py-2 border hover:bg-[var(--gray-50)] transition-colors"
                      style={{
                        borderColor: "var(--border)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      <div className="text-[14px] font-medium text-gray-900">
                        {k.title}
                      </div>
                      {k.description && (
                        <div className="text-[12px] text-[var(--gray-500)] mt-0.5">
                          {k.description}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export function Topbar() {
  const currentView = useStore((s) => s.layout.currentView);
  const setCurrentView = useStore((s) => s.setCurrentView);
  const resetCurrentView = useStore((s) => s.resetCurrentView);
  const clearData = useStore((s) => s.clearData);
  const filters = useStore(
    (s) => s.layout.views[s.layout.currentView].globalFilters,
  );
  const setFilters = useStore((s) => s.setFilters);
  const currentDate =
    typeof filters.dateRange === "string" ? filters.dateRange : "all";

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand__mark">M</div>
        <span>Maison Mura</span>
      </div>
      <nav className="tabs" aria-label="Sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setCurrentView(t.id)}
            className={currentView === t.id ? "is-active" : ""}
            aria-current={currentView === t.id ? "page" : undefined}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <div className="topbar__right">
        <div className="segmented" role="tablist" aria-label="Période">
          {PERIOD_OPTIONS.map((p) => (
            <button
              key={p.value}
              role="tab"
              aria-selected={currentDate === p.value}
              onClick={() => setFilters({ dateRange: p.value })}
              className={`segmented__btn ${
                currentDate === p.value ? "is-active" : ""
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <WidgetPaletteButton />
        <button
          onClick={resetCurrentView}
          className="icon-btn"
          aria-label="Réinitialiser le layout"
          title="Réinitialiser le layout"
        >
          <Icon name="refresh" size={15} />
        </button>
        <button
          onClick={clearData}
          className="icon-btn"
          aria-label="Réinitialiser les données"
          title="Réinitialiser les données"
        >
          <Icon name="trash" size={15} />
        </button>
        <button className="btn">
          <Icon name="download" size={14} />
          Export
        </button>
        <button className="btn btn--primary">Nouveau</button>
        <div className="topbar__avatar">CM</div>
      </div>
    </header>
  );
}
