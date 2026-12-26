import React, { useState } from "react";

const API = "https://zerodha-backend-arwu.onrender.com";

const Signup = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const res = await fetch(API + (isLogin ? "/login" : "/signup"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message);
      if (data.token) {
        const login = new URLSearchParams({ token: data.token, name: data.name });
        window.location.href = "https://zerodha-clone-rust-phi.vercel.app/#" + login;
      }
    } catch {
      setMessage("Server not reachable. Try again in a minute.");
    }
  };

  const field = (name, type, label) => (
    <input className="form-control mb-3" name={name} type={type} placeholder={label}
      aria-label={label} value={form[name]} onChange={change} required
      minLength={name === "password" ? 8 : undefined} />
  );

  return (
    <div className="container py-5" style={{ maxWidth: "420px" }}>
      <h1 className="fs-3 mb-4">{isLogin ? "Log in" : "Create your account"}</h1>
      <form onSubmit={submit}>
        {!isLogin && field("name", "text", "Full name")}
        {field("email", "email", "Email")}
        {field("password", "password", "Password (8+ characters)")}
        <button className="btn btn-primary w-100">{isLogin ? "Log in" : "Sign up"}</button>
      </form>
      <p className="mt-3" role="status">{message}</p>
      <button className="btn btn-link p-0" onClick={() => { setIsLogin(!isLogin); setMessage(""); }}>
        {isLogin ? "New here? Sign up" : "Already registered? Log in"}
      </button>
    </div>
  );
};

export default Signup;
