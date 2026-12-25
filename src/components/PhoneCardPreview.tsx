import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../audio';
import { BUTTON_TEXT, GRANDMA_BACKGROUNDS, LABEL_TEXT, VERBATIM_GREETINGS } from '../data';

export interface PreviewTheme {
  id: string;
  label: string;
  url: string;
  cardOverlay: string;
}

export const PREVIEW_THEMES: PreviewTheme[] = [
  {
    id: 'frost-tree',
    label: 'Ёлочка',
    url: GRANDMA_BACKGROUNDS[1].url,
    cardOverlay:
      'linear-gradient(180deg, rgba(10,22,44,0.28) 0%, rgba(10,22,44,0.08) 48%, rgba(10,22,44,0.56) 100%)',
  },
  {
    id: 'aurora-cabin',
    label: 'Сияние',
    url: GRANDMA_BACKGROUNDS[2].url,
    cardOverlay:
      'linear-gradient(180deg, rgba(8,18,40,0.3) 0%, rgba(8,18,40,0.08) 48%, rgba(8,18,40,0.58) 100%)',
  },
  {
    id: 'cozy-pink',
    label: 'Домик',
    url: GRANDMA_BACKGROUNDS[0].url,
    cardOverlay:
      'linear-gradient(180deg, rgba(58,20,38,0.22) 0%, rgba(58,20,38,0.06) 46%, rgba(42,18,32,0.55) 100%)',
  },
];

const SPARKLE_VECTORS = [
  { dx: '-46px', dy: '-38px', color: '#FFE9A6' },
  { dx: '48px', dy: '-42px', color: '#F5B324' },
  { dx: '-64px', dy: '-8px', color: '#FFFFFF' },
  { dx: '66px', dy: '-10px', color: '#FFE9A6' },
  { dx: '-28px', dy: '-58px', color: '#FF9EB5' },
  { dx: '30px', dy: '-56px', color: '#9CC8F5' },
];

interface PhoneCardPreviewProps {
  childName?: string;
  reducedMotion?: boolean;
  compact?: boolean;
}

