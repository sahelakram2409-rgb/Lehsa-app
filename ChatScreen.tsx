import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { SendIcon } from '../components/Icons';
import { getChatResponse } from '../services/geminiService';

const ChatScreen: React.FC = () => {
  const { chatMessages, addChatMessage, logUserAction } = useAppContext();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      text: inputText,
      sender: 'user' as const,
      timestamp: new Date()
    };

    addChatMessage(userMessage);
    setInputText('');
    setIsTyping(true);

    try {
      // Get AI response
      const chatHistory = chatMessages.map(msg => `${msg.sender}: ${msg.text}`).join('\n');
      const response = await getChatResponse(inputText, chatHistory);
      
      const botMessage = {
        id: `bot-${Date.now()}`,
        text: response,
        sender: 'buddy' as const,
        timestamp: new Date()
      };

      addChatMessage(botMessage);
      logUserAction('chat_bot_response');
    } catch (error) {
      console.error('Chat error:', error);
      // Fallback response
      const errorMessage = {
        id: `bot-error-${Date.now()}`,
        text: "I'm here to support you. Sometimes I need a moment to process. How are you feeling right now?",
        sender: 'buddy' as const,
        timestamp: new Date()
      };
      addChatMessage(errorMessage);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full w-full flex flex-col" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 p-6 pb-4 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Lunar Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Chat with Lehsa</h1>
      </header>

      <main className="z-10 flex-grow flex flex-col w-full max-w-md mx-auto px-6" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Chat Messages */}
        <div className="flex-grow overflow-y-auto space-y-4 mb-4 pr-2">
          {chatMessages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                message.sender === 'user' 
                  ? 'bg-[--accent-color] text-[--accent-color-text] ml-12' 
                  : 'glassmorphism text-[--text-primary] mr-12'
              }`}>
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="glassmorphism text-[--text-primary] mr-12 p-3 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[--text-secondary] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[--text-secondary] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-[--text-secondary] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Message Input */}
        <div className="flex-shrink-0">
          <div className="glassmorphism p-3 rounded-2xl">
            <div className="flex items-center space-x-3">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share your thoughts with Lehsa..."
                className="flex-grow p-2 bg-transparent border-none outline-none resize-none text-[--text-primary] placeholder-[--text-secondary]"
                rows={1}
                style={{ maxHeight: '100px' }}
              />
              <button 
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className="p-2 rounded-full disabled:opacity-50 transition-all"
                style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
              >
                <SendIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default ChatScreen;