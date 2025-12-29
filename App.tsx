import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TimerDisplay } from './components/TimerDisplay';
import { Instructions } from './components/Instructions';
import { isExactTarget } from './utils/time';

type GameStatus = 'idle' | 'running' | 'success' | 'failure';

const TARGET_SECONDS = 10;

export default function App() {
  const [status, setStatus] = useState<GameStatus>('idle');
  const [time, setTime] = useState(0);
  
  const requestRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const finalTimeRef = useRef<number>(0);

  const animate = useCallback(() => {
    const now = performance.now();
    const elapsed = now - startTimeRef.current;
    
    // Update time
    setTime(elapsed);
    
    // Continue loop
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  const startTimer = () => {
    setStatus('running');
    startTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
  };

  const stopTimer = () => {
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    
    // Capture final exact time from the last render/state to ensure what user sees is what counts
    // However, for precision, we recalculate one last time based on start time
    const now = performance.now();
    const elapsed = now - startTimeRef.current;
    setTime(elapsed);
    finalTimeRef.current = elapsed;

    if (isExactTarget(elapsed, TARGET_SECONDS)) {
      setStatus('success');
    } else {
      setStatus('failure');
    }
  };

  const resetTimer = () => {
    setTime(0);
    setStatus('idle');
  };

  const handleInteraction = useCallback(() => {
    switch (status) {
      case 'idle':
        startTimer();
        break;
      case 'running':
        stopTimer();
        break;
      case 'success':
      case 'failure':
        resetTimer();
        break;
    }
  }, [status]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault(); // Prevent scrolling
        handleInteraction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInteraction]);

  // Click controls are handled by the main container div
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center bg-black text-white no-select cursor-pointer touch-manipulation select-none overflow-hidden"
      onClick={handleInteraction}
      role="button"
      tabIndex={0}
      aria-label="Timer Control"
    >
      <div className="flex flex-col items-center z-10 p-4 w-full">
        <TimerDisplay time={time} status={status} />
        <Instructions status={status} />
      </div>

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] transition-all duration-700 ${status === 'running' ? 'scale-150 opacity-40' : 'scale-100 opacity-10'}`} />
        {status === 'success' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/10 rounded-full blur-[120px] animate-pulse" />
        )}
        {status === 'failure' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-[100px] animate-pulse" />
        )}
      </div>
    </div>
  );
}