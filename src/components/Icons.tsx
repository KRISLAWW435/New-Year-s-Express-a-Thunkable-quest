import React from 'react';
import type { HouseDefinition } from '../types';

export const KiberoneLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
    {/* Iconic KIBERONE geometric QR-pixel mark */}
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect x="1" y="1" width="30" height="30" rx="7" fill="#FFF9F2" />
      <rect x="4" y="4" width="9" height="9" rx="1.8" fill="#12294A" />
      <rect x="6.5" y="6.5" width="4" height="4" rx="0.8" fill="#FFF9F2" />
      <rect x="19" y="4" width="9" height="9" rx="1.8" fill="#2F80ED" />
      <rect x="21.5" y="6.5" width="4" height="4" rx="0.8" fill="#FFF9F2" />
      <rect x="4" y="19" width="9" height="9" rx="1.8" fill="#12294A" />
      <rect x="6.5" y="21.5" width="4" height="4" rx="0.8" fill="#FFF9F2" />
      <rect x="15.5" y="15.5" width="4" height="4" rx="0.8" fill="#F5B324" />
      <rect x="21" y="16" width="3.5" height="3.5" rx="0.6" fill="#12294A" />
      <rect x="16" y="22" width="4" height="4" rx="0.8" fill="#2F80ED" />
      <rect x="22" y="21.5" width="6" height="6" rx="1.2" fill="#F5B324" />
      <rect x="24" y="23.5" width="2" height="2" rx="0.4" fill="#12294A" />
      <rect x="15" y="5" width="2.5" height="2.5" rx="0.5" fill="#12294A" />
      <rect x="15" y="10" width="2.5" height="2.5" rx="0.5" fill="#F5B324" />
      <rect x="5" y="15" width="3" height="2.5" rx="0.5" fill="#2F80ED" />
    </svg>
    <span className="flex flex-col leading-none">
      <span className="font-display text-[19px] font-black tracking-tight whitespace-nowrap">
        <span className="text-[#FFF9F2]">KIBER</span>
        <span className="text-[#F5B324]">one</span>
      </span>
      <span className="mt-0.5 text-[9px] font-bold tracking-[0.12em] text-[#9CC8F5] uppercase whitespace-nowrap">
        Новогодний экспресс
      </span>
    </span>
  </div>
);

export const CyberonIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 20,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
    <polygon
      points="12,2 21,7 21,17 12,22 3,17 3,7"
      fill="#2F80ED"
      stroke="#CFE6FF"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <polygon points="12,5 18,8.5 18,15.5 12,19 6,15.5 6,8.5" fill="#1B3A6B" />
    <text
      x="12"
      y="15.2"
      textAnchor="middle"
      fontSize="9"
      fontWeight="900"
      fill="#F5B324"
      fontFamily="Nunito, sans-serif"
    >
      K
    </text>
  </svg>
);

export const StarIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 20,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
    <path
      d="M12 2.4l2.8 5.67 6.26.91-4.53 4.41 1.07 6.23L12 16.68l-5.6 2.94 1.07-6.23-4.53-4.41 6.26-.91L12 2.4z"
      fill="#F5B324"
      stroke="#8A5326"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="10.2" cy="9.5" r="1.4" fill="#FFF9F2" opacity="0.6" />
  </svg>
);

export const GiftIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 22,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
    <rect x="4" y="10" width="16" height="11" rx="2" fill="#E23B3B" stroke="#FFF9F2" strokeWidth="1.2" />
    <rect x="3" y="6.8" width="18" height="4.2" rx="1.4" fill="#C62B2B" stroke="#FFF9F2" strokeWidth="1.1" />
    <rect x="10.6" y="6.8" width="2.8" height="14.2" fill="#F5B324" />
    <path d="M12 6.8C9.8 6.8 8 5.3 8.5 4c.6-1.4 3-.4 3.5 2.8z" fill="#F5B324" />
    <path d="M12 6.8c2.2 0 4-1.5 3.5-2.8-.6-1.4-3-.4-3.5 2.8z" fill="#F5B324" />
  </svg>
);

