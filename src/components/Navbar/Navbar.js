import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="userpro-navbar">
      <div className="userpro-search">
        <i className="fa fa-search" />
        <input type="text" placeholder="Search..." />
      </div>

      <div className="userpro-profile">
        <div className="userpro-profile-name">Admin User</div>
        <div className="userpro-profile-icon">A</div>
      </div>
    </div>
  );
};

export default Navbar;
