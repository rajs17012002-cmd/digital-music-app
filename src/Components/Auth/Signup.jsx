import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (
      !name ||
      !username ||
      !mobile ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await API.post("/signup", {
        name,
        username,
        mobile,
        email,
        password,
        confirmPassword,
      });

      setMessage(res.data.message || "Signup successful!");

      // Clear form
      setName("");
      setUsername("");
      setMobile("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message || "Signup failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md px-6"
      >
        <div className="flex justify-center mb-8">
          <h1 className="text-3xl font-bold">🎵 Digital Music</h1>
        </div>

        <h2 className="text-4xl font-bold text-center mb-8">
          Sign up to start listening
        </h2>

        {error && (
          <p className="text-red-500 text-center mb-4">{error}</p>
        )}

        {message && (
          <p className="text-green-500 text-center mb-4">{message}</p>
        )}

        <div className="mb-4">
          <label className="block text-sm mb-2">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Mobile</label>
          <input
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm mb-2">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-black border border-gray-600
                       focus:outline-none focus:border-green-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-black font-bold py-3 rounded-full
                     hover:scale-105 transition mb-6"
        >
          Signup
        </button>

        <p className="text-center text-gray-400 text-sm mt-8">
          Already have an account?{" "}
          <a href="/login" className="text-white underline">
            Log in here
          </a>
        </p>
      </form>
    </div>
  );
};

export default Signup;
