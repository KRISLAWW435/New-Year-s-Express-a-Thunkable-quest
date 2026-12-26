import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  Hand,
  Laptop,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio';
import { VERBATIM_GREETINGS } from '../data';
import { PhoneCardPreview } from './PhoneCardPreview';

interface VideoScene {
  id: number;
  label: string;
  title: string;
  hint: string;
  videoSrc: string;
  poster: string;
}

// Strict playback order: Scene 1 -> Scene 2 -> Scene 3 -> Scene 4
const SCENES: VideoScene[] = [
  {
    id: 0,
    label: 'Старт',
    title: 'Сделаем открытку!',
    hint: 'Помаши мишке и узнай план',
    videoSrc: './assets/aistudio/_____1_b63cd9e8.mp4',
    poster: './src/assets/images/comic_bear_welcome_1798203565836.jpg',
  },
  {
    id: 1,
    label: 'Блоки',
    title: 'Код — как LEGO!',
    hint: 'Собери 3 блока в программу',
    videoSrc: './assets/aistudio/_____2_5873a594.mp4',
    poster: './src/assets/images/comic_bear_blocks_1798203567324.jpg',
  },
  {
    id: 2,
    label: 'Два сайта',
    title: 'У нас два экрана',
    hint: 'Слева — подсказки, справа — мастерская',
    videoSrc: './assets/aistudio/_____3_00462f5d.mp4',
    poster: './src/assets/images/comic_bear_two_sites_1798203570012.jpg',
  },
  {
    id: 3,
    label: 'Финал',
    title: 'Твоя открытка!',
    hint: 'Нажми красную кнопку и смени фон',
    videoSrc: './assets/aistudio/_____4_fc269aff.mp4',
    poster: './src/assets/images/comic_bear_postcard_1798203571355.jpg',
  },
];

const INTERACTIVE_BLOCKS = [
  {
    id: 'when',
    slotLabel: '1. Событие',
    label: 'Когда нажали на кнопку',
    color: '#F5B324',
    border: '#C2880E',
    text: '#12294A',
  },
  {
    id: 'set',
    slotLabel: '2. Действие',
    label: 'Поменяй текст открытки',
    color: '#2E7D5B',
    border: '#1B523A',
    text: '#FFFFFF',
  },
  {
    id: 'random',
    slotLabel: '3. Случайный выбор',
    label: 'Возьми любое пожелание',
    color: '#2F80ED',
    border: '#1A56B0',
    text: '#FFFFFF',
  },
];

