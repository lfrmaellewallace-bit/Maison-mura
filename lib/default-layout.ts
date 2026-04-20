import type {
  DashboardLayout,
  MultiViewLayout,
  ViewId,
} from "@/data/layout-types";

// ⭐ ZONE ÉTUDIANT L1 — layouts par défaut style Stripe.
// Grille 12 colonnes, rowHeight 64px.
// Les onglets du topbar : Overview / Revenue / Clients / Campagnes

const makeLayout = (tiles: DashboardLayout["tiles"]): DashboardLayout => ({
  version: "v3",
  globalFilters: { dateRange: "all" },
  tiles,
});

export const defaultLayouts: Record<ViewId, DashboardLayout> = {
  overview: makeLayout([
    { id: "o1", kpiId: "total-orders", x: 0, y: 0, w: 2, h: 2 },
    { id: "o2", kpiId: "revenue", x: 2, y: 0, w: 2, h: 2 },
    { id: "o3", kpiId: "roas-avg", x: 4, y: 0, w: 2, h: 2 },
    { id: "o4", kpiId: "return-rate", x: 6, y: 0, w: 2, h: 2 },
    { id: "o5", kpiId: "marketing-spend", x: 8, y: 0, w: 2, h: 2 },
    { id: "o6", kpiId: "new-customers", x: 10, y: 0, w: 2, h: 2 },
    { id: "o7", kpiId: "timeseries-dual", x: 0, y: 2, w: 12, h: 5 },
    { id: "o8", kpiId: "channels-donut", x: 0, y: 7, w: 6, h: 5 },
    { id: "o9", kpiId: "categories-perf", x: 6, y: 7, w: 6, h: 5 },
    { id: "o10", kpiId: "countries", x: 0, y: 12, w: 6, h: 5 },
    { id: "o11", kpiId: "campaigns-table", x: 6, y: 12, w: 6, h: 5 },
  ]),
  revenue: makeLayout([
    { id: "r1", kpiId: "revenue", x: 0, y: 0, w: 3, h: 2 },
    { id: "r2", kpiId: "total-orders", x: 3, y: 0, w: 3, h: 2 },
    { id: "r3", kpiId: "new-customers", x: 6, y: 0, w: 3, h: 2 },
    { id: "r4", kpiId: "return-rate", x: 9, y: 0, w: 3, h: 2 },
    { id: "r5", kpiId: "timeseries-dual", x: 0, y: 2, w: 12, h: 5 },
    { id: "r6", kpiId: "categories-perf", x: 0, y: 7, w: 6, h: 5 },
    { id: "r7", kpiId: "countries", x: 6, y: 7, w: 6, h: 5 },
  ]),
  utilisateurs: makeLayout([
    { id: "u1", kpiId: "new-customers", x: 0, y: 0, w: 4, h: 2 },
    { id: "u2", kpiId: "total-orders", x: 4, y: 0, w: 4, h: 2 },
    { id: "u3", kpiId: "revenue", x: 8, y: 0, w: 4, h: 2 },
    { id: "u4", kpiId: "countries", x: 0, y: 2, w: 6, h: 6 },
    { id: "u5", kpiId: "channels-donut", x: 6, y: 2, w: 6, h: 6 },
  ]),
  produit: makeLayout([
    { id: "p1", kpiId: "roas-avg", x: 0, y: 0, w: 4, h: 2 },
    { id: "p2", kpiId: "marketing-spend", x: 4, y: 0, w: 4, h: 2 },
    { id: "p3", kpiId: "revenue", x: 8, y: 0, w: 4, h: 2 },
    { id: "p4", kpiId: "campaigns-table", x: 0, y: 2, w: 12, h: 7 },
    { id: "p5", kpiId: "channels-donut", x: 0, y: 9, w: 12, h: 5 },
  ]),
};

export const defaultMultiViewLayout: MultiViewLayout = {
  version: "v3",
  currentView: "overview",
  views: defaultLayouts,
};

export const defaultLayout: DashboardLayout = defaultLayouts.overview;
