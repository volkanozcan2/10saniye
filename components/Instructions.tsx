import React from 'react';

interface InstructionsProps {
  status: 'idle' | 'running' | 'success' | 'failure';
}

export const Instructions: React.FC<InstructionsProps> = ({ status }) => {
  if (status === 'success') {
    return (
      <div className="mt-12 text-center animate-bounce">
        <h2 className="text-4xl md:text-5xl font-bold text-green-400 mb-2">KAZANDIN!</h2>
        <p className="text-neutral-400">Harika bir zamanlama.</p>
        <p className="text-sm text-neutral-600 mt-4">Yeniden başlamak için tıklayın veya boşluk tuşuna basın</p>
      </div>
    );
  }

  if (status === 'failure') {
    return (
      <div className="mt-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-red-400 mb-2">Çok yakındı!</h2>
        <p className="text-neutral-400">Tekrar dene.</p>
        <p className="text-sm text-neutral-600 mt-4">Yeniden başlamak için tıklayın veya boşluk tuşuna basın</p>
      </div>
    );
  }

  if (status === 'running') {
    return (
      <div className="mt-12 text-center opacity-50">
        <p className="text-xl">Durdurmak için tıkla veya Boşluk tuşuna bas</p>
      </div>
    );
  }

  return (
    <div className="mt-12 text-center">
      <h1 className="text-2xl md:text-3xl font-semibold mb-2">Tam 10.00 Saniye</h1>
      <p className="text-neutral-400 max-w-md mx-auto">
        Sayacı tam 10.00 saniyede durdurabilir misin?
      </p>
      <div className="mt-8 px-6 py-3 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 text-sm inline-block animate-pulse">
        Başlamak için tıkla veya Boşluk tuşuna bas
      </div>
    </div>
  );
};