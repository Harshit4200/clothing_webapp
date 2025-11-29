import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../../store/features/authSlice';

const AccountDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Get the user's info from the auth state
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    // Dispatch the logout action
    dispatch(logout());
    // Send the user back to the homepage
    navigate('/');
  };

  if (!user) {
    // This shouldn't happen if the route is protected, but it's good practice
    return <p>Loading...</p>;
  }

  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
      <p className="mt-2 text-lg text-gray-600">
        Welcome back, <span className="font-semibold">{user.name}</span>!
      </p>
      
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Placeholder link for Order History */}
        <Link 
          to="/account/orders" 
          className="rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <h3 className="text-lg font-semibold text-gray-800">Order History</h3>
          <p className="mt-2 text-sm text-gray-500">View your past orders</p>
        </Link>
        
        {/* Placeholder link for Wishlist */}
        <Link 
          to="/account/wishlist" 
          className="rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <h3 className="text-lg font-semibold text-gray-800">My Wishlist</h3>
          <p className="mt-2 text-sm text-gray-500">See your saved items</p>
        </Link>
      </div>

      <div className="mt-12">
        <button
          onClick={handleLogout}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default AccountDashboard;
