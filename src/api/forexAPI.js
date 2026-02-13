// Keep same-origin endpoints to avoid CORS later (Cloudflare Pages + Workers works great)
// When BE ready: uncomment fetch lines and remove throws.

export async function fetchRates() {
  // const res = await fetch("/api/forex");
  // if (!res.ok) throw new Error("Failed to fetch rates");
  // return await res.json();
  throw new Error("fetchRates disabled (uncomment to enable).");
}

export async function createRate(newRate) {
  // const res = await fetch("/api/forex", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(newRate),
  // });
  // if (!res.ok) throw new Error("Failed to create rate");
  // return await res.json();
  throw new Error("createRate disabled.");
}

export async function updateRate(id, patch) {
  // const res = await fetch(`/api/forex/${id}`, {
  //   method: "PUT",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(patch),
  // });
  // if (!res.ok) throw new Error("Failed to update rate");
  // return await res.json();
  throw new Error("updateRate disabled.");
}

export async function deleteRate(id) {
  // const res = await fetch(`/api/forex/${id}`, { method: "DELETE" });
  // if (!res.ok) throw new Error("Failed to delete rate");
  // return true;
  throw new Error("deleteRate disabled.");
}
