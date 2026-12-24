import React, { useState } from 'react';
import { Snowflake } from 'lucide-react';
import { soundEngine } from '../audio';

const SNOWMAN_SPRITES: Record<1 | 2 | 3, string> = {
  1: './assets/images/snowman_cutout.png',
  2: './assets/images/snowman_2_cutout.png',
  3: './assets/images/snowman_3_cutout.png',
};

const GREETINGS = [
  'С Новым годом!',
  'Ой, щекотно!',
  'Лови снежинку!',
  'Ура, праздник!',
  'Поехали за подарками!',
  'Какая красота!',
  'Береги нос-морковку!',
  'Тсс, мишка уже едет!',
  'Хочешь поиграть в снежки?',
  'Ты отлично справляешься!',
  'Жми ещё — мне весело!',
  'Ух, морозно сегодня!',
  'А где мой шарфик? Ой, на мне!',
  'Пожелаю тебе 10 киберонов!',
  'Вжух — и пошёл снег!',
  'Я машу веточкой!',
  'Скоро зажгутся гирлянды!',
  'Держи моё морозное «привет»!',
  'У тебя классный проект!',
  'Чудеса уже рядом!',
];

interface InteractiveSnowmanProps {
  variant?: 1 | 2 | 3;
  className?: string;
  flip?: boolean;
  delay?: string;
  disabledMotion?: boolean;
}

export const InteractiveSnowman: React.FC<InteractiveSnowmanProps> = ({
  variant = 1,
  className = '',
  flip = false,
  delay = '0s',
  disabledMotion = false,
}) => {
  const [happy, setHappy] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playTwinkle();
    setBubble((prev) => {
      const candidates = prev ? GREETINGS.filter((g) => g !== prev) : GREETINGS;
      return candidates[Math.floor(Math.random() * candidates.length)];
    });
    setHappy(false);
    setBurstKey((k) => k + 1);
    window.requestAnimationFrame(() => setHappy(true));
    window.setTimeout(() => setHappy(false), 750);
    window.setTimeout(() => setBubble(null), 2400);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Снеговик — нажми, чтобы поздороваться"
      className={`group cursor-pointer select-none border-0 bg-transparent p-0 focus-visible:outline-none ${className}`}
    >
      <div className="relative flex flex-col items-center">
        {/* Cute speech bubble when clicked */}
        {bubble && (
          <span className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFF9F2] px-3.5 py-1.5 font-display text-xs font-black text-[#12294A] shadow-lg ring-2 ring-[#F5B324] sm:text-sm">
            {bubble}
          </span>
        )}

        {/* Mini snowflake burst around the snowman on click */}
        {burstKey > 0 && !disabledMotion && (
          <span
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dx = Math.round(Math.cos(rad) * 58);
              const dy = Math.round(Math.sin(rad) * 52 - 12);
              return (
                <Snowflake
                  key={idx}
                  className="anim-snow-burst absolute h-5 w-5 text-white drop-shadow-[0_0_6px_rgba(47,128,237,0.85)]"
                  style={
                    {
                      '--dx': `${dx}px`,
                      '--dy': `${dy}px`,
                    } as React.CSSProperties
                  }
                />
              );
            })}
          </span>
        )}

        <img
          src={SNOWMAN_SPRITES[variant]}
          alt={
            variant === 2
              ? 'Весёлый снеговик в красной шапке с леденцом'
              : variant === 3
                ? 'Добрый снеговик в наушниках с подарком'
                : 'Весёлый снеговик в шарфике'
          }
          referrerPolicy="no-referrer"
          draggable={false}
          style={{ animationDelay: happy ? '0s' : delay }}
          className={`bear-sticker w-full object-contain transition-transform group-hover:scale-110 ${
            disabledMotion
              ? ''
              : happy
                ? 'anim-snowman-happy'
                : flip
                  ? 'anim-snowman-flip'
                  : 'anim-snowman'
          }`}
        />
      </div>
    </button>
  );
};
