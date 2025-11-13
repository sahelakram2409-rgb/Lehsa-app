import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { PlusIcon, PinIcon, TrashIcon, BellIcon } from '../components/Icons';

const GrowthScreen: React.FC = () => {
  const { goals, addGoal, updateGoalStatus, deleteGoal, togglePinGoal, setGoalReminder, logUserAction } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ name: '', description: '', type: 'daily' as 'daily' | 'single' });
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [reminderTime, setReminderTime] = useState('09:00');

  const handleAddGoal = () => {
    if (newGoal.name && newGoal.description) {
      addGoal({
        goalName: newGoal.name,
        description: newGoal.description,
        type: newGoal.type
      });
      setNewGoal({ name: '', description: '', type: 'daily' });
      setShowAddForm(false);
      logUserAction('growth_goal_added', { type: newGoal.type });
    }
  };

  const handleSetReminder = (goalName: string) => {
    if (selectedGoal === goalName) {
      setGoalReminder(goalName, reminderTime);
      setSelectedGoal(null);
      logUserAction('goal_reminder_set', { goalName, time: reminderTime });
    } else {
      setSelectedGoal(goalName);
    }
  };

  return (
    <div className="h-full w-full flex flex-col p-6" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 mb-6 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Cosmic Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Growth Goals</h1>
      </header>

      <main className="z-10 flex-grow w-full max-w-md mx-auto space-y-4" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Add Goal Button */}
        <div className="text-center">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full p-4 rounded-2xl font-semibold transition-all flex items-center justify-center space-x-2"
            style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
          >
            <PlusIcon className="w-5 h-5" />
            <span>Add New Goal</span>
          </button>
        </div>

        {/* Add Goal Form */}
        {showAddForm && (
          <div className="glassmorphism p-4 rounded-3xl shadow-lg">
            <h3 className="text-lg font-semibold text-[--text-header] mb-4">New Goal</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[--text-primary] mb-2">Goal Name</label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  placeholder="e.g., Exercise daily"
                  className="w-full p-3 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[--text-primary] mb-2">Description</label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your goal..."
                  className="w-full h-20 p-3 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[--text-primary] mb-2">Type</label>
                <select
                  value={newGoal.type}
                  onChange={(e) => setNewGoal({ ...newGoal, type: e.target.value as 'daily' | 'single' })}
                  className="w-full p-3 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
                >
                  <option value="daily">Daily Goal</option>
                  <option value="single">One-time Goal</option>
                </select>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 p-3 rounded-lg border-2 border-[--accent-color]/30 text-[--text-primary] hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddGoal}
                  disabled={!newGoal.name || !newGoal.description}
                  className="flex-1 p-3 rounded-lg font-semibold disabled:opacity-50"
                  style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
                >
                  Add Goal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Goals List */}
        <div className="glassmorphism p-4 rounded-3xl shadow-lg">
          <h3 className="text-lg font-semibold text-center text-[--text-header] mb-4">Your Goals</h3>
          
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {goals.length === 0 ? (
              <p className="text-center text-[--text-secondary] py-8">No goals set yet. Add your first goal to start your growth journey!</p>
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
                    <button onClick={() => deleteGoal(goal.goalName)}>
                      <TrashIcon className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                  
                  <p className="text-xs text-[--text-secondary] mb-3">{goal.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: 'var(--accent-color)/20', color: 'var(--accent-color)' }}>
                      {goal.type}
                    </span>
                    
                    {goal.type === 'daily' && (
                      <div className="flex items-center space-x-2">
                        {selectedGoal === goal.goalName ? (
                          <div className="flex items-center space-x-1">
                            <input
                              type="time"
                              value={reminderTime}
                              onChange={(e) => setReminderTime(e.target.value)}
                              className="text-xs p-1 rounded border border-[--accent-color]/30"
                            />
                            <button
                              onClick={() => handleSetReminder(goal.goalName)}
                              className="text-xs px-2 py-1 rounded bg-[--accent-color] text-[--accent-color-text]"
                            >
                              Set
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleSetReminder(goal.goalName)}
                            className="p-1 rounded hover:bg-white/10"
                          >
                            <BellIcon className="w-4 h-4 text-[--text-secondary]" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </main>
    </div>
  );
};

export default GrowthScreen;