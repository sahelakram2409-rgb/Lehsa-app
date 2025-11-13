import React from 'react';
import { useAppContext } from '../context/AppContext';

const SplashScreen: React.FC<{ isFadingOut: boolean }> = ({ isFadingOut }) => {
  return (
    <div className={`onboarding-mode h-full w-full flex flex-col items-center justify-center ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="splash-logo-animate mb-8">
        <div className="w-24 h-24 mx-auto rounded-full mb-4 flex items-center justify-center" 
             style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <span className="text-white text-2xl font-bold">L</span>
        </div>
        <h1 className="text-3xl font-bold text-[--text-header] mb-2">Lehsa</h1>
        <p className="text-[--text-secondary]">AI Mental Wellness Companion</p>
      </div>
      <div className="splash-firefly-element"></div>
    </div>
  );
};

export default SplashScreen;