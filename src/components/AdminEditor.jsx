import React from "react";
import { styles } from "../styles.js";
// import { createRate } from "../api/forexApi.js";

export default function AdminEditor({ setRates }) {
  const [symbol, setSymbol] = React.useState("");
  const [buy, setBuy] = React.useState("");
  const [sell, setSell] = React.useState("");

  function addRow() {
    const s = symbol.trim();
    const b = Number(buy);
    const se = Number(sell);

    if (!s) return alert("Symbol is required.");
    if (!Number.isFinite(b) || !Number.isFinite(se)) return alert("Buy/Sell must be numbers.");

    const newRate = { id: String(Date.now()), symbol: s, buy: b, sell: se };

    setRates((prev) => [newRate, ...prev]);

    // Prepared: create on BE
    // createRate(newRate).catch(console.error);

    setSymbol("");
    setBuy("");
    setSell("");
  }

  return (
    <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ fontSize: 14, fontWeight: 950, marginBottom: 10 }}>Admin Editor</div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr auto", gap: 10 }}>
        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Symbol</div>
          <input style={styles.input} value={symbol} onChange={(e) => setSymbol(e.target.value)} />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Buy</div>
          <input style={styles.input} value={buy} onChange={(e) => setBuy(e.target.value)} />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Sell</div>
          <input style={styles.input} value={sell} onChange={(e) => setSell(e.target.value)} />
        </div>

        <div style={{ display: "flex", alignItems: "end" }}>
          <button style={styles.btn} onClick={addRow}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
