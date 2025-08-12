import React from "react";

function StatsCard({ icon, ele, name }) {
  return (
    <div className="border rounded">
      {icon}
      <h4>{name}</h4>
      <strong>{ele}</strong>
    </div>
  );
}

export default StatsCard;
