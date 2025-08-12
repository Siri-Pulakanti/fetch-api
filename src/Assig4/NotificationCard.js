import React from "react";

function NotificationCard({ icon, time, message }) {
  return (
    <ul className="list-group list-group-flush">
      <p className="d-flex align-items-center gap-3 m-3">
        {icon} <em>{time}</em>
        <strong>{message}</strong>
      </p>
    </ul>
  );
}

export default NotificationCard;