const PLAN_ITEMS = [
  { step: '1', label: 'Выберем зимний фон', color: '#2F80ED' },
  { step: '2', label: 'Добавим красную кнопку', color: '#E23B3B' },
  { step: '3', label: 'Научим дарить пожелания', color: '#F5B324' },
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

interface IntroQuestGuideProps {
  childName: string;
  reducedMotion: boolean;
  onJumpToStart: () => void;
}

export const IntroQuestGuide: React.FC<IntroQuestGuideProps> = ({
  childName,
  reducedMotion,
  onJumpToStart,
}) => {
  const [videoOpen, setVideoOpen] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Side interactive mini-games state
  const [waveCount, setWaveCount] = useState(0);
  const [snappedBlocks, setSnappedBlocks] = useState<string[]>([]);
  const [testedWish, setTestedWish] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scene = SCENES[sceneIdx];
  const nextScene = sceneIdx < SCENES.length - 1 ? SCENES[sceneIdx + 1] : null;
  const greetingName = childName.trim() ? `, ${childName.trim()}` : '';

  const openVideo = () => {
    soundEngine.playPop();
    setSceneIdx(0);
    setVideoFinished(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    setWaveCount(0);
    setSnappedBlocks([]);
    setTestedWish(null);
    setVideoOpen(true);
  };

  const closeVideo = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    setVideoOpen(false);
    setIsPlaying(false);
  }, []);

  const goToScene = useCallback(
    (idx: number, autoStart = true) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, idx));
      setVideoFinished(false);
      setProgress(0);
      setCurrentTime(0);
      setIsPlaying(autoStart);
      if (clamped === sceneIdx && videoRef.current) {
        videoRef.current.currentTime = 0;
        if (autoStart) {
          void videoRef.current.play().catch(() => {
            setIsPlaying(false);
          });
        }
        return;
      }
      setDuration(0);
      setSceneIdx(clamped);
    },
    [sceneIdx]
  );

  const togglePlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (videoFinished) {
      goToScene(0, true);
      return;
    }
    if (vid.paused) {
      void vid.play().catch(() => undefined);
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, [videoFinished, goToScene]);

  // Suspend background music while video modal is open so voiceover is crystal clear
  useEffect(() => {
    soundEngine.setBgmSuspended(videoOpen);
    return () => {
      soundEngine.setBgmSuspended(false);
    };
  }, [videoOpen]);

  // Lock body scroll while fullscreen video modal is open
  useEffect(() => {
    if (!videoOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [videoOpen]);

  // Auto-play active scene when modal opens or sceneIdx changes
  useEffect(() => {
    if (!videoOpen || videoFinished) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    const promise = vid.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [videoOpen, sceneIdx, videoFinished]);

  // Sync mute state immediately without resetting playback time
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, sceneIdx, videoOpen]);

  // Keyboard controls inside modal
  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeVideo();
        return;
      }
      if (e.key === 'ArrowRight') {
        goToScene(sceneIdx + 1, true);
        return;
      }
      if (e.key === 'ArrowLeft') {
        goToScene(sceneIdx - 1, true);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === ' ' && tag !== 'BUTTON' && tag !== 'A' && tag !== 'INPUT') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoOpen, closeVideo, goToScene, sceneIdx, togglePlay]);

  const handleVideoEnded = () => {
    if (sceneIdx < SCENES.length - 1) {
      setSceneIdx((prev) => prev + 1);
      setProgress(0);
      setCurrentTime(0);
      setIsPlaying(true);
    } else {
      setProgress(1);
      setIsPlaying(false);
      setVideoFinished(true);
      soundEngine.playTwinkle();
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const d = vid.duration || 0;
    const t = vid.currentTime || 0;
    setCurrentTime(t);
    setDuration(d);
    setProgress(d > 0 ? Math.min(1, t / d) : 0);
  };

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setDuration(vid.duration || 0);
  };

  const handleWave = () => {
    soundEngine.playTwinkle();
    setWaveCount((c) => c + 1);
  };

  const handleSnapBlock = (id: string) => {
    if (snappedBlocks.includes(id)) return;
    soundEngine.playCopy();
    setSnappedBlocks((prev) => [...prev, id]);
  };

  const handleTestProgram = () => {
    soundEngine.playPop();
    const next = VERBATIM_GREETINGS[Math.floor(Math.random() * VERBATIM_GREETINGS.length)];
    setTestedWish(next);
  };

  const allBlocksDone = snappedBlocks.length === INTERACTIVE_BLOCKS.length;

  return (
    <>
      <section
        id="quest-preview"
        className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-28 px-4 pb-10 pt-2 sm:px-8"
        aria-labelledby="quest-preview-title"
      >
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.42fr_0.9fr]">
          {/* LEFT: Big inviting Video Cover */}
          <div className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[32px] bg-[#12294A] shadow-[0_20px_48px_rgba(14,30,54,0.22)] ring-4 ring-white/85 sm:min-h-[420px]">
            <img
              src={SCENES[0].poster}
              alt="Мишка на санках приглашает посмотреть видео"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14,30,54,0.08) 0%, rgba(14,30,54,0.28) 52%, rgba(14,30,54,0.88) 100%)',
              }}
            />

            <button
              type="button"
              onClick={openVideo}
              aria-label="Запустить видео с мишкой"
              className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E23B3B] text-white shadow-[0_10px_30px_rgba(226,59,59,0.5)] ring-4 ring-white/90 transition-transform hover:scale-110 active:scale-95 cursor-pointer sm:h-24 sm:w-24"
            >
              <Play className="ml-1 h-9 w-9 fill-current sm:h-11 sm:w-11" />
            </button>

            <div className="relative z-10 p-6 sm:p-8">
              <h2
                id="quest-preview-title"
                className="max-w-xl font-display text-3xl font-black leading-tight text-[#FFF9F2] drop-shadow sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Видео с мишкой{greetingName}
              </h2>
              <p className="mt-1.5 font-display text-sm font-bold text-[#FFE9A6] sm:text-base">
                4 короткие части · со звуком
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openVideo}
                  className="inline-flex min-h-[58px] items-center gap-2.5 rounded-2xl bg-[#E23B3B] px-7 font-display text-lg font-black text-white shadow-[0_6px_0_#9E2121] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                >
                  <Play className="h-6 w-6 fill-current" />
                  <span>Смотреть видео</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Rich Midnight Winter Showcase framing the upgraded PhoneCardPreview */}
          <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-[32px] bg-gradient-to-b from-[#173560] via-[#12294A] to-[#0C1B33] p-5 text-center shadow-[0_22px_50px_rgba(12,27,51,0.34)] ring-2 ring-[#F5B324]/55 sm:p-6">
            {/* Subtle festive glow behind phone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-[#3A82F6]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-[#F5B324]/20 blur-3xl"
            />

            <div className="relative z-10 mb-3">
              <h3 className="font-display text-xl font-black text-[#FFF9F2] sm:text-2xl">
                Вот что ты соберёшь
              </h3>
              <p className="mt-0.5 font-display text-xs font-bold text-[#CFE6FF]">
                Нажми кнопку и попробуй 3 фона
              </p>
            </div>

            <div className="relative z-10 flex w-full flex-1 items-center justify-center">
              <PhoneCardPreview childName={childName} reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>

        {/* Short visual 2-site reminder */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl bg-[#FFF9F2]/94 p-4 shadow-sm ring-1 ring-[#CFE6FF] sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE9E9] text-[#E23B3B]">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-lg font-black text-[#12294A]">
                1. Этот сайт — подсказки
              </div>
              <div className="text-sm font-medium text-[#1B3A6B]">
                Здесь картинки, мишка и подарки
              </div>
            </div>
          </div>

          <a
            href="https://x.thunkable.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9F2]/94 p-4 shadow-sm ring-2 ring-[#9CC8F5] transition-transform hover:-translate-y-0.5 sm:p-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E5F1FF] text-[#2F80ED]">
                <Laptop className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-lg font-black text-[#12294A]">
                  2. Thunkable — мастерская
                </div>
                <div className="text-sm font-medium text-[#1B3A6B]">
                  Тут собираем приложение
                </div>
              </div>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-[#2F80ED]" />
          </a>
        </div>
      </section>

      {/* FULLSCREEN SEQUENTIAL VIDEO PLAYER + COHESIVE WINTER SIDE INTERACTIVE PANEL */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-[#091426] text-[#FFF9F2]"
          role="dialog"
          aria-modal="true"
          aria-label="Видео с мишкой"
        >
          {/* Top Bar */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B172A]/95 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="font-display text-base font-black text-[#F5B324] sm:text-lg">
                {scene.title}
              </span>
              <span className="hidden text-xs font-bold text-[#CFE6FF] sm:inline">
                ({sceneIdx + 1} из {SCENES.length})
              </span>
            </div>

            {/* Scene Tabs */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Части видео">
              {SCENES.map((s, idx) => {
                const active = idx === sceneIdx;
                const passed = idx < sceneIdx || (videoFinished && idx === sceneIdx);
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      soundEngine.playPop();
                      goToScene(idx, true);
                    }}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 font-display text-xs font-black transition-all cursor-pointer sm:text-sm ${
                      active
                        ? 'bg-[#F5B324] text-[#12294A] shadow'
                        : passed
                          ? 'bg-[#34A853]/30 text-[#CFF5DA] hover:bg-[#34A853]/45'
                          : 'bg-white/12 text-[#CFE6FF] hover:bg-white/20'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    <span className="hidden md:inline">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
                className={`inline-flex h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-black cursor-pointer sm:text-sm ${
                  isMuted ? 'bg-white/15 text-[#CFE6FF]' : 'bg-[#34A853] text-white'
                }`}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span className="hidden sm:inline">{isMuted ? 'Без звука' : 'Звук вкл'}</span>
              </button>

              <button
                type="button"
                onClick={closeVideo}
                aria-label="Закрыть видео"
                className="inline-flex h-[40px] items-center gap-1.5 rounded-xl bg-white/15 px-3.5 text-xs font-black text-white hover:bg-[#E23B3B] cursor-pointer sm:text-sm"
              >
                <X className="h-5 w-5" />
                <span className="hidden sm:inline">Закрыть</span>
              </button>
            </div>
          </div>

          {/* Main 2-column area: Video (left) + Winter Glass Interactive Panel (right) */}
          <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-3 overflow-y-auto p-3 sm:gap-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_350px] lg:grid-rows-1 lg:overflow-hidden">
            {/* LEFT: Video Stage + Controls */}
            <div className="flex min-h-0 flex-col justify-center gap-3">
              <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-[24px] bg-[#0B172A] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
                {/* Soft blurred ambient backdrop eliminates harsh black letterbox bars */}
                <img
                  src={scene.poster}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#091426]/40"
                />

                <video
                  ref={videoRef}
                  key={scene.videoSrc}
                  src={scene.videoSrc}
                  poster={scene.poster}
                  playsInline
                  autoPlay
                  muted={isMuted}
                  preload="auto"
                  onClick={togglePlay}
                  onEnded={handleVideoEnded}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="relative z-10 h-full max-h-[68vh] w-full cursor-pointer object-contain lg:max-h-full"
                />

                {/* Hidden preload for next scene to keep transitions smooth */}
                {nextScene && (
                  <video
                    key={`preload-${nextScene.videoSrc}`}
                    src={nextScene.videoSrc}
                    preload="auto"
                    muted
                    playsInline
                    aria-hidden="true"
                    className="pointer-events-none hidden"
                  />
                )}

                {/* Paused indicator overlay */}
                {!isPlaying && !videoFinished && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Продолжить видео"
                    className="absolute inset-0 z-20 flex items-center justify-center bg-[#091426]/32 cursor-pointer"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E23B3B] text-white shadow-2xl ring-4 ring-white/90 transition-transform hover:scale-105">
                      <Play className="ml-1 h-9 w-9 fill-current" />
                    </span>
                  </button>
                )}

                {/* Finished overlay after Scene 4 */}
                {videoFinished && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#091426]/72 p-6 text-center backdrop-blur-[3px]">
                    <div
                      className={`max-w-md rounded-[28px] bg-[#FFF9F2] p-6 text-[#12294A] shadow-2xl ring-4 ring-[#F5B324] ${
                        reducedMotion ? '' : 'anim-block-snap'
                      }`}
                    >
                      <h3 className="font-display text-2xl font-black sm:text-3xl">
                        Ура! Всё готово!
                      </h3>
                      <p className="mt-1.5 font-display text-base font-bold text-[#1B3A6B]">
                        Погнали за первым подарком!
                      </p>
                      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playPop();
                            goToScene(0, true);
                          }}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E5F1FF] px-5 font-display text-sm font-black text-[#12294A] hover:bg-[#D4E7FF] cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>Ещё раз</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playPop();
                            closeVideo();
                            onJumpToStart();
                          }}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#34A853] px-6 font-display text-base font-black text-white shadow-[0_4px_0_#1E7535] cursor-pointer"
                        >
                          <span>К подаркам!</span>
                          <ArrowRight className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Transport & 4-Segment Progress Bar */}
              <div className="flex flex-col gap-2.5 rounded-2xl bg-[#0F203B] px-4 py-3 ring-1 ring-white/10">
                <div className="flex items-center gap-1.5" aria-label="Прогресс видео">
                  {SCENES.map((s, idx) => {
                    const fillPct =
                      idx < sceneIdx || (videoFinished && idx === sceneIdx)
                        ? 100
                        : idx === sceneIdx
                          ? Math.round(progress * 100)
                          : 0;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playPop();
                          goToScene(idx, true);
                        }}
                        title={s.title}
                        aria-label={`Перейти к: ${s.title}`}
                        className="group relative h-3 flex-1 overflow-hidden rounded-full bg-white/15 py-0.5 cursor-pointer"
                      >
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-[#F5B324] transition-[width] duration-150"
                          style={{ width: `${fillPct}%` }}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E23B3B] text-white shadow hover:bg-[#cc2f2f] cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playPop();
                        goToScene(0, true);
                      }}
                      title="Смотреть с начала"
                      aria-label="Смотреть с начала"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-white hover:bg-white/22 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>

                    <span className="ml-1 font-display text-xs font-bold tabular-nums text-[#CFE6FF] sm:text-sm">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={sceneIdx === 0}
                      onClick={() => {
                        soundEngine.playPop();
                        goToScene(sceneIdx - 1, true);
                      }}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/12 px-3.5 font-display text-xs font-black text-white disabled:opacity-35 hover:bg-white/22 cursor-pointer sm:text-sm"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Назад</span>
                    </button>

                    {sceneIdx < SCENES.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playPop();
                          goToScene(sceneIdx + 1, true);
                        }}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#2F80ED] px-4 font-display text-xs font-black text-white hover:bg-[#236CD1] cursor-pointer sm:text-sm"
                      >
                        <span>Дальше</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playPop();
                          closeVideo();
                          onJumpToStart();
                        }}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#34A853] px-4 font-display text-xs font-black text-white hover:bg-[#2b8f46] cursor-pointer sm:text-sm"
                      >
                        <span>К подаркам!</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Cohesive Midnight-Winter Interactive Panel */}
            <aside
              key={`panel-${scene.id}`}
              className={`relative flex flex-col justify-between gap-4 overflow-hidden rounded-[24px] bg-gradient-to-b from-[#163056] via-[#102342] to-[#0B172B] p-4 text-[#FFF9F2] shadow-[0_20px_48px_rgba(0,0,0,0.4)] ring-1 ring-[#F5B324]/35 sm:p-5 lg:overflow-y-auto ${
                reducedMotion ? '' : 'anim-scene-enter'
              }`}
              aria-label="Интерактивная карточка шага"
            >
              {/* Soft warm top ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 right-0 h-36 w-48 rounded-full bg-[#F5B324]/18 blur-3xl"
              />

              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-black leading-tight text-[#FFF9F2] sm:text-2xl">
                    {scene.title}
                  </h3>
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#F5B324]" />
                </div>
                <p className="mt-0.5 text-xs font-bold text-[#CFE6FF] sm:text-[13px]">
                  {scene.hint}
                </p>

                {/* Scene 1: Wave + Visual 3-step roadmap */}
                {sceneIdx === 0 && (
                  <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2.5">
                      {PLAN_ITEMS.map((item) => (
                        <div
                          key={item.step}
                          className="flex items-center gap-3 rounded-2xl bg-white/8 px-3.5 py-3 ring-1 ring-white/10"
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-black text-white shadow"
                            style={{ backgroundColor: item.color }}
                          >
                            {item.step}
                          </span>
                          <span className="font-display text-sm font-extrabold text-[#FFF9F2]">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={handleWave}
                        className="inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#FFCD4D] to-[#F5B324] px-4 font-display text-base font-black text-[#12294A] shadow-[0_5px_0_#B57F0B] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                      >
                        <Hand className="h-6 w-6" />
                        <span>{waveCount === 0 ? 'Помахать мишке!' : `Привет! ×${waveCount}`}</span>
                      </button>

                      {waveCount > 0 && (
                        <div className="anim-block-snap rounded-xl bg-[#F5B324]/18 px-3 py-2 text-center font-display text-xs font-black text-[#FFE9A6] ring-1 ring-[#F5B324]/45">
                          Мишка машет лапой в ответ!
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Scene 2: Real mini jigsaw-block program builder */}
                {sceneIdx === 1 && (
                  <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                    {/* Top Program Slot Workspace */}
                    <div className="flex flex-col gap-1.5 rounded-2xl bg-[#081224]/80 p-3 ring-1 ring-white/12">
                      <div className="mb-1 font-display text-[10px] font-black uppercase tracking-wider text-[#9CC8F5]">
                        Твоя программа
                      </div>
                      {INTERACTIVE_BLOCKS.map((blk) => {
                        const placed = snappedBlocks.includes(blk.id);
                        return (
                          <div
                            key={`slot-${blk.id}`}
                            className={`flex min-h-[42px] items-center justify-between rounded-xl px-3 font-display text-xs font-black transition-all ${
                              placed ? 'anim-block-snap shadow-md' : 'border border-dashed border-white/25 bg-white/5 text-white/45'
                            }`}
                            style={
                              placed
                                ? {
                                    backgroundColor: blk.color,
                                    color: blk.text,
                                    boxShadow: `0 3px 0 ${blk.border}`,
                                  }
                                : undefined
                            }
                          >
                            <span>{placed ? blk.label : blk.slotLabel}</span>
                            {placed && <Check className="h-4 w-4 shrink-0" />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Block Tray or Test Result */}
                    {!allBlocksDone ? (
                      <div className="flex flex-col gap-2">
                        <div className="font-display text-[10px] font-black uppercase tracking-wider text-[#FFE9A6]">
                          Нажми блоки по очереди:
                        </div>
                        {INTERACTIVE_BLOCKS.filter((b) => !snappedBlocks.includes(b.id)).map((blk) => (
                          <button
                            key={`tray-${blk.id}`}
                            type="button"
                            onClick={() => handleSnapBlock(blk.id)}
                            className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 font-display text-xs font-black transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                            style={{
                              backgroundColor: blk.color,
                              color: blk.text,
                              boxShadow: `0 4px 0 ${blk.border}`,
                            }}
                          >
                            <span>+ {blk.label}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="anim-block-snap flex flex-col gap-3">
                        {testedWish && (
                          <div className="anim-block-snap rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF3D6] px-4 py-3.5 text-center shadow-[0_10px_28px_rgba(245,179,36,0.32)] ring-3 ring-[#F5B324]">
                            <div className="mb-1 text-[11px] font-black uppercase tracking-wider text-[#B57D0C]">
                              На экране открытки:
                            </div>
                            <p className="font-display text-base font-black leading-snug text-[#12294A] sm:text-lg">
                              «{testedWish}»
                            </p>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={handleTestProgram}
                          className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#E23B3B] px-4 font-display text-base font-black text-white shadow-[0_5px_0_#9E2121] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                        >
                          <Sparkles className="h-5 w-5" />
                          <span>{testedWish ? 'Запустить ещё раз!' : 'Запустить код!'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Scene 3: Two glowing mini tablet cards mirroring Scene 3 */}
                {sceneIdx === 2 && (
                  <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                    <div className="flex flex-col gap-3">
                      <div className="rounded-2xl bg-white/8 p-3.5 ring-2 ring-[#F5B324]/60">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E23B3B] text-white shadow">
                            <BookOpen className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-display text-sm font-black text-[#FFF9F2]">
                              1. Этот сайт
                            </div>
                            <div className="text-xs font-bold text-[#FFE9A6]">
                              Здесь ты сейчас
                            </div>
                          </div>
                        </div>
                        <p className="mt-2.5 text-xs font-medium leading-snug text-[#CFE6FF]">
                          Карта деревни, подсказки, картинки и подарки для открытки.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#2F80ED]/18 p-3.5 ring-2 ring-[#5AA3FF]/70">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F80ED] text-white shadow">
                            <Laptop className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-display text-sm font-black text-[#FFF9F2]">
                              2. Thunkable
                            </div>
                            <div className="text-xs font-bold text-[#9CC8F5]">
                              Твоя мастерская
                            </div>
                          </div>
                        </div>
                        <p className="mt-2.5 text-xs font-medium leading-snug text-[#CFE6FF]">
                          Там собираем саму открытку из цветных блоков.
                        </p>
                        <a
                          href="https://x.thunkable.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-[#2F80ED] px-3 font-display text-xs font-black text-white shadow-[0_3px_0_#1A56B0] hover:bg-[#256DD1]"
                        >
                          <span>Открыть Thunkable</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 rounded-xl bg-white/6 px-3 py-2.5 text-center font-display text-xs font-bold text-[#CFE6FF] ring-1 ring-white/10">
                      <ArrowLeftRight className="h-4 w-4 text-[#F5B324]" />
                      <span>Переключай вкладки по шагам</span>
                    </div>
                  </div>
                )}

                {/* Scene 4: Full tall glowing PhoneCardPreview matching the bear's phone! */}
                {sceneIdx === 3 && (
                  <div className="mt-3 flex flex-1 flex-col items-center justify-center">
                    <PhoneCardPreview
                      childName={childName}
                      reducedMotion={reducedMotion}
                      compact
                    />
                  </div>
                )}
              </div>

              {/* Bottom CTA inside side panel */}
              <div className="relative z-10 border-t border-white/12 pt-3">
                {sceneIdx < SCENES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      goToScene(sceneIdx + 1, true);
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2F80ED] px-4 font-display text-sm font-black text-white shadow-[0_4px_0_#1A56B0] hover:bg-[#256DD1] cursor-pointer"
                  >
                    <span>
                      Дальше: {SCENES[sceneIdx + 1].label}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      closeVideo();
                      onJumpToStart();
                    }}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#34A853] px-4 font-display text-base font-black text-white shadow-[0_4px_0_#1E7535] hover:bg-[#2b8f46] cursor-pointer"
                  >
                    <span>К первому подарку!</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                )}
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
};
