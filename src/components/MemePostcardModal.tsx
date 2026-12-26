import React, { useEffect, useState } from 'react';
import { Check, Download, Lock, Palette, Sparkles, Star, X } from 'lucide-react';
import { soundEngine } from '../audio';
import {
  getMemeForHouse,
  HOUSES,
  MEME_FRAMES,
  MEME_STATION_HOUSE_IDS,
  MEME_STICKERS,
  ROAD_MEMES,
} from '../data';
import type { MemeStyleConfig, QuestState } from '../types';

interface MemePostcardModalProps {
  initialMemeId: string;
  state: QuestState;
  onSaveStyle: (memeId: string, style: MemeStyleConfig) => void;
  onClose: () => void;
}

export const MemePostcardModal: React.FC<MemePostcardModalProps> = ({
  initialMemeId,
  state,
  onSaveStyle,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState(initialMemeId);
  const [downloaded, setDownloaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Build the 4 station slots using THIS child's randomized meme assignment per station!
  const stationSlots = MEME_STATION_HOUSE_IDS.map((houseId, idx) => {
    const meme = getMemeForHouse(state, houseId) ?? ROAD_MEMES[idx];
    const isUnlocked = Boolean(state.houses.find((h) => h.id === houseId)?.passed);
    const houseName = HOUSES.find((h) => h.id === houseId)?.resident ?? '';
    return {
      stationIndex: idx + 1,
      houseId,
      houseName,
      meme,
      isUnlocked,
    };
  });

  const activeSlot =
    stationSlots.find((s) => s.meme.id === selectedId) ??
    stationSlots.find((s) => s.isUnlocked) ??
    stationSlots[0];

  const meme = ROAD_MEMES.find((m) => m.id === selectedId) ?? activeSlot.meme;
  const houseName = activeSlot.houseName;

  const defaultNote = state.childName.trim()
    ? `С Новым годом! От ${state.childName.trim()} 🎄`
    : 'С Новым годом и классного кода! 🎄';

  const savedStyle = state.memeStyles?.[meme.id];
  const currentStyle: MemeStyleConfig = {
    frameId: savedStyle?.frameId ?? MEME_FRAMES[activeSlot.stationIndex % MEME_FRAMES.length].id,
    stickerId: savedStyle?.stickerId ?? MEME_STICKERS[activeSlot.stationIndex % MEME_STICKERS.length].id,
    note: savedStyle?.note ?? defaultNote,
  };

  const frame = MEME_FRAMES.find((f) => f.id === currentStyle.frameId) ?? MEME_FRAMES[0];
  const sticker = MEME_STICKERS.find((s) => s.id === currentStyle.stickerId) ?? MEME_STICKERS[0];

  useEffect(() => {
    setImgError(false);
    setDownloaded(false);
  }, [selectedId]);

  const updateStyle = (patch: Partial<MemeStyleConfig>) => {
    soundEngine.playPop();
    onSaveStyle(meme.id, { ...currentStyle, ...patch });
  };

  const handleDownloadDecorated = async () => {
    soundEngine.playTwinkle();
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = meme.imageUrl;
      });

      const imgW = img.naturalWidth || 800;
      const imgH = img.naturalHeight || 900;
      const pad = Math.round(imgW * 0.085);
      const headerH = Math.round(imgW * 0.14);
      const footerH = Math.round(imgW * 0.17);
      const canvasW = imgW + pad * 2;
      const canvasH = imgH + pad + headerH + footerH;

      const canvas = document.createElement('canvas');
      canvas.width = canvasW;
      canvas.height = canvasH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Card background
      ctx.fillStyle = frame.canvasBg;
      ctx.fillRect(0, 0, canvasW, canvasH);

      // Outer festive border only
      const bw = Math.max(12, Math.round(imgW * 0.02));
      ctx.strokeStyle = frame.canvasBorder;
      ctx.lineWidth = bw;
      ctx.strokeRect(bw / 2, bw / 2, canvasW - bw, canvasH - bw);

      // Top postcard header
      ctx.fillStyle = frame.textColor;
      ctx.font = `900 ${Math.round(imgW * 0.044)}px Nunito, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Открытка #${activeSlot.stationIndex} · ${meme.title}`, pad, headerH * 0.56);

      // Top right stamp emoji
      ctx.font = `${Math.round(imgW * 0.068)}px sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillText(sticker.emoji, canvasW - pad, headerH * 0.56);

      // Meme image
      ctx.drawImage(img, pad, headerH, imgW, imgH);

      // Footer corner stickers + child signature note
      const footerCenterY = headerH + imgH + footerH * 0.5;
      ctx.font = `${Math.round(imgW * 0.062)}px sans-serif`;
      ctx.textAlign = 'left';
      ctx.fillText(sticker.emoji, pad, footerCenterY);
      ctx.textAlign = 'right';
      ctx.fillText(sticker.emoji, canvasW - pad, footerCenterY);

      ctx.fillStyle = frame.textColor;
      ctx.font = `800 ${Math.round(imgW * 0.04)}px Nunito, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(
        (currentStyle.note.trim() || defaultNote).slice(0, 48),
        canvasW / 2,
        footerCenterY
      );

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = meme.filename.replace(/\.jpg$/, '-otkrytka.png');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      const a = document.createElement('a');
      a.href = meme.imageUrl;
      a.download = meme.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[58] flex items-center justify-center bg-[#0E1E36]/82 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Открытка-мем: ${meme.title}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border-[5px] border-[#9CC8F5] bg-gradient-to-b from-[#FFFDF9] via-[#F2F8FF] to-[#E2F0FF] p-4 text-[#12294A] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#1B3A6B]">
              <span>Секретная открытка {activeSlot.stationIndex} из {stationSlots.length}</span>
              <span aria-hidden="true">·</span>
              <span>Станция: {houseName}</span>
            </div>
            <h2 className="mt-0.5 font-display text-2xl font-black leading-tight text-[#12294A] sm:text-3xl">
              {meme.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#1B3A6B] sm:text-base">
              {meme.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть открытку"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#12294A] transition-colors hover:bg-[#E23B3B] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Album switcher across THIS child's 4 randomized station envelopes */}
        <div
          className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl bg-[#EAF4FF] p-1.5"
          role="tablist"
          aria-label="Коллекция открыток-мемов"
        >
          {stationSlots.map((slot) => {
            const isActive = slot.meme.id === meme.id;
            return (
              <button
                key={slot.houseId}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={!slot.isUnlocked}
                onClick={() => {
                  soundEngine.playCopy();
                  setSelectedId(slot.meme.id);
                }}
                className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-3 py-1.5 font-display text-xs font-black whitespace-nowrap transition-colors sm:text-sm ${
                  !slot.isUnlocked
                    ? 'cursor-not-allowed text-[#6B86A8] opacity-65'
                    : isActive
                      ? 'bg-[#12294A] text-[#FFF9F2] shadow cursor-pointer'
                      : 'text-[#12294A] hover:bg-white/80 cursor-pointer'
                }`}
                title={
                  slot.isUnlocked
                    ? slot.meme.title
                    : `Откроется после задания «${slot.houseName}»`
                }
              >
                {slot.isUnlocked ? (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5B324]" />
                ) : (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>Конверт #{slot.stationIndex}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Studio: Richly Decorated Festive Postcard Preview + Controls */}
        <div className="grid items-start gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Styled Holiday Meme Postcard */}
          <div className="flex justify-center">
            <div
              className="relative w-full max-w-[440px] rounded-[28px] p-4 shadow-[0_24px_54px_rgba(18,41,74,0.28)] transition-all duration-200 sm:p-5"
              style={{
                background: frame.outerBg,
                border: `5px solid ${frame.borderColor}`,
              }}
            >

              {/* Corner golden sparkles */}
              <Star
                aria-hidden="true"
                className="absolute -left-2.5 -top-2.5 h-7 w-7 fill-[#F5B324] text-[#FFF9F2] drop-shadow-md"
              />
              <Star
                aria-hidden="true"
                className="absolute -bottom-2.5 -right-2.5 h-7 w-7 fill-[#F5B324] text-[#FFF9F2] drop-shadow-md"
              />

              {/* Festive top postcard header & wax stamp */}
              <div className="relative z-10 mb-3 flex items-center justify-between gap-2 px-1">
                <div className="min-w-0">
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-black shadow-sm"
                    style={{
                      backgroundColor: frame.accentBg,
                      color: frame.accentText,
                    }}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Новогодний экспресс · 2026</span>
                  </div>
                  <div
                    className="mt-1 truncate font-display text-base font-black sm:text-lg"
                    style={{ color: frame.textColor }}
                  >
                    {meme.title}
                  </div>
                </div>
                <div
                  className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 border-white/80 text-2xl shadow-lg rotate-6"
                  style={{
                    backgroundColor: frame.accentBg,
                    color: frame.accentText,
                  }}
                  aria-hidden="true"
                >
                  {sticker.emoji}
                </div>
              </div>

              {/* Full uncropped meme image — zero inner border or clipping */}
              <div className="relative z-10 flex justify-center">
                {imgError ? (
                  <div className="flex aspect-[4/4] w-full flex-col items-center justify-center gap-2 bg-[#12294A] p-6 text-center text-[#FFF9F2]">
                    <span className="text-4xl">{sticker.emoji}</span>
                    <span className="font-display text-lg font-black">{meme.title}</span>
                    <span className="text-xs opacity-80">{meme.subtitle}</span>
                  </div>
                ) : (
                  <img
                    src={meme.imageUrl}
                    alt={meme.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="mx-auto block max-h-[52vh] w-auto max-w-full object-contain shadow-md"
                  />
                )}
              </div>

              {/* Bottom personal postcard signature ribbon with corner stickers */}
              <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 rounded-2xl bg-white/22 px-3 py-2 backdrop-blur-xs">
                <span className="text-xl select-none" aria-hidden="true">
                  {sticker.emoji}
                </span>
                <p
                  className="min-w-0 flex-1 truncate text-center font-display text-sm font-black sm:text-base"
                  style={{ color: frame.textColor }}
                >
                  {currentStyle.note.trim() || defaultNote}
                </p>
                <span className="text-xl select-none" aria-hidden="true">
                  {sticker.emoji}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Kid-friendly Postcard Decorator Controls */}
          <div className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-md ring-2 ring-[#CFE6FF]">
            <div>
              <div className="mb-2.5 flex items-center gap-2 font-display text-base font-black text-[#12294A]">
                <Palette className="h-4.5 w-4.5 text-[#E23B3B]" />
                <span>1. Выбери красивую рамку для открытки</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {MEME_FRAMES.map((f) => {
                  const active = f.id === frame.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => updateStyle({ frameId: f.id })}
                      className={`flex min-h-[48px] items-center gap-2.5 rounded-2xl px-3.5 py-2 text-left text-xs font-black transition-transform hover:-translate-y-0.5 cursor-pointer sm:text-sm ${
                        active
                          ? 'bg-[#12294A] text-[#FFF9F2] ring-2 ring-[#F5B324] shadow-md'
                          : 'bg-[#F2F8FF] text-[#12294A] ring-1 ring-[#CFE6FF] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      <span
                        className="h-5 w-5 shrink-0 rounded-full border-2 border-white shadow"
                        style={{ backgroundColor: f.borderColor }}
                      />
                      <span className="truncate">{f.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2.5 font-display text-base font-black text-[#12294A]">
                2. Выбери праздничную наклейку
              </div>
              <div className="grid grid-cols-3 gap-2">
                {MEME_STICKERS.map((s) => {
                  const active = s.id === sticker.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => updateStyle({ stickerId: s.id })}
                      className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl px-2.5 text-xs font-black transition-transform hover:-translate-y-0.5 cursor-pointer sm:text-sm ${
                        active
                          ? 'bg-[#FFF3D6] text-[#8A5326] ring-2 ring-[#F5B324] shadow-sm'
                          : 'bg-[#F2F8FF] text-[#12294A] ring-1 ring-[#CFE6FF] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      <span className="text-lg leading-none">{s.emoji}</span>
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block">
                <span className="mb-1.5 block font-display text-base font-black text-[#12294A]">
                  3. Подпиши свою открытку-мем
                </span>
                <input
                  type="text"
                  maxLength={48}
                  value={currentStyle.note}
                  onChange={(e) => onSaveStyle(meme.id, { ...currentStyle, note: e.target.value })}
                  placeholder={defaultNote}
                  className="min-h-[46px] w-full rounded-2xl border-2 border-[#9CC8F5] bg-[#FFFDF9] px-3.5 text-sm font-bold text-[#12294A] placeholder:text-[#6B86A8] focus:border-[#2F80ED] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
              <button
                type="button"
                onClick={handleDownloadDecorated}
                className={`inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-2xl px-5 font-display text-sm font-black transition-colors cursor-pointer sm:text-base ${
                  downloaded
                    ? 'bg-[#34A853] text-white'
                    : 'bg-[#2F80ED] text-white shadow-[0_4px_0_#1A56B0] hover:bg-[#1E6ED9]'
                }`}
              >
                {downloaded ? <Check className="h-4.5 w-4.5" /> : <Download className="h-4.5 w-4.5" />}
                <span>{downloaded ? 'Открытка сохранена!' : 'Скачать открытку'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[50px] items-center justify-center rounded-2xl bg-[#34A853] px-6 font-display text-sm font-black text-white shadow-[0_4px_0_#1E7535] transition-transform hover:-translate-y-0.5 cursor-pointer sm:text-base"
              >
                <span>На карту!</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
