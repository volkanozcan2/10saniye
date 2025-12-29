import React from 'react';
import { formatTime } from '../utils/time';

interface TimerDisplayProps {
  time: number;
  status: 'idle' | 'running' | 'success' | 'failure';
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ time, status }) => {
  const formatted = formatTime(time);
  const parts = formatted.split(':'); // [MM, SS, CC]

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'text-green-500 drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]';
      case 'failure':
        return 'text-red-500';
      case 'running':
        return 'text-white';
      default:
        return 'text-neutral-500';
    }
  };

  return (
    <div className={`font-mono font-bold tracking-tight tabular-nums transition-colors duration-100 ease-out ${getStatusColor()} select-none`}>
       {/* Uniform very large size for all parts */}
       <div className="flex items-baseline justify-center text-[11vw] sm:text-[13vw] leading-none">
          {/* Minutes */}
          <span className="opacity-40">{parts[0]}</span>
          <span className="opacity-40 mx-[0.5vw]">:</span>
          
          {/* Seconds */}
          <span>{parts[1]}</span>
          
          {/* Centiseconds */}
          <span className="opacity-60 mx-[0.5vw]">.</span>
          <span className="opacity-60">{parts[2]}</span>
       </div>
    </div>
  );
};