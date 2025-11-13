import React from 'react';
import { useAppContext } from '../context/AppContext';
import { FireIcon, StarIcon, PinIcon, TrashIcon } from '../components/Icons';

const JourneyScreen: React.FC = () => {
  const { goals, toggleDailyGoalCompletion, updateGoalStatus, deleteGoal, togglePinGoal, logUserAction } = useAppContext();

  const getStreakColor = (streak: number) => {
    if (streak === 0) return 'text-gray-400';
    if (streak < 7) return 'text-yellow-400';
    if (streak < 30) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="h-full w-full flex flex-col p-6" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 mb-6 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Sunset Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Journey</h1>
      </header>

      <main className="z-10 flex-grow w-full max-w-md mx-auto space-y-4" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Stats Overview */}
        <div className="glassmorphism p-4 rounded-3xl shadow-lg">
          <h3 className="text-lg font-semibold text-center text-[--text-header] mb-4">Your Progress</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[--accent-color]">{goals.filter(g => g.status === 'Completed').length}</div>
              <div className="text-xs text-[--text-secondary]">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[--accent-color]">{goals.filter(g => g.type === 'daily').reduce((sum, g) => sum + (g.currentStreak || 0), 0)}</div>
              <div className="text-xs text-[--text-secondary]">Total Streaks</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[--accent-color]">{goals.length}</div>
              <div className="text-xs text-[--text-secondary]">Active Goals</div>
            </div>
          </div>
        </div>

        {/* Goals List */}
        <div className="glassmorphism p-4 rounded-3xl shadow-lg">
          <h3 className="text-lg font-semibold text-center text-[--text-header] mb-4">Your Goals</h3>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {goals.length === 0 ? (
              <p className="text-center text-[--text-secondary] py-8">No goals yet. Set some goals to track your progress!</p>
            ) : (
              goals.map((goal) => (
                <div key={goal.goalName} className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => togglePinGoal(goal.goalName)}>
                        <PinIcon className={`w-4 h-4 ${goal.isPinned ? 'text-[--accent-color]' : 'text-[--text-secondary]'}`} isPinned={goal.isPinned} />
                      </button>
                      <span className="font-semibold text-[--text-primary] text-sm">{goal.goalName}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {goal.currentStreak > 0 && (
                        <span className={`flex items-center text-xs ${getStreakColor(goal.currentStreak)}`}>
                          <FireIcon className="w-3 h-3 mr-1" />
                          {goal.currentStreak}
                        </span>
                      )}
                      <button onClick={() => deleteGoal(goal.goalName)}>
                        <TrashIcon className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-xs text-[--text-secondary] mb-3">{goal.description}</p>
                  
                  {goal.type === 'daily' ? (
                    <button
                      onClick={() => toggleDailyGoalCompletion(goal.goalName)}
                      className="w-full p-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: goal.lastCompleted && new Date(goal.lastCompleted).toDateString() === new Date().toDateString() 
                          ? 'var(--accent-color)' 
                          : 'rgba(255,255,255,0.1)',
                        color: goal.lastCompleted && new Date(goal.lastCompleted).toDateString() === new Date().toDateString() 
                          ? 'var(--accent-color-text)' 
                          : 'var(--text-primary)'
                      }}
                    >
                      {goal.lastCompleted && new Date(goal.lastCompleted).toDateString() === new Date().toDateString() 
                        ? 'Completed Today ✓' 
                        : 'Mark as Complete'
                      }
                    </button>
                  ) : (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => updateGoalStatus(goal.goalName, 'Completed')}
                        className="flex-1 p-2 rounded-lg text-sm font-semibold transition-all"
                        style={{ backgroundColor: goal.status === 'Completed' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)', color: 'var(--accent-color-text)' }}
                      >
                        {goal.status === 'Completed' ? 'Completed' : 'Mark Complete'}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </main>
    </div>
  );
};

export default JourneyScreen;