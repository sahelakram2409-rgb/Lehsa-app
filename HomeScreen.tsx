import React from 'react';
import { useAppContext } from '../context/AppContext';

const HomeScreen: React.FC = () => {
  const { userName, feeling, setFeeling } = useAppContext();

  const handleFeelingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeeling(parseInt(e.target.value));
  };

  return (
    <div className="h-full w-full flex flex-col p-6 relative overflow-hidden" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 mb-8 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Sunrise Realm</h2>
        <h1 className="font-sans text-4xl font-bold opacity-90 text-[--text-header]">Welcome back, {userName || 'Friend'}</h1>
      </header>

      <main className="z-10 flex-grow w-full max-w-md mx-auto space-y-6" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Feeling Check-in */}
        <div className="glassmorphism p-6 rounded-3xl shadow-lg">
          <h3 className="text-xl font-semibold text-center text-[--text-header] mb-6">How are you feeling today?</h3>
          
          <div className="text-center mb-4">
            <span className="text-2xl">
              {feeling < 25 ? '😟' : feeling < 50 ? '😐' : feeling < 75 ? '😊' : '🤗'}
            </span>
            <p className="text-[--text-primary] mt-2">
              {feeling < 25 ? 'Not great' : feeling < 50 ? 'Okay' : feeling < 75 ? 'Good' : 'Great!'}
            </p>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={feeling}
            onChange={handleFeelingChange}
            className="w-full custom-slider"
          />
        </div>

        {/* Quick Actions */}
        <div className="glassmorphism p-6 rounded-3xl shadow-lg">
          <h3 className="text-xl font-semibold text-center text-[--text-header] mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 rounded-2xl text-center transition-all hover:scale-105" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}>
              <div className="text-2xl mb-2">📝</div>
              <span className="text-sm font-semibold">Write Journal</span>
            </button>
            <button className="p-4 rounded-2xl text-center transition-all hover:scale-105" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}>
              <div className="text-2xl mb-2">🎯</div>
              <span className="text-sm font-semibold">View Goals</span>
            </button>
            <button className="p-4 rounded-2xl text-center transition-all hover:scale-105" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}>
              <div className="text-2xl mb-2">🧘</div>
              <span className="text-sm font-semibold">Meditate</span>
            </button>
            <button className="p-4 rounded-2xl text-center transition-all hover:scale-105" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}>
              <div className="text-2xl mb-2">💬</div>
              <span className="text-sm font-semibold">Chat with Lehsa</span>
            </button>
          </div>
        </div>

        {/* Daily Quote */}
        <div className="glassmorphism p-6 rounded-3xl shadow-lg">
          <h3 className="text-xl font-semibold text-center text-[--text-header] mb-4">Daily Inspiration</h3>
          <blockquote className="text-center text-[--text-primary] italic">
            "Self-care is not selfish. You cannot serve from an empty vessel."
          </blockquote>
        </div>

      </main>
    </div>
  );
};

export default HomeScreen;