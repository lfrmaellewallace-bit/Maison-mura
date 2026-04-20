import { defineKpi } from "./define";
import { groupBy, inPeriod, topN } from "@/lib/agg";
import type { Order } from "@/data/schema";

const FLAGS: Record<string, string> = {
  France: "🇫🇷",
  Belgique: "🇧🇪",
  Suisse: "🇨🇭",
  Allemagne: "🇩🇪",
  Espagne: "🇪🇸",
  Italie: "🇮🇹",
  Luxembourg: "🇱🇺",
  "Pays-Bas": "🇳🇱",
  "Royaume-Uni": "🇬🇧",
  Portugal: "🇵🇹",
};

export default defineKpi({
  id: "countries",
  title: "Commandes par pays",
  description: "Répartition géographique",
  category: "customers",
  defaultSize: { w: 6, h: 5 },
  widget: "countries",
  compute: (data, filters) => {
    const cur = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byCountry = groupBy(cur, (o) => o.shipping_country || "Autre");
    const ranked = topN(
      [...byCountry.entries()].map(([label, arr]) => ({
        label,
        value: arr.length,
      })),
      (x) => x.value,
      8,
    );
    return {
      primary: { value: cur.length, format: "number" },
      series: ranked.map((r) => ({
        ...r,
        // encode flag in label via secondaryValue: NaN; instead rely on FLAGS map in widget
      })),
      rows: ranked.map((r) => ({
        name: r.label,
        flag: FLAGS[r.label] ?? "🏳️",
        value: r.value,
      })),
    };
  },
});
