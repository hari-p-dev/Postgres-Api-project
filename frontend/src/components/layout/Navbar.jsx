import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm px-4 py-2 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">FullStack App</Link>
      <div className="flex gap-4 items-center">
        <Link to="/products" className="text-gray-600 hover:text-blue-500">Products</Link>
        {user ? (
          <>
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-500">Dashboard</Link>
            <span className="text-sm font-medium text-gray-700">Hi, {user.firstName || user.username}</span>
            <button onClick={handleLogout} className="text-sm text-red-500 hover:underline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-blue-500">Login</Link>
            <Link to="/register" className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
