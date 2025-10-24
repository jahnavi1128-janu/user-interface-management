import React from "react";
import "./UserCard.css";

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="userpro-usercard">
      <div className="userpro-user-info">
        <img
          src={user.avatar || "https://via.placeholder.com/60"}
          alt={user.name}
          className="userpro-user-avatar"
        />
        <div className="userpro-user-details">
          <div className="userpro-user-name">{user.name}</div>
          <div className="userpro-user-role">{user.role}</div>
          <div className="userpro-user-email">{user.email}</div>
        </div>
      </div>
      <div className="userpro-actions">
        <button className="userpro-btn-edit" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button className="userpro-btn-delete" onClick={() => onDelete(user.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