export const MiniHouseIcon: React.FC<{
  state: 'locked' | 'current' | 'done';
  num: number;
}> = ({ state, num }) => {
  const roof =
    state === 'done' ? '#F5B324' : state === 'current' ? '#E23B3B' : '#3A5885';
  const wall =
    state === 'done' ? '#D69656' : state === 'current' ? '#B9793F' : '#253D63';
  const win = state === 'locked' ? '#12294A' : '#FFE27A';
  const stroke = state === 'current' ? '#FFF9F2' : state === 'done' ? '#FFE8A1' : '#5878A8';

  return (
    <svg width="26" height="24" viewBox="0 0 26 24" aria-hidden="true">
      <path d="M3 11L13 3L23 11" fill={roof} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="5" y="10.5" width="16" height="11" rx="1.5" fill={wall} stroke={stroke} strokeWidth="1.2" />
      <rect x="8.5" y="13" width="3.5" height="3.5" rx="0.6" fill={win} />
      <rect x="14" y="13" width="3.5" height="3.5" rx="0.6" fill={win} />
      <text
        x="13"
        y="10.5"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="900"
        fill="#12294A"
        opacity="0.0"
      >
        {num}
      </text>
    </svg>
  );
};

export const ResidentPortrait: React.FC<{
  kind: HouseDefinition['residentEmojiKey'];
  size?: number;
}> = ({ kind, size = 64 }) => {
  const styles: Record<
    HouseDefinition['residentEmojiKey'],
    { bg: string; hat: string; coat: string; scarf: string; skin: string }
  > = {
    keeper: { bg: '#CBE5FF', hat: '#1B3A6B', coat: '#2E7D5B', scarf: '#F5B324', skin: '#F4C9A4' },
    dasha: { bg: '#D4EBFF', hat: '#E23B3B', coat: '#2F80ED', scarf: '#FFF9F2', skin: '#F3C7A0' },
    sonya: { bg: '#FFE8D2', hat: '#D64B8A', coat: '#8A5326', scarf: '#F5B324', skin: '#F8D4B4' },
    grandma: { bg: '#FFE3CC', hat: '#8A5326', coat: '#2E7D5B', scarf: '#E23B3B', skin: '#F5CCA8' },
    twins: { bg: '#BBD1F0', hat: '#2F80ED', coat: '#D64B8A', scarf: '#FFF9F2', skin: '#F4C8A2' },
    anya: { bg: '#A9C8EB', hat: '#F5B324', coat: '#E23B3B', scarf: '#FFF9F2', skin: '#F7D2B2' },
    home: { bg: '#1B3A6B', hat: '#E23B3B', coat: '#F5B324', scarf: '#2E7D5B', skin: '#F6CCA6' },
  };
  const s = styles[kind];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="block" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={s.bg} />
      {kind === 'twins' ? (
        <>
          {/* Left twin */}
          <path d="M8 62c0-11 7-17 15-17s15 6 15 17" fill="#2F80ED" />
          <circle cx="23" cy="34" r="10" fill={s.skin} />
          <path d="M13 31c1-8 19-8 20 0z" fill="#D64B8A" />
          <circle cx="23" cy="22" r="3" fill="#FFF9F2" />
          {/* Right twin */}
          <path d="M27 62c0-11 7-17 15-17s15 6 15 17" fill="#D64B8A" />
          <circle cx="42" cy="36" r="10" fill={s.skin} />
          <path d="M32 33c1-8 19-8 20 0z" fill="#2F80ED" />
          <circle cx="42" cy="24" r="3" fill="#FFF9F2" />
          {/* Simple happy eyes */}
          <circle cx="20" cy="35" r="1.4" fill="#12294A" />
          <circle cx="26" cy="35" r="1.4" fill="#12294A" />
          <circle cx="39" cy="37" r="1.4" fill="#12294A" />
          <circle cx="45" cy="37" r="1.4" fill="#12294A" />
          <path d="M20 39c2 1.8 4 1.8 6 0" stroke="#8A5326" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M39 41c2 1.8 4 1.8 6 0" stroke="#8A5326" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M12 64c0-14 9-22 20-22s20 8 20 22" fill={s.coat} />
          <rect x="20" y="42" width="24" height="7" rx="3.5" fill={s.scarf} />
          <circle cx="32" cy="31" r="13" fill={s.skin} />
          {/* Hat or cozy hair */}
          <path d="M18 28c1-11 27-11 28 0z" fill={s.hat} />
          <rect x="17" y="25" width="30" height="5" rx="2.5" fill="#FFF9F2" />
          <circle cx="32" cy="15" r="4" fill="#FFF9F2" />
          {/* Simple friendly face */}
          <circle cx="27" cy="32" r="1.8" fill="#12294A" />
          <circle cx="37" cy="32" r="1.8" fill="#12294A" />
          <circle cx="23.5" cy="35.5" r="2.2" fill="#E23B3B" opacity="0.28" />
          <circle cx="40.5" cy="35.5" r="2.2" fill="#E23B3B" opacity="0.28" />
          <path d="M28 36.5c2.2 2.4 5.8 2.4 8 0" stroke="#8A5326" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {kind === 'grandma' && (
            <>
              <circle cx="27" cy="32" r="4.2" stroke="#12294A" strokeWidth="1.2" fill="none" />
              <circle cx="37" cy="32" r="4.2" stroke="#12294A" strokeWidth="1.2" fill="none" />
              <line x1="31.2" y1="32" x2="32.8" y2="32" stroke="#12294A" strokeWidth="1.2" />
            </>
          )}
          {kind === 'keeper' && (
            <path d="M24 38c3 5 13 5 16 0" fill="#FFF9F2" stroke="#DDE6F2" strokeWidth="1" />
          )}
        </>
      )}
      {/* Waving hand */}
      <circle cx="51" cy="40" r="4.5" fill={s.skin} />
    </svg>
  );
};

