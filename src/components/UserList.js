import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]); // store API data
  const [loading, setLoading] = useState(true); // show loading while fetching

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();
        setUsers(data.users); // extract user list from API
        setLoading(false); // done loading
      } catch (error) {
        console.error("Error fetching users:", error);
        setLoading(false); // stop loading on error too
      }
    };

    fetchUsers(); // call the function
  }, []); // empty array → run only once after render

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>👤 User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
