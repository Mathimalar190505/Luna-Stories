import React from "react";

import { Link } from "react-router-dom";
import { useAuth } from "../context/ContextProvider.jsx";
import { useNavigate } from "react-router-dom";

function Navbar({ setQuery, setSelectedDate }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="w-full bg-gradient-to-r from-purple-200 via-purple-100 to-purple-200 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* LEFT – Logo */}
                <div className="text-2xl font-semibold text-purple-700">
                    Luna <span className="text-pink-400">Stories</span>
                </div>

                {/* CENTER – Search */}

                <div className="flex-1 mx-10">
                    <div className="relative w-full">
                        {/* Search input */}
                        <input
                            type="text"
                            placeholder="Search by title or content..."
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full px-5 py-2 pr-12 rounded-full border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
                        />
                        {/* Date picker overlay */}
                        <input
                            type="date"
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 opacity-0 cursor-pointer"/>

                        {/* Calendar icon */}
                        <span className="absolute right-3 top-3/4 -translate-y-1/2 text-purple-500 pointer-events-none">
                            📅
                        </span>
                    </div>
                </div>



                {/* RIGHT – Auth Buttons */}
                <div className="flex items-center gap-4">
                    {!user ? (
                        <>
                            <Link
                                to="/login"
                                className="text-purple-700 font-medium hover:text-purple-900 transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="px-5 py-2 rounded-full bg-purple-400 text-white font-medium hover:bg-purple-500 transition"
                            >
                                Sign Up
                            </Link>
                        </>
                    ) :
                        (
                            <>
                                <span className="text-purple-700 font-medium">
                                    Hi, {user.name}
                                </span>

                                <button
                                    onClick={handleLogout}
                                    className="px-5 py-2 rounded-full bg-pink-400 text-white font-medium hover:bg-pink-500 transition"
                                >
                                    Logout
                                </button>
                            </>
                        )
                    }


                </div>
            </div>
        </nav>
    );
}

export default Navbar;
