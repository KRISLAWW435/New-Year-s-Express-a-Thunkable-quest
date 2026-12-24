import React, { useMemo } from 'react';

const GIFT_RED = './assets/images/gift_cutout.png';
const GIFT_BLUE = './assets/images/gift_blue_cutout.png';
const GIFT_GREEN = './assets/images/gift_green_cutout.png';
const STAR_IMG = './assets/images/star_cutout.png';

const POOL = [GIFT_RED, GIFT_BLUE, GIFT_GREEN, GIFT_RED, GIFT_BLUE, STAR_IMG];

interface FallingGiftsOverlayProps {
  count?: number;
  disabled?: boolean;
}

export const FallingGiftsOverlay: React.FC<FallingGiftsOverlayProps> = ({
  count = 26,
  disabled = false,
}) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const src = POOL[i % POOL.length];
        const isStar = src === STAR_IMG;
        const size = isStar ? 38 + (i % 3) * 12 : 48 + (i % 4) * 15;
        return {
          id: i,
          src,
          left: `${(i * (100 / count) + (i % 3) * 2.7) % 95}%`,
          size,
          dur: `${4.2 + (i % 5) * 0.9}s`,
          delay: `-${(i * 0.55) % 5.2}s`,
          drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 14)}px`,
          rotStart: `${(i % 2 === 0 ? -1 : 1) * (10 + (i % 5) * 8)}deg`,
          rotEnd: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 6) * 18)}deg`,
        };
      }),
    [count]
  );

  if (disabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((item) => (
        <img
          key={item.id}
          src={item.src}
          alt=""
          referrerPolicy="no-referrer"
          className="anim-gift-rain absolute top-0 object-contain drop-shadow-[0_10px_18px_rgba(14,30,54,0.22)]"
          style={
            {
              left: item.left,
              width: item.size,
              height: item.size,
              animationDelay: item.delay,
              '--dur': item.dur,
              '--drift': item.drift,
              '--rot-start': item.rotStart,
              '--rot-end': item.rotEnd,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
