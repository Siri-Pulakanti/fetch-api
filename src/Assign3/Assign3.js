import React from "react";
import Card3 from "./Card3";

function Assign3() {
  const data = [
    {
      postId: 1,
      title: "Getting Started with React",
      author: "Jone Doe",
      content:
        "The useEffect hook in React lets you perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after every render by default, but you can control its execution with dependencies.",
      img: "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-male-user-profile-vector-illustration-isolated-background-man-profile-sign-business-concept_157943-38764.jpg",
      comments: [
        {
          id: 1,
          user: "Sam",
          text: "Very helpful, thanks!",
          img: "https://cdn-icons-png.flaticon.com/256/149/149071.png",
        },
        {
          id: 2,
          user: "Mike",
          text: "Clear explanation!",
          img: "https://cdn-icons-png.flaticon.com/256/149/149071.png",
        },
      ],
    },
    {
      postId: 2,
      title: "Understanding useEffect",
      author: "Jahn Doe",
      content:
        "The useEffect hook in React lets you perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after every render by default, but you can control its execution with dependencies.",
      img: "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg",
      comments: [
        {
          id: 3,
          user: "Emily",
          text: "Exactly what I needed",
          img: "https://cdn-icons-png.flaticon.com/256/149/149071.png",
        },
      ],
    },
  ];
  return (
    <div>
      {data.map((data) => (
        <Card3 data={data} key={data.postId} />
      ))}
    </div>
  );
}

export default Assign3;
