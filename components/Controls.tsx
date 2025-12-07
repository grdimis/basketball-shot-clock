import React from 'react';
import { TimerStatus } from '../types';

interface TopControlsProps {
  onReset: (seconds: number) => void;
  onCustomClick: () => void;
}

interface BottomControlsProps {
  status: TimerStatus;
  onToggle: () => void;
  onGeneralReset: () => void;
  onAdjust: (amount: number) => void;
}

export const TopControls: React.FC<TopControlsProps> = ({ 
  onReset, 
  onCustomClick, 
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto flex gap-2 h-14 md:h-16 pl-16 pr-2">
        {/* 24 Seconds */}
        <button
          onClick={() => onReset(24)}
          className="flex-1 bg-gray-800/80 border border-gray-600 text-white rounded-lg flex items-center justify-center gap-2 active:bg-gray-700 active:scale-95 transition-all shadow-md group"
        >
          <span className="text-2xl md:text-3xl font-bold font-['Chakra_Petch'] group-active:text-red-400">24</span>
          <span className="hidden md:inline text-xs text-gray-400 uppercase font-bold tracking-wider">Reset</span>
        </button>

        {/* 14 Seconds */}
        <button
          onClick={() => onReset(14)}
          className="flex-1 bg-gray-800/80 border border-gray-600 text-white rounded-lg flex items-center justify-center gap-2 active:bg-gray-700 active:scale-95 transition-all shadow-md group"
        >
          <span className="text-2xl md:text-3xl font-bold font-['Chakra_Petch'] group-active:text-red-400">14</span>
          <span className="hidden md:inline text-xs text-gray-400 uppercase font-bold tracking-wider">Short</span>
        </button>

        {/* Custom Time */}
        <button
          onClick={onCustomClick}
          className="flex-[0.8] bg-gray-800/80 border border-gray-600 text-gray-300 rounded-lg flex items-center justify-center active:bg-gray-700 active:scale-95 transition-all shadow-md"
        >
          <span className="text-sm md:text-lg font-bold font-['Chakra_Petch'] uppercase">CUSTOM</span>
        </button>
    </div>
  );
};

export const BottomControls: React.FC<BottomControlsProps> = ({ 
  status, 
  onToggle, 
  onGeneralReset, 
  onAdjust,
}) => {
  const isRunning = status === 'running';

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-2">
      
      {/* Main Action Bar */}
      <div className="flex gap-2 md:gap-4 h-24 md:h-28">
        
        {/* Decrease */}
        <button 
           onClick={() => onAdjust(-1)}
           disabled={isRunning}
           className="w-16 md:w-24 rounded-2xl bg-gray-800 border-2 border-gray-700 text-white font-bold text-2xl active:bg-gray-700 disabled:opacity-30 flex items-center justify-center shadow-lg"
         >
           -
         </button>

        {/* Start/Stop - HUGE */}
        <button
          onClick={onToggle}
          className={`
            flex-[2] h-full
            ${isRunning ? 'bg-yellow-500 border-yellow-400 text-black' : 'bg-green-600 border-green-500 text-white'}
            border-4
            rounded-2xl flex items-center justify-center 
            active:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)]
          `}
        >
          <span className="text-4xl md:text-6xl font-black font-['Chakra_Petch'] uppercase tracking-widest drop-shadow-md">
            {isRunning ? 'STOP' : 'START'}
          </span>
        </button>

        {/* Reset Button */}
        <button
          onClick={onGeneralReset}
          className="flex-[1] h-full bg-[#FF2800] border-4 border-[#CC2000] text-white rounded-2xl flex flex-col items-center justify-center active:bg-[#D42200] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,40,0,0.3)]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        {/* Increase */}
         <button 
           onClick={() => onAdjust(1)}
           disabled={isRunning}
           className="w-16 md:w-24 rounded-2xl bg-gray-800 border-2 border-gray-700 text-white font-bold text-2xl active:bg-gray-700 disabled:opacity-30 flex items-center justify-center shadow-lg"
         >
           +
         </button>

      </div>
    </div>
  );
};