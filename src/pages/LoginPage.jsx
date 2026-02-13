import React from "react";
import { useNavigate, Link } from "react-router-dom";
import AppShell from "../components/AppShell";
import { login } from "../auth/auth";

export default function LoginPage() {
  const nav = useNavigate();
  const [username, setUsername] = React.useState("admin");
  const [password, setPassword] = React.useState("12345");
  const [error, setError] = React.useState("");

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    const session = login(username, password);
    if (!session) return setError("Please enter a username.");
    nav("/dashboard");
  }

  return (
    <AppShell
      headerLeft={<Brand title="Forex Display" sub="Login" />}
      headerRight={<Link className="btn" to="/tv">TV Mode</Link>}
    >
      <div style={{ display: "grid", placeItems: "center", minHeight: "70vh" }}>
        <div className="panel" style={{ width: 420, padding: 18 }}>
          <div style={{ fontSize: 18, fontWeight: 950 }}>Sign in</div>
          <div style={{ opacity: 0.8, marginTop: 6 }}>
            Admin: <b>admin</b> / <b>12345</b> • other users are viewer-only
          </div>

          <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.75 }}>Username</div>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} />

            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 12 }}>Password</div>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            {error ? <div style={{ marginTop: 10, color: "#ff8a8a" }}>{error}</div> : null}

            <button className="btnPrimary" style={{ width: "100%", marginTop: 14 }}>
              Login
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}

function Brand({ title, sub }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: 999,
          background: "linear-gradient(135deg, rgba(0,255,170,1), rgba(0,140,255,1))",
          boxShadow: "0 0 24px rgba(0,255,170,0.25)",
        }}
      />
      <div>
        <div style={{ fontSize: 16, fontWeight: 950 }}>{title}</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}
