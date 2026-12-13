import React, { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { UYARI_OLAYI } from '../utils/uyari';

export const Uyari: React.FC = () => {
  const [mesaj, setMesaj] = useState('');

  useEffect(() => {
    const goster = (e: Event) => setMesaj((e as CustomEvent<string>).detail);
    window.addEventListener(UYARI_OLAYI, goster);
    return () => window.removeEventListener(UYARI_OLAYI, goster);
  }, []);

  useEffect(() => {
    if (!mesaj) return;
    const z = setTimeout(() => setMesaj(''), 6000);
    return () => clearTimeout(z);
  }, [mesaj]);

  return (
    <div role="alert" aria-live="assertive" className="fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 pointer-events-none">
      {mesaj && (
        <div className="pointer-events-auto flex items-center gap-3 max-w-md bg-slate-900 text-white text-sm font-semibold rounded-2xl shadow-2xl px-4 py-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <span>{mesaj}</span>
          <button type="button" aria-label="Kapat" onClick={() => setMesaj('')} className="flex items-center justify-center shrink-0 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
