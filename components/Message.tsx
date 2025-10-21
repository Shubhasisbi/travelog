
import React from 'react';
import type { ChatMessage } from '../types';
import { BotIcon, UserIcon } from './icons';

interface MessageProps {
  message: ChatMessage;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex items-start gap-4 ${!isModel && 'flex-row-reverse'}`}>
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isModel ? 'bg-indigo-500' : 'bg-blue-600'
        }`}
      >
        {isModel ? (
          <BotIcon className="w-5 h-5 text-white" />
        ) : (
          <UserIcon className="w-5 h-5 text-white" />
        )}
      </div>
      <div
        className={`max-w-xl rounded-lg px-4 py-3 text-white shadow-md ${
          isModel ? 'bg-slate-700' : 'bg-blue-600'
        }`}
      >
        <p className="text-base whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};
