import React from 'react';

interface DisplayProps {
  milliseconds: number;
  isExpired: boolean;
}

export const Display: React.FC<DisplayProps> = ({ milliseconds, isExpired }) => {
  // Logic: Show tenths if under 5 seconds, otherwise just seconds
  const seconds = Math.ceil(milliseconds / 1000);
  const showTenths = milliseconds < 5000 && milliseconds > 0;
  
  let displayString = '';
  
  if (showTenths) {
    const sec = Math.floor(milliseconds / 1000);
    const tenths = Math.floor((milliseconds % 1000) / 100);
    displayString = `${sec}.${tenths}`;
  } else {
    displayString = milliseconds <= 0 ? '0' : seconds.toString();
  }

  return (
    <div className="flex-1 flex items-center justify-center w-full h-full relative select-none">
      <div className={`
        font-['Orbitron'] 
        font-black 
        tracking-tighter
        leading-none
        transition-colors duration-200
        ${isExpired ? 'text-red-600 animate-pulse' : 'text-red-500'}
        drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]
      `}
      style={{
        // Responsive font size based on viewport width AND height to prevent overflow
        fontSize: 'min(45vh, 60vw)', 
        textShadow: '0 0 30px rgba(220, 38, 38, 0.4)'
      }}
      >
        {displayString}
      </div>
    </div>
  );
};