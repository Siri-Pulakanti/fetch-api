import React from "react";

function TasksCard({ title, assignedTo, subtasks }) {
  return (
    <div className="card p-3 mb-3 text-start">
      <h5>{title}</h5>
      <p className="mb-2">Assigned to: {assignedTo}</p>

      {subtasks && subtasks.length > 0 ? (
        <ul className="list-group list-group-flush">
          {subtasks.map((subtask) => (
            <p key={subtask.id}>
              <input type="checkbox" checked={subtask.completed} />{" "}
              {subtask.title}
            </p>
          ))}
        </ul>
      ) : (
        <p className="text-muted">No subtasks</p>
      )}
    </div>
  );
}

export default TasksCard;
