import React, { useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, ChevronDown, RotateCcw, Shuffle, Snowflake, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio';
import {
  BUTTON_TEXT,
  CARD_PALETTES,
  HOUSES,
  LABEL_TEXT,
  MEME_FRAMES,
  MEME_STICKERS,
  ROAD_MEMES,
  SCARF_COLORS,
} from '../data';
import type { BearPose, HouseProgress, QuestState } from '../types';
import { InteractiveSnowman } from './InteractiveSnowman';
import { SlidingBearTrack } from './SlidingBearTrack';

// Transparent cutout PNGs — ZERO white balls, ZERO rectangular seams!
const BEAR_CUTOUT = './assets/images/bear_sled_cutout.png';
const HOUSE_LIT_CUTOUT = './assets/images/house_lit_cutout.png';
const HOUSE_DARK_CUTOUT = './assets/images/house_dark_cutout.png';
const GIFT_CUTOUT = './assets/images/gift_cutout.png';
const STAR_CUTOUT = './assets/images/star_cutout.png';
const PINE_TREE_CUTOUT = './assets/images/pine_tree_cutout.png';

// Full-bleed atmospheric generated backgrounds
const HERO_VILLAGE_IMG = './src/assets/images/hero_winter_village_1798102611647.jpg';
const VOUCHER_BG_IMG = './src/assets/images/voucher_festive_bg_1798102615520.jpg';

interface VillageSceneProps {
  state: QuestState;
  activeHouseId: number;
  bearPose: BearPose;
  celebratingHouseId: number | null;
  onStartQuest: (childName: string, recipients: string[]) => void;
  onOpenHouseModal: (id: number) => void;
  onBearClick: () => void;
  onCollectItem: (id: string, stars: number) => void;
  onPostcardTap: () => string;
  onRestart: () => void;
  postcardGreeting: string | null;
  onPickScarf: (scarfId: string) => void;
  onOpenMeme: (memeId: string) => void;
}

interface SnowBurst {
  id: number;
  x: number;
  y: number;
}

const SnowLayer: React.FC<{ disabled: boolean }> = ({ disabled }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 2.93 + (i % 5) * 1.4) % 97}%`,
        size: 11 + (i % 5) * 3.5,
        dur: `${9.5 + (i % 7) * 1.9}s`,
        delay: `-${(i * 1.25) % 14}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 11)}px`,
        spin: `${(i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 90)}deg`,
        opacity: 0.55 + (i % 3) * 0.16,
      })),
    []
  );

  if (disabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {flakes.map((f) => (
        <Snowflake
          key={f.id}
          strokeWidth={1.9}
          className="anim-snow absolute top-0 text-white drop-shadow-[0_0_6px_rgba(156,200,245,0.9)]"
          style={
            {
              left: f.left,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDelay: f.delay,
              '--dur': f.dur,
              '--drift': f.drift,
              '--spin': f.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

export const VillageScene: React.FC<VillageSceneProps> = ({
  state,
  activeHouseId,
  bearPose,
  celebratingHouseId,
  onStartQuest,
  onOpenHouseModal,
  onBearClick,
  onCollectItem,
  onPostcardTap,
  onRestart,
  postcardGreeting,
  onPickScarf,
  onOpenMeme,
}) => {
  const [nameInput, setNameInput] = useState(state.childName);
  const [r1, setR1] = useState(state.recipients[0] ?? '');
  const [r2, setR2] = useState(state.recipients[1] ?? '');
  const [r3, setR3] = useState(state.recipients[2] ?? '');
  const [flyingId, setFlyingId] = useState<string | null>(null);
  const [bursts, setBursts] = useState<SnowBurst[]>([]);
  const burstIdRef = useRef(0);

  const selectedPalette =
    CARD_PALETTES.find((p) => p.id === state.palette) ?? CARD_PALETTES[0];
  const selectedScarf =
    SCARF_COLORS.find((s) => s.id === state.scarfColor) ?? SCARF_COLORS[0];

  const allDone = state.houses.every((h) => h.status === 'done');
  const maxUnlockedId = Math.min(state.currentHouse, 6);
  const visibleHouses = useMemo(
    () => HOUSES.filter((h) => h.id <= maxUnlockedId),
    [maxUnlockedId]
  );

  // Seamless sky gradient that deepens gently as more cottages unlock
  const sceneGradient = allDone
    ? 'linear-gradient(180deg, #D9ECFF 0%, #EAF4FF 16%, #CFE6FF 34%, #B5D5F6 50%, #7BA2D4 66%, #315488 80%, #12294A 93%, #0E1E36 100%)'
    : maxUnlockedId <= 2
      ? 'linear-gradient(180deg, #D9ECFF 0%, #EAF4FF 30%, #DCEEFF 62%, #CFE6FF 88%, #E6F2FF 100%)'
      : maxUnlockedId <= 4
        ? 'linear-gradient(180deg, #D9ECFF 0%, #EAF4FF 22%, #CFE6FF 50%, #B4D3F5 78%, #DCEEFF 100%)'
        : 'linear-gradient(180deg, #D9ECFF 0%, #EAF4FF 18%, #CFE6FF 40%, #9CC0EC 70%, #527AB2 100%)';

  const getHouseProgress = (id: number): HouseProgress =>
    state.houses.find((h) => h.id === id) ?? { id, status: 'locked', hintsUsed: 0, passed: false };

  const handleCollect = (id: string, stars: number) => {
    if (state.collected.includes(id)) return;
    setFlyingId(id);
    onCollectItem(id, stars);
    window.setTimeout(() => setFlyingId(null), 650);
  };

  // Spawn magical snowflake burst when clicking any empty spot in the winter scene
  const handleSceneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (state.settings.motion) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('button, a, input, form, textarea, [role="dialog"]')) {
      return;
    }
    const id = ++burstIdRef.current;
    const x = e.clientX;
    const y = e.clientY;
    setBursts((prev) => [...prev.slice(-6), { id, x, y }]);
    soundEngine.playTwinkle();
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 900);
  };

  const activeRecipients = state.recipients.filter((n) => n.trim().length > 0);
  const displayChild = state.childName.trim() || 'Юный разработчик';

  return (
    <div
      onClick={handleSceneClick}
      className="sled-cursor relative w-full overflow-x-clip"
      style={{ background: sceneGradient }}
    >
      <SnowLayer disabled={state.settings.motion} />

      {/* Click-anywhere radial snowflake bursts */}
      {bursts.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
          {bursts.map((b) => (
            <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
              {Array.from({ length: 8 }, (_, idx) => {
                const angle = (idx * 360) / 8 + (b.id % 3) * 15;
                const dist = 42 + (idx % 3) * 20;
                const rad = (angle * Math.PI) / 180;
                const dx = Math.round(Math.cos(rad) * dist);
                const dy = Math.round(Math.sin(rad) * dist - 8);
                return (
                  <Snowflake
                    key={idx}
                    strokeWidth={2.2}
                    className="anim-snow-burst absolute -left-3 -top-3 text-white drop-shadow-[0_0_8px_rgba(47,128,237,0.85)]"
                    style={
                      {
                        width: 18 + (idx % 3) * 6,
                        height: 18 + (idx % 3) * 6,
                        '--dx': `${dx}px`,
                        '--dy': `${dy}px`,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* HERO TOP — melts seamlessly into the snowy mountain road below */}
      <section
        id="station-intro"
        className="relative flex min-h-[86vh] scroll-mt-36 items-center justify-center px-4 pb-24 pt-36 sm:px-8 sm:pt-40"
      >
        <img
          src={HERO_VILLAGE_IMG}
          alt="Новогодняя заснеженная деревня KIBERONE"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Tall bottom feather melting hero directly into the snowy hill color #D9ECFF/#EAF4FF */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(217,236,255,0.45) 0%, rgba(234,244,255,0.22) 55%, #DFEEFF 100%)',
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <h1
              className="font-display text-4xl font-black leading-[1.06] tracking-tight text-[#12294A] drop-shadow-[0_3px_14px_rgba(255,255,255,0.95)] sm:text-5xl lg:text-[58px]"
              style={{ textWrap: 'balance' }}
            >
              Новогодний <span className="text-[#E23B3B]">экспресс</span>
            </h1>

            <p className="mt-4 max-w-xl rounded-2xl bg-[#FFF9F2]/90 p-4 text-base font-medium leading-relaxed text-[#12294A] shadow-[0_12px_30px_rgba(18,41,74,0.12)] backdrop-blur-sm sm:text-lg">
              Наша миссия — развезти новогодние поздравления по{' '}
              <strong>5 заснеженным домикам</strong>! Листай вниз и нажимай на домики: мишка
              привезёт подарок, а ты соберёшь открытку в Thunkable.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onStartQuest(nameInput.trim(), [r1.trim(), r2.trim(), r3.trim()]);
              }}
              className="mt-4 max-w-xl rounded-2xl bg-[#FFF9F2]/94 p-4 shadow-[0_16px_38px_rgba(18,41,74,0.16)] backdrop-blur-sm sm:p-5"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-[#1B3A6B]">
                    Твоё имя <span className="font-normal text-slate-500">(необязательно)</span>
                  </span>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Например, Максим"
                    maxLength={28}
                    className="min-h-[44px] w-full rounded-xl border border-[#9CC8F5] bg-white px-3 text-sm font-medium text-[#12294A] placeholder:text-slate-400 focus:border-[#2F80ED]"
                  />
                </label>
                <div>
                  <span className="mb-1 block text-xs font-bold text-[#1B3A6B]">
                    Для кого открытка <span className="font-normal text-slate-500">(до 3 имён)</span>
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { val: r1, set: setR1, ph: 'Маме' },
                      { val: r2, set: setR2, ph: 'Папе' },
                      { val: r3, set: setR3, ph: 'Другу' },
                    ].map((f, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={f.val}
                        onChange={(e) => f.set(e.target.value)}
                        placeholder={f.ph}
                        maxLength={16}
                        aria-label={`Получатель ${idx + 1}`}
                        className="min-h-[44px] w-full rounded-xl border border-[#9CC8F5] bg-white px-2 text-xs font-medium text-[#12294A] placeholder:text-slate-400 focus:border-[#2F80ED]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#E23B3B] px-8 font-display text-base font-black text-[#FFF9F2] shadow-[0_6px_0_#9E2121] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                >
                  <span>{state.cyberons > 0 ? 'Продолжить путь' : 'Поехали!'}</span>
                  <ChevronDown className="h-5 w-5" />
                </button>
                <span className="text-xs font-bold text-[#1B3A6B]">
                  Нажимай на домики по пути!
                </span>
              </div>
            </form>
          </div>

          {/* Transparent cutout hero bear (NO white circle!) */}
          <div className="relative mx-auto flex justify-center">
            <img
              src={BEAR_CUTOUT}
              alt="Мишка KIBERONE на санках с подарком"
              referrerPolicy="no-referrer"
              className={`bear-sticker w-[82%] max-w-[330px] object-contain ${
                state.settings.motion ? '' : 'anim-sled'
              }`}
            />
          </div>
        </div>
      </section>

      {/* PROGRESSIVE WINDING SNOWY VILLAGE ROAD — only unlocked stations shown! */}
      <div id="village-road" className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-8">
        {/* Soft distant snowdrift hill mounds + twinkling frost stars (subtle & non-distracting) */}
        <div className="pointer-events-none absolute inset-x-[-20vw] inset-y-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-24 top-16 h-72 w-[520px] rounded-[50%] bg-white/35 blur-sm" />
          <div className="absolute -right-20 top-64 h-80 w-[560px] rounded-[50%] bg-[#CFE6FF]/45 blur-sm" />
          <div className="absolute -left-16 bottom-24 h-72 w-[520px] rounded-[50%] bg-white/30 blur-sm" />
          {!state.settings.motion &&
            [
              { top: '8%', left: '12%', dur: '2.9s', delay: '-0.4s' },
              { top: '18%', left: '86%', dur: '3.6s', delay: '-1.1s' },
              { top: '38%', left: '7%', dur: '3.1s', delay: '-1.8s' },
              { top: '52%', left: '92%', dur: '4.1s', delay: '-0.7s' },
              { top: '76%', left: '14%', dur: '3.4s', delay: '-2.2s' },
            ].map((st, idx) => (
              <Sparkles
                key={idx}
                className="anim-star-twinkle absolute h-5 w-5 text-[#F5B324]/75 drop-shadow-[0_0_8px_rgba(255,249,242,0.9)]"
                style={
                  {
                    top: st.top,
                    left: st.left,
                    '--dur': st.dur,
                    animationDelay: st.delay,
                  } as React.CSSProperties
                }
              />
            ))}
        </div>

        {/* Cozy snowy pine trees with golden fairy lights along the valley edges */}
        <img
          src={PINE_TREE_CUTOUT}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="cottage-cutout pointer-events-none absolute -left-8 top-12 z-[2] hidden w-36 opacity-90 lg:block xl:w-44"
        />
        <img
          src={PINE_TREE_CUTOUT}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="cottage-cutout pointer-events-none absolute -right-10 top-52 z-[2] hidden w-40 opacity-90 lg:block xl:w-48"
        />

        {/* Continuous lush winding snowy sled trail with snowbanks, double runner grooves & sparkling center */}
        <svg
          viewBox="0 0 1000 1200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] h-full w-full max-w-5xl -translate-x-1/2"
          aria-hidden="true"
        >
          {/* Soft outer ice-blue snowbank glow */}
          <path
            d="M500,0 C665,200 335,400 500,600 C665,800 335,1000 500,1200"
            fill="none"
            stroke="#B4D7FA"
            strokeWidth="172"
            strokeLinecap="round"
            opacity="0.52"
          />
          {/* Crisp bright snowdrift shoulders */}
          <path
            d="M500,0 C665,200 335,400 500,600 C665,800 335,1000 500,1200"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="148"
            strokeLinecap="round"
            opacity="0.88"
          />
          {/* Inner packed snow track */}
          <path
            d="M500,0 C665,200 335,400 500,600 C665,800 335,1000 500,1200"
            fill="none"
            stroke="#EAF4FF"
            strokeWidth="106"
            strokeLinecap="round"
            opacity="0.95"
          />
          {/* Left sled runner groove */}
          <path
            d="M478,0 C643,200 313,400 478,600 C643,800 313,1000 478,1200"
            fill="none"
            stroke="#8BBCEE"
            strokeWidth="5"
            strokeDasharray="24 18"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Right sled runner groove */}
          <path
            d="M522,0 C687,200 357,400 522,600 C687,800 357,1000 522,1200"
            fill="none"
            stroke="#8BBCEE"
            strokeWidth="5"
            strokeDasharray="24 18"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Delicate golden magic sparkle dots down the center of the sled trail */}
          <path
            d="M500,0 C665,200 335,400 500,600 C665,800 335,1000 500,1200"
            fill="none"
            stroke="#F5B324"
            strokeWidth="4"
            strokeDasharray="2 34"
            strokeLinecap="round"
            opacity="0.68"
          />
        </svg>

        {/* Interactive waving snowman #2 (red knitted beanie & candy cane) near start of trail */}
        <InteractiveSnowman
          variant={2}
          disabledMotion={state.settings.motion}
          className="absolute right-2 top-6 z-20 hidden w-24 sm:right-6 sm:block lg:w-32"
        />

        {/* The transparent cutout KIBERONE bear sliding right down the center trail */}
        <SlidingBearTrack
          activeHouseId={activeHouseId}
          visibleCount={visibleHouses.length}
          bearPose={bearPose}
          reducedMotion={state.settings.motion}
          onBearClick={onBearClick}
        />

        {/* Only unlocked & completed stations render — future cottages stay hidden! */}
        <div className="relative z-10 space-y-24 sm:space-y-32">
          {visibleHouses.map((house, idx) => {
            const prog = getHouseProgress(house.id);
            const isLeft = idx % 2 === 0;
            const isLit = prog.status === 'done' || prog.status === 'current';
            const isCelebrating = celebratingHouseId === house.id;
            const showCollectibles = prog.status === 'current' || prog.status === 'done';

            return (
              <div
                key={house.id}
                id={`house-${house.id}`}
                data-house-id={house.id}
                className={`relative flex scroll-mt-36 flex-col items-center gap-6 lg:flex-row ${
                  isLeft ? 'lg:justify-start' : 'lg:justify-end'
                }`}
              >
                {/* Glowing magical floating star/gift ornament hovering beside the trail */}
                {showCollectibles &&
                  house.collectibles.map((item, ci) => {
                    const already = state.collected.includes(item.id);
                    const isFlying = flyingId === item.id;
                    if (already && !isFlying) return null;
                    const isGift = item.kind === 'gift';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleCollect(item.id, item.stars)}
                        aria-label={`Собрать ${item.label} (+${item.stars} зв.)`}
                        className={`group z-30 flex h-20 w-20 items-center justify-center transition-transform hover:scale-118 cursor-pointer lg:absolute ${
                          isLeft ? 'lg:right-[13%]' : 'lg:left-[13%]'
                        } ${isFlying ? 'anim-fly-coin pointer-events-none' : 'anim-float'}`}
                        style={{ top: ci === 0 ? '18%' : '56%', animationDelay: ci === 0 ? '0s' : '-1.4s' }}
                      >
                        {/* Soft radiant golden/ice halo behind collectible */}
                        <span
                          aria-hidden="true"
                          className={`anim-star-halo pointer-events-none absolute inset-0 rounded-full blur-[2px] ${
                            isGift
                              ? 'bg-radial from-[#FFF3D6]/90 via-[#E23B3B]/20 to-transparent ring-2 ring-white/75'
                              : 'bg-radial from-[#FFF9E0]/95 via-[#F5B324]/35 to-transparent ring-2 ring-[#F5B324]/60'
                          }`}
                        />
                        <Sparkles
                          aria-hidden="true"
                          className="anim-star-twinkle pointer-events-none absolute -right-1 -top-1 h-4.5 w-4.5 text-[#F5B324] drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                        />
                        <img
                          src={isGift ? GIFT_CUTOUT : STAR_CUTOUT}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="relative z-10 h-14 w-14 object-contain drop-shadow-[0_8px_16px_rgba(245,179,36,0.55)] transition-transform group-hover:rotate-6 sm:h-16 sm:w-16"
                        />
                      </button>
                    );
                  })}

                {/* House 1 = Big interactive Gift Sack ("Нажми на подарок!"), Houses 2–7 = Transparent PNG Cottages */}
                <button
                  type="button"
                  onClick={() => onOpenHouseModal(house.id)}
                  className="group relative flex w-full max-w-[430px] cursor-pointer flex-col items-center text-center focus-visible:rounded-3xl"
                  aria-label={`Открыть задание №${house.id}: ${house.resident}`}
                >
                  {/* Cute puffy cloud Thought Bubble — just resident name & short wish! */}
                  <div className="relative mb-2 flex flex-col items-center">
                    <div
                      className={`relative rounded-[999px] px-7 py-3.5 shadow-[0_14px_30px_rgba(14,30,54,0.18)] transition-transform group-hover:-translate-y-1 ${
                        prog.status === 'done'
                          ? 'bg-[#EAF7EE] text-[#12294A] ring-3 ring-[#34A853]'
                          : prog.status === 'current'
                            ? 'bg-white text-[#12294A] ring-3 ring-[#9CC8F5]'
                            : 'bg-[#1B3A6B]/85 text-[#CFE6FF] ring-2 ring-[#9CC8F5]/45'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2 font-display text-lg font-black leading-tight sm:text-xl">
                        {house.id >= 2 && house.id <= 5 && house.portraitUrl && (
                          <img
                            src={house.portraitUrl}
                            alt={house.resident}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 shrink-0 rounded-2xl border-2 border-[#F5B324] object-cover shadow"
                          />
                        )}
                        <div className="text-left">
                          <div className="flex items-center gap-1.5">
                            <span>{house.id === 1 ? 'Старт' : house.resident}</span>
                            {prog.status === 'done' && (
                              <CheckCircle2 className="h-5 w-5 text-[#34A853]" />
                            )}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-[#1B3A6B] sm:text-base">
                            «{house.request}»
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Trailing thought-bubble dots pointing straight down toward the cottage / gift */}
                    <div className="mt-1.5 flex flex-col items-center gap-1" aria-hidden="true">
                      <span
                        className={`h-3.5 w-3.5 rounded-full shadow-sm ring-2 ${
                          prog.status === 'done'
                            ? 'bg-[#EAF7EE] ring-[#34A853]'
                            : 'bg-white ring-[#9CC8F5]'
                        }`}
                      />
                      <span
                        className={`ml-2 h-2.5 w-2.5 rounded-full shadow-sm ring-2 ${
                          prog.status === 'done'
                            ? 'bg-[#EAF7EE] ring-[#34A853]'
                            : 'bg-white ring-[#9CC8F5]'
                        }`}
                      />
                      <span
                        className={`ml-3.5 h-1.5 w-1.5 rounded-full ring-1 ${
                          prog.status === 'done'
                            ? 'bg-[#EAF7EE] ring-[#34A853]'
                            : 'bg-white ring-[#9CC8F5]'
                        }`}
                      />
                    </div>
                  </div>

                  {house.id === 1 ? (
                    <div className="relative flex flex-col items-center py-2">
                      {/* Animated golden downward arrow pointing right at the gift */}
                      {prog.status === 'current' && (
                        <span
                          aria-hidden="true"
                          className="anim-float mb-1 inline-flex items-center gap-1 rounded-full bg-[#E23B3B] px-3.5 py-1 text-xs font-black text-white shadow-lg"
                        >
                          👇 Жми на подарок!
                        </span>
                      )}
                      <img
                        src={GIFT_CUTOUT}
                        alt="Нажми на подарок, чтобы начать сбор проекта"
                        referrerPolicy="no-referrer"
                        className={`w-[190px] sm:w-[235px] object-contain transition-transform duration-300 group-hover:scale-110 ${
                          prog.status === 'current' ? 'cottage-cutout-glow anim-float' : 'cottage-cutout'
                        } ${isCelebrating ? 'scale-110' : ''}`}
                      />
                    </div>
                  ) : (
                    /* Unique transparent 3D PNG Cottage resting directly in the snow */
                    <img
                      src={house.houseImageUrl ?? (isLit ? HOUSE_LIT_CUTOUT : HOUSE_DARK_CUTOUT)}
                      alt={`Домик №${house.id - 1} — ${house.resident}`}
                      referrerPolicy="no-referrer"
                      className={`w-[270px] sm:w-[340px] object-contain transition-transform duration-300 group-hover:scale-[1.04] ${
                        prog.status === 'current'
                          ? 'cottage-cutout-glow'
                          : 'cottage-cutout'
                      } ${isCelebrating ? 'scale-105' : ''} ${
                        isLit ? '' : 'opacity-82'
                      }`}
                    />
                  )}

                  <span
                    className={`mt-1 inline-flex min-h-[48px] items-center justify-center rounded-full px-7 font-display text-base font-black shadow-lg transition-transform group-hover:scale-105 ${
                      prog.status === 'done'
                        ? 'bg-[#2E7D5B] text-[#FFF9F2]'
                        : prog.status === 'current'
                          ? 'bg-[#E23B3B] text-[#FFF9F2]'
                          : 'bg-[#12294A]/75 text-[#CFE6FF]'
                    }`}
                  >
                    {prog.status === 'done'
                      ? 'Открыть ещё раз'
                      : prog.status === 'current'
                        ? house.id === 1
                          ? 'Собрать подарок!'
                          : 'Открыть задание'
                        : 'Сначала предыдущий'}
                  </span>
                </button>

                {/* Unlocked festive cat meme postcard resting along the snowy trail! */}
                {(() => {
                  const roadMeme = ROAD_MEMES.find((m) => m.houseId === house.id);
                  if (!roadMeme || prog.status !== 'done') return null;
                  const mStyle = state.memeStyles?.[roadMeme.id];
                  const mFrame =
                    MEME_FRAMES.find((f) => f.id === mStyle?.frameId) ??
                    MEME_FRAMES[roadMeme.number % MEME_FRAMES.length];
                  const mSticker =
                    MEME_STICKERS.find((s) => s.id === mStyle?.stickerId) ??
                    MEME_STICKERS[roadMeme.number % MEME_STICKERS.length];
                  const isNew = !(state.viewedMemes ?? []).includes(roadMeme.id);

                  return (
                    <button
                      type="button"
                      onClick={() => onOpenMeme(roadMeme.id)}
                      aria-label={`Открыть открытку-мем: ${roadMeme.title}`}
                      className={`group/meme relative z-20 mt-8 flex w-full max-w-[300px] items-center gap-3.5 rounded-[24px] p-3 text-left shadow-[0_16px_34px_rgba(18,41,74,0.22)] transition-transform hover:-translate-y-1 hover:rotate-0 cursor-pointer lg:mt-0 lg:w-[270px] ${
                        isLeft
                          ? 'lg:ml-auto lg:mr-[4%] lg:rotate-2'
                          : 'lg:ml-[4%] lg:mr-auto lg:-rotate-2'
                      }`}
                      style={{
                        background: mFrame.outerBg,
                        border: `4px solid ${mFrame.borderColor}`,
                      }}
                    >
                      <span
                        className="absolute -right-2.5 -top-3 flex h-9 w-9 items-center justify-center rounded-full text-lg shadow-md"
                        style={{
                          backgroundColor: mFrame.accentBg,
                          color: mFrame.accentText,
                        }}
                        aria-hidden="true"
                      >
                        {mSticker.emoji}
                      </span>

                      <img
                        src={roadMeme.imageUrl}
                        alt={roadMeme.title}
                        referrerPolicy="no-referrer"
                        className="h-20 w-16 shrink-0 rounded-xl border-2 border-white object-cover shadow transition-transform duration-200 group-hover/meme:scale-105"
                      />

                      <div className="min-w-0 flex-1">
                        <div
                          className="text-[11px] font-black opacity-85"
                          style={{ color: mFrame.textColor }}
                        >
                          {isNew ? '✨ Новая открытка-мем!' : `Открытка-мем #${roadMeme.number}`}
                        </div>
                        <div
                          className="mt-0.5 truncate font-display text-base font-black leading-tight"
                          style={{ color: mFrame.textColor }}
                        >
                          {roadMeme.title}
                        </div>
                        <div
                          className="mt-1 inline-flex items-center gap-1 text-xs font-extrabold underline decoration-2 underline-offset-2"
                          style={{ color: mFrame.textColor }}
                        >
                          <span>Открыть и украсить</span>
                        </div>
                      </div>
                    </button>
                  );
                })()}
              </div>
            );
          })}
        </div>

        {/* Short blank snowy trail peek ahead with interactive snowmen & pines — stops scrolling further until task is done! */}
        {!allDone && (
          <div className="relative z-10 mt-12 flex h-[360px] flex-col items-center justify-end sm:h-[420px]">
            {/* Extra snowy pine trees framing the misty trail ahead */}
            <img
              src={PINE_TREE_CUTOUT}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="cottage-cutout pointer-events-none absolute -left-6 bottom-10 hidden w-36 opacity-80 sm:block lg:w-44"
            />
            <img
              src={PINE_TREE_CUTOUT}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="cottage-cutout pointer-events-none absolute -right-4 top-2 hidden w-32 opacity-80 sm:block lg:w-40"
            />

            {/* Left clickable animated snowman #1 (classic scarf) */}
            <InteractiveSnowman
              variant={1}
              flip
              disabledMotion={state.settings.motion}
              className="absolute left-4 top-10 z-20 w-28 sm:left-20 sm:w-36 lg:left-32 lg:w-44"
            />
            {/* Right clickable animated snowman #3 (golden earmuffs & tiny red gift!) */}
            <InteractiveSnowman
              variant={3}
              delay="-1.3s"
              disabledMotion={state.settings.motion}
              className="absolute bottom-14 right-4 z-20 w-24 sm:right-20 sm:w-32 lg:right-32 lg:w-36"
            />

            {/* Soft misty winter frost fade at bottom of unlocked trail */}
            <div
              className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-44"
              aria-hidden="true"
              style={{
                background:
                  maxUnlockedId <= 4
                    ? 'linear-gradient(180deg, rgba(220,238,255,0) 0%, rgba(220,238,255,0.72) 65%, rgba(220,238,255,0.96) 100%)'
                    : 'linear-gradient(180deg, rgba(82,122,178,0) 0%, rgba(82,122,178,0.6) 65%, rgba(82,122,178,0.92) 100%)',
              }}
            />

            <div className="relative z-20 mb-4 inline-flex items-center gap-2.5 rounded-full bg-[#FFF9F2]/94 px-6 py-3 font-display text-sm font-black text-[#12294A] shadow-[0_12px_28px_rgba(18,41,74,0.18)] ring-2 ring-[#CFE6FF] sm:text-base">
              <Snowflake className="h-5 w-5 text-[#2F80ED]" />
              <span>
                {maxUnlockedId === 1
                  ? 'Собери подарок выше — и откроется первый домик!'
                  : 'Выполни задание выше — откроется следующий домик!'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* FINAL STATION: GENERATED FESTIVE VOUCHER & LIVE POSTCARD — revealed only once all 7 are delivered! */}
      {allDone && (
      <section
        id="station-final"
        className="relative scroll-mt-36 overflow-hidden px-4 pb-32 pt-24 sm:px-8"
      >
        <img
          src={VOUCHER_BG_IMG}
          alt=""
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,41,74,0.88) 0%, rgba(18,41,74,0.35) 28%, rgba(14,30,54,0.55) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="text-center">
            <h2
              className="font-display text-3xl font-black tracking-tight text-[#FFF9F2] drop-shadow sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {allDone ? 'Все поздравления доставлены!' : 'Финал — твой ваучер на 10 киберонов'}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-[#EAF4FF] sm:text-base">
              {allDone
                ? 'Покажи этот экран учителю, чтобы получить 10 киберонов!'
                : `Готово остановок: ${state.houses.filter((h) => h.status === 'done').length} из 6`}
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Official Voucher */}
            <div
              className={`relative flex flex-col justify-between rounded-3xl p-6 shadow-2xl sm:p-8 ${
                allDone
                  ? 'bg-[#FFF9F2]/96 text-[#12294A] ring-4 ring-[#F5B324]'
                  : 'bg-[#12294A]/90 text-[#EAF4FF] ring-2 ring-[#9CC8F5]/45'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 font-display text-lg font-black">
                    <Award className={`h-6 w-6 ${allDone ? 'text-[#E23B3B]' : 'text-[#F5B324]'}`} />
                    <span>Ваучер KIBERONE</span>
                  </div>
                  <div className="inline-flex items-center gap-3 tabular-nums">
                    <span className="inline-flex items-center gap-1.5 font-display text-base font-black">
                      <img src={GIFT_CUTOUT} alt="" className="h-6 w-6 object-contain" />
                      <span>{state.cyberons}/10</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-display text-base font-black">
                      <img src={STAR_CUTOUT} alt="" className="h-6 w-6 object-contain" />
                      <span>{state.stars}</span>
                    </span>
                  </div>
                </div>

                <p className="mt-6 font-display text-xl font-extrabold leading-snug sm:text-2xl">
                  {allDone ? (
                    <>
                      {displayChild} доставил(а) все поздравления и заслужил(а) 10 киберонов.
                      Покажи этот экран учителю.
                    </>
                  ) : (
                    <>Здесь откроется именной ваучер для «{displayChild}» на 10 киберонов.</>
                  )}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium opacity-85">
                  <span>Звёзд: {state.stars}</span>
                  <span aria-hidden="true">·</span>
                  <span>Палитра: {selectedPalette.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>Шарф: {selectedScarf.name}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-current/15 pt-4">
                <div className="mb-2 text-xs font-bold opacity-80">
                  Выбери цвет шарфа за звёзды:
                </div>
                <div className="flex flex-wrap gap-2">
                  {SCARF_COLORS.map((s) => {
                    const unlocked = state.stars >= s.costStars;
                    const chosen = state.scarfColor === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => onPickScarf(s.id)}
                        className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3 text-xs font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                          chosen
                            ? 'bg-white text-[#12294A] ring-2 ring-[#2F80ED]'
                            : allDone
                              ? 'bg-[#EAF4FF] text-[#12294A]'
                              : 'bg-[#1B3A6B] text-[#FFF9F2]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: s.color }}
                        />
                        <span>{s.name}</span>
                        {!unlocked && <span className="opacity-70">({s.costStars} ★)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {allDone && (
                <button
                  type="button"
                  onClick={onRestart}
                  className="mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl bg-[#12294A] px-5 text-sm font-bold text-[#FFF9F2] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Пройти заново</span>
                </button>
              )}
            </div>

            {/* Live Postcard Simulator */}
            <div
              className="flex flex-col justify-between rounded-3xl p-6 text-center shadow-2xl ring-2"
              style={{
                background: selectedPalette.bgGradient,
                borderColor: selectedPalette.border,
              }}
            >
              <div>
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: selectedPalette.labelText }}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Твоя рабочая открытка</span>
                </div>
                {activeRecipients.length > 0 && (
                  <p className="mt-1 text-xs font-medium opacity-75" style={{ color: selectedPalette.labelText }}>
                    Для: {activeRecipients.join(', ')}
                  </p>
                )}
              </div>

              <div className="my-6 flex min-h-[120px] items-center justify-center rounded-2xl bg-black/5 px-4 py-5">
                <p
                  className="font-display text-lg font-extrabold leading-snug"
                  style={{ color: selectedPalette.labelText }}
                >
                  {postcardGreeting ?? LABEL_TEXT}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onPostcardTap()}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 font-display text-sm font-extrabold shadow cursor-pointer"
                style={{
                  backgroundColor: selectedPalette.buttonBg,
                  color: selectedPalette.buttonText,
                }}
              >
                <Shuffle className="h-4 w-4" />
                <span>{BUTTON_TEXT}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};
