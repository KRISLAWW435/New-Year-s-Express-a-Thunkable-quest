import React, { useEffect, useState } from 'react';
import { Keyboard, MousePointerClick, Snowflake, ZoomIn } from 'lucide-react';
import { MagicLoupe } from './MagicLoupe';

interface RenameDemoProps {
  url: string;
  objectName: string;
  caption: string;
  selectBox: { left: number; top: number; width: number; height: number };
  inputBox: { left: number; top: number; width: number; height: number };
  reducedMotion?: boolean;
  maxHeightClass?: string;
  onClickFullscreen: () => void;
}

export const RenameDemo: React.FC<RenameDemoProps> = ({
  url,
  objectName,
  caption,
  selectBox,
  inputBox,
  reducedMotion = false,
  maxHeightClass = 'max-h-[56vh]',
  onClickFullscreen,
}) => {
  // Smooth 2-beat teaching rhythm: beat 0 = "1. Выдели объект", beat 1 = "2. Впиши текст справа"
  const [beat, setBeat] = useState<0 | 1>(0);
  // Snowy loupe is ON by default so kids can immediately inspect tiny Thunkable labels
  const [useLoupe, setUseLoupe] = useState(true);

  useEffect(() => {
    setBeat(0);
    if (reducedMotion) return;
    const t = window.setInterval(() => {
      setBeat((b) => (b === 0 ? 1 : 0));
    }, 2400);
    return () => window.clearInterval(t);
  }, [url, reducedMotion]);

  const stepOverlays = (
    <>
      {/* Step 1: Select object highlight on the phone screen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-xl transition-all duration-300 ${
          beat === 0
            ? 'border-[3px] border-[#2F80ED] bg-[#2F80ED]/16 shadow-[0_0_0_6px_rgba(47,128,237,0.3)]'
            : 'border-2 border-dashed border-[#2F80ED]/55 bg-transparent'
        }`}
        style={{
          left: `${selectBox.left}%`,
          top: `${selectBox.top}%`,
          width: `${selectBox.width}%`,
          height: `${selectBox.height}%`,
        }}
      >
        <span
          className={`absolute -top-7 left-0 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 font-display text-[11px] font-black shadow-md transition-transform ${
            beat === 0
              ? 'scale-105 bg-[#2F80ED] text-white ring-2 ring-white'
              : 'bg-[#12294A]/78 text-[#FFF9F2]'
          }`}
        >
          <span>1</span>
          <span>Выдели {objectName}</span>
        </span>
        {beat === 0 && !reducedMotion && (
          <span className="anim-ring absolute inset-[-4px] rounded-xl border-2 border-[#F5B324]" />
        )}
      </div>

      {/* Step 2: Type text highlight on the right properties panel */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-xl transition-all duration-300 ${
          beat === 1
            ? 'border-[3px] border-[#2E7D5B] bg-[#34A853]/18 shadow-[0_0_0_6px_rgba(52,168,83,0.32)]'
            : 'border-2 border-dashed border-[#2E7D5B]/55 bg-transparent'
        }`}
        style={{
          left: `${inputBox.left}%`,
          top: `${inputBox.top}%`,
          width: `${inputBox.width}%`,
          height: `${inputBox.height}%`,
        }}
      >
        <span
          className={`absolute -top-7 right-0 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 font-display text-[11px] font-black shadow-md transition-transform ${
            beat === 1
              ? 'scale-105 bg-[#2E7D5B] text-white ring-2 ring-white'
              : 'bg-[#12294A]/78 text-[#FFF9F2]'
          }`}
        >
          <span>2</span>
          <span>Пиши текст здесь!</span>
        </span>
        {beat === 1 && !reducedMotion && (
          <span className="anim-ring absolute inset-[-4px] rounded-xl border-2 border-[#F5B324]" />
        )}
      </div>
    </>
  );

  return (
    <div className="flex w-full justify-center">
      <div className="inline-flex w-fit max-w-full flex-col items-center gap-2">
        {/* Single clean toolbar aligned directly above the screenshot */}
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBeat(0)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black transition-all cursor-pointer sm:text-sm ${
                beat === 0
                  ? 'bg-[#2F80ED] text-white shadow ring-2 ring-[#F5B324]'
                  : 'bg-[#EAF4FF] text-[#12294A] hover:bg-[#DCEEFF]'
              }`}
            >
              <MousePointerClick className="h-4 w-4" />
              <span>1. Нажми на {objectName}</span>
            </button>

            <button
              type="button"
              onClick={() => setBeat(1)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black transition-all cursor-pointer sm:text-sm ${
                beat === 1
                  ? 'bg-[#2E7D5B] text-white shadow ring-2 ring-[#F5B324]'
                  : 'bg-[#EAF7EE] text-[#175C2A] hover:bg-[#D5EEDD]'
              }`}
            >
              <Keyboard className="h-4 w-4" />
              <span>2. Впиши текст справа</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUseLoupe((v) => !v)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-black transition-colors cursor-pointer ${
                useLoupe
                  ? 'bg-[#EAF4FF] text-[#12294A] ring-2 ring-[#2F80ED]'
                  : 'bg-[#F2F8FF] text-[#1B3A6B] ring-1 ring-[#CFE6FF]'
              }`}
            >
              <Snowflake className={`h-4 w-4 ${useLoupe ? 'text-[#2F80ED]' : 'text-[#6B86A8]'}`} />
              <span>{useLoupe ? 'Снежная лупа вкл' : 'Лупа выкл'}</span>
            </button>

            <button
              type="button"
              onClick={onClickFullscreen}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#12294A] px-3.5 text-xs font-black text-[#FFF9F2] shadow-sm hover:bg-[#2F80ED] cursor-pointer"
              aria-label="Открыть скриншот на весь экран"
            >
              <ZoomIn className="h-4 w-4" />
              <span>На весь экран</span>
            </button>
          </div>
        </div>

        {/* Big crisp screenshot with integrated MagicLoupe + animated highlights */}
        <MagicLoupe
          src={url}
          alt={caption}
          enabled={useLoupe}
          hideControls
          maxHeightClass={maxHeightClass}
          overlay={stepOverlays}
          onClickFullscreen={onClickFullscreen}
        />
      </div>
    </div>
  );
};
