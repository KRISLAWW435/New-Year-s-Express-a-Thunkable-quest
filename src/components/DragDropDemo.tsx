import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Hand, Play, Sparkles, Tag, ZoomIn } from 'lucide-react';

interface DragDropDemoProps {
  leftUrl: string;
  rightUrl: string;
  leftTitle: string;
  rightTitle: string;
  reducedMotion?: boolean;
  onZoomImage: (img: { url: string; label: string; caption: string }) => void;
}

type ItemKind = 'label' | 'button';
type Phase = 'idle' | 'lift' | 'move' | 'pop';

interface Point {
  x: number;
  y: number;
}

export const DragDropDemo: React.FC<DragDropDemoProps> = ({
  leftUrl,
  rightUrl,
  leftTitle,
  rightTitle,
  reducedMotion = false,
  onZoomImage,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const srcLabelRef = useRef<HTMLButtonElement | null>(null);
  const srcButtonRef = useRef<HTMLButtonElement | null>(null);
  const dstLabelRef = useRef<HTMLDivElement | null>(null);
  const dstButtonRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<'auto' | ItemKind>('auto');
  const [activeItem, setActiveItem] = useState<ItemKind>('label');
  const [phase, setPhase] = useState<Phase>('idle');
  const [coords, setCoords] = useState<{ from: Point; to: Point } | null>(null);

  const measure = useCallback((kind: ItemKind) => {
    const stage = stageRef.current;
    const src = kind === 'label' ? srcLabelRef.current : srcButtonRef.current;
    const dst = kind === 'label' ? dstLabelRef.current : dstButtonRef.current;
    if (!stage || !src || !dst) return;

    const sRect = stage.getBoundingClientRect();
    const aRect = src.getBoundingClientRect();
    const bRect = dst.getBoundingClientRect();

    setCoords({
      from: {
        x: aRect.left - sRect.left + aRect.width / 2,
        y: aRect.top - sRect.top + aRect.height / 2,
      },
      to: {
        x: bRect.left - sRect.left + bRect.width / 2,
        y: bRect.top - sRect.top + bRect.height / 2,
      },
    });
  }, []);

  useLayoutEffect(() => {
    measure(activeItem);
    const onResize = () => measure(activeItem);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeItem, measure]);

  // Smooth looping drag-and-drop sequence
  useEffect(() => {
    if (reducedMotion) {
      setPhase('idle');
      return;
    }

    let t1 = 0;
    let t2 = 0;
    let t3 = 0;
    let t4 = 0;
    let cancelled = false;

    const runCycle = (item: ItemKind) => {
      if (cancelled) return;
      setActiveItem(item);
      setPhase('idle');
      window.requestAnimationFrame(() => measure(item));

      t1 = window.setTimeout(() => {
        if (!cancelled) {
          measure(item);
          setPhase('lift');
        }
      }, 320);

      t2 = window.setTimeout(() => {
        if (!cancelled) setPhase('move');
      }, 760);

      t3 = window.setTimeout(() => {
        if (!cancelled) setPhase('pop');
      }, 2120);

      t4 = window.setTimeout(() => {
        if (!cancelled) {
          const nextItem: ItemKind =
            mode === 'auto' ? (item === 'label' ? 'button' : 'label') : mode;
          runCycle(nextItem);
        }
      }, 3050);
    };

    runCycle(mode === 'auto' ? 'label' : mode);

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [mode, reducedMotion, measure]);

  const handleSelectItem = (item: ItemKind) => {
    setMode(item);
    setActiveItem(item);
    measure(item);
  };

  const ghostPos =
    coords && (phase === 'move' || phase === 'pop') ? coords.to : coords?.from ?? { x: 0, y: 0 };

  const isLabel = activeItem === 'label';

  return (
    <div className="flex w-full flex-col gap-3">
      {/* Simple control pills so kids can replay either drag */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('auto')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black transition-colors cursor-pointer sm:text-sm ${
              mode === 'auto'
                ? 'bg-[#12294A] text-[#FFF9F2] ring-2 ring-[#F5B324]'
                : 'bg-[#EAF4FF] text-[#12294A] hover:bg-[#DCEEFF]'
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Авто-показ</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectItem('label')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black transition-colors cursor-pointer sm:text-sm ${
              activeItem === 'label'
                ? 'bg-[#2E7D5B] text-white shadow'
                : 'bg-[#EAF7EE] text-[#175C2A] hover:bg-[#D5EEDD]'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>1. Label (надпись)</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectItem('button')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black transition-colors cursor-pointer sm:text-sm ${
              activeItem === 'button'
                ? 'bg-[#2F80ED] text-white shadow'
                : 'bg-[#EAF4FF] text-[#1A56B0] hover:bg-[#D5E8FF]'
            }`}
          >
            <span className="h-2.5 w-5 rounded bg-current" aria-hidden="true" />
            <span>2. Button (кнопка)</span>
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] px-3 py-1 text-xs font-black text-[#8A5326] ring-1 ring-[#F5B324]">
          <Hand className="h-3.5 w-3.5" />
          <span>Пример: зажми и тяни → (повтори в Thunkable)</span>
        </span>
      </div>

      {/* TWO-SCREEN SIDE-BY-SIDE DRAG & DROP STAGE */}
      <div
        ref={stageRef}
        className="relative grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-3 lg:gap-6"
      >
        {/* LEFT SCREEN: Basic panel */}
        <div className="flex justify-center">
          <div className="inline-flex w-fit max-w-full flex-col items-stretch gap-1.5">
            <div className="flex w-full items-center justify-between gap-2 px-0.5">
              <span className="rounded-lg bg-[#EAF4FF] px-2.5 py-1 font-display text-xs font-black text-[#12294A] sm:text-sm">
                {leftTitle}
              </span>
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    url: leftUrl,
                    label: leftTitle,
                    caption: 'Здесь в мастерской Thunkable лежат Button (кнопка) и Label (надпись).',
                  })
                }
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#12294A]/10 px-2 py-1 text-[11px] font-bold text-[#12294A] hover:bg-[#2F80ED] hover:text-white cursor-pointer"
                aria-label="Увеличить левую панель"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border-2 border-[#CFE6FF] bg-white shadow-[0_10px_28px_rgba(18,41,74,0.12)]">
              <img
                src={leftUrl}
                alt={leftTitle}
                referrerPolicy="no-referrer"
                draggable={false}
                onLoad={() => measure(activeItem)}
                className="block max-h-[48vh] w-auto max-w-full object-contain sm:max-h-[54vh]"
              />

              {/* Clickable & highlighted Button tile */}
              <button
                ref={srcButtonRef}
                type="button"
                onClick={() => handleSelectItem('button')}
                aria-label="Показать перетаскивание Button"
                className={`absolute rounded-lg transition-all cursor-pointer ${
                  activeItem === 'button'
                    ? 'border-[3px] border-[#2F80ED] bg-[#2F80ED]/16 shadow-[0_0_0_4px_rgba(47,128,237,0.28)]'
                    : 'border-2 border-dashed border-[#2F80ED]/45 hover:bg-[#2F80ED]/10'
                }`}
                style={{ left: '5.5%', top: '16%', width: '29%', height: '22%' }}
              />

              {/* Clickable & highlighted Label tile */}
              <button
                ref={srcLabelRef}
                type="button"
                onClick={() => handleSelectItem('label')}
                aria-label="Показать перетаскивание Label"
                className={`absolute rounded-lg transition-all cursor-pointer ${
                  activeItem === 'label'
                    ? 'border-[3px] border-[#2E7D5B] bg-[#2E7D5B]/16 shadow-[0_0_0_4px_rgba(46,125,91,0.28)]'
                    : 'border-2 border-dashed border-[#2E7D5B]/45 hover:bg-[#2E7D5B]/10'
                }`}
                style={{ left: '36%', top: '16%', width: '29%', height: '22%' }}
              />
            </div>
          </div>
        </div>

        {/* CENTER ANIMATED BRIDGE ARROW */}
        <div
          className="hidden flex-col items-center justify-center gap-1 text-[#2F80ED] md:flex"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center rounded-2xl bg-[#EAF4FF] px-3 py-2.5 ring-2 ring-[#9CC8F5]">
            <ArrowRight className="anim-float h-8 w-8 rotate-0 text-[#E23B3B]" strokeWidth={3} />
            <span className="mt-1 text-[11px] font-black text-[#12294A]">Тащи!</span>
          </div>
        </div>

        {/* RIGHT SCREEN: Phone Canvas */}
        <div className="flex justify-center">
          <div className="inline-flex w-fit max-w-full flex-col items-stretch gap-1.5">
            <div className="flex w-full items-center justify-between gap-2 px-0.5">
              <span className="rounded-lg bg-[#EAF7EE] px-2.5 py-1 font-display text-xs font-black text-[#175C2A] sm:text-sm">
                {rightTitle}
              </span>
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    url: rightUrl,
                    label: rightTitle,
                    caption: 'Вот так Label и Button должны оказаться на экране телефона в мастерской Thunkable!',
                  })
                }
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#12294A]/10 px-2 py-1 text-[11px] font-bold text-[#12294A] hover:bg-[#2F80ED] hover:text-white cursor-pointer"
                aria-label="Увеличить экран телефона"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border-2 border-[#CFE6FF] bg-[#EDF2FA] shadow-[0_10px_28px_rgba(18,41,74,0.12)]">
            <img
              src={rightUrl}
              alt={rightTitle}
              referrerPolicy="no-referrer"
              draggable={false}
              onLoad={() => measure(activeItem)}
              className="block max-h-[48vh] w-auto max-w-full object-contain sm:max-h-[54vh]"
            />

            {/* Target Label box overlay */}
            <div
              ref={dstLabelRef}
              aria-hidden="true"
              className={`pointer-events-none absolute flex items-center justify-end pr-2 rounded-lg transition-all duration-300 ${
                activeItem === 'label'
                  ? phase === 'pop'
                    ? 'border-[3px] border-[#34A853] bg-[#34A853]/20 shadow-[0_0_18px_rgba(52,168,83,0.55)]'
                    : 'border-[3px] border-dashed border-[#2E7D5B] bg-[#2E7D5B]/8'
                  : 'border border-transparent'
              }`}
              style={{ left: '11%', top: '48.2%', width: '76%', height: '7.5%' }}
            >
              {activeItem === 'label' && phase === 'pop' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#34A853] px-2 py-0.5 text-[10px] font-black text-white shadow">
                  <Check className="h-3 w-3" /> Готово!
                </span>
              )}
            </div>

            {/* Target Button box overlay */}
            <div
              ref={dstButtonRef}
              aria-hidden="true"
              className={`pointer-events-none absolute flex items-center justify-end pr-2 rounded-xl transition-all duration-300 ${
                activeItem === 'button'
                  ? phase === 'pop'
                    ? 'border-[3px] border-[#F5B324] bg-[#F5B324]/25 shadow-[0_0_18px_rgba(245,179,36,0.6)]'
                    : 'border-[3px] border-dashed border-[#2F80ED] bg-[#2F80ED]/10'
                  : 'border border-transparent'
              }`}
              style={{ left: '11%', top: '64.5%', width: '76%', height: '8.2%' }}
            >
              {activeItem === 'button' && phase === 'pop' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5B324] px-2 py-0.5 text-[10px] font-black text-[#12294A] shadow">
                  <Check className="h-3 w-3" /> Готово!
                </span>
              )}
            </div>
            </div>
          </div>
        </div>

        {/* FLOATING ANIMATED DRAG GHOST + POINTER HAND */}
        {!reducedMotion && coords && phase !== 'idle' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 will-change-transform"
            style={{
              transform: `translate3d(${ghostPos.x}px, ${ghostPos.y}px, 0) translate(-50%, -50%) scale(${
                phase === 'lift' ? 1.12 : phase === 'move' ? 1.08 : 0.96
              })`,
              transition:
                phase === 'move'
                  ? 'transform 1.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease'
                  : 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
              opacity: phase === 'pop' ? 0 : 1,
            }}
          >
            <div
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2 font-display text-sm font-black shadow-[0_14px_28px_rgba(14,30,54,0.34)] ring-3 ${
                isLabel
                  ? 'bg-white text-[#175C2A] ring-[#2E7D5B]'
                  : 'bg-[#4C78F6] text-white ring-[#F5B324]'
              }`}
            >
              {isLabel ? (
                <>
                  <Tag className="h-4 w-4 text-[#2E7D5B]" />
                  <span>Label</span>
                </>
              ) : (
                <span>Button</span>
              )}
              <Sparkles className="h-3.5 w-3.5 text-[#F5B324]" />
              <span className="absolute -bottom-5 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9F2] text-[#12294A] shadow-lg ring-2 ring-[#E23B3B]">
                <Hand className="h-5 w-5 -rotate-12" />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
