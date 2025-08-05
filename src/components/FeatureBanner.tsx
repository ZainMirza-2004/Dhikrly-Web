import React from 'react';
import { PlayCircle } from 'lucide-react';

interface FeatureBannerProps {
  heading: string;
  body: string;
  background?: 'purple' | 'light';
  showAI?: boolean;
}

export const FeatureBanner = ({ heading, body, background = 'purple', showAI = false }: FeatureBannerProps) => {
  const bgClass = background === 'purple' 
    ? 'bg-gradient-to-r from-purple-100 to-purple-200' 
    : 'bg-gradient-to-r from-purple-50 to-purple-100';

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Phone Mockups */}
          <div className="relative">
            <div className="flex justify-center space-x-4">
              {/* Multiple phone screens */}
              <div className="bg-white rounded-2xl shadow-xl p-4 transform rotate-[-5deg] z-10">
                <div className="bg-gray-400 rounded-xl aspect-[9/16] w-48 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-gray-600" />
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-xl p-4 transform rotate-[5deg] z-20">
                <div className="bg-gray-400 rounded-xl aspect-[9/16] w-48 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {heading.split(' ').map((word, index) => (
                <span key={index} className={word.includes('goal') ? 'text-purple-500' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              {body}
            </p>
            {showAI && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✨</span>
                </div>
                <span className="text-purple-600 font-semibold">Powered by AI</span>
              </div>
            )}
            <button className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
              Get started for free →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};