export const PhoneCardPreview: React.FC<PhoneCardPreviewProps> = ({
  childName = '',
  reducedMotion = false,
  compact = false,
}) => {
  const [themeIdx, setThemeIdx] = useState(0);
  const [wish, setWish] = useState<string | null>(null);
  const [tapId, setTapId] = useState(0);
  const [pressing, setPressing] = useState(false);

  const theme = PREVIEW_THEMES[themeIdx];
  const sender = childName.trim();

  const handlePress = () => {
    soundEngine.playPop();
    const pool = VERBATIM_GREETINGS.filter((g) => g !== wish);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? VERBATIM_GREETINGS[0];
    setWish(next);
    setTapId((n) => n + 1);
    setPressing(true);
    window.setTimeout(() => setPressing(false), 180);
  };

  const handleSelectTheme = (idx: number) => {
    if (idx === themeIdx) return;
    soundEngine.playCopy();
    setThemeIdx(idx);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* Realistic smartphone frame */}
      <div
        className={`relative w-full ${
          compact ? 'max-w-[218px]' : 'max-w-[248px]'
        } rounded-[34px] bg-gradient-to-b from-[#3A4D6D] via-[#12243F] to-[#0A1526] p-[7px] shadow-[0_22px_50px_rgba(4,12,26,0.55),inset_0_1px_1px_rgba(255,255,255,0.35)]`}
      >
        {/* Subtle side buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-16 h-6 w-[2.5px] rounded-l bg-[#4A5F82]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-24 h-10 w-[2.5px] rounded-l bg-[#4A5F82]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-20 h-12 w-[2.5px] rounded-r bg-[#4A5F82]"
        />

        {/* Phone screen */}
        <div
          className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[27px] bg-[#0B172A] ${
            compact ? 'aspect-[9/14.2] px-3 pb-3 pt-2.5' : 'aspect-[9/15.2] px-3.5 pb-3.5 pt-3'
          }`}
        >
          {/* Full-bleed winter artwork background */}
          <img
            key={theme.id}
            src={theme.url}
            alt={theme.label}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: theme.cardOverlay }}
          />

          {/* Top status bar + Dynamic Island */}
          <div className="relative z-10 flex items-center justify-between px-1 text-[10px] font-bold text-white/90 drop-shadow">
            <span className="tabular-nums">23:59</span>
            <span
              aria-hidden="true"
              className={`rounded-full bg-[#09101C] ring-1 ring-white/10 ${
                compact ? 'h-3.5 w-14' : 'h-4 w-16'
              }`}
            />
            <span className="flex items-center gap-0.5" aria-hidden="true">
              <span className="h-2 w-0.5 rounded-sm bg-white/80" />
              <span className="h-2.5 w-0.5 rounded-sm bg-white/90" />
              <span className="inline-block h-2.5 w-4 rounded-[3px] border border-white/80 p-[1px]">
                <span className="block h-full w-3/4 rounded-[1px] bg-[#4ADE80]" />
              </span>
            </span>
          </div>

          {/* Center-top translucent wish card leaving the glowing tree clearly visible */}
          <div className="relative z-10 my-auto flex flex-col items-center gap-2">
            {wish && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5B324] px-2.5 py-0.5 font-display text-[10px] font-black text-[#12294A] shadow">
                <Sparkles className="h-3 w-3" />
                <span>С Новым годом!</span>
              </span>
            )}

            <div
              key={tapId}
              className={`w-full rounded-2xl border-2 border-[#FFF9F2]/90 bg-[#FFF9F2]/92 px-3 py-3 text-center shadow-[0_12px_28px_rgba(10,22,44,0.34)] backdrop-blur-sm ${
                tapId > 0 && !reducedMotion ? 'anim-block-snap' : ''
              }`}
            >
              <p
                className={`font-display font-black leading-snug text-[#12294A] ${
                  compact ? 'text-[11.5px]' : 'text-[13px]'
                }`}
              >
                {wish ?? LABEL_TEXT}
              </p>
              {sender && wish && !compact && (
                <p className="mt-1.5 font-display text-[10px] font-extrabold text-[#E23B3B]">
                  От: {sender}
                </p>
              )}
            </div>
          </div>

          {/* Chunky glossy 3D red CTA button echoing the bear's phone in the video */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            {/* Sparkle burst on click */}
            {tapId > 0 && !reducedMotion && (
              <div
                key={`burst-${tapId}`}
                className="pointer-events-none absolute left-1/2 top-0 h-0 w-0"
                aria-hidden="true"
              >
                {SPARKLE_VECTORS.map((sp, i) => (
                  <span
                    key={i}
                    className="anim-snow-burst absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full shadow"
                    style={
                      {
                        backgroundColor: sp.color,
                        '--dx': sp.dx,
                        '--dy': sp.dy,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handlePress}
              className={`relative inline-flex w-full items-center justify-center overflow-hidden rounded-full border-2 border-[#FFE3D8]/90 bg-gradient-to-b from-[#FF6656] via-[#E23B3B] to-[#BC2020] px-3 font-display font-black text-white shadow-[0_5px_0_#8A1717,0_10px_22px_rgba(226,59,59,0.52)] transition-transform cursor-pointer ${
                compact ? 'min-h-[40px] text-[11px]' : 'min-h-[46px] text-[12.5px]'
              } ${pressing ? 'translate-y-[3px] shadow-[0_2px_0_#8A1717]' : 'hover:-translate-y-0.5'}`}
            >
              {/* Top glossy highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-0.5 h-2 rounded-full bg-white/35"
              />
              <span className="relative drop-shadow-sm">{wish ? 'Ещё пожелание!' : BUTTON_TEXT}</span>
            </button>

            {/* Home indicator bar */}
            <span aria-hidden="true" className="h-1 w-16 rounded-full bg-white/70" />
          </div>
        </div>
      </div>

      {/* Interactive background theme thumbnails */}
      <div
        className={`flex items-center justify-center gap-2 ${compact ? 'mt-3' : 'mt-4'}`}
        role="group"
        aria-label="Выбери фон открытки"
      >
        {PREVIEW_THEMES.map((t, idx) => {
          const active = idx === themeIdx;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTheme(idx)}
              aria-pressed={active}
              className={`group flex items-center gap-1.5 rounded-xl px-2 py-1 font-display text-[11px] font-black transition-all cursor-pointer ${
                active
                  ? 'bg-[#F5B324] text-[#12294A] shadow'
                  : 'bg-white/10 text-[#CFE6FF] hover:bg-white/20'
              }`}
            >
              <img
                src={t.url}
                alt=""
                referrerPolicy="no-referrer"
                className={`h-5 w-5 rounded-md object-cover ${
                  active ? 'ring-2 ring-[#12294A]/40' : 'ring-1 ring-white/40'
                }`}
              />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
