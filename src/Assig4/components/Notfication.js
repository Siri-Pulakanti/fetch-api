import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import NotificationCard from "../NotificationCard";
function Notification({ notifications }) {
  return (
    <div className="card">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          icon={<FontAwesomeIcon icon={faBell} />}
          time={notification.time}
          message={notification.message}
        />
      ))}
    </div>
  );
}

export default Notification;
