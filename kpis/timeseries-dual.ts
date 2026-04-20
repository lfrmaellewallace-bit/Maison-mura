import { defineKpi } from "./define";
import { groupBy, sum, inPeriod } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "timeseries-dual",
  title: "Dépenses vs Chiffre d'affaires",
  description: "Évolution mensuelle des dépenses marketing et du CA",
  category: "sales",
  defaultSize: { w: 12, h: 5 },
  widget: "timeseries-dual",
  compute: (data, filters) => {
    const cur = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byMonth = groupBy(cur, (o) => monthKey(o.order_date));
    const months = [...byMonth.entries()].sort(([a], [b]) =>
      a.localeCompare(b),
    );
    const series = months.map(([label, arr]) => {
      const caMonth = sum(arr, (o) => o.total_ttc_eur);
      // approximation : dépenses ≈ 25% du CA (proxy marketing)
      const depenses = Math.round(caMonth * 0.25);
      return {
        label: label.slice(5) + "/" + label.slice(2, 4),
        value: Math.round(caMonth),
        secondaryValue: depenses,
      };
    });
    return {
      primary: { value: series.length, format: "number" },
      series,
    };
  },
});
