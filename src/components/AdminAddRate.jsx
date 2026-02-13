import React from "react";
import CountrySelect from "./CountrySelect";
import { COUNTRIES } from "../data/countries";

const nowIso = () => new Date().toISOString();

export default function AdminAddRate({ setRates }) {
  const [cc, setCc] = React.useState("us");
  const [country, setCountry] = React.useState("United States");
  const [currency, setCurrency] = React.useState("USD");
  const [denom, setDenom] = React.useState("1");
  const [buy, setBuy] = React.useState("");
  const [sell, setSell] = React.useState("");

  function applyCountry(nextCc, fallbackLabel) {
    const found = COUNTRIES.find((x) => x.cc === nextCc);

    setCc(nextCc);
    setCountry(found?.label || fallbackLabel || country);

    // ✅ always set currency from COUNTRIES (works even if CountrySelect doesn't provide it)
    if (found?.currency) {
      setCurrency(String(found.currency).toUpperCase());
    }

    // always reset denom to 1 when changing country
    setDenom("1");
  }

  function add() {
    const b = Number(buy);
    const s = Number(sell);
    const cur = (currency || "").trim().toUpperCase();

    if (!cur) return alert("Currency required");
    if (!Number.isFinite(b) || !Number.isFinite(s)) return alert("Buy/Sell must be numbers");

    const newRate = {
      id: String(Date.now()),
      cc,
      country,
      currency: cur,
      denom: denom?.trim() ? denom.trim() : "1",
      buy: b,
      sell: s,
      lastEdited: nowIso(),
    };

    setRates((prev) => [newRate, ...prev]);

    // ✅ fast add multiple (keep selected country/currency)
    setDenom("1");
    setBuy("");
    setSell("");
  }

  return (
    <div className="panel" style={{ padding: 14, marginTop: 14 }}>
      <div style={{ fontWeight: 950, marginBottom: 10 }}>Add Rate</div>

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
            valueCc={cc}
            onChange={(c) => {
              // CountrySelect may only provide cc/label — that's enough
              applyCountry(c.cc, c.label);
            }}
          />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Currency</div>
          <input className="input" value={currency} onChange={(e) => setCurrency(e.target.value)} />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Denom</div>
          <input className="input" value={denom} onChange={(e) => setDenom(e.target.value)} />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Buy</div>
          <input className="input" value={buy} onChange={(e) => setBuy(e.target.value)} placeholder="31.00" />
        </div>

        <div>
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 6 }}>Sell</div>
          <input className="input" value={sell} onChange={(e) => setSell(e.target.value)} placeholder="31.08" />
        </div>

        <button className="btnPrimary" type="button" onClick={add}>
          Add
        </button>
      </div>
    </div>
  );
}
