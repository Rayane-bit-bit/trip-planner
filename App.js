import React, { useState } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="bg-blue-600 min-h-screen font-sans">
      {/* Universal Navigation Bar */}
      <nav className="bg-blue-700 bg-opacity-50 backdrop-blur-md border-b border-blue-500 border-opacity-30 py-4 px-6 flex justify-between items-center text-white sticky top-0 z-50">
        <div className="text-xl font-bold tracking-wide">🗺️ TravelPlanner</div>
        <div className="space-x-6 font-medium">
          <button 
            onClick={() => setCurrentPage('home')} 
            className={`transition ${currentPage === 'home' ? 'text-orange-400 font-bold' : 'hover:text-blue-200'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setCurrentPage('about')} 
            className={`transition ${currentPage === 'about' ? 'text-orange-400 font-bold' : 'hover:text-blue-200'}`}
          >
            About
          </button>
          <button 
            onClick={() => setCurrentPage('features')} 
            className={`transition ${currentPage === 'features' ? 'text-orange-400 font-bold' : 'hover:text-blue-200'}`}
          >
            Features
          </button>
          <button 
            onClick={() => setCurrentPage('contact')} 
            className={`transition ${currentPage === 'contact' ? 'text-orange-400 font-bold' : 'hover:text-blue-200'}`}
          >
            Contact
          </button>
        </div>
      </nav>

      {/* Shows the selected page */}
      {currentPage === 'home' && <Home />}
      {currentPage === 'about' && <About />}
      {currentPage === 'features' && <Features />}
      {currentPage === 'contact' && <Contact />}
    </div>
  );
}

export default App;
