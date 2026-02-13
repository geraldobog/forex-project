import React from "react";
import { flagUrl } from "../utils/flags";

function fmt(n) {
  if (typeof n !== "number") return n;
  if (Math.abs(n) < 1) return n.toFixed(4);
  return n.toFixed(2);
}

export default function ForexRateList({ rates, scale = 1, showEdited = true }) {
  const colW = Math.round(180 * scale);
  const priceSize = Math.round(20 * scale);
  const codeSize = Math.round(16 * scale);
  const flagSize = Math.round(44 * scale);

  return (
    <div className="panel" style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `1fr ${colW}px ${colW}px`,
          padding: "14px 16px",
          background: "rgba(12, 24, 50, 0.7)",
          borderBottom: "1px solid var(--border-2)",
          fontWeight: 900,
        }}
      >
        <div>Currency</div>
        <div style={{ textAlign: "right", lineHeight: 1.1 }}>
          Purchase<br />price
        </div>
        <div style={{ textAlign: "right", lineHeight: 1.1 }}>
          Selling<br />price
        </div>
      </div>

      {rates.map((r, idx) => (
        <div
          key={r.id}
          style={{
            display: "grid",
            gridTemplateColumns: `1fr ${colW}px ${colW}px`,
            alignItems: "center",
            padding: "14px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            background: idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
          }}
        >
          <div style={{ display: "flex", gap: 14, alignItems: "center", minWidth: 0 }}>
            <img
              src={flagUrl(r.cc, 80)}
              alt={r.country}
              style={{
                width: flagSize,
                height: flagSize,
                borderRadius: 999,
                objectFit: "cover",
                border: "1px solid rgba(255,255,255,0.10)",
                background: "rgba(255,255,255,0.06)",
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                <span style={{ fontWeight: 950, letterSpacing: 0.4, fontSize: codeSize }}>
                  {r.currency}
                </span>
                {r.denom ? (
                  <span style={{ fontWeight: 900, opacity: 0.9, fontSize: codeSize }}>
                    {r.denom}
                  </span>
                ) : null}
              </div>
              <div style={{ marginTop: 4, fontSize: 13, opacity: 0.75 }}>
                {r.country}
              </div>
              {showEdited ? (
                <div style={{ marginTop: 2, fontSize: 12, opacity: 0.6 }}>
                  Last edited: {new Date(r.lastEdited).toLocaleTimeString()}
                </div>
              ) : null}
            </div>
          </div>

          <div style={{ textAlign: "right", fontSize: priceSize, fontWeight: 950 }}>
            {fmt(r.buy)}
          </div>
          <div style={{ textAlign: "right", fontSize: priceSize, fontWeight: 950 }}>
            {fmt(r.sell)}
          </div>
        </div>
      ))}
    </div>
  );
}
