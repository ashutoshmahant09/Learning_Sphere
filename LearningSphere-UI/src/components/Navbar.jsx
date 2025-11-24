import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow-md bg-white">
      <h1 className="text-2xl font-bold text-blue-600">EduStream</h1>

      <div className="space-x-4">
        <Link to="/login">
          <button className="px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Register
          </button>
        </Link>
      </div>
    </nav>
  );
}
