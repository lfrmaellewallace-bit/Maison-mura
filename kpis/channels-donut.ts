import { defineKpi } from "./define";
import { groupBy, sum, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

const COLORS = ["#3B82F6", "#8B5CF6", "#10B981", "#F59E0B", "#6B7280", "#EF4444"];

export default defineKpi({
  id: "channels-donut",
  title: "Canaux d'acquisition",
  description: "Part des commandes par canal",
  category: "marketing",
  defaultSize: { w: 6, h: 5 },
  widget: "donut",
  compute: (data, filters) => {
    const cur = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byChannel = groupBy(cur, (o) => o.channel || "Autre");
    const total = cur.length;
    const series = [...byChannel.entries()]
      .map(([label, arr], i) => ({
        label,
        value: total === 0 ? 0 : Math.round((arr.length / total) * 100),
        color: COLORS[i % COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);
    return {
      primary: { value: total, format: "number" },
      series,
    };
  },
});
