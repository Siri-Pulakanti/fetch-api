import React from "react";
import Notification from "./components/Notfication";
import Stats from "./components/Stats";
import Tasks from "./components/Tasks";
function Assign4() {
  const dashboard = {
    stats: {
      users: 1250,
      sales: 45800,
      activeSubscriptions: 320,
    },
    notifications: [
      { id: 1, message: "New user signed up", time: "2025-08-10T10:15:00Z" },
      { id: 2, message: "Order #ORD123 shipped", time: "2025-08-10T12:45:00Z" },
    ],
    tasks: [
      {
        id: 101,
        title: "Deploy new version",
        assignedTo: "Alice",
        subtasks: [
          { id: 1, title: "Update API", completed: true },
          { id: 2, title: "Push frontend changes", completed: false },
        ],
      },
      {
        id: 102,
        title: "Review PR #56",
        assignedTo: "Bob",
        subtasks: [],
      },
    ],
  };

  return (
    <div className="m-3 p-3 w-50">
      <h3 className="text-start">Stats Overview</h3>
      <Stats stats={dashboard.stats} />
      <h3 className="text-start">Notifications</h3>

      <div className="">
        <Notification
          notifications={dashboard.notifications}
          key={dashboard.notifications.id}
        />
      </div>
      <h3 className="text-start mt-4">Tasks</h3>

      <div>
        <Tasks tasks={dashboard.tasks} key={dashboard.tasks.id} />
      </div>
    </div>
  );
}

export default Assign4;
