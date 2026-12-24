import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  HelpCircle,
  RotateCcw,
  Snowflake,
  Sparkles,
  X,
} from 'lucide-react';
import { BUTTON_BACKGROUNDS, GRANDMA_BACKGROUNDS, ROAD_MEMES, VERBATIM_GREETINGS } from '../data';
import { soundEngine } from '../audio';
import type { HouseDefinition, MonitorMode, QuestState, ScreenshotId } from '../types';
import { DragDropDemo } from './DragDropDemo';
import { FallingGiftsOverlay } from './FallingGiftsOverlay';
import {
  BlocksPuzzleGame,
  DecorateCardGame,
  PhoneTestGame,
  WishListGame,
} from './FunMiniGames';
import { MagicLoupe } from './MagicLoupe';
import { RenameDemo } from './RenameDemo';
import { ThunkableVisual } from './ThunkableVisual';

const BEAR_CUTOUT = './assets/images/bear_sled_cutout.png';
const GIFT_CUTOUT = './assets/images/gift_cutout.png';
const GIFT_BLUE_CUTOUT = './assets/images/gift_blue_cutout.png';
const GIFT_GREEN_CUTOUT = './assets/images/gift_green_cutout.png';
const STAR_CUTOUT = './assets/images/star_cutout.png';
const HOUSE_LIT_CUTOUT = './assets/images/house_lit_cutout.png';

interface TaskModalProps {
  house: HouseDefinition;
  state: QuestState;
  mode: MonitorMode;
  hintLevel: 0 | 1 | 2 | 3;
  wrongCount: number;
  feedbackMsg: string | null;
  lastReward: { cyberons: number; stars: number } | null;
  foundTargets: string[];
  orderSelection: string[];
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
  onStartQuiz: () => void;
  onBackToTask: () => void;
  onNeedHint: () => void;
  onSubmitMc: (optionId: string) => void;
  onTargetClick: (targetId: string) => void;
  onOrderBlockClick: (blockId: string) => void;
  onResetOrder: () => void;
  onToggleGreeting: (greeting: string) => void;
  onSelectPalette: (paletteId: string) => void;
  onPostcardTap: () => string;
  onCompleteHouse: () => void;
  onGoNext: () => void;
  onZoomRealImage: (img: { url: string; label: string; caption: string }) => void;
  onZoomScreenshot: (id: ScreenshotId) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  house,
  state,
  mode,
  hintLevel,
  wrongCount,
  feedbackMsg,
  lastReward,
  foundTargets,
  orderSelection,
  onClose,
  onCopy,
  onStartQuiz,
  onBackToTask,
  onNeedHint,
  onSubmitMc,
  onTargetClick,
  onOrderBlockClick,
  onResetOrder,
  onToggleGreeting,
  onSelectPalette,
  onPostcardTap,
  onCompleteHouse,
  onGoNext,
  onZoomRealImage,
  onZoomScreenshot,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [showIntro, setShowIntro] = useState(Boolean(house.introStory));
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [customGreeting, setCustomGreeting] = useState('');
  const [localPreviewMsg, setLocalPreviewMsg] = useState<string | null>(null);

  const hasDragDemo = Boolean(house.dragDemo);
  const renameSteps = house.renameSteps ?? [];
  const hasRenameSteps = renameSteps.length > 0;
  const hasRealShots =
    !hasDragDemo &&
    !hasRenameSteps &&
    Array.isArray(house.realScreenshots) &&
    house.realScreenshots.length > 0;
  const totalSlides = hasDragDemo
    ? 1 + renameSteps.length
    : hasRenameSteps
      ? renameSteps.length
      : hasRealShots
        ? house.realScreenshots!.length
        : house.screenshots.length + 1; // +1 for result preview R*

  useEffect(() => {
    setStepIdx(0);
    setShowIntro(Boolean(house.introStory));
    setCustomGreeting('');
    setLocalPreviewMsg(null);
  }, [house.id, house.introStory]);

  // Auto-jump to L3 target frame when escalated to L3
  useEffect(() => {
    if (hintLevel === 3 && !hasRealShots && !hasDragDemo && !hasRenameSteps) {
      const idx = house.screenshots.indexOf(house.l3Screenshot);
      if (idx >= 0) setStepIdx(idx);
    }
  }, [hintLevel, house, hasRealShots, hasDragDemo, hasRenameSteps]);

  const activeRename = hasDragDemo
    ? stepIdx >= 1
      ? renameSteps[stepIdx - 1] ?? null
      : null
    : hasRenameSteps
      ? renameSteps[stepIdx] ?? null
      : null;

