// src/pages/TvPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import AppShell from "../components/AppShell";
import ForexRateList from "../components/ForexRateList";
import { listRates } from "../api/ratesRepo";

export default function TvPage() {
  const [rates, setRates] = React.useState([]);
  const [lastUpdate, setLastUpdate] = React.useState(new Date());
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const refreshSeconds = 2;

  async function refresh() {
    try {
      const data = await listRates(); // local now, Cloudflare later
      setRates(Array.isArray(data) ? data : []);
      setLastUpdate(new Date());
    } catch (e) {
      // keep previous rates if fetch fails
      setLastUpdate(new Date());
    }
  }

  React.useEffect(() => {
    refresh();
    const t = setInterval(refresh, refreshSeconds * 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  }

  React.useEffect(() => {
    function onFsChange() {
      setIsFullscreen(!!document.fullscreenElement);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        // ESC exits fullscreen automatically; this keeps the label updated
        setIsFullscreen(!!document.fullscreenElement);
      }
    }
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AppShell
      fullBleed
      headerLeft={
        <div>
          <div style={{ fontSize: 22, fontWeight: 950, letterSpacing: 0.5 }}>
            FOREX RATES
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
            Refresh: {refreshSeconds}s • Last update: {lastUpdate.toLocaleTimeString()} • Double-click fullscreen
          </div>
        </div>
      }
      headerRight={
        <div style={{ display: "flex", gap: 10 }}>
          <Link className="btn" to="/dashboard">
            Exit TV Mode
          </Link>
          <button className="btn" onClick={toggleFullscreen}>
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
          <button className="btn" onClick={refresh}>
            Refresh Now
          </button>
        </div>
      }
    >
      <div
        onDoubleClick={toggleFullscreen}
        style={{
          padding: 20,
        }}
      >
        <ForexRateList rates={rates} scale={1.35} showEdited={false} />
      </div>
    </AppShell>
  );
}
