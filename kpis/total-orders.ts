import { defineKpi } from "./define";
import { inPeriod, percentChange } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "total-orders",
  title: "Total commandes",
  category: "sales",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data, filters) => {
    const cur = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    ).length;
    const prev = data.orders.filter(
      inPeriod<Order>(filters.prevDateRange, "order_date"),
    ).length;
    return {
      primary: { value: cur, format: "number" },
      delta: { value: percentChange(cur, prev), vs: "prev-period" },
    };
  },
});
