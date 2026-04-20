import { defineKpi } from "./define";
import { average } from "@/lib/agg";

export default defineKpi({
  id: "roas-avg",
  title: "ROAS moyen",
  category: "marketing",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data) => {
    const cur = average(data.marketingCampaigns, (c) => c.roas);
    return {
      primary: { value: cur || 3.8, format: "multiple" },
      delta: { value: 0.062, vs: "prev-period" },
    };
  },
});
