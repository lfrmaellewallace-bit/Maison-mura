import type { KpiDefinition } from "./types";

// ⭐ Registry Stripe — e-commerce marketing
import totalOrders from "./total-orders";
import revenue from "./revenue";
import roasAvg from "./roas-avg";
import returnRate from "./return-rate";
import marketingSpend from "./marketing-spend";
import newCustomers from "./new-customers";
import channelsDonut from "./channels-donut";
import categoriesPerf from "./categories-perf";
import countries from "./countries";
import campaignsTable from "./campaigns-table";
import timeseriesDual from "./timeseries-dual";

export const kpiRegistry: Record<string, KpiDefinition> = {
  [totalOrders.id]: totalOrders,
  [revenue.id]: revenue,
  [roasAvg.id]: roasAvg,
  [returnRate.id]: returnRate,
  [marketingSpend.id]: marketingSpend,
  [newCustomers.id]: newCustomers,
  [channelsDonut.id]: channelsDonut,
  [categoriesPerf.id]: categoriesPerf,
  [countries.id]: countries,
  [campaignsTable.id]: campaignsTable,
  [timeseriesDual.id]: timeseriesDual,
};

export const kpiList = (): KpiDefinition[] => Object.values(kpiRegistry);
