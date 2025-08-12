import React from "react";
import TasksCard from "./TasksCard";

function Tasks({ tasks, key }) {
  return (
    <div>
      {tasks.map((task) => (
        <TasksCard
          key={task.id}
          title={task.title}
          assignedTo={task.assignedTo}
          subtasks={task.subtasks}
        />
      ))}
    </div>
  );
}

export default Tasks;
