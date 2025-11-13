import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { SendIcon, ImageIcon } from '../components/Icons';

const JournalScreen: React.FC = () => {
  const { journals, addJournal, logUserAction } = useAppContext();
  const [entryText, setEntryText] = useState('');
  const [mood, setMood] = useState('');

  const handleSubmit = async () => {
    if (entryText.trim()) {
      await addJournal(entryText, mood);
      setEntryText('');
      setMood('');
      logUserAction('journal_submitted');
    }
  };

  return (
    <div className="h-full w-full flex flex-col p-6" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 mb-6 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Forest Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Journal</h1>
      </header>

      <main className="z-10 flex-grow w-full max-w-md mx-auto space-y-4" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Write Entry */}
        <div className="glassmorphism p-4 rounded-3xl shadow-lg">
          <h3 className="text-lg font-semibold text-center text-[--text-header] mb-4">Write Your Thoughts</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-semibold text-[--text-primary] mb-2">How are you feeling?</label>
            <select 
              value={mood} 
              onChange={(e) => setMood(e.target.value)}
              className="w-full p-3 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
            >
              <option value="">Select mood</option>
              <option value="happy">😊 Happy</option>
              <option value="sad">😢 Sad</option>
              <option value="anxious">😰 Anxious</option>
              <option value="calm">😌 Calm</option>
              <option value="excited">🤩 Excited</option>
              <option value="tired">😴 Tired</option>
            </select>
          </div>

          <textarea
            value={entryText}
            onChange={(e) => setEntryText(e.target.value)}
            placeholder="Write about your day, your feelings, or anything on your mind..."
            className="w-full h-32 p-4 rounded-2xl border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none resize-none"
          />

          <div className="flex items-center justify-between mt-4">
            <button className="p-3 rounded-full hover:bg-white/10 transition-colors">
              <ImageIcon className="w-6 h-6" style={{ color: 'var(--text-primary)' }} />
            </button>
            <button 
              onClick={handleSubmit}
              disabled={!entryText.trim()}
              className="p-3 rounded-full disabled:opacity-50 transition-all"
              style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Recent Entries */}
        <div className="glassmorphism p-4 rounded-3xl shadow-lg">
          <h3 className="text-lg font-semibold text-center text-[--text-header] mb-4">Recent Entries</h3>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {journals.length === 0 ? (
              <p className="text-center text-[--text-secondary] py-8">No journal entries yet. Start writing to see your thoughts here.</p>
            ) : (
              journals.slice(0, 5).map((entry) => (
                <div key={entry.id} className="p-3 rounded-2xl bg-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[--text-secondary]">
                      {entry.mood && `${entry.mood} • `}
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[--text-primary] text-sm mb-2">{entry.text}</p>
                  {entry.reflection && (
                    <p className="text-[--text-secondary] text-xs italic border-l-2 border-[--accent-color]/30 pl-3">
                      {entry.reflection}
                    </p>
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

export default JournalScreen;