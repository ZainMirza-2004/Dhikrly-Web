import React from 'react';
import { Sparkles, PlayCircle } from 'lucide-react';

export const AIFeature = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-100 to-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8 text-purple-500" />
              <Sparkles className="w-6 h-6 text-pink-500" />
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Meet <span className="text-purple-500">Dua</span>, your AI Dhikr companion
            </h2>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Dua is your friendly AI mascot, always ready to encourage you, answer your questions, 
              and help you stay consistent in your Dhikr. Ask Dua for reminders, motivation, 
              or even a random dhikr to recite!
            </p>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-purple-600 font-semibold">AI-Powered Guidance</span>
            </div>
            
            <button className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
              Chat with Dua →
            </button>
          </div>

          {/* Right Content - Animated Dua */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 shadow-2xl">
              <div className="bg-black rounded-2xl aspect-[9/16] max-w-xs mx-auto relative overflow-hidden">
                <div className="w-full h-full bg-gray-400 flex flex-col items-center justify-center space-y-4">
                  <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <PlayCircle className="w-12 h-12 text-gray-600" />
                </div>
                <div className="absolute inset-0 border-4 border-black rounded-2xl pointer-events-none"></div>
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Floating sparkles */}
            <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-purple-400 animate-pulse" />
            <Sparkles className="absolute -bottom-4 -left-4 w-6 h-6 text-pink-400 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};