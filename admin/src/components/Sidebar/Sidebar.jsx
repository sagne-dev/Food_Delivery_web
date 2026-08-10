import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>📊 Dashboard</NavLink>
      <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>➕ Add Item</NavLink>
      <NavLink to="/list" className={({ isActive }) => (isActive ? "active" : "")}>📋 Food List</NavLink>
      <NavLink to="/orders" className={({ isActive }) => (isActive ? "active" : "")}>📦 Orders</NavLink>
      <NavLink to="/users" className={({ isActive }) => (isActive ? "active" : "")}>👥 Users</NavLink>
    </div>
  );
};

export default Sidebar;
