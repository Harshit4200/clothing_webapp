// src/App.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-6 py-8">
        <Outlet /> {/* Child pages will be rendered here */}
      </main>
      <Footer />
    </div>
  );
}

export default App;