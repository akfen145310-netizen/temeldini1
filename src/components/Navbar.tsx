import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Volume2,
  VolumeX,
  Award,
  BookmarkCheck,
  Star,
  Trophy,
  RotateCcw,
  School,
  UserCheck,
  LogIn,
  HardDrive,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { sound } from '../utils/audio';
import { UserProfile } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { AKTIF_KITAP, KITAPLAR, KitapId, kitapDegistir } from '../data/kitaplar';

interface NavbarProps {
  score: number;
  totalStars: number;
  completedQuizzesCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGlossary: () => void;
  onOpenEsma: () => void;
  onOpenNotebook: () => void;
  userProfile: UserProfile | null;
  remedyPendingCount: number;
  onOpenAuth: () => void;
  onOpenRemedy: () => void;
  onOpenLeaderboard: () => void;
  onOpenTeacherDashboard: () => void;
  onOpenOfflineUsb: () => void;
  onOpenPrivacy: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  score,
  totalStars,
  completedQuizzesCount,
  soundEnabled,
  onToggleSound,
  onOpenGlossary,
  onOpenEsma,
  onOpenNotebook,
  userProfile,
  remedyPendingCount,
  onOpenAuth,
  onOpenRemedy,
  onOpenLeaderboard,
  onOpenTeacherDashboard,
  onOpenOfflineUsb,
  onOpenPrivacy,
}) => {
  const [menuAcik, setMenuAcik] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menü: dışarı tıklayınca ya da Esc ile kapanır
  useEffect(() => {
    if (!menuAcik) return;
    const disari = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuAcik(false);
    };
    const tus = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuAcik(false);
    };
    document.addEventListener('pointerdown', disari);
    document.addEventListener('keydown', tus);
    return () => {
      document.removeEventListener('pointerdown', disari);
      document.removeEventListener('keydown', tus);
    };
  }, [menuAcik]);

  const sec = (islem: () => void) => () => {
    setMenuAcik(false);
    sound.playClick();
    islem();
  };
  const oge = 'w-full min-h-11 items-center gap-2.5 px-3 rounded-xl text-sm font-semibold text-slate-700 text-left hover:bg-slate-100 cursor-pointer';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-2 sm:gap-3">
        {/* Logo and Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="hidden min-[400px]:flex w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 items-center justify-center text-white shadow-md shadow-emerald-500/20 shrink-0">
            <BookOpen className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="kitap-secici">Kitap seç</label>
              <select
                id="kitap-secici"
                value={AKTIF_KITAP.id}
                onChange={(e) => {
                  sound.playClick();
                  kitapDegistir(e.target.value as KitapId);
                }}
                className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 cursor-pointer"
                title="Kitabı değiştir"
              >
                {KITAPLAR.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.kisaAd}{k.durum === 'taslak' ? ' (hazırlanıyor)' : ''}
                  </option>
                ))}
              </select>
              <span className="hidden xl:inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                <Sparkles className="w-3 h-3" /> Tefekkür & Hikmet
              </span>
            </div>
            <h1 className="text-sm sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-1.5 whitespace-nowrap">
              <span>Din Keşif Atölyesi</span>
              <span className="text-xs text-slate-500 font-normal hidden xl:inline">| Temel Dinî Bilgiler</span>
            </h1>
          </div>
        </div>

        {/* Stats & Quick Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Points & Stars */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100/90 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 whitespace-nowrap">
            <div className="flex items-center gap-1 text-amber-500" title="Kazanılan Yıldızlar">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{totalStars}</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1 text-emerald-600" title="Toplam Puan">
              <Award className="w-4 h-4" />
              <span>{score} P</span>
            </div>
          </div>

          {/* Eksiklerini Tamamla (Smart Remedy) */}
          <button
            onClick={sec(onOpenRemedy)}
            id="nav-remedy-btn"
            className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
              remedyPendingCount > 0
                ? 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200 shadow-xs animate-pulse'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
            }`}
            title="Yanlış yaptığın soruları tekrar çöz ve ek puan kazan"
          >
            <RotateCcw className="w-4 h-4 text-amber-600" />
            <span>Eksiklerini Tamamla</span>
            {remedyPendingCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] flex items-center justify-center font-black">
                {remedyPendingCount}
              </span>
            )}
          </button>

          {/* Sınıf Dereceleri & Rozetler */}
          <button
            onClick={sec(onOpenLeaderboard)}
            id="nav-leaderboard-btn"
            className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-all cursor-pointer"
            title="Sınıf İçi Sıralama ve Başarı Rozetleri"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Sınıf Derecesi</span>
          </button>

          {/* User Profile / Google Sign-in Chip */}
          <button
            onClick={sec(onOpenAuth)}
            id="nav-auth-btn"
            className={`flex items-center gap-2 px-3 min-h-10 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
              userProfile
                ? 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800 shadow-xs'
                : 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-600 hover:from-emerald-500 hover:to-teal-600 shadow-xs'
            }`}
          >
            {userProfile ? (
              <>
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black">
                  {userProfile.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:flex flex-col text-left leading-tight">
                  <span className="truncate max-w-[90px]">{userProfile.name}</span>
                  <span className="text-[10px] text-emerald-300 font-normal">{userProfile.classCode}</span>
                </div>
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                <span className="sm:hidden">Giriş</span>
                <span className="hidden sm:inline">Giriş / Kayıt</span>
              </>
            )}
          </button>

          {/* Menü */}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMenuAcik((a) => !a);
              }}
              id="nav-menu-btn"
              aria-label="Menü"
              aria-expanded={menuAcik}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              {menuAcik ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              {remedyPendingCount > 0 && !menuAcik && (
                <span className="lg:hidden absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] flex items-center justify-center font-black">
                  {remedyPendingCount}
                </span>
              )}
            </button>

            {menuAcik && (
              <div className="absolute right-0 top-12 w-64 max-h-[75vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-xl p-2 flex flex-col gap-0.5">
                <div className="md:hidden flex items-center gap-4 px-3 py-2 text-sm font-bold border-b border-slate-100 mb-1">
                  <span className="flex items-center gap-1 text-amber-600"><Star className="w-4 h-4 fill-amber-400" /> {totalStars} yıldız</span>
                  <span className="flex items-center gap-1 text-emerald-600"><Award className="w-4 h-4" /> {score} puan</span>
                </div>
                <button type="button" onClick={sec(onOpenRemedy)} className={`${oge} flex lg:hidden`}>
                  <RotateCcw className="w-4 h-4 text-amber-600" /> Eksiklerini Tamamla
                  {remedyPendingCount > 0 && <span className="ml-auto text-rose-600 font-black">{remedyPendingCount}</span>}
                </button>
                <button type="button" onClick={sec(onOpenLeaderboard)} className={`${oge} flex lg:hidden`}>
                  <Trophy className="w-4 h-4 text-amber-500" /> Sınıf Derecesi
                </button>
                {userProfile?.role === 'teacher' && (
                  <button type="button" onClick={sec(onOpenTeacherDashboard)} id="nav-teacher-dashboard-btn" className={`${oge} flex`}>
                    <School className="w-4 h-4 text-teal-600" /> Sınıf Paneli
                  </button>
                )}
                <button type="button" onClick={sec(onOpenGlossary)} id="nav-glossary-btn" className={`${oge} flex`}>
                  <BookOpen className="w-4 h-4 text-teal-600" /> Sözlük
                </button>
                <button type="button" onClick={sec(onOpenEsma)} id="nav-esma-btn" className={`${oge} flex`}>
                  <Sparkles className="w-4 h-4 text-violet-600" /> Esmâ Aynası
                </button>
                <button type="button" onClick={sec(onOpenNotebook)} id="nav-notebook-btn" className={`${oge} flex`}>
                  <BookmarkCheck className="w-4 h-4 text-amber-600" /> Defterim
                </button>
                <button type="button" onClick={sec(onOpenOfflineUsb)} id="nav-offline-usb-btn" className={`${oge} flex`}>
                  <HardDrive className="w-4 h-4 text-emerald-600" /> Flash Bellek Kiti
                </button>
                <button type="button" onClick={sec(onToggleSound)} id="nav-sound-toggle-btn" className={`${oge} flex`}>
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
                  {soundEnabled ? 'Sesleri Kapat' : 'Sesleri Aç'}
                </button>
                <button type="button" onClick={sec(onOpenPrivacy)} className={`${oge} flex`}>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Gizlilik
                </button>
                {/* PWA Install Button (Masaüstü/Tahta Kurulumu) */}
                <div className="flex flex-col empty:hidden pt-1">
                  <PWAInstallButton />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

