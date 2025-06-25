import React, { useState } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";

const LoginSignupPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = activeTab === "login" ? "/auth/login" : "/auth/signup";
      const payload =
  activeTab === "login"
    ? { email: formData.email, password: formData.password }        // ✅ CORRECT
    : formData;

      console.log("Sending formData:", payload); // debug
      const res = await axios.post(endpoint, payload);
      const { token, userId, username } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("username", username);
      window.dispatchEvent(new Event("userLogin"));
      navigate("/");
    } catch(err) {
      console.error("Signup/Login error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Signup/Login failed");
    };
    
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <div className="flex mb-6">
          <button
            className={`flex-1 py-2 rounded-l-2xl font-bold text-white ${
              activeTab === "login" ? "bg-blue-600" : "bg-gray-300 text-gray-800"
            }`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 rounded-r-2xl font-bold text-white ${
              activeTab === "signup" ? "bg-purple-600" : "bg-gray-300 text-gray-800"
            }`}
            onClick={() => setActiveTab("signup")}
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="w-full py-2 text-white font-bold rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-transform"
          >
            {activeTab === "login" ? "Login" : "Signup"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginSignupPage;
