import React from "react";
import "./UserCard.css"; // optional for styling

const UserCard = ({ name, age, bio }) => {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>{bio}</p>
    </div>
  );
};

export default UserCard;
