import React from "react";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="userpro-sidebar">
      <div className="userpro-sidebar-logo">UserPro</div>
      <div className="userpro-sidebar-menu">
        <a href="#d" className="userpro-sidebar-item active">Dashboard</a>
        <a href="#u" className="userpro-sidebar-item">Users</a>
        <a href="#s" className="userpro-sidebar-item">Settings</a>
      </div>
    </div>
  );
};

export default Sidebar;
