import React, { useState, useEffect } from "react";
import "./PopupForm.css";

const PopupForm = ({ onClose, onSave, user }) => {
  const [formData, setFormData] = useState({
    id: Date.now(),
    name: "",
    role: "",
    email: "",
    avatar: "",
  });

  useEffect(() => {
    if (user) setFormData(user);
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in all fields");
      return;
    }
    onSave(formData);
  };

  return (
    <div className="userpro-popup-overlay">
      <div className="userpro-popup">
        <h3>{user ? "Edit User" : "Add New User"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Role (e.g. Administrator)"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Avatar URL (optional)"
            value={formData.avatar}
            onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
          />

          <div className="userpro-popup-btns">
            <button type="button" className="userpro-popup-btn userpro-popup-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="userpro-popup-btn userpro-popup-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
