import React, { useState } from 'react';
// 1. Import useNavigate to handle the search
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/features/authSlice';
// 2. Import all the icons we'll need
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // 3. Get the navigate function

  // State for the search bar input
  const [searchTerm, setSearchTerm] = useState('');
  // State for the mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- Get Redux State ---
  const cartItems = useSelector((state) => state.cart.items);
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // --- Styling Callbacks for NavLink ---
  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-sm font-semibold text-blue-600'
      : 'text-sm font-semibold text-gray-600 hover:text-gray-900';
  
  const mobileNavLinkClass = ({ isActive }) =>
    isActive
      ? 'block px-3 py-2 rounded-md text-base font-medium text-white bg-blue-700'
      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700';

  // --- Event Handlers ---
  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
    setIsMobileMenuOpen(false); // Close mobile menu on logout
    navigate('/');
  };

  // --- 4. THIS IS THE FIXED SEARCH LOGIC ---
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // We don't fetch here! We just navigate.
      // The SearchResultsPage will do all the work.
      navigate(`/search?q=${searchTerm.trim()}`);
      setSearchTerm(''); // Clear the search bar
      setIsMobileMenuOpen(false); // Close mobile menu
    }
  };
  // --- END OF FIX ---

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo/Brand Name */}
          <div className="flex-shrink-0">
            <NavLink to="/">
              <span className="text-2xl font-bold text-gray-900">E-Store</span>
            </NavLink>
          </div>

          {/* Main Nav Links (Desktop) */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
          </div>

          {/* Search, Auth, Cart (Desktop) */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-6">
            
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="h-9 w-48 rounded-md border border-gray-300 pl-3 pr-8 text-sm focus:border-blue-500 focus:ring-blue-500"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700">
                <Search size={18} />
              </button>
            </form>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="group relative">
                <NavLink to="/account" className="flex items-center text-sm font-semibold text-gray-600 hover:text-gray-900">
                  <User size={20} className="mr-1" />
                  Hi, {user?.name || 'User'}
                </NavLink>
                {/* Desktop Dropdown */}
                <div className="absolute right-0 top-full z-10 hidden w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 group-hover:block">
                  <NavLink to="/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Account</NavLink>
                  <a href="#" onClick={handleLogout} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Log Out</a>
                </div>
              </div>
            ) : (
              <NavLink to="/login" className={navLinkClass}>
                <User size={20} />
              </NavLink>
            )}

            {/* Cart */}
            <NavLink to="/cart" className="relative text-gray-600 hover:text-gray-900">
              <ShoppingBag size={24} />
              {totalItemsInCart > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {totalItemsInCart}
                </span>
              )}
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </nav>

      {/* --- Mobile Menu (Dropdown) --- */}
      {isMobileMenuOpen && (
        <div className="sm:hidden" id="mobile-menu">
          {/* This is a separate div for the dark background */}
          <div className="space-y-1 px-2 pb-3 pt-2 bg-gray-800">
            <NavLink to="/" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)} end>Home</NavLink>
            <NavLink to="/products" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Products</NavLink>
            
            {/* Search in Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative px-3 pt-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="h-10 w-full rounded-md border border-gray-600 bg-gray-700 pl-3 pr-10 text-white focus:border-blue-500 focus:ring-blue-500"
              />
              <button type="submit" className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <Search size={18} />
              </button>
            </form>

            {/* Auth & Cart in Mobile */}
            <div className="border-t border-gray-700 pt-4 mt-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center px-3">
                    <User size={24} className="text-gray-300" />
                    <div className="ml-3">
                      <div className="text-base font-medium text-white">{user?.name || 'User'}</div>
                      <div className="text-sm font-medium text-gray-400">{user?.email}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1">
                    <NavLink to="/account" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>My Account</NavLink>
                    <a href="#" onClick={handleLogout} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">Log Out</a>
                  </div>
                </>
              ) : (
                <NavLink to="/login" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Log In</NavLink>
              )}
              {/* Mobile Cart Link */}
              <NavLink to="/cart" className={`${mobileNavLinkClass} flex justify-between items-center`} onClick={() => setIsMobileMenuOpen(false)}>
                <span>Cart</span>
                {totalItemsInCart > 0 && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {totalItemsInCart}
                  </span>
                )}
              </NavLink>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};

export default Header;