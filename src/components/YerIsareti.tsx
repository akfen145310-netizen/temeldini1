import React, { useRef, useState } from 'react';
import { Bookmark, BookmarkCheck, X } from 'lucide-react';
import { depoAnahtari } from '../data/kitaplar';
import { getSubTopicById } from '../data/curriculumData';

export interface YerKaydi<S extends string> {
  konu: string;
  sekme: S;
  y: number;
}

interface Props<S extends string> {
  konuId: string;
  sekme: S;
  onGit: (kayit: YerKaydi<S>) => void;
}

// İsteğe bağlı "kaldığım yer" işareti: kitap başına tek kayıt, yalnız bu cihazda saklanır.
export function YerIsareti<S extends string>({ konuId, sekme, onGit }: Props<S>) {
  const anahtar = depoAnahtari('bookmark');
  const [kayit, setKayit] = useState<YerKaydi<S> | null>(() => {
    try {
      const k = JSON.parse(localStorage.getItem(anahtar) || 'null');
      return k && getSubTopicById(k.konu) ? k : null;
    } catch {
      return null;
    }
  });
  const [yeniKondu, setYeniKondu] = useState(false);

  // Sağa çekince gizlenir; kenarda kalan sekmeye basınca geri gelir.
  const gizliAnahtari = 'tdb_yer_isareti_gizli';
  const [gizli, setGizli] = useState(() => localStorage.getItem(gizliAnahtari) === '1');
  const [cekilen, setCekilen] = useState(0);
  const baslangic = useRef<number | null>(null);
  const suruklendi = useRef(false);

  const gizle = (deger: boolean) => {
    localStorage.setItem(gizliAnahtari, deger ? '1' : '0');
    setGizli(deger);
  };
  const basildi = (e: React.PointerEvent) => {
    baslangic.current = e.clientX;
    suruklendi.current = false;
  };
  const kaydi = (e: React.PointerEvent<HTMLDivElement>) => {
    if (baslangic.current === null) return;
    const fark = Math.max(0, e.clientX - baslangic.current);
    if (fark > 8 && !suruklendi.current) {
      suruklendi.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (suruklendi.current) setCekilen(fark);
  };
  const birakildi = () => {
    if (suruklendi.current && cekilen > 50) gizle(true);
    baslangic.current = null;
    setCekilen(0);
  };

  const birak = () => {
    const yeni = { konu: konuId, sekme, y: Math.round(window.scrollY) };
    localStorage.setItem(anahtar, JSON.stringify(yeni));
    setKayit(yeni);
    setYeniKondu(true);
    setTimeout(() => setYeniKondu(false), 2000);
  };

  const kaldir = () => {
    localStorage.removeItem(anahtar);
    setKayit(null);
  };

  if (gizli) {
    return (
      <button
        onClick={() => gizle(false)}
        aria-label="Yer işaretini göster"
        title="Yer işaretini göster"
        className="fixed bottom-4 right-0 z-30 flex items-center pl-3 pr-2 py-3 rounded-l-full bg-slate-900/80 text-white shadow-lg hover:bg-slate-900 cursor-pointer"
      >
        <Bookmark className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 select-none touch-pan-y"
      style={{ transform: `translateX(${cekilen}px)` }}
      title="Gizlemek için sağa çekin"
      onPointerDown={basildi}
      onPointerMove={kaydi}
      onPointerUp={birakildi}
      onPointerCancel={birakildi}
      onClickCapture={(e) => {
        // Sürükleme sonunda oluşan tıklama düğmeyi çalıştırmasın.
        if (suruklendi.current) {
          e.stopPropagation();
          suruklendi.current = false;
        }
      }}
    >
      {kayit && (
        <div className="flex items-center rounded-full bg-white border border-amber-300 shadow-lg">
          <button
            onClick={() => onGit(kayit)}
            className="flex items-center gap-1.5 pl-3.5 pr-2 py-2 text-xs font-bold text-amber-800 cursor-pointer"
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>Kaldığım yere git · {getSubTopicById(kayit.konu)?.number}</span>
          </button>
          <button
            onClick={kaldir}
            aria-label="Yer işaretini kaldır"
            title="Yer işaretini kaldır"
            className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      <button
        onClick={birak}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg hover:bg-slate-800 cursor-pointer"
      >
        <Bookmark className="w-4 h-4" />
        <span>{yeniKondu ? 'İşaretlendi ✓' : 'Burada kaldım'}</span>
      </button>
    </div>
  );
}
