import React from "react";

export default function FilterBar({ value, onChange }) {
  return (
    <div className="filter-bar">
      <label htmlFor="activity-search">Kërko sipas emrit ose kategorisë</label>
      <input
        id="activity-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="p.sh. poster"
      />
    </div>
  );
}
