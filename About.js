import React from 'react';

function About() {
  return (
    <div className="bg-blue-600 min-h-screen text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl bg-blue-700 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-blue-500 border-opacity-30">
        <h1 className="text-4xl font-bold mb-6">About Our Travel Planner</h1>
        <p className="text-lg text-blue-100 mb-4 leading-relaxed">
          Our mission is to take the stress out of travel planning. We believe that organizing a trip should be just as exciting as the journey itself.
        </p>
        <p className="text-base text-blue-200 leading-relaxed">
          Built with React and Tailwind CSS, this platform provides smart solutions for modern travelers to manage daily activities, stay within budget constraints, and pack everything needed without the clutter.
        </p>
      </div>
    </div>
  );
}

export default About;