export const BearMiniAvatar: React.FC<{ scarfColor?: string; size?: number }> = ({
  scarfColor = '#E23B3B',
  size = 44,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
    <circle cx="24" cy="24" r="23" fill="#CFE6FF" stroke="#1B3A6B" strokeWidth="2" />
    {/* Hood ears */}
    <circle cx="13" cy="14" r="5" fill="#D99B26" />
    <circle cx="35" cy="14" r="5" fill="#D99B26" />
    {/* Santa hat */}
    <path d="M14 15c2-8 16-10 21-3l-2 4H14z" fill="#E23B3B" />
    <rect x="13" y="13" width="21" height="4" rx="2" fill="#FFF9F2" />
    <circle cx="36" cy="12" r="3" fill="#FFF9F2" />
    {/* Face */}
    <circle cx="24" cy="26" r="11" fill="#8A5326" />
    <ellipse cx="24" cy="29.5" rx="5.5" ry="4" fill="#F2CFA0" />
    <circle cx="20" cy="24.5" r="1.8" fill="#12294A" />
    <circle cx="28" cy="24.5" r="1.8" fill="#12294A" />
    <ellipse cx="24" cy="28" rx="2" ry="1.3" fill="#12294A" />
    {/* Scarf */}
    <rect x="13" y="34.5" width="22" height="5.5" rx="2.7" fill={scarfColor} />
    <rect x="17" y="34.5" width="3.5" height="5.5" fill="#FFF9F2" opacity="0.85" />
    <rect x="26" y="34.5" width="3.5" height="5.5" fill="#FFF9F2" opacity="0.85" />
  </svg>
);

export const PawPointer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="14.5" r="4.8" fill="#F5B324" stroke="#12294A" strokeWidth="1.5" />
    <circle cx="7.5" cy="9.5" r="2.1" fill="#F5B324" stroke="#12294A" strokeWidth="1.3" />
    <circle cx="12" cy="7.5" r="2.1" fill="#F5B324" stroke="#12294A" strokeWidth="1.3" />
    <circle cx="16.5" cy="9.5" r="2.1" fill="#F5B324" stroke="#12294A" strokeWidth="1.3" />
  </svg>
);
