import React, { useMemo, useState } from 'react';
import { Music, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { HOUSES } from '../data';
import type { HouseProgress, QuestState } from '../types';

const HOUSE_LIT_ICON = './assets/images/house_lit_cutout.png';
const HOUSE_DARK_ICON = './assets/images/house_dark_cutout.png';
const STAR_ICON = './assets/images/star_cutout.png';
const GIFT_ICON = './assets/images/gift_cutout.png';

/**
 * Single cohesive vector pine-spruce garland spanning seamlessly across the header rim
 * with fluffy snow caps, miniature baubles, red bows, and zero overlap on header controls.
 */
const SpruceGarlandSvg: React.FC = () => {
  // Deterministic pine tuft positions along the draped curve
  const tufts = useMemo(() => {
    const items: { x: number; y: number; angle: number; scale: number }[] = [];
    for (let i = 0; i <= 54; i++) {
      const t = i / 54;
      const x = 14 + t * 1172;
      // Gentle triple swag curve matching the header silhouette
      const wave = Math.sin(t * Math.PI * 3);
      const y = 38 - wave * 11;
      const angle = Math.cos(t * Math.PI * 3) * -14;
      const scale = 0.85 + (i % 3) * 0.14;
      items.push({ x, y, angle, scale });
    }
    return items;
  }, []);

  const miniBaubles = useMemo(
    () => [
      { x: 96, y: 40, r: 5.5, c: '#E23B3B' },
      { x: 168, y: 29, r: 4.5, c: '#F5B324' },
      { x: 256, y: 31, r: 5, c: '#3E92F2' },
      { x: 344, y: 43, r: 5.5, c: '#E23B3B' },
      { x: 422, y: 48, r: 4.5, c: '#F5B324' },
      { x: 506, y: 36, r: 5, c: '#3E92F2' },
      { x: 600, y: 27, r: 6, c: '#E23B3B' },
      { x: 696, y: 36, r: 5, c: '#F5B324' },
      { x: 778, y: 48, r: 5.5, c: '#3E92F2' },
      { x: 856, y: 43, r: 4.5, c: '#E23B3B' },
      { x: 944, y: 31, r: 5.5, c: '#F5B324' },
      { x: 1032, y: 29, r: 5, c: '#3E92F2' },
      { x: 1104, y: 40, r: 5.5, c: '#E23B3B' },
    ],
    []
  );

  return (
    <svg
      viewBox="0 0 1200 64"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none select-none absolute inset-x-0 -top-[32px] z-20 h-[48px] w-full overflow-visible sm:-top-[36px] sm:h-[54px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="spruceSnow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCEEFF" />
        </linearGradient>
        <linearGradient id="spruceCore" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E7D5B" />
          <stop offset="100%" stopColor="#123D29" />
        </linearGradient>
        <filter id="garlandDrop" x="-5%" y="-20%" width="110%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#0E1E36" floodOpacity="0.34" />
        </filter>
      </defs>

      <g filter="url(#garlandDrop)">
        {/* Back pine branch spine for seamless visual continuity */}
        <path
          d="M6,44 C110,16 250,16 360,42 C460,60 540,18 600,20 C660,18 740,60 840,42 C950,16 1090,16 1194,44"
          fill="none"
          stroke="url(#spruceCore)"
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* Layered needle fans giving lush, realistic evergreen volume */}
        {tufts.map((t, i) => (
          <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.angle}) scale(${t.scale})`}>
            <path
              d="M0,0 L-16,-12 M0,0 L-18,-3 M0,0 L-15,9 M0,0 L-6,13 M0,0 L6,13 M0,0 L15,9 M0,0 L18,-3 M0,0 L16,-12"
              stroke="#14452E"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M0,0 L-13,-9 M0,0 L-14,4 M0,0 L-4,11 M0,0 L4,11 M0,0 L14,4 M0,0 L13,-9"
              stroke="#24724D"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M0,0 L-9,-7 M0,0 L0,-11 M0,0 L9,-7"
              stroke="#46A171"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Soft fluffy winter snowcaps resting along upper garland crests */}
        <path
          d="M64,33 C98,17 156,11 214,19 C244,23 262,28 242,31 C208,35 160,26 118,32 C92,36 74,38 64,33 Z"
          fill="url(#spruceSnow)"
        />
        <path
          d="M528,22 C558,10 642,10 672,22 C652,27 624,22 600,25 C576,22 548,27 528,22 Z"
          fill="url(#spruceSnow)"
        />
        <path
          d="M936,24 C984,12 1046,14 1094,28 C1066,33 1022,25 980,29 C956,31 942,29 936,24 Z"
          fill="url(#spruceSnow)"
        />

        {/* Delicate crimson ribbon bows on the three main crests */}
        {[200, 600, 1000].map((bx, idx) => {
          const by = idx === 1 ? 26 : 29;
          return (
            <g key={bx} transform={`translate(${bx} ${by})`}>
              <path d="M0,0 C-10,-8 -16,2 -12,7 C-8,11 -2,4 0,0 Z" fill="#C92828" />
              <path d="M0,0 C10,-8 16,2 12,7 C8,11 2,4 0,0 Z" fill="#E23B3B" />
              <path d="M-2,2 L-7,13 M2,2 L7,13" stroke="#C92828" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="0" cy="0" r="3.6" fill="#F5B324" stroke="#9E2121" strokeWidth="1" />
            </g>
          );
        })}

        {/* Classic glossy mini Christmas ornaments tucked inside the spruce */}
        {miniBaubles.map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.6" />
            <circle cx={b.x - b.r * 0.34} cy={b.y - b.r * 0.34} r={b.r * 0.3} fill="#FFFFFF" opacity="0.8" />
          </g>
        ))}

        {/* Small red berry clusters */}
        {[132, 304, 466, 738, 896, 1068].map((rx, i) => {
          const ry = i % 2 === 0 ? 37 : 40;
          return (
            <g key={rx}>
              <circle cx={rx - 3} cy={ry} r="2.7" fill="#D92D2D" />
              <circle cx={rx + 3} cy={ry - 1} r="2.6" fill="#B81F1F" />
              <circle cx={rx} cy={ry + 3.5} r="2.5" fill="#EF4A4A" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** Left outer hanging baubles framing the header edge cleanly outside buttons */
const LeftBaublesSvg: React.FC = () => (
  <svg
    viewBox="0 0 64 96"
    className="pointer-events-none select-none absolute -left-[34px] top-1 z-10 hidden h-[86px] w-[58px] sm:block"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="baubleRed" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FF7A7A" />
        <stop offset="55%" stopColor="#D62828" />
        <stop offset="100%" stopColor="#7F1414" />
      </radialGradient>
      <radialGradient id="baubleGoldRed" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFD97D" />
        <stop offset="50%" stopColor="#D63232" />
        <stop offset="100%" stopColor="#851717" />
      </radialGradient>
    </defs>
    {/* Red snowflake bauble */}
    <line x1="20" y1="0" x2="20" y2="30" stroke="#DCEEFF" strokeWidth="1.4" />
    <rect x="16" y="29" width="8" height="5" rx="1.2" fill="#F5B324" />
    <circle cx="20" cy="48" r="14.5" fill="url(#baubleRed)" stroke="#FFF9F2" strokeOpacity="0.45" strokeWidth="1" />
    <path d="M20,40 V56 M12,48 H28 M14.5,42.5 L25.5,53.5 M25.5,42.5 L14.5,53.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.88" />
    <circle cx="14.5" cy="42.5" r="3" fill="#FFFFFF" opacity="0.32" />
    {/* Lower striped bauble */}
    <line x1="42" y1="0" x2="42" y2="54" stroke="#DCEEFF" strokeWidth="1.4" />
    <rect x="38" y="53" width="8" height="5" rx="1.2" fill="#F5B324" />
    <circle cx="42" cy="71" r="13.5" fill="url(#baubleGoldRed)" stroke="#FFF9F2" strokeOpacity="0.45" strokeWidth="1" />
    <path d="M30,68 Q42,61 54,68 M30,74 Q42,67 54,74" fill="none" stroke="#F5B324" strokeWidth="2.4" opacity="0.92" />
    <circle cx="37" cy="65" r="2.8" fill="#FFFFFF" opacity="0.34" />
  </svg>
);

/** Right outer Santa hat & blue winter bauble perched neatly on the top-right corner */
const RightSantaSvg: React.FC = () => (
  <svg
    viewBox="0 0 112 110"
    className="pointer-events-none select-none absolute -right-[34px] -top-[28px] z-30 hidden h-[96px] w-[98px] sm:block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="santaRed" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F04444" />
        <stop offset="65%" stopColor="#C92222" />
        <stop offset="100%" stopColor="#861414" />
      </linearGradient>
      <radialGradient id="baubleBlue" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#9ED2FF" />
        <stop offset="55%" stopColor="#2F7CE0" />
        <stop offset="100%" stopColor="#143D7A" />
      </radialGradient>
      <filter id="hatShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#0E1E36" floodOpacity="0.35" />
      </filter>
    </defs>

    {/* Hanging glossy blue bauble tucked beneath the brim edge */}
    <line x1="78" y1="52" x2="78" y2="70" stroke="#DCEEFF" strokeWidth="1.4" />
    <rect x="74" y="69" width="8" height="4.5" rx="1.2" fill="#E6F2FF" />
    <circle cx="78" cy="87" r="13.5" fill="url(#baubleBlue)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
    <path d="M66,84 Q78,79 90,84 M66,90 Q78,85 90,90" fill="none" stroke="#E6F2FF" strokeWidth="1.8" opacity="0.88" />
    <circle cx="73" cy="81" r="2.8" fill="#FFFFFF" opacity="0.45" />

    {/* Cozy velvety Santa hat */}
    <g filter="url(#hatShadow)">
      <path
        d="M18,40 C24,14 54,6 76,18 C92,26 96,42 96,56 C86,44 76,40 62,38 Z"
        fill="url(#santaRed)"
      />
      {/* Soft snow dusting on top of hat */}
      <path
        d="M36,16 C48,9 64,10 74,17 C64,19 48,18 36,16 Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      {/* Fluffy white fur brim */}
      <path
        d="M14,42 C14,34 26,31 44,34 C60,36 74,40 76,49 C78,56 64,57 44,54 C24,51 14,49 14,42 Z"
        fill="#FFFFFF"
        stroke="#DCEEFF"
        strokeWidth="1.5"
      />
      {/* Soft round white pom-pom */}
      <circle cx="96" cy="59" r="9.5" fill="#FFFFFF" stroke="#DCEEFF" strokeWidth="1.5" />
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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-6 sm:px-12 sm:pt-7">
      <div className="relative mx-auto flex h-[66px] max-w-5xl items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0F2442]/94 via-[#183868]/94 to-[#0F2442]/94 px-4 shadow-[0_14px_34px_rgba(14,30,54,0.34)] backdrop-blur-md ring-2 ring-[#9CC8F5]/75 sm:px-6">
        {/* Unified cohesive inline SVG spruce garland perched strictly on the TOP edge */}
        <SpruceGarlandSvg />
        <LeftBaublesSvg />
        <RightSantaSvg />

        {/* Left & Center: Gift (Start) + 6 UNIQUE PNG Cottages route (zero logo clutter!) */}
        <nav
          aria-label="Маршрут: Старт и 5 домиков"
          className="relative z-10 flex items-center gap-1 overflow-x-auto py-2 sm:gap-1.5 sm:overflow-visible"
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
