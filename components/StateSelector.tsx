
import React from 'react';
import { INDIAN_STATES } from '../constants';

interface StateSelectorProps {
  onStateSelect: (state: string) => void;
}

export const StateSelector: React.FC<StateSelectorProps> = ({ onStateSelect }) => {
  return (
    <div className="px-4 py-2 border-t border-slate-700">
      <div className="flex space-x-3 overflow-x-auto pb-2 -mx-4 px-4">
        {INDIAN_STATES.map((state) => (
          <button
            key={state}
            onClick={() => onStateSelect(state)}
            className="flex-shrink-0 bg-slate-700 hover:bg-slate-600 transition-colors text-white text-sm font-medium px-4 py-2 rounded-full shadow-md"
          >
            {state}
          </button>
        ))}
      </div>
    </div>
  );
};
