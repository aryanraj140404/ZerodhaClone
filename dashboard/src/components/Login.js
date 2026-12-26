import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const { data } = await axios.post("https://zerodha-backend-arwu.onrender.com/login", { email, password });
      if (!data.token) throw new Error("no token");
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      window.location.reload();
    } catch (err) {
      setMessage(err.response?.data?.message || "Server not reachable. Try again in a minute.");
    }
  };

  return (
    <form className="login-box" onSubmit={submit}>
      <img src="/logo.png" alt="Logo" />
      <h2>Log in to your dashboard</h2>
      <input type="email" placeholder="Email" aria-label="Email" required
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" aria-label="Password" required
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Log in</button>
      <p role="status">{message}</p>
      <a href="https://zerodha-clone-mlz4.vercel.app/signup">New here? Sign up</a>
    </form>
  );
};

export default Login;
