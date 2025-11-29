import React from 'react';

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
        About E-Store
      </h1>
      <p className="mt-6 text-lg leading-8 text-gray-600">
        Welcome to E-Store! We are a passionate team dedicated to bringing you the best products with an unmatched shopping experience. This project is a demonstration of a modern, full-stack capable e-commerce platform built with React, Redux, and Tailwind CSS.
      </p>
      
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
        <p className="mt-4 text-gray-600">
          Our mission is to create a seamless, fast, and enjoyable online shopping experience. We focus on clean code, responsive design, and scalable architecture to ensure that our platform is reliable and a pleasure to use.
        </p>
      </div>
      
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-900">Technology Stack</h2>
        <p className="mt-4 text-gray-600">
          This entire application is built using the latest technologies in web development:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
          <li><strong>React</strong> for a component-based UI</li>
          <li><strong>React Router</strong> for client-side routing</li>
          <li><strong>Redux Toolkit</strong> for global state management (like the cart!)</li>
          <li><strong>TanStack Query</strong> for efficient data fetching and caching</li>
          <li><strong>Tailwind CSS</strong> for rapid, utility-first styling</li>
          <li><strong>Vite</strong> for a blazing-fast development experience</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutPage;
