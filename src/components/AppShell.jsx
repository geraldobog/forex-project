import React from "react";

export default function AppShell({
  headerLeft,
  headerRight,
  children,
  fullBleed = false, // TV page can pass fullBleed
}) {
  return (
    <div className="appShell">
      <header className="header">
        <div style={{ minWidth: 240 }}>{headerLeft}</div>

        <div
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            justifyContent: "flex-end",
            flexWrap: "wrap",
          }}
        >
          {headerRight}
        </div>
      </header>

      <main className="main" style={fullBleed ? { padding: 0 } : undefined}>
        {children}
      </main>
    </div>
  );
}
