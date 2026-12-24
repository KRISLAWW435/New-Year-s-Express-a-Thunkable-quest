import React, { useEffect, useRef, useState } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';
import type { BearPose } from '../types';

const BEAR_CUTOUT = './assets/images/bear_sled_cutout.png';
const GIFT_CUTOUT = './assets/images/gift_cutout.png';

interface SlidingBearTrackProps {
  activeHouseId: number;
  visibleCount: number;
  bearPose: BearPose;
  reducedMotion: boolean;
  onBearClick: () => void;
}

interface SnowFlakeWake {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  kind: 'flake' | 'sparkle';
}

export const SlidingBearTrack: React.FC<SlidingBearTrackProps> = ({
  activeHouseId,
  visibleCount,
  bearPose,
  reducedMotion,
  onBearClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bearRef = useRef<HTMLButtonElement | null>(null);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const lastRef = useRef(0);
  const flakeIdRef = useRef(0);
  const [trail, setTrail] = useState<SnowFlakeWake[]>([]);

  const label =
    bearPose === 'give'
      ? 'Держи подарок!'
      : bearPose === 'pick'
        ? 'Ура, звезда!'
        : bearPose === 'think'
          ? 'Помогу!'
          : activeHouseId === 1
            ? 'Собираем подарки!'
            : `Еду к домику ${Math.min(activeHouseId - 1, 6)}`;

  useEffect(() => {
    const updateScroll = () => {
      const road = document.getElementById('village-road');
      if (!road) return;
      const rect = road.getBoundingClientRect();
      const total = Math.max(1, rect.height - 260);
      const raw = (window.innerHeight * 0.48 - rect.top) / total;
      targetRef.current = Math.max(0, Math.min(1, raw));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    let rafId = 0;
    let tickCount = 0;

    const loop = () => {
      const ease = reducedMotion ? 1 : 0.09;
      const curr = currentRef.current;
      const next = curr + (targetRef.current - curr) * ease;
      const vel = next - lastRef.current;
      currentRef.current = next;
      lastRef.current = next;

      const road = document.getElementById('village-road');
      const roadHeight = road ? road.offsetHeight : 3200;
      const roadWidth = containerRef.current ? containerRef.current.offsetWidth : 900;

      const waves = Math.max(1.1, visibleCount * 0.85);
      const yPx = 40 + next * Math.max(240, roadHeight - 360);
      const amp = Math.min(125, roadWidth * 0.13);
      const xOffset = Math.sin(next * Math.PI * waves) * amp;
      const slopeTilt = reducedMotion
        ? 0
        : Math.max(-13, Math.min(13, Math.cos(next * Math.PI * waves) * 8 + vel * 240));
      const bob = reducedMotion ? 0 : Math.sin(Date.now() * 0.0065) * 4;
      const facing = Math.cos(next * Math.PI * waves) < -0.15 ? -1 : 1;

      if (bearRef.current) {
        bearRef.current.style.transform = `translate3d(calc(-50% + ${xOffset.toFixed(1)}px), ${(yPx + bob).toFixed(1)}px, 0) rotate(${slopeTilt.toFixed(1)}deg)`;
        const img = bearRef.current.querySelector('img[data-bear-img]') as HTMLImageElement | null;
        if (img) {
          img.style.transform = `scaleX(${facing})`;
        }
      }

      if (!reducedMotion) {
        tickCount += 1;
        const moving = Math.abs(vel) > 0.00035;
        // Emit crisp snowflakes steadily when moving, and gently idle puffs even when paused
        if ((moving && tickCount % 3 === 0) || (!moving && tickCount % 18 === 0)) {
          const id = ++flakeIdRef.current;
          const driftDir = facing === 1 ? -1 : 1;
          setTrail((prev) => [
            ...prev.slice(-16),
            {
              id,
              x: roadWidth * 0.5 + xOffset + driftDir * (20 + Math.random() * 24) + (Math.random() * 28 - 14),
              y: yPx + (moving ? 112 : 122) + (Math.random() * 24 - 12),
              dx: driftDir * (22 + Math.random() * 34),
              dy: -(18 + Math.random() * 34),
              size: moving ? 14 + Math.random() * 14 : 11 + Math.random() * 8,
              kind: id % 4 === 0 ? 'sparkle' : 'flake',
            },
          ]);
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, visibleCount]);

  useEffect(() => {
    if (trail.length === 0) return;
    const t = window.setTimeout(() => {
      setTrail((prev) => prev.slice(1));
    }, 950);
    return () => window.clearTimeout(t);
  }, [trail]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-visible"
      aria-hidden="false"
    >
      {/* Swirling snowflakes & frost sparkles trailing behind the bear's sled */}
      {trail.map((s) =>
        s.kind === 'sparkle' ? (
          <Sparkles
            key={s.id}
            strokeWidth={2}
            className="anim-snow-trail pointer-events-none absolute left-0 top-0 text-[#F5B324] drop-shadow-[0_0_8px_rgba(255,249,242,0.95)]"
            style={
              {
                width: s.size,
                height: s.size,
                '--tx': `${s.x}px`,
                '--ty': `${s.y}px`,
                '--dx': `${s.dx}px`,
                '--dy': `${s.dy}px`,
              } as React.CSSProperties
            }
          />
        ) : (
          <Snowflake
            key={s.id}
            strokeWidth={2.1}
            className="anim-snow-trail pointer-events-none absolute left-0 top-0 text-white drop-shadow-[0_0_8px_rgba(47,128,237,0.85)]"
            style={
              {
                width: s.size,
                height: s.size,
                '--tx': `${s.x}px`,
                '--ty': `${s.y}px`,
                '--dx': `${s.dx}px`,
                '--dy': `${s.dy}px`,
              } as React.CSSProperties
            }
          />
        )
      )}

      {/* Pure transparent cutout KIBERONE bear with thin white sticker outline — NO WHITE BALL! */}
      <button
        ref={bearRef}
        type="button"
        onClick={onBearClick}
        aria-label="Мишка KIBERONE везёт подарки мимо домиков"
        className="pointer-events-auto absolute left-1/2 top-0 flex w-[138px] cursor-pointer flex-col items-center will-change-transform sm:w-[168px]"
        style={{ transform: 'translate3d(-50%, 40px, 0)' }}
      >
        <span className="mb-1 whitespace-nowrap rounded-full bg-[#12294A]/92 px-3 py-1 text-[11px] font-extrabold text-[#FFF9F2] shadow-lg ring-1 ring-[#F5B324]/80">
          {label}
        </span>

        <div
          className={`relative ${
            bearPose === 'give' || bearPose === 'pick' ? 'anim-celebrate' : ''
          }`}
        >
          {/* Gift box strapped behind the bear's sled */}
          <img
            src={GIFT_CUTOUT}
            alt=""
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute -right-2 top-8 z-0 h-14 w-14 rotate-12 object-contain drop-shadow-md sm:h-16 sm:w-16"
          />
          <img
            data-bear-img
            src={BEAR_CUTOUT}
            alt="Мишка KIBERONE на санках с подарками"
            referrerPolicy="no-referrer"
            className="bear-sticker relative z-10 h-[142px] w-auto object-contain transition-transform duration-300 sm:h-[172px]"
          />
        </div>
      </button>
    </div>
  );
};
