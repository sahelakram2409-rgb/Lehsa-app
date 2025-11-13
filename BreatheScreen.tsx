import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const BreatheScreen: React.FC = () => {
  const { incrementMeditationCount, logUserAction } = useAppContext();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [sessionCount, setSessionCount] = useState(0);

  const phases = [
    { name: 'inhale', duration: 4, label: 'Breathe In' },
    { name: 'hold', duration: 4, label: 'Hold' },
    { name: 'exhale', duration: 6, label: 'Breathe Out' },
    { name: 'hold', duration: 2, label: 'Hold' }
  ];

  useEffect(() => {
    if (!isActive) return;

    let currentPhaseIndex = 0;
    let phaseTimer: NodeJS.Timeout;

    const runPhase = () => {
      const currentPhase = phases[currentPhaseIndex];
      setPhase(currentPhase.name as any);
      
      phaseTimer = setTimeout(() => {
        currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
        runPhase();
      }, currentPhase.duration * 1000);
    };

    runPhase();

    return () => {
      clearTimeout(phaseTimer);
      setPhase('idle');
    };
  }, [isActive]);

  const toggleSession = () => {
    if (!isActive) {
      setIsActive(true);
      setSessionCount(prev => prev + 1);
      logUserAction('meditation_session_started');
    } else {
      setIsActive(false);
      incrementMeditationCount('Breathing Exercise');
      logUserAction('meditation_session_completed', { type: 'breathing', duration: sessionCount });
    }
  };

  const getOrbClass = () => {
    const baseClass = 'orb';
    if (!isActive) return `${baseClass} idle`;
    return `${baseClass} ${phase}`;
  };

  const getOrbStyle = () => {
    if (phase === 'inhale' || phase === 'hold') {
      return { '--aura-color': 'rgba(173, 216, 230, 0.4)' } as React.CSSProperties;
    }
    return { '--aura-color': 'rgba(255, 215, 0, 0.4)' } as React.CSSProperties;
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="absolute top-6 left-0 w-full text-center z-20 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Ocean Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Breathing Exercise</h1>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-md mx-auto px-6" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Breathing Orb */}
        <div className="relative mb-12">
          <div className={`${getOrbClass()} w-64 h-64 rounded-full ${getOrbStyle()}`}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">
                {isActive ? phases.find(p => p.name === phase)?.label : 'Ready'}
              </div>
              {isActive && (
                <div className="text-white/80 text-sm">
                  {phases.find(p => p.name === phase)?.duration}s
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="text-center space-y-6">
          <button
            onClick={toggleSession}
            className="px-8 py-4 rounded-2xl text-lg font-semibold transition-all hover:scale-105"
            style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
          >
            {isActive ? 'End Session' : 'Start Breathing'}
          </button>

          <div className="glassmorphism p-4 rounded-2xl">
            <p className="text-[--text-primary] text-sm mb-2">Session completed: {sessionCount}</p>
            <p className="text-[--text-secondary] text-xs">
              {isActive ? 'Focus on your breath and let the orb guide you' : 'Click start to begin your breathing session'}
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};

export default BreatheScreen;