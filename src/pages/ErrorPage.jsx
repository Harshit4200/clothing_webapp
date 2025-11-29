import React from 'react';
// We use this hook to get details about the routing error
import { useRouteError, Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react'; // Icon

export default function ErrorPage() {
  // This hook gives us the error object
  const error = useRouteError();
  console.error(error); // Good for debugging

  let status = error.status || 404;
  let message = error.statusText || 'Sorry, an unexpected error has occurred.';

  if (status === 404) {
    message = "We can't seem to find the page you're looking for.";
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center">
      <AlertTriangle size={64} className="text-red-500" />
      <h1 className="mt-8 text-6xl font-extrabold text-gray-900">{status}</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-700">Oops! Page not found.</p>
      <p className="mt-2 text-lg text-gray-500">{message}</p>
      
      <Link
        to="/"
        className="mt-10 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-blue-700"
      >
        Go back home
      </Link>
    </div>
  );
}

