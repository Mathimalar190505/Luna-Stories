import React from "react";
import { useState } from "react";
import { useAuth } from "../context/ContextProvider.jsx";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setUser } = useAuth();




  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      )
      if (data.success) {
        localStorage.setItem("token", data.token); // save JWT
        localStorage.setItem("user", JSON.stringify(data.user)); // optional: save user info
        setUser(data.user); // update context state
        navigate("/"); // go to home

      }

    }
    catch (err) {
      console.log(err);

    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200 px-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-semibold text-center text-purple-700 mb-6">
          Login
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>


          <div className="flex flex-col">
            <label htmlFor="email" className="mb-2 text-purple-600 font-medium">
              Email
            </label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none bg-white/80"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="mb-2 text-purple-600 font-medium"
            >
              Password
            </label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none bg-white/80"
            />
          </div>

          <button className="w-full py-3 mt-2 rounded-xl bg-purple-400 text-white font-semibold hover:scale-105 transform transition duration-300">
            Login
          </button>

          <p className="text-center text-purple-600 mt-4">
            Don't have an account?
            <Link to='/register' className="text-pink-400"> Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
