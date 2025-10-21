
import React, { useState, useRef, useCallback, useEffect } from 'react';
import type { Chat } from '@google/genai';
import type { ChatMessage } from './types';
import { initializeChat, sendMessageToAI } from './services/geminiService';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { StateSelector } from './components/StateSelector';
import { BotIcon } from './components/icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Namaste! Welcome to the Indian Tourism AI Guide. I can tell you about the fascinating history and beautiful tourist spots in any Indian state. Which state would you like to explore? You can select one below or just ask me!",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = initializeChat();
    }
  }, []);
  
  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!chatRef.current) return;

    setIsLoading(true);
    const userMessage: ChatMessage = { role: 'user', text: messageText };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    const aiResponse = await sendMessageToAI(chatRef.current, messageText);
    
    setMessages((prevMessages) => [...prevMessages, aiResponse]);
    setIsLoading(false);
  }, []);

  const handleStateSelect = useCallback((state: string) => {
    const message = `Tell me about the tourist places and history of ${state}.`;
    handleSendMessage(message);
  }, [handleSendMessage]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-slate-100 font-sans p-4">
        <div className="w-full max-w-4xl h-[95vh] bg-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-700">
            <header className="flex items-center p-4 border-b border-slate-700 bg-slate-900/50">
                <BotIcon className="w-8 h-8 text-indigo-400 mr-3"/>
                <h1 className="text-xl font-bold text-white">Indian Tourism AI Guide</h1>
            </header>
            
            <ChatWindow messages={messages} isLoading={isLoading} />
            
            <StateSelector onStateSelect={handleStateSelect} />

            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
        <footer className="text-center text-xs text-slate-500 mt-2">
            Powered by Google Gemini
        </footer>
    </div>
  );
};

export default App;
