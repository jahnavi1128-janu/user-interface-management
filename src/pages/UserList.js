import React, { useState, useEffect } from "react";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import UserForm from "../forms/UserForm";
import { getUsers, saveUsers, deleteUser } from "../utils/localStorageHelper";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      const stored = getUsers();
      if (stored.length === 0) setError("No users found. Add new users!");
      setUsers(stored);
      setLoading(false);
    }, 600);
  }, []);

  const handleSave = (userData) => {
    const updatedUsers = editUser
      ? users.map((u) => (u.id === editUser.id ? { ...userData, id: u.id } : u))
      : [...users, { ...userData, id: Date.now() }];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
    setEditUser(null);
  };

  const handleDelete = (id) => {
    deleteUser(id);
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    if (updated.length === 0) setError("No users left.");
  };

  if (loading) return <Loader />;
  if (error && users.length === 0) return <ErrorMessage message={error} />;

  return (
    <div className="user-list-container">
      <div className="actions">
        <button onClick={() => { setShowForm(true); setEditUser(null); }}>
          + Add User
        </button>
      </div>

      <div className="user-grid">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={(u) => { setEditUser(u); setShowForm(true); }}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {showForm && (
        <UserForm
          onClose={() => { setShowForm(false); setEditUser(null); }}
          onSave={handleSave}
          user={editUser}
        />
      )}
    </div>
  );
};

export default UserList;
