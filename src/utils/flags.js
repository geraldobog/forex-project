export function flagUrl(cc, size = 80) {
  const code = String(cc || "").toLowerCase();
  return `https://flagcdn.com/w${size}/${code}.png`;
}
