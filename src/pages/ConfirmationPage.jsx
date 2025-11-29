import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ConfirmationPage = () => {
  const location = useLocation();
  
  // Try to get the order data passed from the checkout page
  const orderData = location.state;

  // If a user lands on this page directly without coming from checkout
  // (meaning location.state is null), we redirect them to the home page.
  if (!orderData) {
    return <Navigate to="/" replace />;
  }

  const { customerName, total } = orderData;

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <CheckCircle className="h-16 w-16 text-green-500" />
      
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Thank you for your order, {customerName}!
      </h1>
      
      <p className="mt-4 text-lg text-gray-600">
        Your order for <strong>${total}</strong> has been placed successfully.
      </p>
      
      <p className="mt-2 text-gray-500">
        We've sent a confirmation email to you (not really, this is a demo!).
      </p>
      
      <div className="mt-10">
        <Link
          to="/"
          className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ConfirmationPage;
