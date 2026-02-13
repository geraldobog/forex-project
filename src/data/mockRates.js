const now = () => new Date().toISOString();

export const INITIAL_RATES = [
  {
    id: "usd-50-100",
    currency: "USD",
    denom: "$50-100",
    country: "United States",
    cc: "us",
    buy: 31.0,
    sell: 31.08,
    lastEdited: now(),
  },
  {
    id: "eur-100-500",
    currency: "EUR",
    denom: "100-500",
    country: "European Union",
    cc: "eu",
    buy: 36.75,
    sell: 36.85,
    lastEdited: now(),
  },
  {
    id: "jpy",
    currency: "JPY",
    denom: "",
    country: "Japan",
    cc: "jp",
    buy: 0.2020,
    sell: 0.2035,
    lastEdited: now(),
  },
];
