import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Gift,
  Plus,
  Shuffle,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { soundEngine } from '../audio';
import { BUTTON_BACKGROUNDS, CARD_PALETTES, GRANDMA_GREETINGS, VERBATIM_GREETINGS } from '../data';

const GIFT_RED = './assets/images/gift_cutout.png';
const GIFT_BLUE = './assets/images/gift_blue_cutout.png';
const GIFT_GREEN = './assets/images/gift_green_cutout.png';
const STAR_IMG = './assets/images/star_cutout.png';
const PINE_IMG = './assets/images/pine_tree_cutout.png';
const GRANDMA_PORTRAIT = './src/assets/images/portrait_grandma_kids_1798107028821.jpg';

/* ───────────────────────── HOUSE 3: Соня — Puzzle Blocks Game ───────────────────────── */

interface BlocksPuzzleGameProps {
  onComplete: () => void;
}

const TARGET_BLOCK_TEXT = 'Ура! Работает!';

const ThunkablePuzzleWhenBlock: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="relative select-none">
    {/* Top C-block header */}
    <div className="relative rounded-t-2xl rounded-br-2xl bg-[#E9A627] px-4 py-2.5 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_4px_0_#B57D0C]">
      <div className="flex flex-wrap items-center gap-2 font-mono text-sm font-black sm:text-base">
        <span>when</span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#CF8B16] px-2.5 py-0.5 ring-1 ring-white/35">
          <span>Button1</span>
          <span className="text-[10px] opacity-85">▼</span>
        </span>
        <span>Click</span>
      </div>
    </div>

    {/* C-block inner body (left yellow spine + inner do mouth) */}
    <div className="flex items-stretch">
      <div className="flex w-9 shrink-0 flex-col items-center justify-start bg-[#E9A627] pt-3 font-mono text-xs font-black text-white shadow-[inset_0_0_0_0_rgba(0,0,0,0)]">
        <span>do</span>
      </div>
      <div className="relative flex-1 rounded-l-none bg-[#EAF4FF]/65 p-2.5 pl-3 shadow-[inset_4px_4px_8px_rgba(18,41,74,0.12)]">
        {/* Top puzzle notch on inner ceiling */}
        <div
          aria-hidden="true"
          className="absolute -top-0.5 left-6 h-2 w-6 rounded-b-md bg-[#E9A627]"
        />
        {children}
      </div>
    </div>

    {/* Bottom C-block foot */}
    <div className="h-4 w-full rounded-b-2xl rounded-tr-xl bg-[#E9A627] shadow-[0_5px_0_#B57D0C]" />
  </div>
);

const ThunkablePuzzleSetBlock: React.FC<{ text: string }> = ({ text }) => (
  <div className="relative inline-flex w-full flex-wrap items-center gap-2 rounded-xl bg-[#3AA876] px-3.5 py-3 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.3),0_4px_0_#247350]">
    {/* Puzzle notch top/bottom */}
    <span
      aria-hidden="true"
      className="absolute -top-1.5 left-4 h-2 w-6 rounded-t-sm bg-[#3AA876]"
    />
    <span className="font-mono text-xs font-black sm:text-sm">set</span>
    <span className="inline-flex items-center gap-1 rounded-lg bg-[#2D8A60] px-2 py-0.5 font-mono text-xs font-black ring-1 ring-white/30">
      <span>Label1&apos;s</span>
      <span className="text-[10px] opacity-85">▼</span>
    </span>
    <span className="inline-flex items-center gap-1 rounded-lg bg-[#2D8A60] px-2 py-0.5 font-mono text-xs font-black ring-1 ring-white/30">
      <span>Text</span>
      <span className="text-[10px] opacity-85">▼</span>
    </span>
    <span className="font-mono text-xs font-black sm:text-sm">to</span>
    {/* Interlocking pink text socket */}
    <span className="relative ml-1 inline-flex items-center gap-1 rounded-lg bg-[#D85A8A] px-2.5 py-1 font-display text-xs font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_0_#9B345D] sm:text-sm">
      <span
        aria-hidden="true"
        className="absolute -left-1.5 top-1/2 h-3 w-2 -translate-y-1/2 rounded-l-full bg-[#D85A8A]"
      />
      <span>« {text} »</span>
    </span>
  </div>
);

