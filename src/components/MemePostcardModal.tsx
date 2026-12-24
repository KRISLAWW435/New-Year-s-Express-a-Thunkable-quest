import React, { useEffect, useState } from 'react';
import { Check, Download, Lock, Palette, Sparkles, X } from 'lucide-react';
import { soundEngine } from '../audio';
import { HOUSES, MEME_FRAMES, MEME_STICKERS, ROAD_MEMES } from '../data';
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

  const unlockedMemeIds = new Set(
    ROAD_MEMES.filter((m) => state.houses.find((h) => h.id === m.houseId)?.passed).map((m) => m.id)
  );

  const meme = ROAD_MEMES.find((m) => m.id === selectedId) ?? ROAD_MEMES[0];
  const houseName = HOUSES.find((h) => h.id === meme.houseId)?.resident ?? '';

  const defaultNote = state.childName.trim()
    ? `С Новым годом! От ${state.childName.trim()} 🎄`
    : 'С Новым годом и классного кода! 🎄';

  const savedStyle = state.memeStyles?.[meme.id];
  const currentStyle: MemeStyleConfig = {
    frameId: savedStyle?.frameId ?? MEME_FRAMES[meme.number % MEME_FRAMES.length].id,
    stickerId: savedStyle?.stickerId ?? MEME_STICKERS[meme.number % MEME_STICKERS.length].id,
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
      const imgH = img.naturalHeight || 1000;
      const pad = Math.round(imgW * 0.08);
      const headerH = Math.round(imgW * 0.13);
      const footerH = Math.round(imgW * 0.16);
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

      // Outer festive border
      const bw = Math.max(10, Math.round(imgW * 0.018));
      ctx.strokeStyle = frame.canvasBorder;
      ctx.lineWidth = bw;
      ctx.strokeRect(bw / 2, bw / 2, canvasW - bw, canvasH - bw);

      // Inner accent dashed trim
      ctx.save();
      ctx.strokeStyle = frame.canvasStripe;
      ctx.lineWidth = Math.max(3, Math.round(bw * 0.35));
      ctx.setLineDash([16, 12]);
      ctx.strokeRect(bw * 1.8, bw * 1.8, canvasW - bw * 3.6, canvasH - bw * 3.6);
      ctx.restore();

      // Top postcard header
      ctx.fillStyle = frame.textColor;
      ctx.font = `900 ${Math.round(imgW * 0.045)}px Nunito, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Открытка-мем #${meme.number} · ${meme.title}`, pad, headerH * 0.56);

      // Top right stamp emoji
      ctx.font = `${Math.round(imgW * 0.065)}px sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillText(sticker.emoji, canvasW - pad, headerH * 0.56);

      // Meme image centered cleanly without covering meme text
      ctx.drawImage(img, pad, headerH, imgW, imgH);

      // Footer corner stickers + child signature note
      const footerCenterY = headerH + imgH + footerH * 0.5;
      ctx.font = `${Math.round(imgW * 0.06)}px sans-serif`;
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
        {/* Top bar: unboxed metadata + close */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#1B3A6B]">
              <span>Открытка-мем {meme.number} из {ROAD_MEMES.length}</span>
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

        {/* Album switcher across all 4 road memes */}
        <div
          className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl bg-[#EAF4FF] p-1.5"
          role="tablist"
          aria-label="Коллекция открыток-мемов"
        >
          {ROAD_MEMES.map((m) => {
            const isUnlocked = unlockedMemeIds.has(m.id);
            const isActive = m.id === meme.id;
            const mHouse = HOUSES.find((h) => h.id === m.houseId)?.resident ?? '';
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={!isUnlocked}
                onClick={() => {
                  soundEngine.playCopy();
                  setSelectedId(m.id);
                }}
                className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-3 py-1.5 font-display text-xs font-black whitespace-nowrap transition-colors sm:text-sm ${
                  !isUnlocked
                    ? 'cursor-not-allowed text-[#6B86A8] opacity-65'
                    : isActive
                      ? 'bg-[#12294A] text-[#FFF9F2] shadow cursor-pointer'
                      : 'text-[#12294A] hover:bg-white/80 cursor-pointer'
                }`}
                title={
                  isUnlocked
                    ? m.title
                    : `Откроется после задания «${mHouse}»`
                }
              >
                {isUnlocked ? (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5B324]" />
                ) : (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>Мем #{m.number}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Studio: Decorated Postcard Preview + Decoration Controls */}
        <div className="grid items-start gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Styled Holiday Meme Postcard */}
          <div className="flex justify-center">
            <div
              className="relative w-full max-w-[440px] rounded-[28px] p-4 shadow-[0_20px_48px_rgba(18,41,74,0.22)] transition-all duration-200 sm:p-5"
              style={{
                background: frame.outerBg,
                border: `5px solid ${frame.borderColor}`,
              }}
            >
              {/* Festive top postcard header & stamp */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div
                    className="truncate font-display text-sm font-black sm:text-base"
                    style={{ color: frame.textColor }}
                  >
                    Открытка-мем #{meme.number}
                  </div>
                  <div
                    className="text-[11px] font-bold opacity-80"
                    style={{ color: frame.textColor }}
                  >
                    Новогодний экспресс · 2026
                  </div>
                </div>
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-md"
                  style={{
                    backgroundColor: frame.accentBg,
                    color: frame.accentText,
                  }}
                  aria-hidden="true"
                >
                  {sticker.emoji}
                </div>
              </div>

              {/* Crisp unobstructed meme image */}
              <div className="overflow-hidden rounded-2xl border-2 border-white/80 bg-[#12294A] shadow-md">
                {imgError ? (
                  <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 p-6 text-center text-[#FFF9F2]">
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
                    className="block max-h-[50vh] w-full object-contain"
                  />
                )}
              </div>

              {/* Bottom personal postcard signature strip with corner stickers */}
              <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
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
