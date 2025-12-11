import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Display } from './components/Display';
import { TopControls, BottomControls } from './components/Controls';
import { CustomTimeModal } from './components/CustomTimeModal';
import { SettingsModal } from './components/SettingsModal';
import { audioService } from './services/audioService';
import { TimerStatus } from './types';

export default function App() {
  const [remainingTime, setRemainingTime] = useState<number>(24000);
  const [initialTime, setInitialTime] = useState<number>(24000); 
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [resetAndRun, setResetAndRun] = useState(false); 
  
  // Settings State
  const [hornIndex, setHornIndex] = useState(0);
  const [beepEnabled, setBeepEnabled] = useState(true);

  // Refs for precise timing
  const endTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastBeepSecond = useRef<number>(-1);

  // Initialize Audio Context on first interaction
  useEffect(() => {
    const unlockAudio = () => {
      audioService.resumeContext();
      // Remove listener after first successful touch
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };

    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio);

    return () => {
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };
  }, []);

  // Play beep/buzzer logic
  const handleTick = useCallback((currentRemaining: number) => {
    const seconds = Math.ceil(currentRemaining / 1000);

    // Buzzer at 0
    if (currentRemaining <= 0) {
      audioService.playHorn(hornIndex);
      audioService.vibrate();
      setStatus('expired');
      setRemainingTime(0);
      return false; // Stop timer
    }

    // Beeps at 5, 4, 3, 2, 1 (only if enabled)
    if (beepEnabled && seconds <= 5 && seconds > 0) {
      if (lastBeepSecond.current !== seconds) {
        audioService.playBeep();
        if (seconds <= 3) audioService.vibrate(); 
        lastBeepSecond.current = seconds;
      }
    } else {
      lastBeepSecond.current = -1; 
    }

    return true; // Continue timer
  }, [beepEnabled, hornIndex]);

  // The Game Loop
  const updateTimer = useCallback(() => {
    const now = Date.now();
    const left = endTimeRef.current - now;

    if (left <= 0) {
      handleTick(0);
    } else {
      handleTick(left);
      setRemainingTime(left);
      rafRef.current = requestAnimationFrame(updateTimer);
    }
  }, [handleTick]);

  // Start/Pause Logic
  const toggleTimer = () => {
    if (status === 'running') {
      // Pause
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setStatus('paused');
    } else {
      // Start (or Resume)
      if (remainingTime <= 0) {
        resetTo(initialTime / 1000);
        return;
      }
      
      endTimeRef.current = Date.now() + remainingTime;
      setStatus('running');
      lastBeepSecond.current = Math.ceil(remainingTime / 1000);
      rafRef.current = requestAnimationFrame(updateTimer);
    }
  };

  const resetTo = (seconds: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    
    const ms = seconds * 1000;
    setInitialTime(ms);
    setRemainingTime(ms);
    lastBeepSecond.current = -1;

    // Auto-run if enabled or if it's a standard reset
    endTimeRef.current = Date.now() + ms;
    setStatus('running');
    
    setTimeout(() => {
        rafRef.current = requestAnimationFrame(updateTimer);
    }, 0);
  };

  const handleGeneralReset = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    
    setRemainingTime(initialTime);
    lastBeepSecond.current = -1;

    if (resetAndRun) {
      endTimeRef.current = Date.now() + initialTime;
      setStatus('running');
      setTimeout(() => {
        rafRef.current = requestAnimationFrame(updateTimer);
      }, 0);
    } else {
      setStatus('idle');
    }
  };

  const handleCustomSet = (sec: number) => {
    resetTo(sec);
  };

  const handleAdjustTime = (seconds: number) => {
    if (status === 'running') return; 
    
    setRemainingTime((prev) => {
      const msToAdd = seconds * 1000;
      const newTime = Math.max(0, prev + msToAdd); 
      return newTime;
    });
    
    lastBeepSecond.current = -1;
  };

  const handleManualHorn = () => {
    audioService.playHorn(hornIndex);
    audioService.vibrate();
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div 
      className="h-[100dvh] bg-black flex flex-col overflow-hidden relative touch-none"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black pointer-events-none"></div>

      {/* Floating Settings Button (Top Left) */}
      <button
        onClick={() => setIsSettingsModalOpen(true)}
        className="absolute top-4 left-4 z-50 w-12 h-12 bg-gray-800/80 border border-gray-600 text-gray-300 rounded-full flex items-center justify-center active:bg-gray-700 transition-all shadow-lg backdrop-blur-md"
        style={{ top: 'calc(1rem + env(safe-area-inset-top))', left: 'calc(1rem + env(safe-area-inset-left))' }}
        aria-label="Settings"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Top Controls: 24, 14, Custom */}
      <div className="w-full p-2 pt-4 z-20 shrink-0">
        <TopControls 
          onReset={resetTo}
          onCustomClick={() => setIsCustomModalOpen(true)}
        />
      </div>

      {/* Main Display Area (Flex Grow) */}
      <div className="flex-1 w-full flex items-center justify-center p-2 z-10 overflow-hidden min-h-0">
        <Display milliseconds={remainingTime} isExpired={status === 'expired'} />
      </div>

      {/* Bottom Controls: Start, Reset, Adjust */}
      <div className="w-full bg-transparent pb-4 px-2 z-20 shrink-0">
        <BottomControls 
          status={status}
          onToggle={toggleTimer}
          onGeneralReset={handleGeneralReset}
          onAdjust={handleAdjustTime}
        />
      </div>

      {/* Modals */}
      <CustomTimeModal 
        isOpen={isCustomModalOpen} 
        onClose={() => setIsCustomModalOpen(false)} 
        onSet={handleCustomSet}
      />

      <SettingsModal 
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        hornIndex={hornIndex}
        setHornIndex={setHornIndex}
        beepEnabled={beepEnabled}
        setBeepEnabled={setBeepEnabled}
        onManualHorn={handleManualHorn}
        resetAndRun={resetAndRun}
        setResetAndRun={setResetAndRun}
      />
    </div>
  );
}