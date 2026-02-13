import React from "react";
import CountrySelect from "./CountrySelect";

const nowIso = () => new Date().toISOString();

export default function ForexRateEditorList({ rates, setRates }) {
  function updateRow(id, patch) {
    setRates((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, ...patch, lastEdited: nowIso() }
          : r
      )
    );
  }

  function removeRow(id) {
    setRates((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div style={{ marginTop: 14 }}>
      {rates.map((r) => (
        <div
          key={r.id}
          className="panel"
          style={{
            padding: 14,
            marginTop: 10,
            background: "var(--panel-2)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr auto",
              gap: 10,
              alignItems: "end",
            }}
          >
            <div>
              <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Flag / Country</div>
              <CountrySelect
                valueCc={r.cc}
                onChange={(c) => {
                  updateRow(r.id, {
                    cc: c.cc,
                    country: c.label,
                    currency: c.currency ? String(c.currency).toUpperCase() : r.currency,
                    denom: "1",
                  });
                }}
              />
            </div>

            <div>
              <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Currency</div>
              <input
                className="input"
                value={r.currency}
                onChange={(e) => updateRow(r.id, { currency: e.target.value.toUpperCase() })}
              />
            </div>

            <div>
              <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Denom</div>
              <input
                className="input"
                value={r.denom}
                onChange={(e) => updateRow(r.id, { denom: e.target.value })}
              />
            </div>

            <div>
              <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Buy</div>
              <input
                className="input"
                value={String(r.buy)}
                onChange={(e) => updateRow(r.id, { buy: e.target.value })}
                onBlur={() => {
                  const n = Number(r.buy);
                  if (Number.isFinite(n)) updateRow(r.id, { buy: n });
                }}
              />
            </div>

            <div>
              <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Sell</div>
              <input
                className="input"
                value={String(r.sell)}
                onChange={(e) => updateRow(r.id, { sell: e.target.value })}
                onBlur={() => {
                  const n = Number(r.sell);
                  if (Number.isFinite(n)) updateRow(r.id, { sell: n });
                }}
              />
            </div>

            <button className="btn" type="button" onClick={() => removeRow(r.id)}>
              Delete
            </button>
          </div>

          <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
            Last edited: {new Date(r.lastEdited).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