export const BlocksPuzzleGame: React.FC<BlocksPuzzleGameProps> = ({ onComplete }) => {
  const [placedWhen, setPlacedWhen] = useState(false);
  const [placedSet, setPlacedSet] = useState(false);
  const [tested, setTested] = useState(false);
  const [nudge, setNudge] = useState<string | null>(null);

  const bothPlaced = placedWhen && placedSet;

  const handlePlaceWhen = () => {
    soundEngine.playPop();
    setPlacedWhen(true);
    setNudge(null);
  };

  const handlePlaceSet = () => {
    if (!placedWhen) {
      soundEngine.playGentleNudge();
      setNudge('Сначала поставь жёлтый блок — он держит зелёный!');
      return;
    }
    soundEngine.playTwinkle();
    setPlacedSet(true);
    setNudge(null);
  };

  const handleTestPhone = () => {
    soundEngine.playDelivery();
    setTested(true);
  };

  return (
    <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-stretch lg:justify-center">
      {/* Left: Authentic Thunkable Puzzle Board */}
      <div className="flex w-full max-w-2xl flex-1 flex-col justify-between gap-4 rounded-3xl bg-[#EAF4FF] p-5 ring-2 ring-[#9CC8F5]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-lg font-black text-[#12294A]">
              Собери конструктор из 2 блоков!
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#1B3A6B]">
              {(placedWhen ? 1 : 0) + (placedSet ? 1 : 0)}/2
            </span>
          </div>

          {/* Target snapped frame */}
          <div
            className={`min-h-[168px] rounded-2xl border-3 border-dashed p-4 transition-all ${
              bothPlaced
                ? 'border-[#34A853] bg-[#EAF7EE]'
                : 'border-[#9CC8F5] bg-white/85'
            }`}
          >
            {placedWhen ? (
              <ThunkablePuzzleWhenBlock>
                {placedSet ? (
                  <div className="anim-block-snap">
                    <ThunkablePuzzleSetBlock text={TARGET_BLOCK_TEXT} />
                  </div>
                ) : (
                  <div className="flex min-h-[48px] items-center rounded-xl border-2 border-dashed border-[#3AA876]/60 bg-white/85 px-4 py-2.5 text-sm font-black text-[#247350]">
                    Сюда вложи зелёный блок!
                  </div>
                )}
              </ThunkablePuzzleWhenBlock>
            ) : (
              <div className="flex h-full min-h-[126px] flex-col items-center justify-center text-center text-sm font-bold text-[#4B6B92]">
                <Sparkles className="mb-1.5 h-6 w-6 text-[#F5B324]" />
                <span>Нажми на жёлтый блок ниже, чтобы поставить его первым!</span>
              </div>
            )}
          </div>
        </div>

        {/* Clickable puzzle pieces matching Thunkable colors & tabs */}
        {!bothPlaced && (
          <div className="flex flex-wrap gap-3">
            {!placedSet && (
              <button
                type="button"
                onClick={handlePlaceSet}
                className="relative flex-1 min-w-[210px] rounded-2xl bg-[#3AA876] px-4 py-3.5 text-left text-white shadow-[0_5px_0_#247350] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm font-black">
                  <span>set Label1&apos;s Text to</span>
                  <span className="rounded-md bg-[#D85A8A] px-2 py-0.5 text-xs">
                    «{TARGET_BLOCK_TEXT}»
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold opacity-95">
                  Поменять текст надписи
                </div>
              </button>
            )}
            {!placedWhen && (
              <button
                type="button"
                onClick={handlePlaceWhen}
                className="relative flex-1 min-w-[210px] rounded-2xl bg-[#E9A627] px-4 py-3.5 text-left text-white shadow-[0_5px_0_#B57D0C] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <div className="font-mono text-sm font-black sm:text-base">
                  when Button1 Click
                </div>
                <div className="mt-1 text-xs font-bold opacity-95">
                  Когда нажали на кнопку
                </div>
              </button>
            )}
          </div>
        )}

        {nudge && (
          <div className="rounded-xl bg-[#FFF3D6] px-4 py-2.5 text-sm font-black text-[#8A5326] ring-2 ring-[#F5B324]">
            {nudge}
          </div>
        )}

        {bothPlaced && !tested && (
          <div className="rounded-xl bg-[#EAF7EE] px-4 py-2.5 text-sm font-black text-[#175C2A] ring-2 ring-[#34A853]">
            Блоки соединились! Теперь нажми кнопку на телефончике справа!
          </div>
        )}
      </div>

      {/* Right: Toy Phone Test — outputs exact text from the block! */}
      <div className="flex w-full max-w-[280px] flex-col items-center justify-center rounded-[36px] border-[6px] border-[#12294A] bg-gradient-to-b from-[#DCEEFF] to-[#FFF9F2] p-5 text-center shadow-xl">
        <div className="mb-3 h-1.5 w-14 rounded-full bg-[#12294A]/20" />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-3 w-full">
          <div
            className={`min-h-[72px] w-full rounded-2xl px-3 py-3 font-display text-lg font-black transition-all flex items-center justify-center ${
              tested
                ? 'bg-[#EAF7EE] text-[#175C2A] ring-3 ring-[#34A853] scale-105 shadow-md'
                : 'bg-white text-[#1B3A6B] ring-1 ring-[#9CC8F5]'
            }`}
          >
            {tested ? TARGET_BLOCK_TEXT : 'Нажми кнопку ниже!'}
          </div>

          <button
            type="button"
            disabled={!bothPlaced}
            data-mitten-target={bothPlaced && !tested ? 'quiz-cta' : undefined}
            onClick={handleTestPhone}
            className={`inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl px-4 font-display text-base font-black text-white shadow-md transition-all disabled:opacity-40 cursor-pointer ${
              bothPlaced && !tested
                ? 'bg-[#E23B3B] shadow-[0_5px_0_#9E2121] animate-pulse'
                : 'bg-[#2F80ED] shadow-[0_5px_0_#1A56B0]'
            }`}
          >
            <Sparkles className="h-5 w-5" />
            <span>Получить поздравление</span>
          </button>
        </div>

        {tested && (
          <button
            type="button"
            data-mitten-target="quiz-cta"
            onClick={onComplete}
            className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#34A853] px-4 font-display text-base font-black text-white shadow-[0_5px_0_#1E7535] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Подарить Соне!</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

/* ───────────────────────── HOUSE 4: Бабушка и внуки — Surprise Sack Game ───────────────────────── */

interface SurpriseSackGameProps {
  onComplete: () => void;
}

export const SurpriseSackGame: React.FC<SurpriseSackGameProps> = ({ onComplete }) => {
  const [pulls, setPulls] = useState(0);
  const [currentWish, setCurrentWish] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const handlePull = () => {
    soundEngine.playPop();
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 380);
    setPulls((p) => p + 1);
    setCurrentWish((prev) => {
      const pool = VERBATIM_GREETINGS.filter((g) => g !== prev);
      return pool[Math.floor(Math.random() * pool.length)];
    });
  };

  return (
    <div className="flex flex-col items-center justify-center gap-5 rounded-3xl bg-gradient-to-b from-[#EAF4FF] to-[#FFFDF9] p-6 text-center ring-2 ring-[#9CC8F5]">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <img
            key={i}
            src={STAR_IMG}
            alt=""
            className={`h-9 w-9 object-contain transition-all ${
              pulls > i ? 'scale-110 opacity-100 drop-shadow-md' : 'opacity-25 grayscale'
            }`}
          />
        ))}
        <span className="ml-2 font-display text-lg font-black text-[#1B3A6B]">
          {Math.min(pulls, 3)}/3 сюрприза
        </span>
      </div>

      <div className="relative flex flex-col items-center">
        <button
          type="button"
          onClick={handlePull}
          className={`group relative cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
            isShaking ? 'animate-bounce' : ''
          }`}
          aria-label="Вытянуть сюрприз наугад"
        >
          <img
            src={GIFT_GREEN}
            alt="Волшебный подарок"
            className="h-32 w-32 object-contain drop-shadow-xl sm:h-36 sm:w-36"
          />
          <Sparkles className="anim-star-twinkle absolute -right-2 -top-2 h-8 w-8 text-[#F5B324]" />
        </button>

        <div className="mt-4 min-h-[82px] w-full max-w-xl rounded-2xl bg-white px-5 py-4 shadow-md ring-2 ring-[#F5B324] flex items-center justify-center">
          {currentWish ? (
            <p className="font-display text-xl font-black leading-snug text-[#12294A]">
              «{currentWish}»
            </p>
          ) : (
            <p className="text-base font-bold text-[#4B6B92]">
              Нажми на подарок 3 раза — посмотри, как выпадают случайные фразы!
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePull}
          className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#2F80ED] px-7 font-display text-lg font-black text-white shadow-[0_5px_0_#1A56B0] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
        >
          <Shuffle className="h-5 w-5" />
          <span>{pulls === 0 ? 'Вытянуть сюрприз!' : 'Ещё раз наугад!'}</span>
        </button>

        {pulls >= 3 && (
          <button
            type="button"
            data-mitten-target="quiz-cta"
            onClick={onComplete}
            className="inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#34A853] px-8 font-display text-lg font-black text-white shadow-[0_5px_0_#1E7535] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Gift className="h-5 w-5" />
            <span>Супер! Подарить подарок!</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

/* ───────────────────────── HOUSE 4: Бабушка и внуки — Grandma Family Wish List Game ───────────────────────── */

interface WishListGameProps {
  loadedGreetings: string[];
  onToggleGreeting: (greeting: string) => void;
  onComplete: () => void;
}

export const WishListGame: React.FC<WishListGameProps> = ({
  loadedGreetings,
  onToggleGreeting,
  onComplete,
}) => {
  const [customWish, setCustomWish] = useState('');
  const [customItems, setCustomItems] = useState<string[]>([]);

  const allItems = useMemo(
    () => [...customItems, ...GRANDMA_GREETINGS],
    [customItems]
  );

  const handleAddCustom = () => {
    const trimmed = customWish.trim();
    if (!trimmed) return;
    soundEngine.playPop();
    if (!customItems.includes(trimmed) && !GRANDMA_GREETINGS.includes(trimmed)) {
      setCustomItems((prev) => [trimmed, ...prev]);
    }
    if (!loadedGreetings.includes(trimmed)) {
      onToggleGreeting(trimmed);
    }
    setCustomWish('');
  };

  const count = loadedGreetings.length;
  const ready = count >= 3;

  return (
    <div className="flex flex-col gap-4">
      {/* Cozy Grandma family header + blue Thunkable list box */}
      <div className="rounded-3xl bg-gradient-to-r from-[#2466C4] via-[#2F80ED] to-[#3B82F6] p-4 text-white shadow-lg sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={GRANDMA_PORTRAIT}
              alt="Бабушка и внуки"
              className="h-14 w-14 shrink-0 rounded-2xl border-2 border-[#F5B324] object-cover shadow-md"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-xs font-black">
                + list для семьи бабушки
              </div>
              <div className="mt-0.5 font-display text-lg font-black sm:text-xl">
                Положи поздравления для бабушки и внуков: {count}/3
              </div>
            </div>
          </div>
          {ready && (
            <button
              type="button"
              data-mitten-target="quiz-cta"
              onClick={onComplete}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-[#F5B324] px-6 font-display text-base font-black text-[#12294A] shadow-[0_4px_0_#B57D0C] transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Gift className="h-5 w-5 text-[#E23B3B]" />
              <span>Подарить бабушке!</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { idx: 0, who: 'Для бабушки' },
            { idx: 1, who: 'Для внуков' },
            { idx: 2, who: 'Для всей семьи' },
          ].map(({ idx, who }) => {
            const val = loadedGreetings[idx];
            return (
              <div
                key={idx}
                className={`flex min-h-[62px] flex-col justify-center rounded-2xl px-3.5 py-2 text-sm font-bold ${
                  val
                    ? 'bg-white text-[#12294A] shadow-sm'
                    : 'border-2 border-dashed border-white/50 bg-white/10 text-white/90'
                }`}
              >
                <span className="text-[11px] font-black uppercase tracking-wide opacity-75">
                  {idx + 1}. {who}
                </span>
                <span className="line-clamp-2 leading-tight">
                  {val ?? 'Выбери тёплое пожелание ниже'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add your own wish quickly */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={customWish}
          onChange={(e) => setCustomWish(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddCustom();
          }}
          placeholder="Напиши своё поздравление для бабушки и внуков..."
          className="min-h-[48px] flex-1 rounded-2xl border-2 border-[#9CC8F5] bg-white px-4 text-sm font-bold text-[#12294A] placeholder:text-[#6B86A8] focus:border-[#2F80ED] focus:outline-none sm:text-base"
        />
        <button
          type="button"
          disabled={!customWish.trim()}
          onClick={handleAddCustom}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#F5B324] px-5 font-display text-sm font-black text-[#12294A] shadow-[0_4px_0_#B57D0C] disabled:opacity-45 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Добавить в список</span>
        </button>
      </div>

      {/* Pickable wish pills */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {allItems.map((g, i) => {
          const added = loadedGreetings.includes(g);
          return (
            <button
              key={`${i}-${g.slice(0, 12)}`}
              type="button"
              onClick={() => onToggleGreeting(g)}
              className={`flex min-h-[50px] items-center gap-2.5 rounded-2xl px-4 py-2.5 text-left text-sm font-bold leading-snug transition-all cursor-pointer ${
                added
                  ? 'bg-[#2E7D5B] text-white shadow-md scale-[1.01]'
                  : 'bg-[#F2F8FF] text-[#12294A] ring-2 ring-[#CFE6FF] hover:bg-[#DCEEFF]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  added ? 'bg-white text-[#2E7D5B]' : 'bg-[#2F80ED]/15 text-[#2F80ED]'
                }`}
              >
                {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
              <span>{g}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ───────────────────────── HOUSE 5: Аня — Decorate the Card & Button Studio ───────────────────────── */

const STICKER_OPTIONS = [
  { id: 'tree', label: 'Ёлочка', url: PINE_IMG },
  { id: 'gift', label: 'Подарок', url: GIFT_RED },
  { id: 'star', label: 'Звезда', url: STAR_IMG },
  { id: 'blue-gift', label: 'Синий сюрприз', url: GIFT_BLUE },
];

interface DecorateCardGameProps {
  paletteId: string;
  buttonBackgrounds?: typeof BUTTON_BACKGROUNDS;
  onShuffleButtonBgs?: () => void;
  onSelectPalette: (paletteId: string) => void;
  onComplete: () => void;
}

export const DecorateCardGame: React.FC<DecorateCardGameProps> = ({
  paletteId,
  buttonBackgrounds,
  onShuffleButtonBgs,
  onSelectPalette,
  onComplete,
}) => {
  const [stickerId, setStickerId] = useState('tree');
  const [buttonBgId, setButtonBgId] = useState<string>('fill');
  const displayedButtonBgs = buttonBackgrounds ?? BUTTON_BACKGROUNDS.slice(0, 4);
  const activePalette =
    CARD_PALETTES.find((p) => p.id === paletteId) ?? CARD_PALETTES[0];
  const activeSticker =
    STICKER_OPTIONS.find((s) => s.id === stickerId) ?? STICKER_OPTIONS[0];
  const activeBtnBg =
    BUTTON_BACKGROUNDS.find((b) => b.id === buttonBgId) ?? null;

  return (
    <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center">
      {/* Live Card Preview */}
      <div
        className="relative flex w-full max-w-[300px] min-h-[320px] flex-col items-center justify-between rounded-[32px] border-[5px] p-6 text-center shadow-2xl transition-all"
        style={{
          background: activePalette.bgGradient,
          borderColor: activePalette.border,
        }}
      >
        <img
          src={activeSticker.url}
          alt={activeSticker.label}
          className="h-20 w-20 object-contain drop-shadow-lg transition-transform hover:scale-110"
        />
        <p
          className="my-3 font-display text-xl font-black leading-snug"
          style={{ color: activePalette.labelText }}
        >
          Пусть Новый год принесёт больше радости!
        </p>
        <span
          className="inline-flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-cover bg-center px-4 font-display text-base font-black shadow-md"
          style={
            activeBtnBg
              ? {
                  backgroundImage: `linear-gradient(rgba(14,30,54,0.28), rgba(14,30,54,0.28)), url(${activeBtnBg.url})`,
                  color: activeBtnBg.textColor,
                }
              : {
                  backgroundColor: activePalette.buttonBg,
                  color: activePalette.buttonText,
                }
          }
        >
          Получить поздравление
        </span>
      </div>

      {/* Fun Pickers */}
      <div className="flex w-full max-w-lg flex-col gap-4">
        <div>
          <div className="mb-2 font-display text-base font-black text-[#12294A] sm:text-lg">
            1. Выбери краски открытки (Fill):
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {CARD_PALETTES.map((pal) => (
              <button
                key={pal.id}
                type="button"
                onClick={() => onSelectPalette(pal.id)}
                className={`flex min-h-[50px] items-center gap-2.5 rounded-2xl border-2 px-3 text-sm font-black transition-all cursor-pointer ${
                  paletteId === pal.id
                    ? 'border-[#2F80ED] bg-[#EAF4FF] ring-3 ring-[#F5B324] scale-[1.02]'
                    : 'border-[#CFE6FF] bg-white hover:bg-[#F2F8FF]'
                }`}
              >
                <span
                  className="h-5 w-5 shrink-0 rounded-full shadow-inner"
                  style={{ backgroundColor: pal.buttonBg }}
                />
                <span className="text-left leading-tight">{pal.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="font-display text-base font-black text-[#12294A] sm:text-lg">
              2. Фон для кнопки — цвет (Fill) или картинка (Image):
            </div>
            {onShuffleButtonBgs && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onShuffleButtonBgs();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF4FF] px-3 py-1 text-xs font-black text-[#2F80ED] ring-1 ring-[#9CC8F5] hover:bg-[#DCEEFF] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Другие случайные</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setButtonBgId('fill');
              }}
              className={`flex min-h-[54px] flex-col items-center justify-center rounded-2xl border-2 p-2 text-xs font-black transition-all cursor-pointer ${
                buttonBgId === 'fill'
                  ? 'border-[#2F80ED] bg-[#EAF4FF] ring-3 ring-[#F5B324]'
                  : 'border-[#CFE6FF] bg-white hover:bg-[#F2F8FF]'
              }`}
            >
              <span
                className="mb-1 h-6 w-12 rounded-lg shadow-sm"
                style={{ backgroundColor: activePalette.buttonBg }}
              />
              <span>Цвет Fill</span>
            </button>
            {displayedButtonBgs.slice(0, 4).map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setButtonBgId(bg.id);
                }}
                className={`flex min-h-[54px] flex-col items-center justify-center rounded-2xl border-2 p-1.5 text-xs font-black transition-all cursor-pointer ${
                  buttonBgId === bg.id
                    ? 'border-[#2F80ED] bg-[#EAF4FF] ring-3 ring-[#F5B324]'
                    : 'border-[#CFE6FF] bg-white hover:bg-[#F2F8FF]'
                }`}
              >
                <img
                  src={bg.url}
                  alt={bg.title}
                  className="mb-1 h-6 w-12 rounded-lg object-cover shadow-sm"
                />
                <span className="line-clamp-1">{bg.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 font-display text-base font-black text-[#12294A] sm:text-lg">
            3. Новогодняя наклейка:
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {STICKER_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setStickerId(st.id);
                }}
                className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-2 text-xs font-black transition-all cursor-pointer ${
                  stickerId === st.id
                    ? 'border-[#2F80ED] bg-[#EAF4FF] ring-3 ring-[#F5B324] scale-105'
                    : 'border-[#CFE6FF] bg-white hover:bg-[#F2F8FF]'
                }`}
              >
                <img src={st.url} alt={st.label} className="h-10 w-10 object-contain" />
                <span>{st.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          data-mitten-target="quiz-cta"
          onClick={onComplete}
          className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-[#34A853] px-8 font-display text-xl font-black text-white shadow-[0_6px_0_#1E7535] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Sparkles className="h-6 w-6" />
          <span>Красота! Подарить Ане!</span>
          <ArrowRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

/* ───────────────────────── HOUSE 6: Твой дом — Final Card Preview Test Game ───────────────────────── */

interface PhoneTestGameProps {
  paletteId: string;
  postcardTaps: number;
  onPostcardTap: () => string;
  onComplete: () => void;
}

export const PhoneTestGame: React.FC<PhoneTestGameProps> = ({
  paletteId,
  postcardTaps,
  onPostcardTap,
  onComplete,
}) => {
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);
  const activePalette =
    CARD_PALETTES.find((p) => p.id === paletteId) ?? CARD_PALETTES[0];

  const taps = Math.min(postcardTaps, 3);
  const done = taps >= 3;

  const handleTap = () => {
    setPreviewMsg(onPostcardTap());
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 lg:flex-row">
      {/* Cute Card Preview */}
      <div className="relative flex w-full max-w-[300px] flex-col items-center rounded-[40px] border-[8px] border-[#12294A] bg-[#12294A] p-3 shadow-2xl">
        <div className="mb-2 h-1.5 w-16 rounded-full bg-white/25" />
        <div
          className="flex min-h-[300px] w-full flex-col items-center justify-between rounded-[28px] p-5 text-center"
          style={{ background: activePalette.bgGradient }}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-xs font-black text-[#12294A]">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Превью открытки</span>
          </div>

          <p
            className="my-4 font-display text-xl font-black leading-snug"
            style={{ color: activePalette.labelText }}
          >
            {previewMsg ?? 'Нажми кнопку ниже 3 раза, чтобы испытать открытку!'}
          </p>

          <button
            type="button"
            onClick={handleTap}
            className={`inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl px-4 font-display text-base font-black shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
              !done ? 'animate-pulse' : ''
            }`}
            style={{
              backgroundColor: activePalette.buttonBg,
              color: activePalette.buttonText,
            }}
          >
            <Shuffle className="h-5 w-5" />
            <span>Получить поздравление!</span>
          </button>
        </div>
      </div>

      {/* Right: Fun Progress & Finish Button */}
      <div className="flex max-w-md flex-col items-center text-center lg:items-start lg:text-left">
        <div className="mb-3 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <Star
              key={i}
              className={`h-10 w-10 transition-all ${
                taps > i
                  ? 'fill-[#F5B324] text-[#D9900B] scale-110'
                  : 'fill-[#DCEEFF] text-[#9CC8F5]'
              }`}
            />
          ))}
        </div>
        <h3 className="font-display text-2xl font-black text-[#12294A] sm:text-3xl">
          {done
            ? 'Ура! Открытка отлично работает!'
            : `Проверь открытку прямо здесь: ${taps}/3`}
        </h3>
        <p className="mt-2 text-base font-bold text-[#1B3A6B]">
          {done
            ? 'Каждый раз выпадает новое поздравление — всё работает идеально!'
            : 'Нажми на кнопку слева и посмотри, как меняются поздравления!'}
        </p>

        {done && (
          <button
            type="button"
            data-mitten-target="quiz-cta"
            onClick={onComplete}
            className="mt-6 inline-flex min-h-[62px] items-center gap-2 rounded-2xl bg-[#E23B3B] px-9 font-display text-xl font-black text-white shadow-[0_6px_0_#9E2121] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="h-6 w-6" />
            <span>Ура! К финалу!</span>
            <ArrowRight className="h-6 w-6" />
          </button>
        )}
      </div>
    </div>
  );
};
