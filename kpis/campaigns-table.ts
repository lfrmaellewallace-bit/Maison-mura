import { defineKpi } from "./define";
import { topN } from "@/lib/agg";

export default defineKpi({
  id: "campaigns-table",
  title: "Campagnes par ROAS",
  description: "Top campagnes par performance",
  category: "marketing",
  defaultSize: { w: 12, h: 6 },
  widget: "campaigns-table",
  compute: (data) => {
    const ranked = topN(
      data.marketingCampaigns.map((c) => ({
        name: c.campaign_name,
        spend: Math.round(c.spend_eur),
        ca: Math.round(c.revenue_attributed_eur),
        roas: c.roas,
      })),
      (x) => x.roas,
      10,
    );
    return {
      primary: { value: ranked.length, format: "number" },
      rows: ranked.map((r, i) => ({
        rank: i + 1,
        name: r.name,
        spend: r.spend,
        ca: r.ca,
        roas: r.roas,
      })),
    };
  },
});
