import React, { useState } from "react";

export default function LoginForm() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    if (loginData.email === "" || loginData.password === "") {
      alert("Please fill all fields");
      return;
    }

    alert("Login successful");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">User Login</h2>

        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          value={loginData.email}
          onChange={handleInput}
          className="login-input"
        />

        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          value={loginData.password}
          onChange={handleInput}
          className="login-input"
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
