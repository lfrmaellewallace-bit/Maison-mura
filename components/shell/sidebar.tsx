"use client";
import { useEffect } from "react";
import { useStore } from "@/data/store";
import type { ViewId } from "@/data/layout-types";
import { Icon } from "./icon";

const ITEMS: Array<{
  id: ViewId;
  label: string;
  icon: "home" | "revenue" | "users" | "product";
  kbd: string;
}> = [
  { id: "overview", label: "Overview", icon: "home", kbd: "1" },
  { id: "revenue", label: "Revenue", icon: "revenue", kbd: "2" },
  { id: "utilisateurs", label: "Utilisateurs", icon: "users", kbd: "3" },
  { id: "produit", label: "Produit", icon: "product", kbd: "4" },
];

export function Sidebar() {
  const current = useStore((s) => s.layout.currentView);
  const setCurrentView = useStore((s) => s.setCurrentView);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && ["1", "2", "3", "4"].includes(e.key)) {
        e.preventDefault();
        const idx = parseInt(e.key, 10) - 1;
        const target = ITEMS[idx];
        if (target) void setCurrentView(target.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCurrentView]);

  return (
    <aside className="sidebar" aria-label="Navigation">
      <div className="sidebar__brand">
        <div className="sidebar__mark">M</div>
        <div className="sidebar__wordmark">
          Metric<span>.io</span>
        </div>
      </div>
      <div className="sidebar__section">Analytics</div>
      {ITEMS.map((it) => (
        <button
          key={it.id}
          onClick={() => setCurrentView(it.id)}
          className={`sidebar__item ${current === it.id ? "is-active" : ""}`}
          aria-current={current === it.id ? "page" : undefined}
          aria-label={it.label}
        >
          <Icon name={it.icon} size={15} />
          <span>{it.label}</span>
          <span className="kbd">⌘{it.kbd}</span>
        </button>
      ))}
      <div className="sidebar__section">Workspace</div>
      <button className="sidebar__item" aria-label="Paramètres">
        <Icon name="gear" size={15} />
        <span>Paramètres</span>
      </button>
      <div className="sidebar__foot">
        <div className="sidebar__avatar">CR</div>
        <div>
          <div className="sidebar__user-name">Camille Roux</div>
          <div className="sidebar__user-role">Acme Inc.</div>
        </div>
      </div>
    </aside>
  );
}
