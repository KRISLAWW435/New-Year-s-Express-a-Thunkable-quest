import React, { useEffect, useMemo, useState } from 'react';
import { Check, Download, Maximize2, Shuffle, X } from 'lucide-react';
import { soundEngine } from '../audio';
import {
  CARD_PALETTES,
  GRANDMA_BACKGROUNDS,
  LABEL_TEXT,
  MEME_STICKERS,
  VERBATIM_GREETINGS,
} from '../data';
import type { QuestState } from '../types';

interface FinalPostcardStudioProps {
  state: QuestState;
  onPostcardTap: () => string;
}

type BackgroundChoice =
  | { kind: 'palette'; id: string; title: string; bgGradient: string; textColor: string; cardBg: string; accent: string; buttonBg: string; buttonText: string }
  | { kind: 'photo'; id: string; title: string; url: string };

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const FinalPostcardStudio: React.FC<FinalPostcardStudioProps> = ({
  state,
  onPostcardTap,
}) => {
  const bgChoices = useMemo<BackgroundChoice[]>(() => {
    const photos: BackgroundChoice[] = GRANDMA_BACKGROUNDS.map((b) => ({
      kind: 'photo',
      id: b.id,
      title: b.title,
      url: b.url,
    }));
    const palettes: BackgroundChoice[] = CARD_PALETTES.map((p) => ({
      kind: 'palette',
      id: p.id,
      title: p.name,
      bgGradient: p.bgGradient,
      textColor: p.labelText,
      cardBg: p.cardBg,
      accent: p.accent,
      buttonBg: p.buttonBg,
      buttonText: p.buttonText,
    }));
    return [...photos, ...palettes];
  }, []);

  const initialBgId = state.palette || bgChoices[0].id;
  const greetingPool = state.loadedGreetings.length >= 2 ? state.loadedGreetings : VERBATIM_GREETINGS;

  const [selectedBgId, setSelectedBgId] = useState<string>(
    bgChoices.some((b) => b.id === initialBgId) ? initialBgId : bgChoices[0].id
  );
  const [selectedStickerId, setSelectedStickerId] = useState<string>(MEME_STICKERS[0].id);
  const [greetingText, setGreetingText] = useState<string>(greetingPool[0] ?? LABEL_TEXT);
  const [senderName, setSenderName] = useState<string>(state.childName.trim());
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreenOpen]);

  const selectedBg = bgChoices.find((b) => b.id === selectedBgId) ?? bgChoices[0];
  const selectedSticker =
    MEME_STICKERS.find((s) => s.id === selectedStickerId) ?? MEME_STICKERS[0];

  const handleRandomWish = () => {
    const next = onPostcardTap();
    setGreetingText(next);
  };

  const handleDownloadPng = async () => {
    soundEngine.playTwinkle();
    const W = 1080;
    const H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Background
    if (selectedBg.kind === 'photo') {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('bg load failed'));
          img.src = selectedBg.url;
        });
        // Cover crop
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = W / H;
        let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
        if (ir > cr) {
          sw = img.naturalHeight * cr;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / cr;
          sy = (img.naturalHeight - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
      } catch {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#12294A');
        grad.addColorStop(1, '#244F7A');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }
      // Subtle readability tint
      const overlay = ctx.createLinearGradient(0, 0, 0, H);
      overlay.addColorStop(0, 'rgba(14, 30, 54, 0.28)');
      overlay.addColorStop(0.5, 'rgba(14, 30, 54, 0.14)');
      overlay.addColorStop(1, 'rgba(14, 30, 54, 0.42)');
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, W, H);
    } else {
      const pal = CARD_PALETTES.find((p) => p.id === selectedBg.id) ?? CARD_PALETTES[0];
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      if (pal.id === 'ice-aurora') {
        grad.addColorStop(0, '#12294A');
        grad.addColorStop(0.6, '#1B3A6B');
        grad.addColorStop(1, '#244F7A');
      } else if (pal.id === 'berry-snow') {
        grad.addColorStop(0, '#FCEAF2');
        grad.addColorStop(0.55, '#FFF9F2');
        grad.addColorStop(1, '#DCEEFF');
      } else {
        grad.addColorStop(0, '#E8F3EE');
        grad.addColorStop(0.55, '#FFF9F2');
        grad.addColorStop(1, '#D9ECDF');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Outer festive border
    ctx.strokeStyle = '#FFF9F2';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // 3. Center frosted postcard card
    const cardX = 96;
    const cardY = 260;
    const cardW = W - 192;
    const cardH = 880;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 249, 242, 0.94)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 48);
    ctx.fill();
    ctx.strokeStyle = '#F5B324';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();

    // 4. Sticker
    ctx.font = '128px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedSticker.emoji, W / 2, cardY + 135);

    // 5. Title
    ctx.fillStyle = '#E23B3B';
    ctx.font = '900 72px Nunito, sans-serif';
    ctx.fillText('С Новым годом!', W / 2, cardY + 290);

    // 6. Greeting text wrapped
    ctx.fillStyle = '#12294A';
    ctx.font = '800 46px Nunito, sans-serif';
    const lines = wrapCanvasText(ctx, greetingText || LABEL_TEXT, cardW - 120);
    const lineH = 64;
    const startY = cardY + 465 - ((lines.length - 1) * lineH) / 2;
    lines.slice(0, 5).forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, startY + idx * lineH);
    });

    // 7. Divider
    ctx.strokeStyle = '#CFE6FF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cardX + 180, cardY + 700);
    ctx.lineTo(cardX + cardW - 180, cardY + 700);
    ctx.stroke();

    // 8. Signature
    const signText = senderName.trim()
      ? `От: ${senderName.trim()}`
      : 'Создано в Новогоднем экспрессе';
    ctx.fillStyle = '#1B3A6B';
    ctx.font = '800 38px Nunito, sans-serif';
    ctx.fillText(signText, W / 2, cardY + 775);

    // 9. Footer stamp
    ctx.fillStyle = 'rgba(255, 249, 242, 0.9)';
    ctx.font = '700 28px Rubik, sans-serif';
    ctx.fillText('Моя первая открытка · KIBERONE', W / 2, H - 90);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'novogodnyaya-otkrytka.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  const renderCardPreview = (large = false) => (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[28px] p-5 text-center shadow-2xl ring-4 ring-white/90 ${
        large ? 'aspect-[3/4] max-h-[82vh] max-w-[540px] sm:p-8' : 'aspect-[3/4] max-w-[360px] mx-auto'
      }`}
      style={
        selectedBg.kind === 'palette'
          ? { background: selectedBg.bgGradient }
          : { backgroundColor: '#12294A' }
      }
    >
      {selectedBg.kind === 'photo' && (
        <>
          <img
            src={selectedBg.url}
            alt={selectedBg.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,30,54,0.28) 0%, rgba(14,30,54,0.12) 50%, rgba(14,30,54,0.45) 100%)',
            }}
          />
        </>
      )}

      <div className="relative z-10 flex w-full flex-col items-center rounded-[24px] bg-[#FFF9F2]/95 px-5 py-6 text-[#12294A] shadow-xl ring-2 ring-[#F5B324] sm:px-6 sm:py-8">
        <span className={large ? 'text-6xl' : 'text-5xl'} aria-hidden="true">
          {selectedSticker.emoji}
        </span>
        <h3
          className={`mt-3 font-display font-black leading-tight text-[#E23B3B] ${
            large ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          С Новым годом!
        </h3>
        <p
          className={`mt-3 font-display font-extrabold leading-snug text-[#12294A] ${
            large ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
          }`}
        >
          {greetingText.trim() || LABEL_TEXT}
        </p>
        <div className="mt-5 w-24 border-t-2 border-[#CFE6FF]" aria-hidden="true" />
        <p className={`mt-3 font-bold text-[#1B3A6B] ${large ? 'text-base' : 'text-xs sm:text-sm'}`}>
          {senderName.trim() ? `От: ${senderName.trim()}` : 'Моя первая открытка'}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-5 rounded-3xl bg-[#FFF9F2]/96 p-5 text-[#12294A] shadow-2xl ring-2 ring-[#CFE6FF] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-black text-[#12294A]">
              Собери и скачай свою открытку
            </h3>
            <p className="text-xs font-medium text-[#1B3A6B] sm:text-sm">
              Выбери фон, стикер и подпись — открытку можно сохранить или показать во весь экран!
            </p>
          </div>
          <button
            type="button"
            onClick={handleRandomWish}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#EAF4FF] px-3.5 text-xs font-black text-[#1B3A6B] hover:bg-[#DCEEFF] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-4 w-4 text-[#2F80ED]" />
            <span>Другое пожелание</span>
          </button>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-[0.95fr_1.05fr]">
          {/* Live Card Preview */}
          <div>{renderCardPreview(false)}</div>

          {/* Controls */}
          <div className="flex flex-col gap-4">
            {/* Background choice */}
            <div>
              <div className="mb-1.5 text-xs font-bold text-[#1B3A6B]">Фон открытки</div>
              <div className="grid grid-cols-4 gap-2">
                {bgChoices.map((bg) => {
                  const active = bg.id === selectedBgId;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playPop();
                        setSelectedBgId(bg.id);
                      }}
                      title={bg.title}
                      aria-label={bg.title}
                      className={`relative h-12 overflow-hidden rounded-xl transition-transform cursor-pointer ${
                        active ? 'ring-3 ring-[#E23B3B] scale-105' : 'ring-1 ring-[#9CC8F5] hover:scale-102'
                      }`}
                      style={bg.kind === 'palette' ? { background: bg.bgGradient } : undefined}
                    >
                      {bg.kind === 'photo' && (
                        <img
                          src={bg.url}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sticker choice */}
            <div>
              <div className="mb-1.5 text-xs font-bold text-[#1B3A6B]">Стикер</div>
              <div className="flex flex-wrap gap-1.5">
                {MEME_STICKERS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setSelectedStickerId(s.id);
                    }}
                    title={s.label}
                    aria-label={s.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl cursor-pointer transition-transform ${
                      s.id === selectedStickerId
                        ? 'bg-[#F5B324] ring-2 ring-[#12294A] scale-105'
                        : 'bg-[#EAF4FF] hover:bg-[#DCEEFF]'
                    }`}
                  >
                    {s.emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Greeting */}
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-[#1B3A6B]">Текст поздравления</span>
              <textarea
                rows={3}
                value={greetingText}
                onChange={(e) => setGreetingText(e.target.value)}
                maxLength={180}
                className="w-full rounded-xl border border-[#9CC8F5] bg-white px-3 py-2 text-sm font-medium text-[#12294A] focus:border-[#2F80ED] focus:outline-none"
              />
            </label>

            {/* Sender Name */}
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-[#1B3A6B]">Подпись (от кого)</span>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Твоё имя"
                maxLength={32}
                className="min-h-[42px] w-full rounded-xl border border-[#9CC8F5] bg-white px-3 text-sm font-medium text-[#12294A] focus:border-[#2F80ED] focus:outline-none"
              />
            </label>

            {/* Download & Fullscreen actions */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-4 font-display text-sm font-black shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap ${
                  downloaded ? 'bg-[#34A853] text-white' : 'bg-[#E23B3B] text-white'
                }`}
              >
                {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                <span>{downloaded ? 'Скачано!' : 'Скачать открытку (PNG)'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setFullscreenOpen(true);
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#12294A] px-4 font-display text-sm font-black text-[#FFF9F2] cursor-pointer whitespace-nowrap hover:bg-[#1B3A6B]"
              >
                <Maximize2 className="h-4 w-4" />
                <span>Во весь экран</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen view for photographing or showing the teacher */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0E1E36]/92 p-4 backdrop-blur-md"
          onClick={() => setFullscreenOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Готовая новогодняя открытка во весь экран"
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Закрыть просмотр"
            className="absolute right-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#E23B3B] cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="flex w-full max-w-[540px] flex-col items-center gap-4">
            {renderCardPreview(true)}
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F5B324] px-6 font-display text-sm font-black text-[#12294A] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Скачать PNG</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
