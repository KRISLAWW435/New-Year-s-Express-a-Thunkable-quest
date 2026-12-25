import React, { useMemo, useState } from 'react';
import { Music, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { HOUSES } from '../data';
import type { HouseProgress, QuestState } from '../types';

const HOUSE_LIT_ICON = './assets/images/house_lit_cutout.png';
const HOUSE_DARK_ICON = './assets/images/house_dark_cutout.png';
const STAR_ICON = './assets/images/star_cutout.png';
const GIFT_ICON = './assets/images/gift_cutout.png';

/**
 * Refined cohesive vector spruce garland spanning the full top rim of the header.
 * Lush layered curved pine tufts (never harsh straight sticks), soft snow drifts,
 * warm glowing fairy lights, and integrated left baubles & right Santa hat.
 */
const VectorGarlandSvg: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  // Curved pine bough positions hugging a graceful double-swag arc from edge to edge
  const boughs = useMemo(() => {
    const items: { x: number; y: number; r: number; s: number }[] = [];
    const count = 42;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = 18 + t * 988;
      // Gentle symmetric double arch dipped softly at center and edges
      const y = 30 - Math.sin(t * Math.PI * 2) * 0 - Math.abs(Math.sin(t * Math.PI * 2.5)) * 10;
      const slope = Math.cos(t * Math.PI * 2.5) * -10;
      const s = 0.88 + (i % 3) * 0.1;
      items.push({ x, y, r: slope, s });
    }
    return items;
  }, []);

  const ornaments = useMemo(
    () => [
      { x: 112, y: 31, r: 5.5, fill: '#E23B3B' },
      { x: 214, y: 24, r: 5, fill: '#F5B324' },
      { x: 318, y: 29, r: 5.5, fill: '#2F80ED' },
      { x: 416, y: 24, r: 5, fill: '#E23B3B' },
      { x: 512, y: 22, r: 6, fill: '#F5B324' },
      { x: 608, y: 24, r: 5, fill: '#2F80ED' },
      { x: 706, y: 29, r: 5.5, fill: '#E23B3B' },
      { x: 810, y: 24, r: 5, fill: '#F5B324' },
      { x: 912, y: 31, r: 5.5, fill: '#2F80ED' },
    ],
    []
  );

  const fairyLights = useMemo(
    () => [
      { x: 72, y: 33, c: '#FFE58F', delay: '0s' },
      { x: 164, y: 24, c: '#FFF2B2', delay: '0.5s' },
      { x: 266, y: 28, c: '#FFD666', delay: '1.1s' },
      { x: 368, y: 27, c: '#FFF2B2', delay: '0.3s' },
      { x: 464, y: 23, c: '#FFE58F', delay: '1.4s' },
      { x: 560, y: 23, c: '#FFF2B2', delay: '0.8s' },
      { x: 658, y: 27, c: '#FFD666', delay: '0.2s' },
      { x: 758, y: 28, c: '#FFF2B2', delay: '1.2s' },
      { x: 862, y: 24, c: '#FFE58F', delay: '0.6s' },
      { x: 952, y: 33, c: '#FFF2B2', delay: '0.9s' },
    ],
    []
  );

  return (
    <svg
      viewBox="0 0 1024 64"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none select-none absolute -inset-x-2 -top-[28px] z-20 h-[56px] w-[calc(100%+16px)] overflow-visible sm:-top-[32px] sm:h-[64px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pineDeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D6644" />
          <stop offset="100%" stopColor="#0E3824" />
        </linearGradient>
        <linearGradient id="pineBright" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#46A876" />
          <stop offset="100%" stopColor="#1F6F49" />
        </linearGradient>
        <linearGradient id="snowCap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D6EBFF" />
        </linearGradient>
        <radialGradient id="ornRed" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF8585" />
          <stop offset="55%" stopColor="#DC2B2B" />
          <stop offset="100%" stopColor="#851313" />
        </radialGradient>
        <radialGradient id="ornBlue" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#A6D8FF" />
          <stop offset="55%" stopColor="#2F80ED" />
          <stop offset="100%" stopColor="#133D7A" />
        </radialGradient>
        <radialGradient id="ornGold" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF0B3" />
          <stop offset="55%" stopColor="#F5B324" />
          <stop offset="100%" stopColor="#A16A08" />
        </radialGradient>
        <linearGradient id="santaVelvet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F24949" />
          <stop offset="65%" stopColor="#C92222" />
          <stop offset="100%" stopColor="#851212" />
        </linearGradient>
        <filter id="garlandSoftShadow" x="-4%" y="-25%" width="108%" height="175%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#0E1E36" floodOpacity="0.34" />
        </filter>
      </defs>

      <g filter="url(#garlandSoftShadow)">
        {/* Integrated warm hanging ornament pair anchored directly under the left branch */}
        <g>
          <line x1="28" y1="28" x2="28" y2="48" stroke="#E4F1FF" strokeWidth="1.4" />
          <rect x="24.5" y="46.5" width="7" height="4" rx="1" fill="#F5B324" />
          <circle cx="28" cy="60" r="10.5" fill="url(#ornRed)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M28,54 V66 M22,60 H34" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
          <circle cx="24" cy="56" r="2.2" fill="#FFFFFF" opacity="0.45" />
        </g>
        <g>
          <line x1="48" y1="30" x2="48" y2="42" stroke="#E4F1FF" strokeWidth="1.3" />
          <rect x="45" y="40.5" width="6" height="3.5" rx="1" fill="#F5B324" />
          <circle cx="48" cy="51.5" r="8" fill="url(#ornGold)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="45" cy="48.5" r="1.9" fill="#FFFFFF" opacity="0.55" />
        </g>

        {/* Continuous curved inner evergreen rope */}
        <path
          d="M14,32 C160,12 310,36 420,24 C470,18 554,18 604,24 C714,36 864,12 1010,32"
          fill="none"
          stroke="url(#pineDeep)"
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Plush organic rounded spruce clusters (no harsh straight spikes) */}
        {boughs.map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`}>
            <ellipse cx="-10" cy="4" rx="11" ry="6.5" transform="rotate(-24 -10 4)" fill="#154D32" />
            <ellipse cx="10" cy="4" rx="11" ry="6.5" transform="rotate(24 10 4)" fill="#154D32" />
            <ellipse cx="0" cy="-6" rx="8" ry="10" fill="url(#pineDeep)" />
            <ellipse cx="-8" cy="-1" rx="9" ry="5.5" transform="rotate(-22 -8 -1)" fill="url(#pineBright)" />
            <ellipse cx="8" cy="-1" rx="9" ry="5.5" transform="rotate(22 8 -1)" fill="url(#pineBright)" />
            <ellipse cx="0" cy="-3" rx="6.5" ry="5" fill="#5BC18B" opacity="0.55" />
          </g>
        ))}

        {/* Soft pillowy snow caps resting on the upper garland crests */}
        <path
          d="M90,22 C132,9 194,8 238,20 C214,25 182,19 152,24 C124,27 104,27 90,22 Z"
          fill="url(#snowCap)"
        />
        <path
          d="M446,16 C484,5 540,5 578,16 C552,21 530,17 512,20 C494,17 472,21 446,16 Z"
          fill="url(#snowCap)"
        />
        <path
          d="M786,20 C830,8 892,9 934,22 C914,27 894,25 868,23 C838,19 810,25 786,20 Z"
          fill="url(#snowCap)"
        />

        {/* Velvet crimson ribbon bows on the three main crests */}
        {[208, 512, 816].map((bx) => (
          <g key={bx} transform={`translate(${bx} ${bx === 512 ? 19 : 22})`}>
            <path d="M0,0 C-11,-9 -17,2 -12,8 C-8,12 -2,5 0,0 Z" fill="#C72525" />
            <path d="M0,0 C11,-9 17,2 12,8 C8,12 2,5 0,0 Z" fill="#EB3E3E" />
            <path d="M-2,3 L-8,14 M2,3 L8,14" stroke="#C72525" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3.8" fill="#F5B324" stroke="#991D1D" strokeWidth="1" />
          </g>
        ))}

        {/* Glossy miniature ornaments tucked inside the spruce */}
        {ornaments.map((o, i) => {
          const url = o.fill === '#E23B3B' ? 'url(#ornRed)' : o.fill === '#2F80ED' ? 'url(#ornBlue)' : 'url(#ornGold)';
          return (
            <g key={i}>
              <circle cx={o.x} cy={o.y} r={o.r} fill={url} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.6" />
              <circle cx={o.x - o.r * 0.34} cy={o.y - o.r * 0.34} r={o.r * 0.32} fill="#FFFFFF" opacity="0.82" />
            </g>
          );
        })}

        {/* Warm twinkling fairy light bulbs strung delicately across the pine */}
        {fairyLights.map((fl, i) => (
          <circle
            key={i}
            cx={fl.x}
            cy={fl.y}
            r="3.2"
            fill={fl.c}
            className={reducedMotion ? undefined : 'anim-garland'}
            style={{
              filter: `drop-shadow(0 0 5px ${fl.c})`,
              animationDelay: fl.delay,
              ['--dur' as string]: `${1.8 + (i % 3) * 0.4}s`,
            }}
          />
        ))}

        {/* Cozy Santa hat perched directly on the right end of the garland */}
        <g transform="translate(954, -2)">
          <line x1="36" y1="36" x2="36" y2="52" stroke="#E4F1FF" strokeWidth="1.3" />
          <circle cx="36" cy="60" r="8.5" fill="url(#ornBlue)" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
          <circle cx="33" cy="57" r="2" fill="#FFFFFF" opacity="0.5" />
          <path d="M6,28 C12,6 34,2 50,12 C62,19 64,33 62,44 C54,35 46,30 34,28 Z" fill="url(#santaVelvet)" />
          <path d="M22,9 C32,4 44,6 50,12 C42,13 31,12 22,9 Z" fill="#FFFFFF" opacity="0.9" />
          <path
            d="M2,30 C2,24 12,21 26,23 C40,25 49,28 50,34 C51,39 40,41 25,39 C10,37 2,35 2,30 Z"
            fill="#FFFFFF"
            stroke="#DCEEFF"
            strokeWidth="1.3"
          />
          <circle cx="62" cy="46" r="7.5" fill="#FFFFFF" stroke="#DCEEFF" strokeWidth="1.3" />
        </g>
      </g>
    </svg>
  );
};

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-5 sm:px-8 sm:pt-7">
      <div className="relative mx-auto flex h-[64px] max-w-5xl items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0F2442]/95 via-[#183868]/95 to-[#0F2442]/95 px-3.5 shadow-[0_14px_34px_rgba(14,30,54,0.3)] backdrop-blur-md ring-1 ring-[#9CC8F5]/55 sm:h-[68px] sm:px-6">
        {/* Seamless plush vector spruce garland perched cleanly on the top rim */}
        <VectorGarlandSvg reducedMotion={state.settings.motion} />

        {/* Left & Center: Gift (Start) + 5 UNIQUE PNG Cottages route */}
        <nav
          aria-label="Маршрут: Старт и 5 домиков"
          className="relative z-30 flex items-center gap-1 overflow-x-auto py-1.5 sm:gap-1.5 sm:overflow-visible"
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
            const cottageIcon = def?.houseImageUrl ?? (isLit ? HOUSE_LIT_ICON : HOUSE_DARK_ICON);

            return (
              <React.Fragment key={h.id}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={`hidden h-0.5 w-2.5 shrink-0 rounded-full transition-colors sm:inline-block ${
                      h.status === 'done' || h.status === 'current'
                        ? 'bg-[#F5B324] shadow-[0_0_6px_#F5B324]'
                        : 'bg-[#FFF9F2]/25'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => onHouseClick(h.id)}
                  title={label}
                  aria-label={label}
                  className={`group relative flex h-12 min-w-[46px] shrink-0 items-center justify-center rounded-xl px-1 transition-transform hover:-translate-y-0.5 cursor-pointer sm:min-w-[50px] ${
                    isSelected
                      ? 'bg-[#FFF9F2]/24 ring-2 ring-[#F5B324] shadow-[0_0_12px_rgba(245,179,36,0.5)]'
                      : h.status === 'done'
                        ? 'bg-[#34A853]/30 ring-1 ring-[#34A853]/60'
                        : 'hover:bg-[#FFF9F2]/12'
                  }`}
                >
                  <img
                    src={isStartGift ? GIFT_ICON : cottageIcon}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`h-9 w-9 object-contain ${
                      isStartGift
                        ? isLit
                          ? ''
                          : 'opacity-70'
                        : isLit
                          ? 'drop-shadow-[0_2px_6px_rgba(245,179,36,0.45)]'
                          : 'opacity-50 grayscale-[55%]'
                    }`}
                  />
                  <span
                    className={`absolute -bottom-1.5 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full px-1 text-[9px] font-black tabular-nums ring-1 ${
                      isStartGift
                        ? 'bg-[#E23B3B] text-white ring-[#FFF9F2]'
                        : h.status === 'done'
                          ? 'bg-[#34A853] text-white ring-[#FFF9F2]'
                          : 'bg-[#12294A] text-[#FFF9F2] ring-[#F5B324]'
                    }`}
                  >
                    {isStartGift ? '★' : cottageNum}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right: Gift Cyberons + Stars + Sound + Restart */}
        <div className="relative z-10 flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center gap-1.5 text-sm font-black text-[#FFF9F2] tabular-nums"
            title="Кибероны за дома"
          >
            <img src={GIFT_ICON} alt="" referrerPolicy="no-referrer" className="h-6 w-6 object-contain" />
            <span>{state.cyberons}/10</span>
          </div>

          <span className="h-5 w-px bg-[#FFF9F2]/20" aria-hidden="true" />

          <div
            className="inline-flex items-center gap-1 text-sm font-black text-[#F5B324] tabular-nums"
            title="Бонусные звёзды"
          >
            <img src={STAR_ICON} alt="" referrerPolicy="no-referrer" className="h-6 w-6 object-contain" />
            <span>{state.stars}</span>
          </div>

          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={state.settings.sound ? 'Выключить звук и музыку' : 'Включить звук и музыку'}
              title={state.settings.sound ? `Звук и музыка вкл (${volumePercent}%)` : 'Звук выключен'}
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9F2]/14 text-[#FFF9F2] transition-colors hover:bg-[#FFF9F2]/24 cursor-pointer"
            >
              {state.settings.sound ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShowVolume((v) => !v)}
              aria-label="Громкость музыки"
              title="Настроить громкость музыки"
              className="hidden h-10 items-center gap-1 rounded-xl bg-[#FFF9F2]/14 px-2.5 text-xs font-black text-[#CFE6FF] transition-colors hover:bg-[#FFF9F2]/24 cursor-pointer sm:inline-flex"
            >
              <Music className="h-3.5 w-3.5 text-[#F5B324]" />
              <span className="tabular-nums">{state.settings.sound ? `${volumePercent}%` : '0%'}</span>
            </button>

            {showVolume && (
              <div className="absolute right-0 top-12 z-50 w-52 rounded-2xl border-2 border-[#9CC8F5] bg-[#FFF9F2] p-3 text-[#12294A] shadow-xl">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9F2]/14 text-[#CFE6FF] transition-colors hover:bg-[#E23B3B] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          ) : (
            <div className="flex items-center gap-1 rounded-xl bg-[#FFF9F2] p-1">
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
    </header>
  );
};
