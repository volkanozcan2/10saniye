export const formatTime = (ms: number): string => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centiseconds = Math.floor((ms % 1000) / 10); // Displaying first 2 digits of milliseconds

  const pad = (n: number) => n.toString().padStart(2, '0');

  return `${pad(minutes)}:${pad(seconds)}:${pad(centiseconds)}`;
};

export const isExactTarget = (ms: number, targetSec: number): boolean => {
  // Convert to formatted string representation logic to match what user sees
  const seconds = Math.floor((ms % 60000) / 1000);
  const centiseconds = Math.floor((ms % 1000) / 10);
  
  // Strict check: Seconds must match target, Centiseconds must be 00
  return seconds === targetSec && centiseconds === 0;
};