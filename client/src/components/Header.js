import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="flex justify-between items-center bg-orange-100 px-6 py-4 shadow-md fixed top-0 w-full z-50">
      <div className="flex items-center space-x-3">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Location_dot_orange.svg/1200px-Location_dot_orange.svg.png" alt="TripTales" className="h-10" />
        <h1 className="text-2xl font-bold text-orange-700">TripTales</h1>
      </div>
      <div className="space-x-4">
        <Link to="/login" className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-xl transition">Login</Link>
        <Link to="/register" className="bg-white hover:bg-orange-100 text-orange-600 border border-orange-400 font-medium px-4 py-2 rounded-xl transition">Register</Link>
      </div>
    </header>
  );
};

export default Header;