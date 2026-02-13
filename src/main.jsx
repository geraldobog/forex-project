import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import "./theme.css";
import "./global.css";

// Load saved palette
const saved = localStorage.getItem("palette");
if (saved) document.documentElement.setAttribute("data-palette", saved);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
