import React from "react";
import UserCard from "./UserCard";

function UserList({ user }) {
  return (
    <div
      className="list"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // flexDirection: "column",
        gap: "10px",
        // border: "2px solid red",
      }}
    >
      <UserCard user={user} />
    </div>
  );
}

export default UserList;
