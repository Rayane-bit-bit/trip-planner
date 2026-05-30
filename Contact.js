import React, { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-blue-600 min-h-screen text-white flex flex-col items-center py-12 px-4">
      <div className="max-w-xl w-full bg-blue-700 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-blue-500 border-opacity-30">
        <h1 className="text-3xl font-bold text-center mb-2">Get In Touch ✉️</h1>
        <p className="text-blue-200 text-center mb-6 text-sm">Have questions or feedback? Drop us a line.</p>

        {submitted ? (
          <div className="bg-green-500 bg-opacity-30 border border-green-400 p-4 rounded-xl text-center font-semibold">
            Thank you! Your message has been sent successfully. 👍
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-blue-100">Name</label>
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 border border-blue-400 border-opacity-30 focus:outline-none focus:border-orange-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-blue-100">Email Address</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full p-3 rounded-lg bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 border border-blue-400 border-opacity-30 focus:outline-none focus:border-orange-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-blue-100">Message</label>
              <textarea
                rows="4"
                required
                placeholder="How can we help you plan your next trip?"
                className="w-full p-3 rounded-lg bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 border border-blue-400 border-opacity-30 focus:outline-none focus:border-orange-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 font-bold py-3 rounded-lg transition shadow-md text-center"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;
