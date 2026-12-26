import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import axios from "axios";
import Home from "./components/Home";
import Login from "./components/Login";

// Login sent over by the website after the # (never sent to a server)
const sent = new URLSearchParams(window.location.hash.slice(1));
if (sent.get("token")) {
  localStorage.setItem("token", sent.get("token"));
  localStorage.setItem("name", sent.get("name"));
  window.history.replaceState(null, "", window.location.pathname);
}

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});
axios.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && localStorage.getItem("token")) {
    localStorage.clear();
    window.location.reload();
  }
  return Promise.reject(error);
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={localStorage.getItem("token") ? <Home /> : <Login />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
