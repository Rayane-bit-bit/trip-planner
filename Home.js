import React from 'react';

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-blue-600 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Plan Your Dream Journey</h1>
        <p className="text-xl max-w-2xl mx-auto mb-8 text-blue-100">
          Create, manage, and track your travel itineraries all in one place.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition">
          Get Started
        </button>
      </div>
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Travel Planner</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Whether you are planning a weekend getaway or a month-long backpacking trip, our interactive tools help you organize daily itineraries, manage travel budgets, and build custom packing checklists seamlessly.
        </p>
      </div>
    </div>
  );
}

export default Home;
