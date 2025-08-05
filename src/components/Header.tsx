import React from 'react';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#58C9B9] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Dhikrly</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Features
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Blog
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              About
            </a>
          </nav>
          
          <button className="bg-[#58C9B9] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#4AB5A5] transition-colors">
            Get Dhikrly
          </button>
        </div>
      </div>
    </header>
  );
};