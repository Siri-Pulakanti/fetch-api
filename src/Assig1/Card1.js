import React from "react";

function Card1({ name, price, image }) {
  return (
    <div className="card">
      <img className="card-img-top" src={image} />

      <h4 className="card-title">{name}</h4>
      <h4 className="card-title">{price}</h4>
    </div>
  );
}

export default Card1;
