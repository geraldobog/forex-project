import React from "react";

const PALETTES = [
  { id: "midnight", name: "Midnight" },
  { id: "snow", name: "Snow" },
  { id: "ocean", name: "Ocean" },
  { id: "ember", name: "Ember" },
];

export default function PalettePicker() {
  const [value, setValue] = React.useState(
    () => localStorage.getItem("palette") || "midnight"
  );

  React.useEffect(() => {
    // IMPORTANT: data-palette must match theme.css selectors
    document.documentElement.setAttribute("data-palette", value);
    localStorage.setItem("palette", value);
  }, [value]);

  return (
    <select className="btn" value={value} onChange={(e) => setValue(e.target.value)}>
      {PALETTES.map((p) => (
        <option key={p.id} value={p.id}>
          {p.name}
        </option>
      ))}
    </select>
  );
}
