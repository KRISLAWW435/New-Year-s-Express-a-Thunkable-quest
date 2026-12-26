import React, { useState } from 'react';
import { Check, Download, Gift, Shuffle, Sparkles, X, ZoomIn } from 'lucide-react';
import { soundEngine } from '../audio';
import { getGrandmaBackgroundsForState, GRANDMA_BACKGROUNDS } from '../data';
import type { QuestState } from '../types';

interface BackgroundGiftsModalProps {
  state: QuestState;
  onShuffleBackgrounds: () => void;
  onClose: () => void;
}

export const BackgroundGiftsModal: React.FC<BackgroundGiftsModalProps> = ({
  state,
  onShuffleBackgrounds,
  onClose,
}) => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [previewBg, setPreviewBg] = useState<(typeof GRANDMA_BACKGROUNDS)[number] | null>(null);

  const randomBgs = getGrandmaBackgroundsForState(state);
  const displayedBgs = showAll ? GRANDMA_BACKGROUNDS : randomBgs;

  const handleDownloadClick = (id: string) => {
    soundEngine.playTwinkle();
    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId((prev) => (prev === id ? null : prev)), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#0E1E36]/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Подарок от бабушки: случайные фоны для открытки"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border-[5px] border-[#F5B324] bg-gradient-to-b from-[#FFFDF9] via-[#F2F8FF] to-[#E2F0FF] p-5 text-[#12294A] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="./assets/images/gift_green_cutout.png"
              alt=""
              className="h-14 w-14 shrink-0 object-contain drop-shadow-md sm:h-16 sm:w-16"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] px-3 py-0.5 text-xs font-black text-[#8A5326]">
                <Gift className="h-3.5 w-3.5 text-[#D9900B]" />
                <span>Подарок от бабушки и внуков — с местом под текст в центре!</span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-black leading-tight text-[#12294A] sm:text-3xl">
                Твои случайные фоны для открытки!
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setShowAll(false);
                onShuffleBackgrounds();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-[#F5B324] px-4 font-display text-xs font-black text-[#12294A] shadow-[0_3px_0_#B57D0C] hover:bg-[#ffc13b] cursor-pointer sm:text-sm"
            >
              <Shuffle className="h-4 w-4" />
              <span>Перемешать фоны</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setShowAll((v) => !v);
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-white px-3.5 font-display text-xs font-black text-[#1B3A6B] ring-2 ring-[#9CC8F5] hover:bg-[#EAF4FF] cursor-pointer sm:text-sm"
            >
              <span>{showAll ? 'Мои 4 случайных' : `Все (${GRANDMA_BACKGROUNDS.length})`}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть подарок"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#12294A] transition-colors hover:bg-[#E23B3B] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Downloadable Wallpaper Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {displayedBgs.map((bg) => {
            const isDone = downloadedId === bg.id;
            return (
              <div
                key={bg.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-white p-2.5 shadow-lg ring-2 ring-[#CFE6FF] transition-transform hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    setPreviewBg(bg);
                  }}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#EAF4FF] cursor-pointer"
                  aria-label={`Увеличить фон: ${bg.title}`}
                >
                  <img
                    src={bg.url}
                    alt={bg.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#12294A]/70 text-white opacity-90 shadow backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>

                <div className="mt-3 px-1 pb-1 flex flex-1 flex-col justify-between gap-2.5">
                  <div className="font-display text-base font-black leading-snug text-[#12294A]">
                    {bg.title}
                  </div>
                  <a
                    href={bg.url}
                    download={bg.filename}
                    onClick={() => handleDownloadClick(bg.id)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 font-display text-sm font-black transition-colors ${
                      isDone
                        ? 'bg-[#34A853] text-white'
                        : 'bg-[#2F80ED] text-white shadow-[0_4px_0_#1A56B0] hover:bg-[#1E6ED9]'
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                    <span>{isDone ? 'Скачано!' : 'Скачать фон'}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful kid-friendly tip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FFF6DF] px-5 py-3.5 ring-2 ring-[#F5B324]">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D9900B]" />
            <p className="text-sm font-bold leading-snug text-[#12294A]">
              Потом в Thunkable выбери <strong>Screen1 → Background → Image → Upload files</strong> и загрузи любимый фон — середина свободна прямо для поздравления!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-2xl bg-[#34A853] px-6 font-display text-base font-black text-white shadow-[0_4px_0_#1E7535] cursor-pointer"
          >
            <span>Спасибо, на карту!</span>
          </button>
        </div>
      </div>

      {/* Fullscreen wallpaper preview */}
      {previewBg && (
        <div
          className="fixed inset-0 z-[65] flex items-center justify-center bg-[#0E1E36]/90 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setPreviewBg(null);
          }}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-md flex-col items-center gap-3 rounded-3xl bg-[#FFFDF9] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewBg.url}
              alt={previewBg.title}
              className="max-h-[68vh] w-full rounded-2xl object-contain"
            />
            <div className="flex w-full items-center justify-between gap-3">
              <span className="font-display text-lg font-black text-[#12294A]">
                {previewBg.title}
              </span>
              <a
                href={previewBg.url}
                download={previewBg.filename}
                onClick={() => handleDownloadClick(previewBg.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#2F80ED] px-5 font-display text-sm font-black text-white"
              >
                <Download className="h-4 w-4" />
                <span>Скачать</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
