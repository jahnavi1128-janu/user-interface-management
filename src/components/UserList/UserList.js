import React from "react";
import "./UserList.css";
import UserCard from "../UserCard/UserCard";

const UserList = ({ users, onAdd, onEdit, onDelete }) => {
  return (
    <div className="userpro-userlist">
      <div className="userpro-userlist-header">
        <div className="userpro-userlist-title">User Management</div>
        <button className="userpro-add-btn" onClick={onAdd}>
          + Add User
        </button>
      </div>

      {users.length === 0 ? (
        <p>No users found. Add new users to get started.</p>
      ) : (
        users.map((user) => (
          <UserCard key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default UserList;
