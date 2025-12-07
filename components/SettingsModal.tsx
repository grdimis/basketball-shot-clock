import React from 'react';
import { audioService } from '../services/audioService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  hornIndex: number;
  setHornIndex: (i: number) => void;
  beepEnabled: boolean;
  setBeepEnabled: (enabled: boolean) => void;
  onManualHorn: () => void;
  resetAndRun: boolean;
  setResetAndRun: (enabled: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, onClose, hornIndex, setHornIndex, beepEnabled, setBeepEnabled, onManualHorn, resetAndRun, setResetAndRun
}) => {
  if (!isOpen) return null;

  const hornNames = [
    'Standard Arena', 'Deep NBA', 'High FIBA', 'Truck Horn', 'Old School',
    'Sharp Buzz', 'Sub Bass', 'Distorted', 'Soft Alert', 'Retro Game'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95 backdrop-blur-sm p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md p-5 shadow-2xl max-h-[95dvh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4 shrink-0">
          <h2 className="text-white text-xl font-bold font-['Chakra_Petch'] uppercase">Settings & Tools</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-2">✕</button>
        </div>

        {/* Manual Horn Button - Prominent */}
        <button
          onPointerDown={onManualHorn}
          className="w-full py-6 mb-6 bg-red-700 border-2 border-red-500 text-white rounded-xl flex items-center justify-center active:bg-red-600 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] shrink-0"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
          <span className="text-2xl font-black font-['Chakra_Petch'] uppercase tracking-widest">TEST HORN</span>
        </button>

        {/* Toggles */}
        <div className="grid grid-cols-1 gap-3 mb-6 shrink-0">
          {/* Reset & Run Toggle */}
          <div className="bg-gray-800 p-3 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-white font-bold text-sm">Reset & Run</div>
              <div className="text-gray-400 text-[10px] uppercase tracking-wide">Start clock immediately on reset</div>
            </div>
            <button 
              onClick={() => setResetAndRun(!resetAndRun)}
              className={`w-12 h-7 rounded-full transition-colors relative ${resetAndRun ? 'bg-green-600' : 'bg-gray-600'}`}
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${resetAndRun ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* Beep Toggle */}
          <div className="bg-gray-800 p-3 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-white font-bold text-sm">Countdown Beep</div>
              <div className="text-gray-400 text-[10px] uppercase tracking-wide">Sound at 5, 4, 3, 2, 1</div>
            </div>
            <button 
              onClick={() => setBeepEnabled(!beepEnabled)}
              className={`w-12 h-7 rounded-full transition-colors relative ${beepEnabled ? 'bg-green-600' : 'bg-gray-600'}`}
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${beepEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>

        {/* Horn Selector */}
        <h3 className="text-gray-400 text-xs font-bold uppercase mb-2 tracking-wider shrink-0">Horn Tone Selection</h3>
        <div className="grid grid-cols-1 gap-2 flex-1 overflow-y-auto min-h-0">
          {hornNames.map((name, idx) => (
            <button
              key={idx}
              onClick={() => {
                setHornIndex(idx);
                audioService.playHorn(idx);
              }}
              className={`
                flex items-center justify-between p-3 rounded-lg border transition-all text-sm
                ${hornIndex === idx 
                  ? 'bg-red-900/30 border-red-500 text-white' 
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'}
              `}
            >
              <span className="font-bold">{idx + 1}. {name}</span>
              {hornIndex === idx && <span className="text-red-500 text-[10px] font-bold">ACTIVE</span>}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 py-3 rounded-xl bg-gray-800 text-white font-bold active:scale-95 transition-transform border border-gray-600 shrink-0"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
};