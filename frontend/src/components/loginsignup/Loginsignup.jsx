import './loginsignup.css';
import email_icon from "../../assets/email-icon.png";
import person_icon from "../../assets/person-icon.png";
import password_icon from "../../assets/password-icon.png";
import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Loginsignup = () => {
  const [action, setAction] = useState('Register');
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const redirectToLogin = () => {
    navigate("/auth");
  };

  const onRegister = async () => {
    if (!username || !password) {
      alert("Username and Password are required");
      return;
    }

    try {
      const resp = await axios.post("http://localhost:3000/users/register", {
        username,
        password
      });
      console.log("Registration Success:", resp.data);
      redirectToLogin('/auth');  // navigate after success
    } catch (err) {
      console.error("Error during registration:", err.response?.data || err.message);
      alert("Registration failed");
    }
  };

  const onLogin = async () => {
    if (!username || !password) {
      alert("Username and Password are required");
      return;
    }

    try {
      const resp = await axios.post("http://localhost:3000/users/login", {
        username,
        password
      });
      console.log("Login Success:", resp.data);
      redirectToLogin();  // navigate after success
    } catch (err) {
      console.error("Error during login:", err.response?.data || err.message);
      alert("Login failed");
    }
  };

  return (
    <div className="contain">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        <div className="input">
          <img src={person_icon} alt="person" />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input">
          <img src={password_icon} alt="password" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      {action === "Login" && (
        <div className="forgot-password">
          Lost Password?{" "}
          <span onClick={() => alert("Password reset coming soon!")}>Click Here</span>
        </div>
      )}

      <div className="submit-container">
        {action === "Register" ? (
          <button type="submit" className='submit' onClick={onRegister}>
            Register
          </button>
        ) : (
          <button type="submit" className='submit' onClick={onLogin}>
            Login
          </button>
        )}
      </div>

      <div className="toggle-action">
        {action === "Login" ? (
          <p>Don't have an account? <span onClick={() => setAction("Register")}>Register</span></p>
        ) : (
          <p>Already have an account? <span onClick={() => setAction("Login")}>Login</span></p>
        )}
      </div>
    </div>
  );
};

export default Loginsignup;
