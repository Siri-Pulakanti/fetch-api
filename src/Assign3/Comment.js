import React from "react";

function Comment({ comment }) {
  return (
    <li className="list-group-item p-2 border-0">
      <img
        src={comment.img}
        alt="profile"
        className="rounded-circle me-2"
        style={{ width: "20px", height: "20px", objectFit: "cover" }}
      />
      <strong>{comment.user}</strong> {comment.text}
    </li>
  );
}

export default Comment;
