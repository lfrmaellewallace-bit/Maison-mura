import type { PersistedFilters } from "@/lib/filters";

export type ViewId = "overview" | "revenue" | "utilisateurs" | "produit";

export type TileDef = {
  id: string;
  kpiId: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DashboardLayout = {
  version: "v3";
  tiles: TileDef[];
  globalFilters: PersistedFilters;
};

export type MultiViewLayout = {
  version: "v3";
  currentView: ViewId;
  views: Record<ViewId, DashboardLayout>;
};
