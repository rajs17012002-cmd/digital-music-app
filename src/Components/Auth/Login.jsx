import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

const Login = () => {
  const navigate = useNavigate();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/login", {
        emailOrUsername,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <form onSubmit={handleLogin} className="w-full max-w-md px-6">

        <h1 className="text-3xl font-bold text-center mb-8">🎵 Digital Music</h1>

        {error && (
          <p className="text-red-500 text-center mb-4">{error}</p>
        )}

        <input
          className="w-full mb-4 px-4 py-3 bg-black border border-gray-600 rounded-md"
          placeholder="Email or Username"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-6 px-4 py-3 bg-black border border-gray-600 rounded-md"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-black font-bold py-3 rounded-full"
        >
          Login
        </button>
        <p className="text-center mt-4">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-400 underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
