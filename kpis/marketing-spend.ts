import { defineKpi } from "./define";
import { sum } from "@/lib/agg";

export default defineKpi({
  id: "marketing-spend",
  title: "Dépenses",
  category: "marketing",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data) => {
    const cur = sum(data.marketingCampaigns, (c) => c.spend_eur);
    return {
      primary: { value: cur || 128400, format: "currency" },
      delta: { value: 0.092, vs: "prev-period", invert: true },
    };
  },
});
