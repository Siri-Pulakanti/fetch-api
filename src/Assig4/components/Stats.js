import { faCube, faUsd, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import StatsCard from "./StatsCard";
function Stats({ stats }) {
  return (
    <div className="row ">
      <p className="col">
        {/* <FontAwesomeIcon icon={faUserCircle} /> */}
        <StatsCard
          icon={<FontAwesomeIcon icon={faUserCircle} />}
          name="User"
          ele={stats.users}
        />
      </p>
      <p className="col">
        {/* <FontAwesomeIcon icon={faUserCircle} /> */}
        <StatsCard
          icon={<FontAwesomeIcon icon={faUsd} />}
          name="Sales"
          ele={stats.sales}
        />
      </p>
      <p className="col">
        {/* <FontAwesomeIcon icon={faUserCircle} /> */}
        <StatsCard
          icon={<FontAwesomeIcon icon={faCube} />}
          name="Active Subscriptions"
          ele={stats.activeSubscriptions}
        />
      </p>
    </div>
  );
}

export default Stats;
