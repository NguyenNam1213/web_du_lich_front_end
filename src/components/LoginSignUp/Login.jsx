import React from "react";
import { useNavigate } from "react-router-dom";
import email_icon from "../../assets/email.png";
import password_icon from "../../assets/password.png";
import "./LoginSignUp.css";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    console.log("Login clicked");
  };

  const handleToSignUp = () => {
    navigate("/signup");
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">Login</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={email_icon} alt="email" />
          <input type="email" placeholder="Email" />
        </div>
        <div className="input">
          <img src={password_icon} alt="password" />
          <input type="password" placeholder="Password" />
        </div>
      </div>
      <div className="forgot-password">
        Forgot password? <span>Click here</span>
      </div>

      <div className="submit-container">
        <div className="submit" onClick={handleToSignUp}>
          Sign Up
        </div>
        <div className="submit" onClick={handleLogin}>
          Login
        </div>
      </div>
    </div>
  );
};

export default Login;
