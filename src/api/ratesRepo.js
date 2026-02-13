import { INITIAL_RATES } from "../data/mockRates";

const STORAGE_KEY = "forex_rates_v1";

/**
 * Switch later:
 *   const PROVIDER = "cloudflare";
 */
const PROVIDER = "local"; // "local" | "cloudflare"

// Cloudflare base URL (later)
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

/* ---------------- LOCAL ---------------- */

function local_list() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_RATES;
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : INITIAL_RATES;
  } catch {
    return INITIAL_RATES;
  }
}

function local_saveAll(rates) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rates));
  return true;
}

/* -------------- CLOUDFLARE (prepared) -------------- */
/**
 * Expected endpoints (later):
 * GET    {API_BASE}/rates
 * POST   {API_BASE}/rates
 * PUT    {API_BASE}/rates/:id
 * DELETE {API_BASE}/rates/:id
 *
 * You can implement them with Cloudflare Workers + D1/KV.
 */

async function cf_list() {
  const res = await fetch(`${API_BASE}/rates`);
  if (!res.ok) throw new Error("Failed to fetch rates");
  return await res.json();
}

// Simple migration path: save all at once (optional endpoint)
// PUT {API_BASE}/rates/bulk
async function cf_saveAll(rates) {
  const res = await fetch(`${API_BASE}/rates/bulk`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rates }),
  });
  if (!res.ok) throw new Error("Failed to save rates");
  return await res.json();
}

/* ---------------- PUBLIC API ---------------- */

export async function listRates() {
  if (PROVIDER === "cloudflare") return await cf_list();
  return local_list();
}

export async function saveAllRates(rates) {
  if (PROVIDER === "cloudflare") return await cf_saveAll(rates);
  return local_saveAll(rates);
}
