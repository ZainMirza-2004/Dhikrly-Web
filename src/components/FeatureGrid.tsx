import React from 'react';

export const FeatureGrid = () => {
  const features = [
    {
      title: "Dhikr Levels",
      body: "Start with 2 minutes of Dhikr, work your way up to 1 hour! Unlock new levels as you grow.",
      levels: ["Break the Egg (2 min)", "Steady Flow (10 min)", "Beast Mode (30 min)"]
    },
    {
      title: "Compete with Friends & Family",
      body: "Invite loved ones, compete for good deeds, and encourage each other to remember Allah together. Leaderboards are private and only visible to those you accept or invite.",
      features: ["Private Leaderboards", "Family Challenges", "Motivational Reminders"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Levels and Challenges
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="space-y-6">
              <div className="bg-gray-100 rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="bg-gray-400 rounded-xl aspect-[9/16] w-48 flex items-center justify-center">
                  <span className="text-gray-600 text-sm">App Screenshot</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{feature.body}</p>
                
                {feature.levels && (
                  <div className="space-y-2">
                    {feature.levels.map((level, levelIndex) => (
                      <div key={levelIndex} className="bg-[#E0F9F5] px-4 py-2 rounded-lg">
                        <span className="text-[#58C9B9] font-medium">{level}</span>
                      </div>
                    ))}
                  </div>
                )}
                
                {feature.features && (
                  <div className="space-y-2">
                    {feature.features.map((feat, featIndex) => (
                      <div key={featIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-[#58C9B9] rounded-full"></div>
                        <span className="text-gray-700">{feat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};