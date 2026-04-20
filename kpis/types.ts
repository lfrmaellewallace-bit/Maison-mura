import type { Data } from "@/data/schema";
import type { ResolvedFilters } from "@/lib/filters";

export type Filters = ResolvedFilters;

export type KpiCategory = "sales" | "products" | "customers" | "marketing";
export type KpiWidget =
  | "number"
  | "number-spark"
  | "line-chart"
  | "bar-chart"
  | "bar-h"
  | "pie-chart"
  | "donut"
  | "stacked-bars"
  | "waterfall"
  | "table"
  | "map"
  | "funnel"
  | "sources-list"
  | "cohort"
  | "cohort-heatmap"
  | "features-list"
  | "alerts"
  | "categories-perf"
  | "countries"
  | "campaigns-table"
  | "timeseries-dual";

export type KpiResult = {
  primary: {
    value: number | string;
    format?:
      | "currency"
      | "percent"
      | "number"
      | "ratio"
      | "multiple"
      | "raw"
      | "euro-signed";
    suffix?: string;
  };
  delta?: {
    value: number;
    vs: "prev-period" | "prev-year";
    invert?: boolean;
  };
  subtitle?: string;
  periodLabel?: string;
  spark?: number[];
  series?: Array<{
    label: string;
    value: number;
    secondaryValue?: number;
    color?: string;
    accounts?: number;
  }>;
  stacked?: Array<{
    label: string;
    parts: Array<{ key: string; value: number; color: string }>;
  }>;
  waterfall?: Array<{
    name: string;
    value: number;
    type: "total" | "positive" | "negative";
  }>;
  funnelSteps?: Array<{
    name: string;
    value: number;
    label?: string;
    median?: string;
  }>;
  features?: Array<{ name: string; adoption: number; trend: number }>;
  alerts?: Array<{
    level: "danger" | "warning" | "info";
    icon: string;
    title: string;
    body: string;
  }>;
  rows?: Array<Record<string, string | number>>;
  columns?: Array<{
    key: string;
    label: string;
    format?: "currency" | "percent" | "number";
  }>;
  regions?: Array<{ code: string; label: string; value: number }>;
  cohorts?: Array<{ cohort: string; size: number; values: number[] }>;
};

export type KpiDefinition = {
  id: string;
  title: string;
  description?: string;
  category: KpiCategory;
  defaultSize: { w: number; h: number };
  widget: KpiWidget;
  compute: (data: Data, filters: Filters) => KpiResult;
};
