import React, { useCallback, useEffect, useRef, useState } from 'react';

const MITTEN_HELPER_IMG = './assets/images/mitten_helper.png';

const TARGET_PRIORITIES: { attr: string; hint: string }[] = [
  { attr: 'current-house-btn', hint: 'Открой следующее задание!' },
  { attr: 'hero-start-btn', hint: 'Нажми «Поехали!»' },
  { attr: 'header-current-house', hint: 'Открой следующий домик!' },
];

function isElementVisibleInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const style = window.getComputedStyle(el);
  if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0) {
    return false;
  }
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  return rect.bottom > 16 && rect.top < vh - 16 && rect.right > 16 && rect.left < vw - 16;
}

interface MittenHelperProps {
  enabled: boolean;
  reducedMotion: boolean;
  watchKey: string;
}

interface ActiveTarget {
  rect: DOMRect;
  hint: string;
}

export const MittenHelper: React.FC<MittenHelperProps> = ({ enabled, reducedMotion, watchKey }) => {
  const [idle, setIdle] = useState(false);
  const [target, setTarget] = useState<ActiveTarget | null>(null);
  const timerRef = useRef<number | null>(null);

  const pickBestTarget = useCallback((): ActiveTarget | null => {
    if (!enabled) return null;
    for (const candidate of TARGET_PRIORITIES) {
      const el = document.querySelector<HTMLElement>(`[data-mitten-target="${candidate.attr}"]`);
      if (!el) continue;
      if ((el as HTMLButtonElement).disabled) continue;
      if (!isElementVisibleInViewport(el)) continue;
      return {
        rect: el.getBoundingClientRect(),
        hint: candidate.hint,
      };
    }
    return null;
  }, [enabled]);

  const resetTimer = useCallback(() => {
    setIdle(false);
    setTarget(null);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (!enabled) return;
    timerRef.current = window.setTimeout(() => {
      const found = pickBestTarget();
      if (found) {
        setTarget(found);
        setIdle(true);
      }
    }, 5000);
  }, [enabled, pickBestTarget]);

  useEffect(() => {
    resetTimer();
  }, [watchKey, enabled, resetTimer]);

  useEffect(() => {
    if (!enabled) {
      setIdle(false);
      setTarget(null);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      return;
    }
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'keydown',
      'wheel',
      'touchstart',
      'input',
      'scroll',
    ];
    const onActivity = () => resetTimer();
    events.forEach((ev) => window.addEventListener(ev, onActivity, { passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, onActivity));
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [enabled, resetTimer]);

  // Keep spotlight aligned if window resizes while active
  useEffect(() => {
    if (!idle || !enabled) return;
    const syncRect = () => {
      const found = pickBestTarget();
      if (found) setTarget(found);
      else setIdle(false);
    };
    const interval = window.setInterval(syncRect, 350);
    window.addEventListener('resize', syncRect);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('resize', syncRect);
    };
  }, [idle, enabled, pickBestTarget]);

  if (!enabled || !idle || !target) return null;

  const { rect, hint } = target;
  const vw = window.innerWidth || 1200;
  const vh = window.innerHeight || 800;

  // Position mitten pointing cleanly toward bottom-right / center of the target without clipping off-screen
  const mittenW = 84;
  const mittenH = 112;
  const rawLeft = rect.right - 22;
  const rawTop = rect.bottom - 18;
  const clampedLeft = Math.min(Math.max(12, rawLeft), vw - mittenW - 14);
  const clampedTop = Math.min(Math.max(16, rawTop), vh - mittenH - 42);

  // Place friendly hint pill cleanly beside/below or above depending on viewport space
  const pillTop = clampedTop + mittenH + 4 > vh - 46 ? Math.max(12, rect.top - 44) : clampedTop + mittenH - 4;
  const pillLeft = Math.min(Math.max(12, rect.left + rect.width / 2 - 120), vw - 252);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
      aria-hidden="true"
    >
      {/* Glowing spotlight halo around the next step/button */}
      <div
        className={`absolute rounded-3xl border-[3px] border-[#F5B324] bg-[#F5B324]/10 transition-all ${
          reducedMotion ? '' : 'anim-mitten-spotlight'
        }`}
        style={{
          left: Math.max(4, rect.left - 6),
          top: Math.max(4, rect.top - 6),
          width: rect.width + 12,
          height: rect.height + 12,
        }}
      />

      {/* Animated pointing red mitten helper */}
      <img
        src={MITTEN_HELPER_IMG}
        alt=""
        className={`absolute drop-shadow-[0_12px_20px_rgba(14,30,54,0.45)] ${
          reducedMotion ? '' : 'anim-mitten-point'
        }`}
        style={{
          left: clampedLeft,
          top: clampedTop,
          width: mittenW,
          height: mittenH,
          objectFit: 'contain',
        }}
      />

      {/* Friendly speech pill */}
      <div
        className="absolute rounded-full bg-[#12294A] px-4 py-1.5 font-display text-xs font-black text-[#FFF9F2] shadow-xl ring-2 ring-[#F5B324] sm:text-sm"
        style={{
          left: pillLeft,
          top: pillTop,
          maxWidth: 248,
        }}
      >
        {hint}
      </div>
    </div>
  );
};
