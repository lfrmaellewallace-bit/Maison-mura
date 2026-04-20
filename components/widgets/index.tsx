import type { ComponentType } from "react";
import type { KpiWidget, KpiResult } from "@/kpis/types";
import { NumberWidget } from "./number-widget";
import { LineChartWidget } from "./line-chart-widget";
import { BarChartWidget } from "./bar-chart-widget";
import { PieChartWidget } from "./pie-chart-widget";
import { DonutWidget } from "./donut-widget";
import { BarHWidget } from "./bar-h-widget";
import { TableWidget } from "./table-widget";
import { MapWidget } from "./map-widget";
import { SourcesListWidget } from "./sources-list-widget";
import { StackedBarsWidget } from "./stacked-bars-widget";
import { WaterfallWidget } from "./waterfall-widget";
import { CohortHeatmapWidget } from "./cohort-heatmap-widget";
import { FunnelSaasWidget } from "./funnel-saas-widget";
import { FeaturesListWidget } from "./features-list-widget";
import { AlertsWidget } from "./alerts-widget";
import { CategoriesPerfWidget } from "./categories-perf-widget";
import { CountriesWidget } from "./countries-widget";
import { CampaignsTableWidget } from "./campaigns-table-widget";
import { TimeseriesDualWidget } from "./timeseries-dual-widget";

type WidgetComponent = ComponentType<{
  result: KpiResult;
  title?: string;
}>;

const NotImplemented: WidgetComponent = () => (
  <div className="p-3 text-xs text-[var(--gray-500)]">
    Widget non disponible.
  </div>
);

export const widgetMap: Record<KpiWidget, WidgetComponent> = {
  number: NumberWidget,
  "number-spark": NumberWidget,
  "line-chart": LineChartWidget,
  "bar-chart": BarChartWidget,
  "bar-h": BarHWidget,
  "pie-chart": PieChartWidget,
  donut: DonutWidget,
  "stacked-bars": StackedBarsWidget,
  waterfall: WaterfallWidget,
  table: TableWidget,
  map: MapWidget,
  funnel: FunnelSaasWidget,
  "sources-list": SourcesListWidget,
  cohort: NotImplemented,
  "cohort-heatmap": CohortHeatmapWidget,
  "features-list": FeaturesListWidget,
  alerts: AlertsWidget,
  "categories-perf": CategoriesPerfWidget,
  countries: CountriesWidget,
  "campaigns-table": CampaignsTableWidget,
  "timeseries-dual": TimeseriesDualWidget,
};
