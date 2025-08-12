// import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import Comment from "./Comment";

function Card3({ data }) {
  return (
    <div
      className="card my-3 shadow-sm"
      style={{ maxWidth: "500px", margin: "auto" }}
    >
      {/* Author Section */}
      <div className="card-header bg-white border-0 d-flex align-items-center">
        <img
          src={data.img}
          alt="profile"
          className="rounded-circle me-2"
          style={{ width: "40px", height: "40px", objectFit: "cover" }}
        />
        <strong>{data.author}</strong>
      </div>

      {/* Main Content Image */}
      {/* <img
        src={data.img}
        className="card-img-top"
        alt={data.title}
        style={{ objectFit: "cover", maxHeight: "500px" }}
      /> */}

      {/* Caption */}
      <div className="card-body p-3 text-start ">
        <p className="mb-1 fs-3">
          <strong>{data.author}</strong> {data.title}
        </p>
        <p className="text-muted fs-4">{data.content}</p>
      </div>

      {/* Comments */}
      <ul className="list-group list-group-flush text-start">
        {data.comments.map((comment) => (
          <Comment comment={comment} key={comment.id} />
        ))}
      </ul>
    </div>
  );
}

export default Card3;
