import React from "react";
import { styles } from "../styles.js";
// import { updateRate, deleteRate } from "../api/forexApi.js";

function toNumberOrEmpty(v) {
  if (v === "" || v === null || v === undefined) return "";
  const n = Number(v);
  return Number.isFinite(n) ? n : "";
}
function formatCell(v) {
  if (typeof v !== "number") return v;
  if (Math.abs(v) < 1) return v.toFixed(3);
  return v.toFixed(2);
}

export default function ForexTable({ rates, setRates, canEdit }) {
  const [editingId, setEditingId] = React.useState(null);

  function patchRow(id, patch) {
    setRates((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function removeRow(id) {
    setRates((prev) => prev.filter((r) => r.id !== id));

    // Prepared: delete on BE
    // deleteRate(id).catch(console.error);
  }

  function doneEdit(id) {
    setEditingId(null);

    // Prepared: update on BE (send full row or patch)
    // const row = rates.find(r => r.id === id);
    // updateRate(id, { symbol: row.symbol, buy: row.buy, sell: row.sell }).catch(console.error);
  }

  return (
    <div style={styles.tableWrap}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Symbol</th>
            <th style={styles.th}>Buy</th>
            <th style={styles.th}>Sell</th>
            <th style={{ ...styles.th, width: 180, textAlign: "right" }}>
              {canEdit ? "Actions" : ""}
            </th>
          </tr>
        </thead>

        <tbody>
          {rates.map((r) => {
            const isEditing = canEdit && editingId === r.id;

            return (
              <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={styles.td}>
                  {isEditing ? (
                    <input
                      style={styles.cellInput}
                      value={r.symbol}
                      onChange={(e) => patchRow(r.id, { symbol: e.target.value })}
                    />
                  ) : (
                    <span style={styles.symbol}>{r.symbol}</span>
                  )}
                </td>

                <td style={styles.tdNum}>
                  {isEditing ? (
                    <input
                      style={styles.cellInput}
                      value={r.buy}
                      onChange={(e) => patchRow(r.id, { buy: toNumberOrEmpty(e.target.value) })}
                    />
                  ) : (
                    <span>{formatCell(r.buy)}</span>
                  )}
                </td>

                <td style={styles.tdNum}>
                  {isEditing ? (
                    <input
                      style={styles.cellInput}
                      value={r.sell}
                      onChange={(e) => patchRow(r.id, { sell: toNumberOrEmpty(e.target.value) })}
                    />
                  ) : (
                    <span>{formatCell(r.sell)}</span>
                  )}
                </td>

                <td style={{ ...styles.td, textAlign: "right" }}>
                  {canEdit ? (
                    isEditing ? (
                      <>
                        <button style={styles.smallBtn} onClick={() => doneEdit(r.id)}>
                          Done
                        </button>
                        <button
                          style={{ ...styles.smallBtn, ...styles.dangerBtn }}
                          onClick={() => removeRow(r.id)}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <button style={styles.smallBtn} onClick={() => setEditingId(r.id)}>
                        Edit
                      </button>
                    )
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {!rates.length ? <div style={{ padding: 14, opacity: 0.8 }}>No rows.</div> : null}
    </div>
  );
}
