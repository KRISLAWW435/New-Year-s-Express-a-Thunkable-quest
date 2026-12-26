import React, { useState } from 'react';
import { Music, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { HOUSES } from '../data';
import type { HouseProgress, QuestState } from '../types';

const HOUSE_LIT_ICON = './assets/images/house_lit_cutout.png';
const HOUSE_DARK_ICON = './assets/images/house_dark_cutout.png';
const STAR_ICON = './assets/images/star_cutout.png';
const GIFT_ICON = './assets/images/gift_cutout.png';
const HEADER_ICE_PATTERN = './assets/aistudio/Ice_patterns_on_glass_0dd9fbf8_2K_e206eff5.png';

/**
 * Glossy different Christmas baubles hanging clearly BELOW the left edge
 * of the crystal plaque (zero overlap with content inside).
 */
const LeftHangingBaublesSvg: React.FC = () => (
  <svg
    viewBox="0 0 64 56"
    className="pointer-events-none select-none absolute -bottom-[48px] left-4 z-10 h-[50px] w-[58px] overflow-visible sm:left-6 sm:h-[56px] sm:w-[64px]"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="lbRed" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FF9B9B" />
        <stop offset="52%" stopColor="#DC2626" />
        <stop offset="100%" stopColor="#881313" />
      </radialGradient>
      <radialGradient id="lbGold" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FFF5CC" />
        <stop offset="52%" stopColor="#F5B324" />
        <stop offset="100%" stopColor="#A16207" />
      </radialGradient>
      <filter id="lbShadow" x="-30%" y="-15%" width="160%" height="150%">
        <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#12294A" floodOpacity="0.22" />
      </filter>
    </defs>
    <g filter="url(#lbShadow)">
      {/* Longer string: Ruby striped sphere */}
      <line x1="18" y1="0" x2="18" y2="24" stroke="#7DA6D4" strokeWidth="1.5" />
      <rect x="14.5" y="23" width="7" height="4" rx="1" fill="#F5B324" />
      <circle cx="18" cy="38" r="12" fill="url(#lbRed)" stroke="#FFFFFF" strokeWidth="1.1" />
      <path d="M7.5 36.5 Q18 41.5 28.5 36.5" fill="none" stroke="#FFE5B4" strokeWidth="1.6" opacity="0.85" />
      <circle cx="13.5" cy="33.5" r="2.6" fill="#FFFFFF" opacity="0.6" />

      {/* Shorter string: Smaller golden teardrop ornament */}
      <line x1="44" y1="0" x2="44" y2="14" stroke="#7DA6D4" strokeWidth="1.4" />
      <rect x="41" y="13" width="6" height="3.5" rx="1" fill="#E5A016" />
      <path
        d="M44,16.5 C49.5,20 52,26 49.5,31 C47.5,34.5 40.5,34.5 38.5,31 C36,26 38.5,20 44,16.5 Z"
        fill="url(#lbGold)"
        stroke="#FFFFFF"
        strokeWidth="1"
      />
      <circle cx="41.5" cy="24" r="2" fill="#FFFFFF" opacity="0.65" />
    </g>
  </svg>
);

/**
 * Glossy different Christmas baubles hanging clearly BELOW the right edge
 * of the crystal plaque (zero overlap with buttons inside).
 */
const RightHangingBaublesSvg: React.FC = () => (
  <svg
    viewBox="0 0 64 56"
    className="pointer-events-none select-none absolute -bottom-[48px] right-4 z-10 h-[50px] w-[58px] overflow-visible sm:right-6 sm:h-[56px] sm:w-[64px]"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="rbBlue" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#BAE0FF" />
        <stop offset="52%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </radialGradient>
      <radialGradient id="rbMint" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#D1FAE5" />
        <stop offset="52%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#065F46" />
      </radialGradient>
      <filter id="rbShadow" x="-30%" y="-15%" width="160%" height="150%">
        <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#12294A" floodOpacity="0.22" />
      </filter>
    </defs>
    <g filter="url(#rbShadow)">
      {/* Shorter string: Glossy emerald-mint bauble */}
      <line x1="18" y1="0" x2="18" y2="15" stroke="#7DA6D4" strokeWidth="1.4" />
      <rect x="15" y="14" width="6" height="3.5" rx="1" fill="#F5B324" />
      <circle cx="18" cy="26" r="8.8" fill="url(#rbMint)" stroke="#FFFFFF" strokeWidth="1" />
      <circle cx="14.8" cy="22.8" r="2.1" fill="#FFFFFF" opacity="0.65" />

      {/* Longer string: Sapphire-blue snowflake sphere */}
      <line x1="45" y1="0" x2="45" y2="25" stroke="#7DA6D4" strokeWidth="1.5" />
      <rect x="41.5" y="24" width="7" height="4" rx="1" fill="#F5B324" />
      <circle cx="45" cy="39" r="11.5" fill="url(#rbBlue)" stroke="#FFFFFF" strokeWidth="1.1" />
      <path
        d="M45 33V45M39 39H51M40.8 34.8L49.2 43.2M49.2 34.8L40.8 43.2"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.78"
      />
      <circle cx="41" cy="34.5" r="2.3" fill="#FFFFFF" opacity="0.6" />
    </g>
  </svg>
);

interface HeaderProps {
  state: QuestState;
  activeHouseId: number;
  onHouseClick: (houseId: number) => void;
  onToggleSound: () => void;
  onChangeVolume: (volume: number) => void;
  onRestart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  activeHouseId,
  onHouseClick,
  onToggleSound,
  onChangeVolume,
  onRestart,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const volumePercent = Math.round((state.settings.volume ?? 0.4) * 100);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-9 sm:pt-4">
      <div className="relative mx-auto max-w-5xl">
        {/* Pairs of different glossy baubles hanging down cleanly from bottom left & right rims */}
        <LeftHangingBaublesSvg />
        <RightHangingBaublesSvg />

        {/* Clearer transparent glass bar with stretched frost pattern image layered beneath controls */}
        <div className="relative z-20 flex h-[68px] items-center justify-between gap-2 rounded-[24px] border border-white/45 bg-gradient-to-b from-white/15 via-white/8 to-[#CFE6FF]/6 px-3 shadow-[0_12px_32px_rgba(18,41,74,0.12),inset_0_1px_1px_rgba(255,255,255,0.7)] backdrop-blur-[5px] sm:grid sm:h-[72px] sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:px-5">
          {/* Stretched frost pattern image layered BELOW all header icons, counters, houses, and buttons */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[24px]"
          >
            <img
              src={HEADER_ICE_PATTERN}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-x-[1.06] scale-y-[1.14] select-none object-fill opacity-[0.68]"
            />
          </div>

          {/* LEFT ZONE (desktop): Counters */}
          <div className="relative z-10 hidden items-center sm:flex">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/55 bg-white/36 px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-sm">
              <div
                className="inline-flex items-center gap-1.5 font-display text-sm font-black text-[#12294A] tabular-nums"
                title="Кибероны за дома"
              >
                <img
                  src={GIFT_ICON}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-5.5 w-5.5 object-contain"
                />
                <span>{state.cyberons}/10</span>
              </div>

              <span className="h-4 w-px bg-[#B7D4F2]" aria-hidden="true" />

              <div
                className="inline-flex items-center gap-1 font-display text-sm font-black text-[#C27D00] tabular-nums"
                title="Бонусные звёзды"
              >
                <img
                  src={STAR_ICON}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-5.5 w-5.5 object-contain"
                />
                <span>{state.stars}</span>
              </div>
            </div>
          </div>

          {/* CENTER ZONE: Gift (Start) + 5 Houses */}
          <nav
            aria-label="Маршрут: Старт и 5 домиков"
            className="relative z-10 flex items-center justify-center gap-1 overflow-x-auto py-1 sm:gap-2 sm:overflow-visible"
          >
            {state.houses.map((h: HouseProgress, idx: number) => {
              const def = HOUSES.find((item) => item.id === h.id);
              const isStartGift = h.id === 1;
              const cottageNum = h.id - 1;
              const isSelected = activeHouseId === h.id;
              const isLit = h.status === 'done' || h.status === 'current';
              const label = isStartGift
                ? 'Старт: мешок с подарками'
                : `Домик ${cottageNum} — ${def?.resident ?? ''}`;
              const cottageIcon =
                def?.houseImageUrl ?? (isLit ? HOUSE_LIT_ICON : HOUSE_DARK_ICON);

              return (
                <React.Fragment key={h.id}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={`hidden h-1 w-3 shrink-0 rounded-full transition-colors sm:inline-block ${
                        h.status === 'done' || h.status === 'current'
                          ? 'bg-[#F5B324] shadow-[0_0_6px_rgba(245,179,36,0.55)]'
                          : 'bg-[#B7D4F2]'
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    data-mitten-target={h.status === 'current' ? 'header-current-house' : undefined}
                    onClick={() => onHouseClick(h.id)}
                    title={label}
                    aria-label={label}
                    className={`group relative flex h-12 min-w-[44px] shrink-0 items-center justify-center rounded-2xl px-1 transition-all hover:-translate-y-0.5 cursor-pointer sm:h-[52px] sm:min-w-[52px] ${
                      isSelected
                        ? 'bg-white/75 ring-2 ring-[#F5B324]/85 shadow-[0_4px_14px_rgba(18,41,74,0.12),inset_0_1px_0_#FFFFFF]'
                        : h.status === 'done'
                          ? 'bg-[#E6F8EC]/68 ring-1 ring-[#34A853]/65 shadow-sm'
                          : 'bg-white/34 ring-1 ring-white/55 hover:bg-white/60'
                    }`}
                  >
                    <img
                      src={isStartGift ? GIFT_ICON : cottageIcon}
                      alt=""
                      referrerPolicy="no-referrer"
                      className={`h-9 w-9 object-contain sm:h-10 sm:w-10 ${
                        isStartGift
                          ? isLit
                            ? 'drop-shadow-[0_2px_4px_rgba(226,59,59,0.28)]'
                            : 'opacity-75'
                          : isLit
                            ? 'drop-shadow-[0_2px_5px_rgba(245,179,36,0.4)]'
                            : 'opacity-65 grayscale-[30%]'
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1.5 -right-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full px-1 text-[9.5px] font-black tabular-nums ring-2 ring-white shadow-sm ${
                        isStartGift
                          ? 'bg-[#E23B3B] text-white'
                          : h.status === 'done'
                            ? 'bg-[#34A853] text-white'
                            : isSelected
                              ? 'bg-[#F5B324] text-[#12294A]'
                              : 'bg-[#1B3A6B] text-white'
                      }`}
                    >
                      {isStartGift ? '★' : cottageNum}
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </nav>

          {/* RIGHT ZONE: Compact counters (mobile) + Sound, Volume & Reset */}
          <div className="relative z-20 flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
            {/* Mobile-only compact score */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-white/55 bg-white/38 px-2 py-1 text-xs font-black text-[#12294A] tabular-nums sm:hidden">
              <img
                src={GIFT_ICON}
                alt=""
                referrerPolicy="no-referrer"
                className="h-4 w-4 object-contain"
              />
              <span>{state.cyberons}/10</span>
            </div>

            <div className="relative flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleSound}
                aria-label={
                  state.settings.sound ? 'Выключить звук и музыку' : 'Включить звук и музыку'
                }
                title={
                  state.settings.sound
                    ? `Звук и музыка вкл (${volumePercent}%)`
                    : 'Звук выключен'
                }
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors backdrop-blur-sm cursor-pointer ${
                  state.settings.sound
                    ? 'border-white/55 bg-white/38 text-[#12294A] hover:bg-white/65'
                    : 'border-white/45 bg-white/26 text-[#5B7394] hover:bg-white/55'
                }`}
              >
                {state.settings.sound ? (
                  <Volume2 className="h-4.5 w-4.5" />
                ) : (
                  <VolumeX className="h-4.5 w-4.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowVolume((v) => !v)}
                aria-label="Громкость музыки"
                title="Настроить громкость музыки"
                className="hidden h-10 items-center gap-1 rounded-xl border border-white/55 bg-white/38 px-2.5 text-xs font-black text-[#12294A] backdrop-blur-sm transition-colors hover:bg-white/65 cursor-pointer sm:inline-flex"
              >
                <Music className="h-3.5 w-3.5 text-[#E28A00]" />
                <span className="tabular-nums">
                  {state.settings.sound ? `${volumePercent}%` : '0%'}
                </span>
              </button>

              {showVolume && (
                <div className="absolute right-0 top-12 z-50 w-52 rounded-2xl border border-white/80 bg-white/82 p-3 text-[#12294A] shadow-xl backdrop-blur-2xl backdrop-saturate-150">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-black">
                    <span className="inline-flex items-center gap-1">
                      <Music className="h-3.5 w-3.5 text-[#E23B3B]" />
                      Мелодия
                    </span>
                    <span className="tabular-nums text-[#2F80ED]">
                      {state.settings.sound ? `${volumePercent}%` : 'Выкл'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={state.settings.sound ? volumePercent : 0}
                    onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                    aria-label="Громкость фоновой мелодии"
                    className="w-full accent-[#E23B3B] cursor-pointer"
                  />
                </div>
              )}
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                aria-label="Начать заново"
                title="Начать заново"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/55 bg-white/38 text-[#35547E] backdrop-blur-sm transition-colors hover:border-[#F5B5B5] hover:bg-[#FFE9E9]/85 hover:text-[#E23B3B] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            ) : (
              <div className="relative z-40 flex items-center gap-1 rounded-xl border border-white/85 bg-white/90 p-1 shadow">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onRestart();
                  }}
                  className="rounded-lg bg-[#E23B3B] px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                >
                  Сброс
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg px-2 py-1.5 text-[11px] font-bold text-[#12294A] cursor-pointer"
                >
                  Нет
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
