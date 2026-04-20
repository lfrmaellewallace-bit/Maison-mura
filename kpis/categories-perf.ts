import { defineKpi } from "./define";
import type { KpiResult } from "./types";
import { groupBy, sum, topN, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "categories-perf",
  title: "Performance par catégorie",
  description: "CA + taux de retour",
  category: "products",
  defaultSize: { w: 6, h: 5 },
  widget: "categories-perf",
  compute: (data, filters) => {
    const orderIds = new Set(
      data.orders
        .filter(inPeriod<Order>(filters.dateRange, "order_date"))
        .map((o) => o.order_id),
    );
    const items = data.orderItems.filter((i) => orderIds.has(i.order_id));
    const byCat = groupBy(items, (i) => i.category || "Autre");
    const ranked = topN(
      [...byCat.entries()].map(([label, arr]) => {
        const ca = sum(arr, (i) => i.line_total_eur);
        const catReturns = data.returns.filter((r) => r.category === label).length;
        const retour = arr.length === 0 ? 0 : catReturns / arr.length;
        return { label, value: ca, secondaryValue: Math.min(retour, 0.3) };
      }),
      (x) => x.value,
      5,
    );
    return {
      primary: { value: ranked.length, format: "number" },
      series: ranked,
    } as KpiResult;
  },
});
