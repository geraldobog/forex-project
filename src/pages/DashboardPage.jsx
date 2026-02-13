// src/pages/DashboardPage.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";

import { getSession, logout } from "../auth/auth";
import ForexRateList from "../components/ForexRateList";
import ForexRateEditorList from "../components/ForexRateEditorList";
import AdminAddRate from "../components/AdminAddRate";

import { listRates, saveAllRates } from "../api/ratesRepo";

export default function DashboardPage() {
  const nav = useNavigate();
  const session = getSession();
  const isAdmin = !!session?.isAdmin;

  const [rates, setRates] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  const [mode, setMode] = React.useState("view"); // view | edit
  const [draftRates, setDraftRates] = React.useState(null);
  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await listRates();
      setRates(Array.isArray(data) ? data : []);
    } catch {
      setRates([]);
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  function onLogout() {
    logout();
    nav("/");
  }

  function enterEdit() {
    // structuredClone is supported in modern browsers; fallback if needed:
    const copy = typeof structuredClone === "function"
      ? structuredClone(rates)
      : JSON.parse(JSON.stringify(rates));

    setDraftRates(copy);
    setDirty(false);
    setMode("edit");
  }

  function cancelEdit() {
    setDraftRates(null);
    setDirty(false);
    setMode("view");
  }

  async function saveEdit() {
    if (!draftRates) return;
    setSaving(true);
    try {
      await saveAllRates(draftRates); // local now, Cloudflare later
      setRates(draftRates);
      setDraftRates(null);
      setDirty(false);
      setMode("view");
    } catch (e) {
      alert("Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const shownRates = mode === "edit" ? (draftRates || []) : rates;

  return (
    <AppShell
      headerLeft={
        <div>
          <div style={{ fontWeight: 950 }}>Forex Display</div>
          <div style={{ opacity: 0.75, fontSize: 12 }}>Dashboard</div>
        </div>
      }
      headerRight={
        <>
          <Link className="btn" to="/tv">TV Mode</Link>

          <div style={{ opacity: 0.85 }}>
            <b>{session?.username}</b> ({isAdmin ? "Admin" : "Viewer"})
          </div>

          <button className="btn" onClick={onLogout}>Logout</button>
        </>
      }
    >
      <div className="panel">
        <div className="panelHeader">
          <div>
            <div style={{ fontSize: 18, fontWeight: 950 }}>Market Rates</div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>
              Edit mode uses a draft. Press Save to publish to TV mode.
            </div>
          </div>

          <div className="headerActions">
            <button className="btn" onClick={load} disabled={loading || mode === "edit"}>
              {loading ? "Loading..." : "Reload"}
            </button>

            {!isAdmin ? (
              <div style={{ opacity: 0.75 }}>View only</div>
            ) : mode === "view" ? (
              <>
                <button className="btnPrimary" disabled>View</button>
                <button className="btn" onClick={enterEdit}>Edit</button>
              </>
            ) : (
              <>
                <button className="btn" onClick={cancelEdit} disabled={saving}>
                  Cancel
                </button>
                <button
                  className="btnPrimary"
                  onClick={saveEdit}
                  disabled={!dirty || saving}
                  style={{ opacity: dirty && !saving ? 1 : 0.6 }}
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </>
            )}
          </div>
        </div>

        <div style={{ padding: 12 }}>
          {loading ? (
            <div style={{ opacity: 0.75, padding: 12 }}>Loading rates…</div>
          ) : (
            <ForexRateList rates={shownRates} scale={1} showEdited />
          )}

          {isAdmin && mode === "edit" ? (
            <>
              <AdminAddRate
                setRates={(fn) => {
                  setDraftRates((prev) => fn(prev || []));
                  setDirty(true);
                }}
              />

              <ForexRateEditorList
                rates={draftRates || []}
                setRates={(fn) => {
                  setDraftRates((prev) => fn(prev || []));
                  setDirty(true);
                }}
              />

              <div style={{ marginTop: 10, opacity: 0.75, fontSize: 12 }}>
                Tip: Add/edit multiple rows, then press <b>Save</b> to publish to TV.
              </div>
            </>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
