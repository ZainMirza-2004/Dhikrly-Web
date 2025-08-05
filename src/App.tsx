import React from 'react';
import { Header } from './components/Header';
import { TextVideoSection } from './components/TextVideoSection';
import DuaSection from './components/DuaSection';
import { FeatureGrid } from './components/FeatureGrid';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  const textVideoItems = [
    {
      heading: "The world's first habit building Dhikr app.",
      subheading: "Meet Dhikrly.",
      body: "Build a consistent habit of remembering Allah with the world's most beautiful and intuitive Dhikr app. Join thousands who have transformed their spiritual routine.",
      cta: "Get Dhikrly",
      ctaSecondary: "Dhikrly Blog",
      highlight: "5,349 People Remembering Allah Now"
    },
    {
      heading: "Set your daily Dhikr goal to commit to.",
      body: "The most beloved deeds to Allah are those that are regular, even if they are small. Dhikrly helps you build a consistent habit of remembering Allah, one step at a time.",
      cta: "Get started for free"
    },
    {
      subheading: "Meet the Progress Screen",
      heading: "Track your Dhikr journey as you grow closer to Allah.",
      body: "Monitor your daily, weekly, and monthly Dhikr. Celebrate your consistency with streaks, badges, and gentle reminders. All your progress in one beautiful, easy-to-use dashboard.",
      cta: "See how it works"
    },
    {
      heading: "Hit your Dhikr goal for the day and track Daily Streaks!",
      body: "Stay motivated with daily and weekly streaks. Missed a day? Dhikrly's reminders and encouragement will help you get back on track. Everything we do is to help you remember Allah, every single day.",
      cta: "Get started for free"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Header */}
      <Header />
      
      <main className="pt-16">
        {/* Section 2: Text + Video Alternating Section */}
        <TextVideoSection items={textVideoItems} />
        
        {/* Section 3: Dua Section */}
        <DuaSection />
        
        {/* Section 4: Levels + Challenges Section */}
        <FeatureGrid />
        
        {/* Section 5: Testimonials Section */}
        <Testimonials />
      </main>
      
      {/* Section 6: Footer */}
      <Footer />
    </div>
  );
}

export default App;