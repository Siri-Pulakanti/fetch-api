import React from "react";

function Card4({ dashboard }) {
  return (
    <div>
      <p>
        Stats Row({dashboard.stats.users},{dashboard.stats.sales},
        {dashboard.stats.activeSubscriptions})
      </p>
    </div>
  );
}

export default Card4;
