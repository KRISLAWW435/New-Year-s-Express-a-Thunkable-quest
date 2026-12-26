import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Gift, Smile, X } from 'lucide-react';
import { soundEngine } from './audio';
import { BackgroundGiftsModal } from './components/BackgroundGiftsModal';
import { Header } from './components/Header';
import { MemePostcardModal } from './components/MemePostcardModal';
import { MittenHelper } from './components/MittenHelper';
import { TaskModal } from './components/TaskModal';
import { SCREENSHOT_TITLES, ThunkableVisual } from './components/ThunkableVisual';
import { VillageScene } from './components/VillageScene';
import {
  getMemeForHouse,
  getUnlockedMemesForState,
  HOUSES,
  MEME_STATION_HOUSE_IDS,
  pickRandomButtonBgOrder,
  pickRandomGrandmaBgIds,
  SCARF_COLORS,
  VERBATIM_GREETINGS,
} from './data';
import { clearQuestState, copyToClipboard, loadQuestState, saveQuestState } from './storage';
import type { BearPose, MemeStyleConfig, MonitorMode, QuestState, ScreenshotId } from './types';

export default function App() {
  const [state, setState] = useState<QuestState>(() => loadQuestState());
  const [activeHouseId, setActiveHouseId] = useState<number>(() => {
    const initial = loadQuestState();
    return Math.min(initial.currentHouse, HOUSES.length);
  });
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [monitorMode, setMonitorMode] = useState<MonitorMode>('task');
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [lastReward, setLastReward] = useState<{ cyberons: number; stars: number } | null>(null);
  const [foundTargets, setFoundTargets] = useState<string[]>([]);
  const [orderSelection, setOrderSelection] = useState<string[]>([]);
  const [bearPose, setBearPose] = useState<BearPose>('wave');
  const [celebratingHouseId, setCelebratingHouseId] = useState<number | null>(null);
  const [zoomShot, setZoomShot] = useState<ScreenshotId | null>(null);
  const [zoomRealImg, setZoomRealImg] = useState<{
    url: string;
    label: string;
    caption: string;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [bgGiftsOpen, setBgGiftsOpen] = useState(false);
  const [activeMemeId, setActiveMemeId] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const activeHouse = HOUSES.find((h) => h.id === activeHouseId) ?? HOUSES[0];

  useEffect(() => {
    saveQuestState(state);
  }, [state]);

  useEffect(() => {
    soundEngine.initBackgroundMusic();
  }, []);

  useEffect(() => {
    soundEngine.setEnabled(state.settings.sound);
    soundEngine.setVolume(state.settings.volume ?? 0.4);
  }, [state.settings.sound, state.settings.volume]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', state.settings.motion);
  }, [state.settings.motion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoomShot) {
        setZoomShot(null);
      } else if (zoomRealImg) {
        setZoomRealImg(null);
      } else if (activeMemeId) {
        setActiveMemeId(null);
      } else if (bgGiftsOpen) {
        setBgGiftsOpen(false);
      } else if (taskModalOpen) {
        setTaskModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeMemeId, bgGiftsOpen, taskModalOpen, zoomRealImg, zoomShot]);

  const showToast = useCallback((text: string) => {
    setToast(text);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const scrollToElement = useCallback(
    (elementId: string) => {
      const el = document.getElementById(elementId);
      if (!el) return;
      el.scrollIntoView({
        behavior: state.settings.motion ? 'auto' : 'smooth',
        block: 'center',
      });
    },
    [state.settings.motion]
  );

  const openHouseModal = useCallback(
    (houseId: number, initialMode: MonitorMode = 'task') => {
      const prog = state.houses.find((h) => h.id === houseId);
      if (!prog) return;
      if (prog.status === 'locked') {
        soundEngine.playGentleNudge();
        showToast('Сначала доставь подарок в предыдущий дом!');
        return;
      }
      soundEngine.playMonitorHum();
      setActiveHouseId(houseId);
      setMonitorMode(initialMode);
      setHintLevel(0);
      setWrongCount(0);
      setFeedbackMsg(null);
      setLastReward(null);
      setFoundTargets([]);
      setOrderSelection([]);
      setBearPose('wave');
      setTaskModalOpen(true);
    },
    [showToast, state.houses]
  );

  const handleHeaderHouseClick = useCallback(
    (houseId: number) => {
      const prog = state.houses.find((h) => h.id === houseId);
      if (!prog) return;
      if (prog.status === 'locked') {
        soundEngine.playGentleNudge();
        showToast('Сначала доставь предыдущий подарок!');
        return;
      }
      soundEngine.playSled();
      setActiveHouseId(houseId);
      scrollToElement(`house-${houseId}`);
    },
    [scrollToElement, showToast, state.houses]
  );

  const handleStartQuest = useCallback(
    (childName: string) => {
      soundEngine.playSled();
      const firstTime = !state.introDone && state.cyberons === 0;
      setState((prev) => ({
        ...prev,
        introDone: true,
        childName,
        recipients: [],
      }));
      const target = Math.min(state.currentHouse, HOUSES.length);
      setActiveHouseId(target);
      scrollToElement(firstTime ? 'quest-preview' : `house-${target}`);
    },
    [scrollToElement, state.currentHouse, state.cyberons, state.introDone]
  );

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      const ok = await copyToClipboard(text);
      soundEngine.playCopy();
      showToast(ok ? `Скопировано: ${label}` : `Выдели и скопируй вручную: «${label}»`);
    },
    [showToast]
  );

  const completeHouse = useCallback(
    (houseId: number) => {
      const house = HOUSES.find((h) => h.id === houseId);
      if (!house) return;

      const existingNow = state.houses.find((h) => h.id === houseId);
      const alreadyPassedNow = existingNow?.passed ?? false;
      const hintsUsedNow = existingNow?.hintsUsed ?? 0;
      const cyberonGain = alreadyPassedNow ? 0 : house.cyberons;
      const noHintStarBonus = !alreadyPassedNow && hintsUsedNow === 0 ? 2 : 0;

      setLastReward({ cyberons: cyberonGain, stars: noHintStarBonus });

      setState((prev) => {
        const existing = prev.houses.find((h) => h.id === houseId);
        const alreadyPassed = existing?.passed ?? false;
        const hintsUsed = existing?.hintsUsed ?? 0;
        const cGain = alreadyPassed ? 0 : house.cyberons;
        const sGain = !alreadyPassed && hintsUsed === 0 ? 2 : 0;

        return {
          ...prev,
          houses: prev.houses.map((h) => {
            if (h.id === houseId) return { ...h, status: 'done' as const, passed: true };
            if (h.id === houseId + 1 && h.status === 'locked') {
              return { ...h, status: 'current' as const };
            }
            return h;
          }),
          currentHouse: Math.min(Math.max(prev.currentHouse, houseId + 1), HOUSES.length + 1),
          cyberons: Math.min(10, prev.cyberons + cGain),
          stars: prev.stars + sGain,
        };
      });

      setCelebratingHouseId(houseId);
      setBearPose('give');
      setMonitorMode('delivery');
      setFeedbackMsg(null);
      setWrongCount(0);

      if (houseId === HOUSES.length) soundEngine.playFinale();
      else soundEngine.playDelivery();

      window.setTimeout(() => setCelebratingHouseId(null), 1400);
    },
    [state.houses]
  );

  const handleNeedHint = useCallback(() => {
    const nextLevel = (hintLevel < 3 ? hintLevel + 1 : 3) as 1 | 2 | 3;
    setHintLevel(nextLevel);
    setBearPose('think');
    soundEngine.playTwinkle();
    setState((prev) => ({
      ...prev,
      houses: prev.houses.map((h) =>
        h.id === activeHouseId
          ? { ...h, hintsUsed: Math.max(h.hintsUsed, nextLevel) }
          : h
      ),
    }));
    if (!taskModalOpen) {
      setTaskModalOpen(true);
      setMonitorMode('task');
    }
  }, [activeHouseId, hintLevel, taskModalOpen]);

  const registerWrongAnswer = useCallback(
    (friendlyMsg: string) => {
      soundEngine.playGentleNudge();
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      setBearPose('think');
      setFeedbackMsg(friendlyMsg);

      if (nextWrong >= 3) {
        setHintLevel(3);
        setState((prev) => ({
          ...prev,
          houses: prev.houses.map((h) =>
            h.id === activeHouseId ? { ...h, hintsUsed: Math.max(h.hintsUsed, 3) } : h
          ),
        }));
      } else if (nextWrong === 2) {
        setHintLevel((lvl) => (lvl < 2 ? 2 : lvl) as 0 | 1 | 2 | 3);
        setState((prev) => ({
          ...prev,
          houses: prev.houses.map((h) =>
            h.id === activeHouseId ? { ...h, hintsUsed: Math.max(h.hintsUsed, 2) } : h
          ),
        }));
      }
    },
    [activeHouseId, wrongCount]
  );

  const handleSubmitMc = useCallback(
    (optionId: string) => {
      if (activeHouse.quizType === 'mini-load-mc' && state.loadedGreetings.length < 3) {
        registerWrongAnswer('Сначала добавь минимум 3 поздравления в список выше!');
        return;
      }
      if (activeHouse.quizType === 'phone-test-mc' && state.postcardTaps < 3) {
        registerWrongAnswer(
          `Сначала нажми «Получить!» ещё ${3 - state.postcardTaps} раз(а)!`
        );
        return;
      }
      if (optionId === activeHouse.mcCorrectId) {
        completeHouse(activeHouse.id);
      } else {
        registerWrongAnswer(`Почти! ${activeHouse.trapNote}`);
      }
    },
    [activeHouse, completeHouse, registerWrongAnswer, state.loadedGreetings.length, state.postcardTaps]
  );

  const handleTargetClick = useCallback(
    (targetId: string) => {
      if (foundTargets.includes(targetId)) return;
      soundEngine.playPop();
      const next = [...foundTargets, targetId];
      setFoundTargets(next);
      setBearPose('pick');
      if (next.includes('label') && next.includes('button')) {
        window.setTimeout(() => completeHouse(activeHouse.id), 320);
      } else {
        showToast(targetId === 'button' ? 'Button найден! Теперь нажми Label.' : 'Label найден! Теперь нажми Button.');
      }
    },
    [activeHouse.id, completeHouse, foundTargets, showToast]
  );

  const handleOrderBlockClick = useCallback(
    (blockId: string) => {
      if (orderSelection.includes(blockId)) return;
      const next = [...orderSelection, blockId];
      setOrderSelection(next);
      soundEngine.playCopy();

      if (next.length === 3) {
        const expected = activeHouse.orderCorrectIds ?? ['when', 'set', 'random'];
        if (expected.every((id, idx) => next[idx] === id)) {
          window.setTimeout(() => completeHouse(activeHouse.id), 320);
        } else {
          setOrderSelection([]);
          registerWrongAnswer('Сначала событие кнопки → потом замена текста → потом случайный выбор!');
        }
      }
    },
    [activeHouse.id, activeHouse.orderCorrectIds, completeHouse, orderSelection, registerWrongAnswer]
  );

  const handleToggleGreeting = useCallback((greeting: string) => {
    soundEngine.playCopy();
    setState((prev) => ({
      ...prev,
      loadedGreetings: prev.loadedGreetings.includes(greeting)
        ? prev.loadedGreetings.filter((g) => g !== greeting)
        : [...prev.loadedGreetings, greeting],
    }));
  }, []);

  const handleSelectPalette = useCallback(
    (paletteId: string) => {
      soundEngine.playTwinkle();
      const shouldGrant = !state.paletteBonusClaimed;
      setState((prev) => ({
        ...prev,
        palette: paletteId,
        paletteBonusClaimed: true,
        stars: !prev.paletteBonusClaimed ? prev.stars + 1 : prev.stars,
      }));
      if (shouldGrant) showToast('Палитра выбрана! +1 звезда');
    },
    [showToast, state.paletteBonusClaimed]
  );

  const handlePostcardTap = useCallback((): string => {
    soundEngine.playPop();
    const pool = state.loadedGreetings.length >= 3 ? state.loadedGreetings : VERBATIM_GREETINGS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setState((prev) => ({ ...prev, postcardTaps: prev.postcardTaps + 1 }));
    return chosen;
  }, [state.loadedGreetings]);

  const handleCollectItem = useCallback(
    (id: string, stars: number) => {
      if (state.collected.includes(id)) return;
      soundEngine.playPop();
      setBearPose('pick');
      showToast(`Найдено! +${stars} зв.`);
      setState((prev) =>
        prev.collected.includes(id)
          ? prev
          : { ...prev, collected: [...prev.collected, id], stars: prev.stars + stars }
      );
    },
    [showToast, state.collected]
  );

  const handleOpenMeme = useCallback(
    (memeId: string) => {
      soundEngine.playTwinkle();
      setActiveMemeId(memeId);
      const alreadyViewed = (state.viewedMemes ?? []).includes(memeId);
      if (!alreadyViewed) {
        setState((prev) => {
          const prevViewed = prev.viewedMemes ?? [];
          if (prevViewed.includes(memeId)) return prev;
          return {
            ...prev,
            viewedMemes: [...prevViewed, memeId],
            stars: prev.stars + 1,
          };
        });
        showToast('Открытка-мем получена по дороге! +1 ★');
      }
    },
    [showToast, state.viewedMemes]
  );

  const handleSaveMemeStyle = useCallback((memeId: string, style: MemeStyleConfig) => {
    setState((prev) => ({
      ...prev,
      memeStyles: {
        ...(prev.memeStyles ?? {}),
        [memeId]: style,
      },
    }));
  }, []);

  const handleShuffleGrandmaBgs = useCallback(() => {
    setState((prev) => ({
      ...prev,
      grandmaBgIds: pickRandomGrandmaBgIds(),
    }));
    showToast('Показали другие случайные фоны!');
  }, [showToast]);

  const handleShuffleButtonBgs = useCallback(() => {
    setState((prev) => ({
      ...prev,
      buttonBgOrder: pickRandomButtonBgOrder(),
    }));
    showToast('Подобрали новые случайные фоны для кнопки!');
  }, [showToast]);

  const handleGoNext = useCallback(() => {
    soundEngine.playSled();
    setTaskModalOpen(false);
    if (activeHouse.id >= HOUSES.length) {
      window.setTimeout(() => scrollToElement('station-final'), 120);
      return;
    }
    const nextId = activeHouse.id + 1;
    const roadMeme = getMemeForHouse(state, activeHouse.id);
    setActiveHouseId(nextId);
    setMonitorMode('task');
    setHintLevel(0);
    setBearPose('ride');
    showToast(
      activeHouse.id === 1
        ? 'Ура! Впереди первый заснеженный домик!'
        : activeHouse.id === 4
          ? 'Бабушка подарила тебе 4 случайных фона для открытки!'
          : roadMeme
            ? `Едем к домику №${nextId - 1}! На дороге ждёт конверт со снежинкой — открой, если хочешь!`
            : `Едем к домику №${nextId - 1}!`
    );
    window.setTimeout(() => {
      scrollToElement(`house-${nextId}`);
      if (activeHouse.id === 4) {
        setBgGiftsOpen(true);
      }
    }, 120);
  }, [activeHouse.id, scrollToElement, showToast, state]);

  const handlePickScarf = useCallback(
    (scarfId: string) => {
      const scarf = SCARF_COLORS.find((s) => s.id === scarfId);
      if (!scarf || state.stars < scarf.costStars) return;
      soundEngine.playTwinkle();
      setState((prev) => ({ ...prev, scarfColor: scarfId }));
      showToast(`Новый шарф: ${scarf.name}!`);
    },
    [showToast, state.stars]
  );

  const handleRestart = useCallback(() => {
    const fresh = clearQuestState();
    setState(fresh);
    setActiveHouseId(1);
    setTaskModalOpen(false);
    setMonitorMode('task');
    setHintLevel(0);
    setWrongCount(0);
    setFeedbackMsg(null);
    setLastReward(null);
    setFoundTargets([]);
    setOrderSelection([]);
    setBgGiftsOpen(false);
    setActiveMemeId(null);
    setBearPose('wave');
    scrollToElement('station-intro');
    showToast('Путь начат заново!');
  }, [scrollToElement, showToast]);

  return (
    <div className="min-h-screen bg-[#D9ECFF] text-[#12294A]">
      <Header
        state={state}
        activeHouseId={activeHouseId}
        onHouseClick={handleHeaderHouseClick}
        onToggleSound={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, sound: !prev.settings.sound },
          }))
        }
        onChangeVolume={(vol) =>
          setState((prev) => ({
            ...prev,
            settings: {
              ...prev.settings,
              sound: vol > 0,
              volume: vol,
            },
          }))
        }
        onRestart={handleRestart}
      />

      {/* Non-blocking friendly toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-[84px] z-50 -translate-x-1/2 rounded-full bg-[#12294A] px-5 py-2 text-xs font-extrabold text-[#FFF9F2] shadow-lg ring-2 ring-[#F5B324]"
        >
          {toast}
        </div>
      )}

      {/* Seamless continuous snowy mountain road with sliding cutout bear & 7 PNG cottages */}
      <main>
        <VillageScene
          state={state}
          activeHouseId={activeHouseId}
          bearPose={bearPose}
          celebratingHouseId={celebratingHouseId}
          onStartQuest={handleStartQuest}
          onOpenHouseModal={(id) => openHouseModal(id, 'task')}
          onBearClick={() => {
            soundEngine.playTwinkle();
            setBearPose('wave');
            showToast('Нажми на любой домик, чтобы открыть задание!');
          }}
          onCollectItem={handleCollectItem}
          onPostcardTap={handlePostcardTap}
          onRestart={handleRestart}
          onPickScarf={handlePickScarf}
          onOpenMeme={handleOpenMeme}
          onScrollToHouse={(id) => scrollToElement(`house-${id}`)}
        />
      </main>

      {/* Foreground Interactive Task Window (cottage softly blurred behind!) */}
      {taskModalOpen && (
        <TaskModal
          house={activeHouse}
          state={state}
          mode={monitorMode}
          hintLevel={hintLevel}
          wrongCount={wrongCount}
          feedbackMsg={feedbackMsg}
          lastReward={lastReward}
          foundTargets={foundTargets}
          orderSelection={orderSelection}
          onClose={() => setTaskModalOpen(false)}
          onCopy={handleCopy}
          onStartQuiz={() => {
            if (activeHouse.skipQuiz) {
              completeHouse(activeHouse.id);
              return;
            }
            soundEngine.playMonitorHum();
            setMonitorMode('quiz');
            setFeedbackMsg(null);
          }}
          onBackToTask={() => {
            setMonitorMode('task');
            setFeedbackMsg(null);
          }}
          onNeedHint={handleNeedHint}
          onSubmitMc={handleSubmitMc}
          onTargetClick={handleTargetClick}
          onOrderBlockClick={handleOrderBlockClick}
          onResetOrder={() => setOrderSelection([])}
          onToggleGreeting={handleToggleGreeting}
          onSelectPalette={handleSelectPalette}
          onPostcardTap={handlePostcardTap}
          onShuffleGrandmaBgs={handleShuffleGrandmaBgs}
          onShuffleButtonBgs={handleShuffleButtonBgs}
          onCompleteHouse={() => completeHouse(activeHouse.id)}
          onGoNext={handleGoNext}
          onZoomRealImage={(img) => {
            soundEngine.playCopy();
            setZoomRealImg(img);
          }}
          onZoomScreenshot={(id) => {
            soundEngine.playCopy();
            setZoomShot(id);
          }}
        />
      )}

      {/* Fullscreen Scheme Zoom Lightbox */}
      {zoomShot && (
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-[#0B172B]/96 p-3 text-[#FFF9F2] backdrop-blur-sm sm:p-5"
          onClick={() => setZoomShot(null)}
          role="dialog"
          aria-modal="true"
          aria-label={SCREENSHOT_TITLES[zoomShot]}
        >
          <div
            className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between gap-3 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-black sm:text-2xl">{SCREENSHOT_TITLES[zoomShot]}</h3>
            <button
              type="button"
              onClick={() => setZoomShot(null)}
              aria-label="Закрыть схему"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/15 px-4 font-display text-sm font-black text-white transition-colors hover:bg-[#E23B3B] cursor-pointer"
            >
              <X className="h-5 w-5" />
              <span>Закрыть</span>
            </button>
          </div>
          <div
            className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center rounded-2xl bg-[#FFF9F2] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-full w-full">
              <ThunkableVisual id={zoomShot} highlight paletteId={state.palette} />
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Real PNG/JPG Screenshot Zoom Lightbox */}
      {zoomRealImg && (
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-[#0B172B]/96 p-3 text-[#FFF9F2] backdrop-blur-sm sm:p-5"
          onClick={() => setZoomRealImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomRealImg.label}
        >
          <div
            className="flex w-full shrink-0 items-center justify-between gap-3 pb-2.5 sm:px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="truncate font-display text-lg font-black sm:text-2xl">
              {zoomRealImg.label}
            </h3>
            <button
              type="button"
              onClick={() => setZoomRealImg(null)}
              aria-label="Закрыть скриншот"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-white/15 px-4 font-display text-sm font-black text-white transition-colors hover:bg-[#E23B3B] cursor-pointer"
            >
              <X className="h-5 w-5" />
              <span>Закрыть</span>
            </button>
          </div>
          <div
            className="flex min-h-0 w-full flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomRealImg.url}
              alt={zoomRealImg.caption}
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-xl bg-white/5 object-contain"
            />
          </div>
          {zoomRealImg.caption && (
            <p
              className="mx-auto max-w-4xl shrink-0 pt-2.5 text-center text-sm font-bold text-[#EAF4FF] sm:text-base"
              onClick={(e) => e.stopPropagation()}
            >
              {zoomRealImg.caption}
            </p>
          )}
        </div>
      )}

      {/* Bottom-left unlocked rewards shelf: Meme postcards album + Grandma's 4 wallpapers */}
      {!taskModalOpen && !bgGiftsOpen && !activeMemeId && (
        <div className="fixed bottom-5 left-5 z-40 flex flex-wrap items-center gap-2.5">
          {(() => {
            const unlockedMemes = getUnlockedMemesForState(state);
            if (unlockedMemes.length === 0) return null;
            const latestEntry = unlockedMemes[unlockedMemes.length - 1];
            return (
              <button
                type="button"
                onClick={() => handleOpenMeme(latestEntry.meme.id)}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-[#FFF9F2] bg-[#2F80ED] px-4 font-display text-sm font-black text-white shadow-[0_6px_0_#1A56B0,0_12px_28px_rgba(18,41,74,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer sm:px-5"
              >
                <Smile className="h-5 w-5 text-[#FFF3D6]" />
                <span>
                  Конверты-мемы ({unlockedMemes.length}/{MEME_STATION_HOUSE_IDS.length})
                </span>
              </button>
            );
          })()}

          {state.houses.find((h) => h.id === 4)?.passed && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setBgGiftsOpen(true);
              }}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-[#FFF9F2] bg-[#F5B324] px-4 font-display text-sm font-black text-[#12294A] shadow-[0_6px_0_#B57D0C,0_12px_28px_rgba(18,41,74,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer sm:px-5"
            >
              <Gift className="h-5 w-5 text-[#E23B3B]" />
              <span>Фоны от бабушки (4)</span>
            </button>
          )}
        </div>
      )}

      {/* Grandma's 4 downloadable New Year card backgrounds modal */}
      {bgGiftsOpen && (
        <BackgroundGiftsModal
          state={state}
          onShuffleBackgrounds={handleShuffleGrandmaBgs}
          onClose={() => setBgGiftsOpen(false)}
        />
      )}

      {/* Collectible Decorated Meme Postcard Modal */}
      {activeMemeId && (
        <MemePostcardModal
          initialMemeId={activeMemeId}
          state={state}
          onSaveStyle={handleSaveMemeStyle}
          onClose={() => setActiveMemeId(null)}
        />
      )}

      {/* Idle 5s Mitten Helper ONLY on the village road/map (never inside tasks/modals) */}
      <MittenHelper
        enabled={!taskModalOpen && !bgGiftsOpen && !activeMemeId && !zoomShot && !zoomRealImg}
        reducedMotion={state.settings.motion}
        watchKey={`${activeHouseId}-${taskModalOpen}-${monitorMode}-${state.currentHouse}-${bgGiftsOpen}-${Boolean(activeMemeId)}`}
      />
    </div>
  );
}
