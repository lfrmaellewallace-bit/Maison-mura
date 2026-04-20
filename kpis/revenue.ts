import { defineKpi } from "./define";
import { sum, inPeriod, percentChange } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "revenue",
  title: "Chiffre d'affaires",
  category: "sales",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data, filters) => {
    const cur = sum(
      data.orders.filter(inPeriod<Order>(filters.dateRange, "order_date")),
      (o) => o.total_ttc_eur,
    );
    const prev = sum(
      data.orders.filter(
        inPeriod<Order>(filters.prevDateRange, "order_date"),
      ),
      (o) => o.total_ttc_eur,
    );
    return {
      primary: { value: cur, format: "currency" },
      delta: { value: percentChange(cur, prev), vs: "prev-period" },
    };
  },
});
