import React from 'react';
import { PlayCircle } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="min-h-screen bg-white flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                The world's<br />
                first habit building<br />
                <span className="text-gray-900">Dhikr app.</span>
              </h1>
              <p className="text-4xl lg:text-5xl font-bold text-purple-500 mt-4">
                Meet Dhikrly.
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-600 font-medium">5,349 People Remembering Allah Now</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                Get Dhikrly
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Dhikrly Blog
              </button>
            </div>
          </div>

          {/* Right Content - Video Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl p-8 shadow-2xl">
              <div className="bg-black rounded-2xl aspect-[9/16] max-w-xs mx-auto relative overflow-hidden">
                {/* Video Placeholder */}
                <div className="w-full h-full bg-gray-400 flex items-center justify-center">
                  <PlayCircle className="w-16 h-16 text-gray-600" />
                </div>
                {/* Phone Frame Effect */}
                <div className="absolute inset-0 border-4 border-black rounded-2xl pointer-events-none"></div>
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};