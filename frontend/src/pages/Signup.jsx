import React from "react";
import { useState } from "react";
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";


function Signup() {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();
    const handleSumbit = async(e) =>{
        e.preventDefault();
        try{
            const response= await axios.post(
                "http://localhost:5000/api/auth/register",
                {name,email,password}
            )
            if(response.data.success){
                navigate('/login')
            }

        }
        catch(err){
            console.log(err);

        }
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200 px-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-semibold text-center text-purple-700 mb-6">
          Signup
        </h2>

        <form className="space-y-5" onSubmit={handleSumbit}>
          <div className="flex flex-col">
            <label htmlFor="name" className="mb-2 text-purple-600 font-medium">
              Name
            </label>
            <input
              type="text"
              onChange={(e)=>setName(e.target.value)}
              placeholder="Enter your name"
              className="px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none bg-white/80"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="mb-2 text-purple-600 font-medium">
              Email
            </label>
            <input
              type="email"
              onChange={(e)=>setEmail(e.target.value)}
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
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Enter your password"
              className="px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none bg-white/80"
            />
          </div>

          <button className="w-full py-3 mt-2 rounded-xl bg-purple-400 text-white font-semibold hover:scale-105 transform transition duration-300">
            Signup
          </button>

          <p className="text-center text-purple-600 mt-4">
            Already have an account?{" "}
            <Link to='/login' className="text-pink-400">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
