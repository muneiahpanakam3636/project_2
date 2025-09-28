import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Navbar() {
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  const nav = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    nav('/');
  };
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">MyBlog</Link>
        <div className="flex gap-3 items-center">
          {user ? (
            <>
              <Link to="/create" className="px-3 py-1 rounded bg-blue-600 text-white">Create</Link>
              <button onClick={handleLogout} className="px-3 py-1 rounded border">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded border">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded bg-green-600 text-white">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
