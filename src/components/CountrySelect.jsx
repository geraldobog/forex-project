import React from "react";
import { createPortal } from "react-dom";
import { COUNTRIES } from "../data/countries";
import { flagUrl } from "../utils/flags";

export default function CountrySelect({ valueCc, onChange }) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [rect, setRect] = React.useState(null);

  const btnRef = React.useRef(null);
  const menuRef = React.useRef(null);

  const selected =
    COUNTRIES.find((c) => c.cc === valueCc) || { cc: valueCc || "us", label: "Select country", currency: "" };

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.label.toLowerCase().includes(query) ||
        c.cc.toLowerCase().includes(query) ||
        (c.currency || "").toLowerCase().includes(query)
    );
  }, [q]);

  function refreshRect() {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    setRect({ left: r.left, top: r.bottom, width: r.width });
  }

  React.useEffect(() => {
    if (!open) return;

    refreshRect();

    function onDocClick(e) {
      const btn = btnRef.current;
      const menu = menuRef.current;

      // ✅ don't close if clicking inside button OR inside menu
      if (btn && btn.contains(e.target)) return;
      if (menu && menu.contains(e.target)) return;

      setOpen(false);
    }

    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }

    function onScrollOrResize() {
      refreshRect();
    }

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        className="btn"
        type="button"
        onClick={() => setOpen((x) => !x)}
        style={{ width: "100%", display: "flex", gap: 10, alignItems: "center" }}
      >
        <img
          src={flagUrl(selected.cc || "us", 40)}
          alt=""
          style={{ width: 18, height: 18, borderRadius: 999 }}
        />
        <span style={{ flex: 1, textAlign: "left" }}>{selected.label}</span>
        <span style={{ opacity: 0.7 }}>{selected.currency ? selected.currency.toUpperCase() : ""}</span>
        <span style={{ opacity: 0.7 }}>▾</span>
      </button>

      {open && rect
        ? createPortal(
            <div
              ref={menuRef}
              style={{
                position: "fixed",
                left: rect.left,
                top: rect.top + 8,
                width: rect.width,
                zIndex: 99999,
                borderRadius: "var(--r-md)",
                border: "1px solid var(--border-2)",
                background: "rgba(10,16,30,0.96)",
                boxShadow: "var(--shadow)",
                overflow: "hidden",
              }}
            >
              <input
                className="input"
                placeholder="Search country / code / currency…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                style={{
                  borderRadius: 0,
                  border: "none",
                  background: "rgba(255,255,255,0.06)",
                }}
                autoFocus
              />

              <div style={{ maxHeight: 280, overflow: "auto" }}>
                {filtered.map((c) => {
                  const active = c.cc === selected.cc;
                  return (
                    <button
                      key={c.cc}
                      type="button"
                      onClick={() => {
                        onChange(c);      // ✅ passes full object inc. currency
                        setOpen(false);
                        setQ("");
                      }}
                      style={{
                        width: "100%",
                        display: "flex",
                        gap: 10,
                        alignItems: "center",
                        padding: "10px 12px",
                        border: "none",
                        background: active ? "rgba(255,255,255,0.06)" : "transparent",
                        color: "var(--text)",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <img
                        src={flagUrl(c.cc, 40)}
                        alt={c.label}
                        style={{ width: 28, height: 28, borderRadius: 999 }}
                      />

                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontWeight: 900 }}>{c.label}</div>
                        <div style={{ fontSize: 12, opacity: 0.7 }}>
                          {c.cc.toUpperCase()}
                        </div>
                      </div>

                      <div style={{ fontWeight: 900, opacity: 0.9 }}>
                        {(c.currency || "").toUpperCase()}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
