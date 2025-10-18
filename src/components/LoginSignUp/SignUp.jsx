import React from "react";
import { useNavigate } from "react-router-dom";
import email_icon from "../../assets/email.png";
import user_icon from "../../assets/person.png";
import password_icon from "../../assets/password.png";
import "./LoginSignUp.css";

const Signup = () => {
  const navigate = useNavigate();

  const handleSignUp = () => {
    console.log("Sign up clicked");
  };

  const handleToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">Sign up</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={user_icon} alt="user" />
          <input type="text" placeholder="Username" />
        </div>
        <div className="input">
          <img src={email_icon} alt="email" />
          <input type="email" placeholder="Email" />
        </div>
        <div className="input">
          <img src={password_icon} alt="password" />
          <input type="password" placeholder="Password" />
        </div>
      </div>

      <div className="submit-container">
        <div className="submit" onClick={handleSignUp}>
          Sign Up
        </div>
        <div className="submit" onClick={handleToLogin}>
          Login
        </div>
      </div>
    </div>
  );
};

export default Signup;
