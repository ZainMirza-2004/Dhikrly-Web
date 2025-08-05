import React from 'react';
import { PlayCircle } from 'lucide-react';

interface FeatureSplitProps {
  heading: string;
  subheading?: string;
  body: string;
  cta: string;
  imageLeft?: boolean;
  background?: 'white' | 'green' | 'purple';
}

export const FeatureSplit = ({ 
  heading, 
  subheading, 
  body, 
  cta, 
  imageLeft = false, 
  background = 'white' 
}: FeatureSplitProps) => {
  const bgClass = {
    white: 'bg-white',
    green: 'bg-gradient-to-br from-teal-400 to-green-500',
    purple: 'bg-gradient-to-br from-purple-400 to-purple-600'
  }[background];

  const textColor = background === 'white' ? 'text-gray-900' : 'text-white';
  const subtextColor = background === 'white' ? 'text-gray-600' : 'text-white/90';

  const content = (
    <div className="space-y-6">
      {subheading && (
        <p className="text-purple-500 font-semibold text-lg">{subheading}</p>
      )}
      <h2 className={`text-4xl lg:text-5xl font-bold leading-tight ${textColor}`}>
        {heading}
      </h2>
      <p className={`text-xl leading-relaxed ${subtextColor}`}>
        {body}
      </p>
      <button className={`font-semibold hover:opacity-80 transition-opacity ${
        background === 'white' ? 'text-purple-600' : 'text-white'
      }`}>
        {cta} →
      </button>
    </div>
  );

  const phoneContent = (
    <div className="relative">
      <div className={`${background === 'white' ? 'bg-gradient-to-br from-purple-400 to-purple-600' : 'bg-white'} rounded-3xl p-8 shadow-2xl`}>
        <div className="bg-black rounded-2xl aspect-[9/16] max-w-xs mx-auto relative overflow-hidden">
          <div className="w-full h-full bg-gray-400 flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-gray-600" />
          </div>
          <div className="absolute inset-0 border-4 border-black rounded-2xl pointer-events-none"></div>
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {imageLeft ? (
            <>
              {phoneContent}
              {content}
            </>
          ) : (
            <>
              {content}
              {phoneContent}
            </>
          )}
        </div>
      </div>
    </section>
  );
};