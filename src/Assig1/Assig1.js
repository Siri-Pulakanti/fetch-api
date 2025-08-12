import React from "react";
import Card1 from "./Card1";

function Assign1() {
  const objs = [
    {
      id: 1,
      name: "Wireless Mouse",
      price: 599,
      image: "https://picsum.photos/seed/picsum/200/300",
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 2499,
      image: "https://picsum.photos/seed/picsum/200/300",
    },
    {
      id: 3,
      name: "HD Monitor",
      price: 7999,
      image: "https://picsum.photos/seed/picsum/200/300",
    },
  ];
  return (
    <div className="App card-group">
      {objs.map((obj) => (
        <div key={obj.id}>
          <Card1 name={obj.name} price={obj.price} image={obj.image} />
        </div>
      ))}
    </div>
  );
}

export default Assign1;
