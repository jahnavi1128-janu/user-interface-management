import React, { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";
import UserList from "./components/UserList/UserList";
import PopupForm from "./components/PopupForm/PopupForm";

function App() {
  const [users, setUsers] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // ✅ Load users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // ✅ Add user with unique ID
  const handleAddUser = (newUser) => {
    const userWithId = { ...newUser, id: Date.now() }; // gives unique ID
    setUsers((prevUsers) => [...prevUsers, userWithId]);
    localStorage.setItem("users", JSON.stringify([...users, userWithId]));
  };

  // ✅ Update existing user
  const handleUpdateUser = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  // ✅ Delete user
  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prevUsers) => prevUsers.filter((u) => u.id !== id));
    }
  };

  // ✅ Open edit form
  const openEditForm = (user) => {
    setEditingUser(user);
    setIsPopupOpen(true);
  };

  return (
    <div className="userpro-app">
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <UserList
          users={users}
          onAdd={() => {
            setEditingUser(null);
            setIsPopupOpen(true);
          }}
          onEdit={openEditForm}
          onDelete={handleDeleteUser}
        />
      </div>

      {isPopupOpen && (
        <PopupForm
          onClose={() => setIsPopupOpen(false)}
          onSave={(user) => {
            if (editingUser) handleUpdateUser(user);
            else handleAddUser(user);
            setIsPopupOpen(false);
          }}
          user={editingUser}
        />
      )}
    </div>
  );
}

export default App;