  const activeReal = hasRealShots
    ? house.realScreenshots![Math.min(stepIdx, house.realScreenshots!.length - 1)]
    : null;
  const activeCopyValue = activeReal?.copyValue ?? activeRename?.copyValue ?? null;
  const activeCopyLabel = activeReal?.copyLabel ?? activeRename?.copyLabel ?? 'Скопировать';
  const isResultSlide =
    !hasRealShots && !hasDragDemo && !hasRenameSteps && stepIdx >= house.screenshots.length;
  const activeShot: ScreenshotId = isResultSlide
    ? house.resultScreenshot
    : house.screenshots[Math.min(stepIdx, house.screenshots.length - 1)];

  const isLastSlide = stepIdx >= totalSlides - 1;

  const hintText =
    hintLevel === 3
      ? house.hints.l3
      : hintLevel === 2
        ? house.hints.l2
        : hintLevel === 1
          ? house.hints.l1
          : null;

  const handleCopyLocal = (text: string, label: string) => {
    onCopy(text, label);
    setCopiedText(text);
    window.setTimeout(() => setCopiedText(null), 1500);
  };

  const isIntroVisible = mode === 'task' && showIntro && Boolean(house.introStory);

  const headline =
    mode === 'delivery'
      ? house.id === 1
        ? 'Ура! Мешок подарков собран!'
        : 'Подарок доставлен!'
      : mode === 'quiz'
        ? house.quizPrompt
        : isIntroVisible
          ? `${house.resident} просит о помощи!`
          : activeRename?.shortTitle ??
            activeReal?.shortTitle ??
            (isResultSlide ? 'Должно получиться так!' : house.taskShort);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-[#EAF4FF] via-[#DCEEFF] to-[#C2DDF9] text-[#12294A]"
      role="dialog"
      aria-modal="true"
      aria-label={`Задание ${house.id}: ${house.resident}`}
    >
      {/* Fullscreen celebratory shower of falling gifts when completing a step */}
      {mode === 'delivery' && (
        <FallingGiftsOverlay
          count={house.id === 1 ? 30 : 18}
          disabled={state.settings.motion}
        />
      )}

      {/* TOP FULL-WIDTH CLEAN BAR */}
      <header className="relative z-10 flex shrink-0 items-center justify-between gap-3 bg-[#12294A] px-4 py-3 text-[#FFF9F2] shadow-md sm:px-6">
        <div className="flex items-center gap-3">
          {house.id === 1 ? (
            <img src={GIFT_CUTOUT} alt="" className="h-10 w-10 object-contain" />
          ) : house.id === 6 ? (
            <img src={HOUSE_LIT_CUTOUT} alt="" className="h-11 w-11 object-contain" />
          ) : (
            <img
              src={house.portraitUrl}
              alt={house.resident}
              className="h-11 w-11 rounded-xl border-2 border-[#F5B324] object-cover"
            />
          )}
          <div>
            <div className="text-[11px] font-bold text-[#9CC8F5]">
              {house.id === 1 ? 'СТАРТ · Сбор подарков' : `Домик ${house.id - 1} · ${house.resident}`}
            </div>
            <div className="font-display text-base font-black leading-none sm:text-lg">
              {house.taskShort}
            </div>
          </div>
        </div>

        {/* Big clear Step Dots */}
        {mode === 'task' && !isIntroVisible && totalSlides > 1 && (
          <div className="hidden items-center gap-2 md:flex" aria-label="Шаги задания">
            {Array.from({ length: totalSlides }, (_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`inline-flex h-10 min-w-[44px] items-center justify-center rounded-xl px-3 font-display text-sm font-black transition-all cursor-pointer ${
                  stepIdx === idx
                    ? 'bg-[#F5B324] text-[#12294A] scale-105 shadow'
                    : idx < stepIdx
                      ? 'bg-[#34A853] text-white'
                      : 'bg-[#1B3A6B] text-[#9CC8F5] hover:bg-[#274B85]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Вернуться на карту"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#FFF9F2]/16 px-4 text-sm font-bold text-[#FFF9F2] transition-colors hover:bg-[#E23B3B] cursor-pointer"
        >
          <X className="h-5 w-5" />
          <span className="hidden sm:inline">На карту</span>
        </button>
      </header>

      {/* FULL-SCREEN MAIN STAGE */}
      <main className="relative z-10 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-4 pb-4 pt-4 sm:px-8 sm:pt-5">
        <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col gap-4">
          {/* HUGE KID-FRIENDLY HEADLINE */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-2xl font-black leading-tight text-[#12294A] sm:text-4xl">
              {mode === 'task' && !isIntroVisible && (
                <span className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E23B3B] align-middle text-xl text-white shadow sm:h-12 sm:w-12 sm:text-2xl">
                  {stepIdx + 1}
                </span>
              )}
              {headline}
            </h1>

            {/* Big quick action right beside headline (Open Thunkable / Copy Name) */}
            {mode === 'task' && !isIntroVisible && house.externalLink && stepIdx === 0 && (
              <a
                href={house.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-[#2F80ED] px-6 font-display text-base font-black text-white shadow-[0_5px_0_#1A56B0] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:text-lg"
              >
                <span>{house.externalLink.label}</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            )}

            {mode === 'task' && !isIntroVisible && activeCopyValue && (
              <button
                type="button"
                onClick={() => handleCopyLocal(activeCopyValue, activeCopyLabel)}
                className={`inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-6 font-display text-base font-black shadow-md cursor-pointer sm:text-lg ${
                  copiedText === activeCopyValue
                    ? 'bg-[#34A853] text-white'
                    : 'bg-[#F5B324] text-[#12294A] shadow-[0_5px_0_#B57D0C]'
                }`}
              >
                {copiedText === activeCopyValue ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
                <span>{copiedText === activeCopyValue ? 'Скопировано!' : activeCopyLabel}</span>
              </button>
            )}
          </div>

          {/* CENTER: GIANT VISUAL / QUIZ / CELEBRATION */}
          {mode === 'delivery' ? (
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[32px] bg-[#FFF9F2]/80 p-6 text-center shadow-2xl ring-4 ring-[#34A853] backdrop-blur-[2px] sm:p-8">
              <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
                {house.id === 1 ? (
                  <>
                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                      <img
                        src={GIFT_BLUE_CUTOUT}
                        alt="Синий подарок"
                        referrerPolicy="no-referrer"
                        className="anim-float h-24 w-24 object-contain drop-shadow-xl sm:h-32 sm:w-32"
                        style={{ animationDelay: '-0.8s' }}
                      />
                      <img
                        src={GIFT_CUTOUT}
                        alt="Красный подарок"
                        referrerPolicy="no-referrer"
                        className="anim-celebrate h-32 w-32 object-contain drop-shadow-2xl sm:h-40 sm:w-40"
                      />
                      <img
                        src={GIFT_GREEN_CUTOUT}
                        alt="Зелёный подарок"
                        referrerPolicy="no-referrer"
                        className="anim-float h-24 w-24 object-contain drop-shadow-xl sm:h-32 sm:w-32"
                        style={{ animationDelay: '-1.6s' }}
                      />
                    </div>
                    <h2 className="mt-5 max-w-2xl font-display text-3xl font-black text-[#175C2A] sm:text-4xl">
                      Ура! Мы собрали мешок подарков — отправляемся в путь!
                    </h2>
                    <p className="mt-2 font-display text-lg font-bold text-[#1B3A6B]">
                      Нажми «Поехали!» — впереди первый заснеженный домик!
                    </p>
                  </>
                ) : (
                  /* Animated Gift-Giving Scene: Bear hands a flying gift to the joyful resident! */
                  <div className="flex w-full flex-col items-center gap-4">
                    <div className="relative flex w-full max-w-2xl items-center justify-between px-2 py-4 sm:px-8">
                      {/* Left: Happy Bear giving the gift */}
                      <div className="relative z-10 flex flex-col items-center">
                        <img
                          src={BEAR_CUTOUT}
                          alt="Мишка дарит подарок"
                          referrerPolicy="no-referrer"
                          className="bear-sticker anim-float h-28 w-auto object-contain sm:h-36"
                        />
                        <span className="mt-1 rounded-full bg-[#12294A] px-3 py-0.5 text-xs font-black text-[#FFF9F2]">
                          Держи!
                        </span>
                      </div>

                      {/* Center: Animated gift box flying straight along a cheerful arc to the resident */}
                      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center">
                        <div className="anim-gift-deliver relative">
                          <Sparkles className="anim-star-twinkle absolute -left-3 -top-3 h-7 w-7 text-[#F5B324] drop-shadow" />
                          <img
                            src={house.giftImageUrl ?? GIFT_CUTOUT}
                            alt="Новогодний подарок"
                            referrerPolicy="no-referrer"
                            className="h-20 w-20 object-contain drop-shadow-[0_14px_24px_rgba(226,59,59,0.45)] sm:h-24 sm:w-24"
                          />
                          <Sparkles className="anim-star-twinkle absolute -bottom-2 -right-3 h-6 w-6 text-[#E23B3B] drop-shadow" />
                        </div>
                      </div>

                      {/* Right: Happy resident receiving the gift */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="relative">
                          {house.id >= 2 && house.id <= 5 && house.portraitUrl ? (
                            <img
                              src={house.portraitUrl}
                              alt={house.resident}
                              referrerPolicy="no-referrer"
                              className="anim-celebrate h-28 w-28 rounded-[28px] border-[6px] border-white object-cover shadow-[0_18px_36px_rgba(18,41,74,0.28)] ring-4 ring-[#F5B324] sm:h-36 sm:w-36"
                            />
                          ) : (
                            <img
                              src={HOUSE_LIT_CUTOUT}
                              alt={house.resident}
                              referrerPolicy="no-referrer"
                              className="anim-celebrate h-28 w-28 object-contain drop-shadow-2xl sm:h-36 sm:w-36"
                            />
                          )}
                          <Sparkles className="anim-star-twinkle absolute -right-3 -top-3 h-8 w-8 text-[#F5B324]" />
                          <img
                            src={STAR_CUTOUT}
                            alt=""
                            aria-hidden="true"
                            className="anim-float absolute -bottom-3 -left-3 h-10 w-10 object-contain drop-shadow-lg"
                          />
                        </div>
                        <span className="mt-2 rounded-full bg-[#34A853] px-4 py-0.5 font-display text-sm font-black text-white shadow">
                          {house.resident}
                        </span>
                      </div>
                    </div>

                    {/* Springy thank-you bubble popping in right after the gift lands */}
                    <div className="anim-thankyou-pop relative max-w-2xl rounded-[28px] bg-white px-6 py-4 shadow-[0_14px_34px_rgba(18,41,74,0.16)] ring-3 ring-[#34A853]">
                      <div className="text-xs font-black uppercase tracking-wide text-[#2E7D5B]">
                        {house.resident} благодарит тебя!
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-black leading-snug text-[#12294A] sm:text-3xl">
                        «{house.thankYou ?? house.successSpeech}»
                      </h2>
                    </div>

                    {/* Bonus teaser: Grandma's 4 gift card backgrounds waiting on the map! */}
                    {house.id === 4 && (
                      <div className="mt-2 flex flex-col items-center gap-2 rounded-3xl bg-[#FFF6DF] px-5 py-3.5 shadow-md ring-2 ring-[#F5B324]">
                        <div className="flex items-center gap-2 text-sm font-black text-[#8A5326]">
                          <Sparkles className="h-4 w-4 text-[#D9900B]" />
                          <span>Подарок на карте: 4 зимних фона — выберешь и скачаешь прямо сейчас!</span>
                        </div>
                        <div className="flex items-center justify-center gap-2.5">
                          {GRANDMA_BACKGROUNDS.map((bg) => (
                            <img
                              key={bg.id}
                              src={bg.url}
                              alt={bg.title}
                              className="h-16 w-12 rounded-xl border-2 border-white object-cover shadow-md sm:h-20 sm:w-14"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bonus teaser: Cat Meme Postcard unlocked along the road! */}
                    {(() => {
                      const unlockedMeme = ROAD_MEMES.find((m) => m.houseId === house.id);
                      if (!unlockedMeme) return null;
                      return (
                        <div className="mt-2 flex items-center gap-3.5 rounded-3xl bg-[#EAF4FF] px-4 py-3 text-left shadow-md ring-2 ring-[#2F80ED]">
                          <img
                            src={unlockedMeme.imageUrl}
                            alt={unlockedMeme.title}
                            referrerPolicy="no-referrer"
                            className="h-16 w-14 shrink-0 rounded-xl border-2 border-white object-cover shadow"
                          />
                          <div>
                            <div className="text-xs font-black text-[#2F80ED]">
                              Открытка-мем #{unlockedMeme.number} получена по дороге!
                            </div>
                            <div className="font-display text-base font-black text-[#12294A]">
                              «{unlockedMeme.title}» — сейчас откроем и красиво оформим!
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {lastReward && (
                  <div className="mt-5 flex flex-wrap justify-center gap-4 text-xl font-black">
                    <span className="inline-flex items-center gap-2 rounded-2xl bg-[#EAF7EE] px-6 py-3 ring-2 ring-[#34A853]">
                      <img src={house.giftImageUrl ?? GIFT_CUTOUT} alt="" className="h-8 w-8 object-contain" />
                      +{lastReward.cyberons} киберон{lastReward.cyberons > 1 ? 'а' : ''}
                    </span>
                    {lastReward.stars > 0 && (
                      <span className="inline-flex items-center gap-2 rounded-2xl bg-[#FFF6DF] px-6 py-3 text-[#8A5326] ring-2 ring-[#F5B324]">
                        <img src={STAR_CUTOUT} alt="" className="h-8 w-8 object-contain" />
                        +{lastReward.stars} зв.!
                      </span>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={onGoNext}
                  className="mt-7 inline-flex min-h-[62px] items-center gap-3 rounded-2xl bg-[#E23B3B] px-11 font-display text-2xl font-black text-white shadow-[0_6px_0_#9E2121] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                >
                  <span>
                    {house.id === 6
                      ? 'Открыть ваучер!'
                      : house.id === 4
                        ? 'Забрать 4 фона на карте!'
                        : house.id === 1
                          ? 'Поехали!'
                          : 'Поехали дальше!'}
                  </span>
                  <ArrowRight className="h-6 w-6" />
                </button>
              </div>
            </div>
          ) : mode === 'quiz' ? (
            <div className="flex flex-1 flex-col justify-between gap-5 rounded-[32px] bg-[#FFF9F2] p-6 shadow-2xl ring-4 ring-[#9CC8F5] sm:p-8">
              <div>
                <button
                  type="button"
                  onClick={onBackToTask}
                  className="mb-3 inline-flex items-center gap-1.5 text-sm font-black text-[#2F80ED] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Вернуться к картинкам
                </button>

                {/* House 2 click-target */}
                {house.quizType === 'click-target' && (
                  <div className="h-[340px] sm:h-[400px]">
                    <ThunkableVisual
                      id="S3"
                      interactiveTargets
                      foundTargets={foundTargets}
                      onTargetClick={onTargetClick}
                      highlight={false}
                    />
                  </div>
                )}

                {/* House 3 (Соня): Fun puzzle blocks mini-game */}
                {house.id === 3 && (
                  <BlocksPuzzleGame onComplete={onCompleteHouse} />
                )}

                {/* House 4 (Бабушка и внуки): Family wish-list mini-game specifically for Grandma */}
                {house.id === 4 && (
                  <WishListGame
                    loadedGreetings={state.loadedGreetings}
                    onToggleGreeting={onToggleGreeting}
                    onComplete={onCompleteHouse}
                  />
                )}

                {/* House 5 (Аня): Fun card & button decoration studio */}
                {house.id === 5 && (
                  <DecorateCardGame
                    paletteId={state.palette}
                    onSelectPalette={onSelectPalette}
                    onComplete={onCompleteHouse}
                  />
                )}

                {/* House 6 (Твой дом): Fun final smartphone tap game */}
                {house.id === 6 && (
                  <PhoneTestGame
                    paletteId={state.palette}
                    postcardTaps={state.postcardTaps}
                    onPostcardTap={onPostcardTap}
                    onComplete={onCompleteHouse}
                  />
                )}

                {/* Fallback for House 2 click-target or any other house */}
                {house.id !== 3 &&
                  house.id !== 4 &&
                  house.id !== 5 &&
                  house.id !== 6 && (
                    <>
                      {house.quizType === 'order' && house.orderBlocks && (
                        <div className="grid gap-3 sm:grid-cols-3">
                          {house.orderBlocks.map((b) => {
                            const orderIdx = orderSelection.indexOf(b.id);
                            return (
                              <button
                                key={b.id}
                                type="button"
                                onClick={() => onOrderBlockClick(b.id)}
                                disabled={orderIdx >= 0}
                                className="flex min-h-[100px] flex-col items-start justify-center rounded-2xl p-5 text-left shadow-md transition-transform hover:-translate-y-1 disabled:opacity-45 cursor-pointer"
                                style={{
                                  backgroundColor: b.color,
                                  color: b.id === 'when' ? '#12294A' : '#FFFFFF',
                                }}
                              >
                                <span className="font-mono text-lg font-black">
                                  {orderIdx >= 0 ? `${orderIdx + 1}. ` : ''}
                                  {b.label}
                                </span>
                                <span className="mt-1 text-sm font-bold opacity-90">{b.ruHint}</span>
                              </button>
                            );
                          })}
                          {orderSelection.length > 0 && (
                            <button
                              type="button"
                              onClick={onResetOrder}
                              className="inline-flex items-center gap-1.5 text-sm font-black text-[#2F80ED] cursor-pointer"
                            >
                              <RotateCcw className="h-4 w-4" />
                              Сбросить ({orderSelection.length}/3)
                            </button>
                          )}
                        </div>
                      )}

                      {house.mcOptions && (
                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                          {house.mcOptions.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onSubmitMc(opt.id)}
                              className="flex min-h-[116px] flex-col items-center justify-center rounded-3xl border-3 border-[#9CC8F5] bg-[#F2F8FF] p-5 text-center transition-all hover:-translate-y-1 hover:border-[#2F80ED] hover:bg-[#DCEEFF] cursor-pointer"
                            >
                              <span className="font-display text-xl font-black text-[#12294A]">
                                {opt.label}
                              </span>
                              {opt.sublabel && (
                                <span className="mt-1.5 text-sm font-semibold text-[#1B3A6B]">
                                  {opt.sublabel}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      )}

                      {feedbackMsg && (
                        <div className="mt-5 rounded-2xl bg-[#FFF3D6] px-5 py-3 text-base font-black text-[#8A5326] ring-2 ring-[#F5B324]">
                          {feedbackMsg} {wrongCount >= 2 ? 'Смотри подсказку мишки внизу!' : ''}
                        </div>
                      )}
                    </>
                  )}
              </div>
            </div>
          ) : isIntroVisible && house.introStory ? (
            /* HUGE CHARACTER INTRO SCREEN so kids clearly see who is asking for help! */
            <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[34px] border-[6px] border-[#CFE6FF] bg-gradient-to-b from-[#FFFDF9] via-[#F2F8FF] to-[#E2F0FF] p-6 shadow-[0_22px_56px_rgba(14,30,54,0.22)] sm:p-10">
              <div className="flex max-w-4xl flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
                {/* Large crisp framed portrait */}
                <div className="relative shrink-0">
                  <img
                    src={house.introStory.portraitUrl}
                    alt={house.resident}
                    referrerPolicy="no-referrer"
                    className={`h-60 w-60 rounded-[36px] border-[7px] border-white shadow-[0_22px_48px_rgba(18,41,74,0.26)] sm:h-72 sm:w-72 md:h-80 md:w-80 ${
                      house.id === 6 ? 'bg-[#FFFDF9] object-contain p-4' : 'object-cover'
                    }`}
                  />
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#12294A] px-5 py-1.5 font-display text-lg font-black text-[#FFF9F2] shadow-lg ring-3 ring-[#F5B324]">
                    {house.resident}
                  </span>
                </div>

                {/* Big friendly speech bubble + Давай помогу! button */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <div className="relative rounded-[30px] bg-white p-6 shadow-[0_16px_38px_rgba(18,41,74,0.14)] ring-3 ring-[#9CC8F5] sm:p-8">
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] px-3.5 py-1 text-xs font-black text-[#8A5326]">
                      <Sparkles className="h-4 w-4 text-[#F5B324]" />
                      <span>Новое желание</span>
                    </div>
                    <p className="font-display text-2xl font-black leading-snug text-[#12294A] sm:text-3xl">
                      «{house.introStory.greeting}»
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setShowIntro(false);
                    }}
                    className="mt-7 inline-flex min-h-[64px] items-center gap-3 rounded-2xl bg-[#E23B3B] px-10 font-display text-2xl font-black text-white shadow-[0_7px_0_#9E2121] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                  >
                    <span>{house.introStory.ctaLabel}</span>
                    <ArrowRight className="h-7 w-7" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* HUGE ONE-PICTURE-AT-A-TIME FESTIVE NEW YEAR DISPLAY WITH MAGIC LOUPE / DRAG DEMO */
            <div className="relative flex min-h-[360px] flex-1 flex-col overflow-visible rounded-[34px] border-[6px] border-[#CFE6FF] bg-gradient-to-b from-[#1B3A6B] via-[#264E8A] to-[#1B3A6B] p-2.5 shadow-[0_22px_56px_rgba(14,30,54,0.28)] sm:min-h-[440px] sm:p-3.5">
              {/* Festive top twinkle lights garland */}
              <div className="mb-2 flex items-center justify-between px-4" aria-hidden="true">
                <Snowflake className="h-4 w-4 text-[#CFE6FF]/80" />
                <div className="flex flex-1 items-center justify-evenly px-3">
                  {['#E23B3B', '#F5B324', '#34A853', '#2F80ED', '#F5B324', '#E23B3B', '#34A853', '#D64B8A'].map(
                    (c, i) => (
                      <span
                        key={i}
                        className="anim-bulb h-2.5 w-2.5 rounded-full ring-1 ring-[#FFF9F2]/75"
                        style={{
                          backgroundColor: c,
                          boxShadow: `0 0 8px ${c}`,
                          animationDelay: `${i * 0.25}s`,
                        }}
                      />
                    )
                  )}
                </div>
                <Snowflake className="h-4 w-4 text-[#CFE6FF]/80" />
              </div>

              {/* Clean bright inner display screen */}
              <div className="relative flex flex-1 items-center justify-center overflow-visible rounded-[24px] bg-[#FFFDF9] p-3 shadow-[inset_0_2px_12px_rgba(18,41,74,0.12)] sm:p-4">
                {activeRename ? (
                  <RenameDemo
                    url={activeRename.url}
                    objectName={activeRename.objectName}
                    caption={activeRename.caption}
                    selectBox={activeRename.selectBox}
                    inputBox={activeRename.inputBox}
                    reducedMotion={state.settings.motion}
                    onClickFullscreen={() =>
                      onZoomRealImage({
                        url: activeRename.url,
                        label: activeRename.shortTitle,
                        caption: activeRename.caption,
                      })
                    }
                  />
                ) : house.dragDemo ? (
                  <DragDropDemo
                    leftUrl={house.dragDemo.leftUrl}
                    rightUrl={house.dragDemo.rightUrl}
                    leftTitle={house.dragDemo.leftTitle}
                    rightTitle={house.dragDemo.rightTitle}
                    reducedMotion={state.settings.motion}
                    onZoomImage={onZoomRealImage}
                  />
                ) : hasRealShots && activeReal ? (
                  <MagicLoupe
                    src={activeReal.url}
                    alt={activeReal.caption}
                    onClickFullscreen={() => onZoomRealImage(activeReal)}
                  />
                ) : (
                  <div className="h-[360px] w-full max-w-4xl sm:h-[430px]">
                    <ThunkableVisual
                      id={activeShot}
                      highlight={!isResultSlide}
                      onZoom={onZoomScreenshot}
                      paletteId={state.palette}
                    />
                  </div>
                )}
              </div>

              {/* Subtle bottom snowflake corners */}
              <div className="mt-1.5 flex items-center justify-between px-4 text-[11px] font-bold text-[#CFE6FF]/80" aria-hidden="true">
                <span className="inline-flex items-center gap-1">
                  <Snowflake className="h-3.5 w-3.5" />
                  <span>Дисплей KIBERONE</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>
                    {house.dragDemo && stepIdx === 0
                      ? `Перетаскивание · Шаг 1 из ${totalSlides}`
                      : `Шаг ${stepIdx + 1} из ${totalSlides}`}
                  </span>
                  <Snowflake className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          )}

          {/* Friendly concept explanation note (Blocks vs Design, Lists, Random choice) */}
          {mode === 'task' && !isIntroVisible && activeReal?.infoNote && (
            <div className="flex items-start gap-3 rounded-2xl bg-[#FFF6DF] px-5 py-3.5 text-[#12294A] shadow-sm ring-2 ring-[#F5B324]">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D9900B]" />
              <p className="text-sm font-bold leading-snug sm:text-base">{activeReal.infoNote}</p>
            </div>
          )}

          {/* Downloadable festive Button backgrounds on Anya's button styling steps */}
          {mode === 'task' && !isIntroVisible && activeReal?.showButtonBackgrounds && (
            <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-md ring-2 ring-[#9CC8F5] sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-black text-[#12294A] sm:text-xl">
                  Фоны для кнопки «Button1» (можешь скачать или просто покрасить во вкладке Fill!)
                </h2>
                <span className="rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-black text-[#1B3A6B]">
                  Нажми «Скачать» → загрузи через Image → Upload files
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {BUTTON_BACKGROUNDS.map((bg) => (
                  <div
                    key={bg.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#F2F8FF] p-2.5 ring-1 ring-[#CFE6FF]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onZoomRealImage({
                          url: bg.url,
                          label: `Фон для кнопки: ${bg.title}`,
                          caption: 'Скачай картинку и загрузи в Button1 → Background → Image → Upload files!',
                        })
                      }
                      className="flex items-center gap-2.5 text-left cursor-pointer"
                    >
                      <img
                        src={bg.url}
                        alt={bg.title}
                        className="h-14 w-20 shrink-0 rounded-xl border-2 border-white object-cover shadow"
                      />
                      <span className="font-display text-sm font-black text-[#12294A]">
                        {bg.title}
                      </span>
                    </button>
                    <a
                      href={bg.url}
                      download={bg.filename}
                      onClick={() => soundEngine.playPop()}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#2F80ED] px-3.5 text-xs font-black text-white shadow-sm hover:bg-[#1E6ED9]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Скачать</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom greeting builder + ready-made templates — shown ONLY on text-entry steps! */}
          {mode === 'task' &&
            !isIntroVisible &&
            (hasRealShots ? Boolean(activeReal?.showGreetingBuilder) : Boolean(house.showGreetingBuilder)) && (
            <div className="rounded-3xl bg-[#FFFDF9] p-4 shadow-md ring-2 ring-[#9CC8F5] sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-black text-[#12294A] sm:text-xl">
                  Придумай своё поздравление или скопируй готовое!
                </h2>
                <span className="rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-black text-[#1B3A6B]">
                  Нажми «Скопировать» → правая кнопка мыши в блоке → «Вставить»
                </span>
              </div>

              <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={customGreeting}
                  onChange={(e) => setCustomGreeting(e.target.value)}
                  placeholder="Напиши своё новогоднее пожелание..."
                  className="min-h-[48px] flex-1 rounded-2xl border-2 border-[#9CC8F5] bg-white px-4 text-sm font-bold text-[#12294A] placeholder:text-[#6B86A8] focus:border-[#2F80ED] focus:outline-none sm:text-base"
                />
                <button
                  type="button"
                  disabled={!customGreeting.trim()}
                  onClick={() => handleCopyLocal(customGreeting.trim(), 'Своё поздравление')}
                  className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl px-5 font-display text-sm font-black transition-colors disabled:opacity-45 cursor-pointer sm:text-base ${
                    copiedText === customGreeting.trim() && customGreeting.trim().length > 0
                      ? 'bg-[#34A853] text-white'
                      : 'bg-[#F5B324] text-[#12294A] shadow-[0_4px_0_#B57D0C]'
                  }`}
                >
                  {copiedText === customGreeting.trim() && customGreeting.trim().length > 0 ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>
                    {copiedText === customGreeting.trim() && customGreeting.trim().length > 0
                      ? 'Скопировано!'
                      : 'Скопировать своё'}
                  </span>
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {(house.greetingTemplates ?? VERBATIM_GREETINGS).map((text, idx) => {
                  const isCopied = copiedText === text;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-[#F2F8FF] px-4 py-2.5 ring-1 ring-[#CFE6FF]"
                    >
                      <span className="text-sm font-bold leading-snug text-[#12294A]">{text}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyLocal(text, `Поздравление ${idx + 1}`)}
                        className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-black transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-[#34A853] text-white'
                            : 'bg-white text-[#1B3A6B] ring-1 ring-[#9CC8F5] hover:bg-[#DCEEFF]'
                        }`}
                      >
                        {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{isCopied ? 'Скопировано!' : 'Скопировать'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Copy chips bar (for steps without greeting builder or real screenshots) */}
          {mode === 'task' && !isIntroVisible && !hasRealShots && !house.showGreetingBuilder && house.copySnippets.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {house.copySnippets.map((snip) => {
                const isCopied = copiedText === snip.text;
                return (
                  <button
                    key={snip.label}
                    type="button"
                    onClick={() => handleCopyLocal(snip.text, snip.label)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-sm font-black shadow-sm cursor-pointer ${
                      isCopied
                        ? 'bg-[#34A853] text-white'
                        : 'bg-[#FFF9F2] text-[#12294A] ring-2 ring-[#9CC8F5] hover:bg-[#EAF4FF]'
                    }`}
                  >
                    {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{isCopied ? 'Скопировано!' : snip.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* BOTTOM MENTOR BAR: Bear Cutout + BIG Short Tip + Giant Navigation Buttons */}
          {mode !== 'delivery' && !isIntroVisible && (
            <div className="flex flex-col items-stretch justify-between gap-3 rounded-3xl bg-[#12294A] p-3.5 text-[#FFF9F2] shadow-xl lg:flex-row lg:items-center lg:px-5">
              {/* Bear Mentor */}
              <div className="flex items-center gap-3">
                <img
                  src={BEAR_CUTOUT}
                  alt="Мишка-наставник"
                  referrerPolicy="no-referrer"
                  className="bear-sticker h-16 w-auto shrink-0 object-contain sm:h-20"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#F5B324]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{hintText ? `Подсказка ${hintLevel}/3` : 'Мишка подсказывает:'}</span>
                  </div>
                  <p className="font-display text-base font-extrabold leading-snug text-[#FFF9F2] sm:text-xl">
                    {mode === 'quiz'
                      ? house.id === 3
                        ? 'Поиграем! Соедини блоки как конструктор и проверь кнопку на телефончике!'
                        : house.id === 4
                          ? 'Поиграем! Выбери 3 тёплых поздравления для бабушки и внуков — можно добавить и своё!'
                          : house.id === 5
                            ? 'Поиграем! Выбери краски открытки, фон для кнопки (цвет Fill или картинку Image) и наклейку!'
                            : house.id === 6
                              ? 'Нажми на кнопку на открытке 3 раза и проверь, как меняются поздравления!'
                              : hintText ?? house.bearSpeech
                      : hintText ??
                        activeRename?.caption ??
                        activeReal?.caption ??
                        (isResultSlide ? house.resultCaption : house.bearSpeech)}
                  </p>
                </div>
              </div>

              {/* Giant Simple Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-2.5">
                {mode === 'task' && stepIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#1B3A6B] px-5 font-display text-base font-black text-[#FFF9F2] ring-1 ring-[#9CC8F5]/40 cursor-pointer"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    <span>Назад</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onNeedHint}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#F5B324] px-5 font-display text-base font-black text-[#12294A] shadow-[0_4px_0_#B57D0C] cursor-pointer"
                >
                  <HelpCircle className="h-5 w-5" />
                  <span>Помощь</span>
                </button>

                {mode === 'task' && !isLastSlide ? (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.min(totalSlides - 1, i + 1))}
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#2F80ED] px-7 font-display text-lg font-black text-white shadow-[0_4px_0_#1A56B0] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Дальше</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                ) : mode === 'task' ? (
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#34A853] px-8 font-display text-lg font-black text-white shadow-[0_4px_0_#1E7535] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Check className="h-6 w-6" />
                    <span>Я сделал(а)!</span>
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
