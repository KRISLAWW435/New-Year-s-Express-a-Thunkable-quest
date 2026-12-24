import React, { useRef, useState } from 'react';
import { Snowflake, Sparkles, ZoomIn } from 'lucide-react';

interface MagicLoupeProps {
  src: string;
  alt: string;
  onClickFullscreen: () => void;
  enabled?: boolean;
  hideControls?: boolean;
  maxHeightClass?: string;
  overlay?: React.ReactNode;
}

const ZOOM = 2.4;
const LENS_SIZE = 204;

export const MagicLoupe: React.FC<MagicLoupeProps> = ({
  src,
  alt,
  onClickFullscreen,
  enabled,
  hideControls = false,
  maxHeightClass = 'max-h-[62vh]',
  overlay,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [internalEnabled, setInternalEnabled] = useState(true);
  const loupeEnabled = enabled ?? internalEnabled;
  const [lens, setLens] = useState<{
    visible: boolean;
    x: number;
    y: number;
    bgX: number;
    bgY: number;
    imgW: number;
    imgH: number;
  }>({ visible: false, x: 0, y: 0, bgX: 0, bgY: 0, imgW: 0, imgH: 0 });

  const updateLens = (clientX: number, clientY: number) => {
    const img = imgRef.current;
    if (!img || !loupeEnabled) return;
    const rect = img.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      setLens((p) => (p.visible ? { ...p, visible: false } : p));
      return;
    }
    const bgX = -(x * ZOOM - LENS_SIZE / 2);
    const bgY = -(y * ZOOM - LENS_SIZE / 2);
    setLens({
      visible: true,
      x,
      y,
      bgX,
      bgY,
      imgW: rect.width,
      imgH: rect.height,
    });
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      {/* Top-right Loupe controls (hidden when parent provides its own toolbar) */}
      {!hideControls && (
        <div className="absolute right-3 top-3 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setInternalEnabled((v) => !v);
              setLens((p) => ({ ...p, visible: false }));
            }}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black shadow-md transition-colors cursor-pointer ${
              loupeEnabled
                ? 'bg-[#EAF4FF] text-[#12294A] ring-2 ring-[#2F80ED]'
                : 'bg-[#12294A]/85 text-[#FFF9F2]'
            }`}
            title="Включить или выключить снежную лупу"
          >
            <Snowflake className={`h-4 w-4 ${loupeEnabled ? 'text-[#2F80ED]' : 'text-[#CFE6FF]'}`} />
            <span>{loupeEnabled ? 'Снежная лупа вкл' : 'Лупа выкл'}</span>
          </button>

          <button
            type="button"
            onClick={onClickFullscreen}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#12294A]/85 px-3 text-xs font-bold text-[#FFF9F2] shadow-md hover:bg-[#2F80ED] cursor-pointer"
            aria-label="Открыть скриншот на весь экран"
          >
            <ZoomIn className="h-4 w-4" />
            <span className="hidden sm:inline">Крупнее</span>
          </button>
        </div>
      )}

      {/* Subtle hint badge on bottom-left */}
      {!hideControls && loupeEnabled && (
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#12294A]/82 px-3 py-1 text-[11px] font-bold text-[#FFF9F2] shadow"
          aria-hidden="true"
        >
          <Snowflake className="h-3.5 w-3.5 text-[#9CC8F5]" />
          <span>Наведи лупу на скриншот, чтобы приблизить</span>
        </div>
      )}

      {/* Image + optional overlay + interactive snowy New Year lens */}
      <div
        className={`relative inline-block ${maxHeightClass} max-w-full select-none rounded-2xl border-2 border-[#CFE6FF] bg-white shadow-[0_12px_30px_rgba(18,41,74,0.14)] ${
          loupeEnabled ? 'cursor-none' : 'cursor-pointer'
        }`}
        onMouseMove={(e) => updateLens(e.clientX, e.clientY)}
        onMouseEnter={(e) => updateLens(e.clientX, e.clientY)}
        onMouseLeave={() => setLens((p) => ({ ...p, visible: false }))}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) updateLens(t.clientX, t.clientY);
        }}
        onTouchEnd={() => setLens((p) => ({ ...p, visible: false }))}
        onClick={onClickFullscreen}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className={`block ${maxHeightClass} w-auto max-w-full rounded-[14px] object-contain`}
        />

        {overlay}

        {/* Snowy New Year Magnifying Glass Lens */}
        {loupeEnabled && lens.visible && (
          <div
            className="pointer-events-none absolute z-40 rounded-full border-[6px] border-[#E23B3B] shadow-[0_16px_38px_rgba(14,30,54,0.48),0_0_0_4px_#FFF9F2,0_0_24px_rgba(207,230,255,0.9),inset_0_0_18px_rgba(207,230,255,0.75)]"
            style={{
              width: LENS_SIZE,
              height: LENS_SIZE,
              left: lens.x - LENS_SIZE / 2,
              top: lens.y - LENS_SIZE / 2,
              backgroundImage: `url("${src}")`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${lens.imgW * ZOOM}px ${lens.imgH * ZOOM}px`,
              backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
              backgroundColor: '#FFFFFF',
            }}
            aria-hidden="true"
          >
            {/* Fluffy snowdrift cap sitting on top of the lens rim */}
            <span className="absolute -top-3.5 left-6 h-6 w-12 rounded-full bg-white shadow-[0_3px_6px_rgba(156,200,245,0.65)]" />
            <span className="absolute -top-4 left-12 h-7 w-16 rounded-full bg-gradient-to-b from-white to-[#EAF4FF] shadow-[0_3px_6px_rgba(156,200,245,0.7)]" />
            <span className="absolute -top-3 right-7 h-5 w-11 rounded-full bg-white shadow-[0_3px_6px_rgba(156,200,245,0.65)]" />
            {/* Tiny snow puff on left rim */}
            <span className="absolute left-0 top-10 h-6 w-4 -rotate-12 rounded-full bg-white shadow-[0_2px_4px_rgba(156,200,245,0.6)]" />

            {/* Subtle icicle droplets under top rim inside glass */}
            <span className="absolute left-11 top-1 h-4 w-2 rounded-b-full bg-gradient-to-b from-white/95 to-[#CFE6FF]/60" />
            <span className="absolute left-20 top-0.5 h-5 w-2.5 rounded-b-full bg-gradient-to-b from-white/95 to-[#CFE6FF]/60" />
            <span className="absolute right-12 top-1 h-3.5 w-2 rounded-b-full bg-gradient-to-b from-white/95 to-[#CFE6FF]/60" />

            {/* Delicate frost sparkles & snowflake on rim */}
            <Snowflake className="absolute -left-2 top-3 h-6 w-6 text-white drop-shadow-[0_2px_4px_rgba(47,128,237,0.7)]" />
            <Sparkles className="absolute -top-2 right-3 h-5 w-5 text-[#F5B324] drop-shadow-[0_1px_3px_rgba(18,41,74,0.45)]" />
            <Snowflake className="absolute bottom-3 left-3 h-4 w-4 text-[#CFE6FF] opacity-90 drop-shadow-[0_1px_2px_rgba(18,41,74,0.4)]" />

            {/* Soft curved glass glare reflection */}
            <span className="absolute left-5 top-6 h-16 w-6 rotate-[32deg] rounded-full bg-gradient-to-b from-white/55 to-transparent" />

            {/* Handle assembly anchored flush to the 45-degree bottom-right rim */}
            <div
              className="pointer-events-none absolute flex flex-col items-center"
              style={{
                left: 154,
                top: 166,
                width: 24,
                transformOrigin: '12px 0px',
                transform: 'rotate(-45deg)',
              }}
            >
              {/* Gold collar hugging rim */}
              <span className="h-4 w-7 rounded-md border-2 border-[#FFF9F2] bg-gradient-to-b from-[#F5B324] to-[#B57D0C] shadow" />
              {/* Candy-cane striped festive handle */}
              <span
                className="-mt-0.5 h-16 w-5 rounded-b-full border-2 border-t-0 border-[#FFF9F2] shadow-[0_8px_16px_rgba(14,30,54,0.38)]"
                style={{
                  background:
                    'repeating-linear-gradient(135deg, #E23B3B 0px, #E23B3B 6px, #FFF9F2 6px, #FFF9F2 12px)',
                }}
              />
              {/* Tiny snow puff on handle tip */}
              <span className="-mt-2.5 h-3.5 w-6 rounded-full bg-white shadow-[0_2px_4px_rgba(156,200,245,0.75)]" />
              {/* Holly berries & leaf accent right on the collar */}
              <span className="absolute -left-0.5 -top-1 h-3 w-3 rounded-full bg-[#2E7D5B] ring-1 ring-white" />
              <span className="absolute -top-0.5 right-0 h-2.5 w-2.5 rounded-full bg-[#E23B3B] ring-1 ring-white" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
