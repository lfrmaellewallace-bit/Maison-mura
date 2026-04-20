import { defineKpi } from "./define";
import { inPeriod, percentChange } from "@/lib/agg";
import type { Customer } from "@/data/schema";

export default defineKpi({
  id: "new-customers",
  title: "Nouveaux clients",
  category: "customers",
  defaultSize: { w: 2, h: 2 },
  widget: "number",
  compute: (data, filters) => {
    const cur = data.customers.filter(
      inPeriod<Customer>(filters.dateRange, "signup_date"),
    ).length;
    const prev = data.customers.filter(
      inPeriod<Customer>(filters.prevDateRange, "signup_date"),
    ).length;
    return {
      primary: { value: cur, format: "number" },
      delta: { value: percentChange(cur, prev), vs: "prev-period" },
    };
  },
});
