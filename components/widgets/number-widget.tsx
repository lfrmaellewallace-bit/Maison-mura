import type { KpiResult } from "@/kpis/types";
import { formatValue, formatDelta } from "@/lib/currency";

export function NumberWidget({
  title,
  result,
}: {
  title?: string;
  result: KpiResult;
}) {
  const { delta } = result;
  const invert = delta?.invert ?? false;
  const positive = delta
    ? invert
      ? delta.value < 0
      : delta.value > 0
    : false;
  const formatted = formatValue(result.primary.value, result.primary.format);
  return (
    <>
      {title && <div className="kpi__title">{title}</div>}
      <div className="kpi__value">
        {formatted}
        {result.primary.suffix ?? ""}
      </div>
      {delta && (
        <div
          className={`kpi__delta ${positive ? "kpi__delta--pos" : "kpi__delta--neg"}`}
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {positive ? (
              <>
                <path d="M12 5v14" />
                <path d="m5 12 7-7 7 7" />
              </>
            ) : (
              <>
                <path d="M12 19V5" />
                <path d="m5 12 7 7 7-7" />
              </>
            )}
          </svg>
          {formatDelta(delta.value)}
        </div>
      )}
    </>
  );
}

export const NumberSparkWidget = NumberWidget;
