import React, { useState } from 'react';

function Features() {
  const [items, setItems] = useState([
    { id: 1, text: 'Passport & Travel Documents', packed: false },
    { id: 2, text: 'Phone Charger & Adapters', packed: false },
    { id: 3, text: 'Comfortable Walking Shoes', packed: false },
  ]);
  const [newItem, setNewItem] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setItems([...items, { id: Date.now(), text: newItem, packed: false }]);
    setNewItem('');
  };

  const togglePacked = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
  };

  return (
    <div className="bg-blue-600 min-h-screen text-white flex flex-col items-center py-12 px-4">
      <div className="max-w-xl w-full bg-blue-700 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-blue-500 border-opacity-30">
        <h1 className="text-3xl font-bold text-center mb-2">Trip Packing Checklist 🎒</h1>
        <p className="text-blue-200 text-center mb-6 text-sm">Add and check off items for your next journey.</p>
        
        <form onSubmit={handleAddItem} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add an item (e.g., Sunscreen)"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            className="flex-grow p-3 rounded-lg bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 border border-blue-400 border-opacity-30 focus:outline-none focus:border-orange-400"
          />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 font-semibold px-5 rounded-lg transition shadow-md">
            Add
          </button>
        </form>

        <div className="space-y-3">
          {items.map(item => (
            <div 
              key={item.id} 
              onClick={() => togglePacked(item.id)}
              className={`flex items-center p-3 rounded-xl border border-opacity-20 cursor-pointer transition select-none ${item.packed ? 'bg-blue-900 bg-opacity-30 border-blue-300 text-blue-300 line-through' : 'bg-blue-800 bg-opacity-40 border-white hover:bg-opacity-60'}`}
            >
              <div className={`w-5 h-5 rounded flex items-center justify-center mr-3 border ${item.packed ? 'bg-orange-500 border-orange-500' : 'border-white'}`}>
                {item.packed && '✓'}
              </div>
              <span className="text-lg">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Features;
