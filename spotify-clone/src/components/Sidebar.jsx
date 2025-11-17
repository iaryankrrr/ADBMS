import React from 'react';

const Sidebar = ({ onNavigate, currentView }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'search', label: 'Search', icon: '🔍' },
    { id: 'library', label: 'Your Library', icon: '📚' },
  ];

  return (
    <div className="w-64 bg-black text-white h-full flex flex-col p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-green-500">Spotify Clone</h1>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-4">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`flex items-center space-x-3 w-full p-2 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-semibold">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-800">
        <div className="text-xs text-gray-400">
          <p>Made with ❤️</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
