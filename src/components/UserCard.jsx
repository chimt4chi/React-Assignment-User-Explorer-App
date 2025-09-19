import React from "react";

function UserCard({ user }) {
  return (
    <div style={{ direction: "flex" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
          // border: "2px solid red",
        }}
      >
        <span>Name: {user.name}</span>
        <span>Email: {user.email}</span>
        <span>Company: {user.company.name}</span>
      </div>
    </div>
  );
}

export default UserCard;
