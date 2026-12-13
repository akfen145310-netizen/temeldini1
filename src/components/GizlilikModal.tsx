import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const BOLUMLER: { baslik: string; maddeler: string[] }[] = [
  {
    baslik: 'Giriş yapmadan kullanırsan',
    maddeler: [
      'Puanların ve çalışmaların yalnız bu cihazın tarayıcısında saklanır; bize gönderilmez.',
    ],
  },
  {
    baslik: 'Google ile giriş yapıp kaydolursan hangi bilgiler tutulur?',
    maddeler: [
      'Adın ve e-posta adresin (Google hesabından).',
      'Okul adı, sınıf/şube, sınıf katılım kodu ve istersen okul numarası.',
      'Puan, yıldız, rozet ve konu çalışmaların (yanlış yaptığın sorular dahil).',
    ],
  },
  {
    baslik: 'Kim görebilir?',
    maddeler: [
      'Sen: bütün bilgilerini.',
      'Sınıfının öğretmeni: profilini (e-posta dahil) ve puanlarını.',
      'Sınıf arkadaşların: yalnız adını, okul numaranı, puanını ve rozetlerini.',
      'Siteyi yöneten kişi, veritabanı yönetim ekranından kayıtlara erişebilir.',
    ],
  },
  {
    baslik: 'Nerede saklanır, ne için kullanılır?',
    maddeler: [
      'Kayıtlar Google Firebase hizmetinde saklanır; sunucular yurt dışında olabilir.',
      'Yalnız giriş, sınıf sıralaması ve öğretmenin takibi için kullanılır. Sitede reklam ya da izleme aracı yoktur.',
      'Yazı tipleri Google Fonts üzerinden yüklenir.',
    ],
  },
  {
    baslik: 'Haklarım',
    maddeler: [
      'Profil ekranındaki “Hesabımı ve verilerimi sil” düğmesiyle kayıtlarını kalıcı olarak silebilirsin.',
      'Bilgilerini profil ekranından düzeltebilirsin.',
      'Başka sorular için öğretmenine ya da siteyi yöneten kişiye başvur.',
      '18 yaşından küçüksen kaydolmadan önce velinden izin al.',
    ],
  },
];

export const GizlilikModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div role="dialog" aria-modal="true" aria-label="Gizlilik ve veriler" className="bg-white rounded-3xl max-w-lg w-full max-h-[90dvh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-5 border-b border-slate-200">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" /> Gizlilik ve Verilerin
          </h2>
          <button type="button" onClick={onClose} aria-label="Kapat" className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-5 space-y-4 text-sm text-slate-700 leading-relaxed">
          {BOLUMLER.map((b) => (
            <section key={b.baslik}>
              <h3 className="font-bold text-slate-900 mb-1">{b.baslik}</h3>
              <ul className="list-disc pl-5 space-y-1">
                {b.maddeler.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
