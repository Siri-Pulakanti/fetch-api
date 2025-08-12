import React from "react";
import Card2 from "../Assig2/Card2";

function Assign2() {
  const persons = [
    {
      id: 101,
      name: "Alice Johnson",
      email: "alice@example.com",
      img: "https://picsum.photos/id/237/200/300",

      address: {
        street: "123 Maple Street",
        city: "Springfield",
        zipcode: "12345",
      },
    },
    {
      id: 102,
      name: "Bob Smith",
      email: "bob@example.com",
      img: "https://picsum.photos/id/237/200/300",

      address: {
        street: "456 Oak Avenue",
        city: "Greenville",
        zipcode: "67890",
      },
    },
  ];

  return (
    <div className="row">
      {persons.map((person) => (
        <Card2 person={person} key={person.id} />
      ))}
    </div>
  );
}

export default Assign2;
