import type { KpiResult } from "@/kpis/types";
import { formatEUR } from "@/lib/currency";

export function CampaignsTableWidget({ result }: { result: KpiResult }) {
  const rows = result.rows ?? [];
  if (rows.length === 0)
    return (
      <div className="p-3 text-sm text-[var(--gray-500)]">Aucune donnée</div>
    );
  return (
    <div className="table-wrap">
      <table className="tbl">
        <thead>
          <tr>
            <th>Campagne</th>
            <th className="num">Dépenses</th>
            <th className="num">CA attribué</th>
            <th className="num">ROAS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const rank = Number(r.rank);
            const isTop = rank === 1;
            const roas = Number(r.roas);
            return (
              <tr key={i}>
                <td>
                  <div className="campaign-name">
                    <span
                      className={`campaign-rank ${isTop ? "is-top" : ""}`}
                    >
                      {rank}
                    </span>
                    {String(r.name)}
                  </div>
                </td>
                <td className="num">{formatEUR(Number(r.spend))}</td>
                <td className="num">{formatEUR(Number(r.ca))}</td>
                <td className="num">
                  <span className={`roas-pill ${isTop ? "is-top" : ""}`}>
                    {roas.toFixed(1).replace(".", ",")}×
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
