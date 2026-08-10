import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {
  const { setToken, setUser, backendUrl } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login"); // "Login" | "Sign Up"
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const onChangeHandler = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const endpoint = currState === "Login" ? "/api/user/login" : "/api/user/register";
    try {
      const res = await axios.post(`${backendUrl}${endpoint}`, data);
      if (res.data.success) {
        setToken(res.data.token);
        setUser(res.data.user);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        toast.success(currState === "Login" ? "Welcome back!" : "Account created!");
        setShowLogin(false);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={onSubmit}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <span onClick={() => setShowLogin(false)}>✕</span>
        </div>
        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
            <input name="name" onChange={onChangeHandler} value={data.name} type="text" placeholder="Your name" required />
          )}
          <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Email" required />
          <input name="password" onChange={onChangeHandler} value={data.password} type="password" placeholder="Password (min 8 characters)" required minLength={8} />
        </div>
        <button type="submit">{currState === "Login" ? "Login" : "Create Account"}</button>
        {currState === "Login" ? (
          <p className="switch-text">New here? <span onClick={() => setCurrState("Sign Up")}>Create an account</span></p>
        ) : (
          <p className="switch-text">Already have an account? <span onClick={() => setCurrState("Login")}>Login</span></p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
