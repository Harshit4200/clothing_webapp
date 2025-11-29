// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="container mx-auto px-6 py-10 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ReactStore. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 mt-4">
          <Link to="/about" className="hover:text-white">About Us</Link>
          <Link to="/contact" className="hover:text-white">Contact</Link>
          <Link to="/policy/privacy" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}