const NF = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const NF_DEC = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

export type ValueFormat =
  | "currency"
  | "percent"
  | "number"
  | "ratio"
  | "multiple"
  | "raw"
  | "euro-signed";

export function formatEUR(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return (n / 1_000_000).toFixed(2).replace(".", ",") + " M€";
  if (abs >= 10_000) return NF.format(Math.round(n / 1000)) + " k€";
  if (abs >= 1_000) return (n / 1000).toFixed(1).replace(".", ",") + " k€";
  return Math.round(n) + " €";
}

export function formatEURSigned(n: number): string {
  const sign = n > 0 ? "+" : n < 0 ? "−" : "";
  return sign + formatEUR(Math.abs(n));
}

export function formatEURExact(n: number): string {
  return NF.format(Math.round(n)) + " €";
}

export function formatPercent(n: number): string {
  return (n * 100).toFixed(1).replace(".", ",") + " %";
}

export function formatMultiple(n: number): string {
  return NF_DEC.format(n).replace(".", ",") + "×";
}

export function formatNumber(n: number): string {
  return NF.format(Math.round(n));
}

export function formatDelta(n: number): string {
  const sign = n >= 0 ? "+" : "−";
  const abs = Math.abs(n * 100);
  return `${sign}${abs.toFixed(1).replace(".", ",")} %`;
}

export function formatValue(
  v: number | string,
  format?: ValueFormat,
): string {
  if (typeof v === "string") return v;
  switch (format) {
    case "currency":
      return formatEUR(v);
    case "euro-signed":
      return formatEURSigned(v);
    case "percent":
      return formatPercent(v);
    case "multiple":
      return formatMultiple(v);
    case "ratio":
      return NF_DEC.format(v);
    case "raw":
      return String(v);
    case "number":
    default:
      return formatNumber(v);
  }
}
