import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const { getTotalCartAmount, token, user, logout } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <Link to="/" className="logo">🍛 Habesha Eats</Link>
      <ul className="navbar-menu">
        <Link to="/">Home</Link>
        <a href="#explore-menu">Menu</a>
        <a href="#footer">Contact</a>
      </ul>
      <div className="navbar-right">
        <Link to="/cart" className="cart-icon">
          🛒 {getTotalCartAmount() > 0 && <span className="cart-dot"></span>}
        </Link>
        {!token ? (
          <button className="signin-btn" onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className="navbar-profile">
            <span>👤 {user?.name?.split(" ")[0] || "Account"}</span>
            <div className="profile-dropdown">
              <p onClick={() => navigate("/myorders")}>📦 My Orders</p>
              <p onClick={() => { logout(); navigate("/"); }}>🚪 Logout</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
