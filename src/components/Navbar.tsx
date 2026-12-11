import React from 'react';
import {
  BookOpen,
  Gamepad2,
  Home,
  CheckCircle2,
  Volume2,
  VolumeX,
  Star,
  Sparkles,
} from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  totalPoints: number;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
}

const NAV_ITEMS: {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Bosh', icon: Home },
  { id: 'alphabet', label: 'Alifbo', icon: Sparkles },
  { id: 'lessons', label: 'Dars', icon: BookOpen },
  { id: 'games', label: 'O‘yin', icon: Gamepad2 },
  { id: 'test', label: 'Test', icon: CheckCircle2 },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  totalPoints,
  voiceEnabled,
  onToggleVoice,
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-[#2878E8]/10">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 min-h-[48px] cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#2878E8] to-[#7C5CE7] flex items-center justify-center shadow-sm">
              <span className="text-white font-display font-bold text-lg">SC</span>
            </div>
            <span className="font-display font-bold text-lg text-[#182848]">
              SMART <span className="text-[#2878E8]">CLASS</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Asosiy menyu">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`min-h-[44px] px-4 rounded-2xl font-bold text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2878E8] text-white shadow-sm'
                      : 'text-[#445679] hover:bg-[#2878E8]/10 hover:text-[#2878E8]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Points + Voice */}
          <div className="flex items-center gap-2">
            <div className="min-h-[40px] px-3 rounded-2xl bg-[#FFC857]/25 border border-[#FFC857] flex items-center gap-1.5 font-extrabold text-sm text-[#754D00]">
              <Star className="w-4 h-4 fill-[#FFC857] text-[#E59C00]" />
              <span>{totalPoints}</span>
            </div>

            <button
              type="button"
              onClick={onToggleVoice}
              aria-label={voiceEnabled ? 'Ovozni o‘chirish' : 'Ovozni yoqish'}
              className={`min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                voiceEnabled
                  ? 'bg-[#42B883]/15 text-[#23885B]'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobil menyu"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#2878E8]/15 px-1 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(40,120,232,0.08)]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[52px] rounded-2xl flex flex-col items-center justify-center gap-0.5 px-1 transition-all ${
                  active ? 'bg-[#2878E8] text-white shadow-sm' : 'text-[#55698E]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-extrabold leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
