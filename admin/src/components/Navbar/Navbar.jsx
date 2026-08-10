import React from "react";

const Navbar = ({ setToken }) => {
  const logout = () => {
    localStorage.removeItem("admin_token");
    setToken("");
  };

  return (
    <div className="navbar">
      <div className="logo">🍛 Habesha Eats — Admin</div>
      <button className="badge" onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;
