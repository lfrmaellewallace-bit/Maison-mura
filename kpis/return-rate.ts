import { defineKpi } from "./define";
import { inPeriod, percentChange } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "return-rate",
  title: "Taux retour",
  category: "products",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data, filters) => {
    const cur = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const prev = data.orders.filter(
      inPeriod<Order>(filters.prevDateRange, "order_date"),
    );
    const curIds = new Set(cur.map((o) => o.order_id));
    const prevIds = new Set(prev.map((o) => o.order_id));
    const curRet = data.returns.filter((r) => curIds.has(r.order_id)).length;
    const prevRet = data.returns.filter((r) => prevIds.has(r.order_id)).length;
    const curRate = cur.length === 0 ? 0 : curRet / cur.length;
    const prevRate = prev.length === 0 ? 0 : prevRet / prev.length;
    return {
      primary: { value: curRate, format: "percent" },
      delta: {
        value: percentChange(curRate, prevRate),
        vs: "prev-period",
        invert: true,
      },
    };
  },
});
