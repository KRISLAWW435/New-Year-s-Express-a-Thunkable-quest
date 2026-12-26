import { createInitialState, ROAD_MEMES, STORAGE_KEY } from './data';
import type { QuestState } from './types';

let memoryFallback: QuestState | null = null;

export function loadQuestState(): QuestState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return memoryFallback ?? createInitialState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryFallback ?? createInitialState();
    const parsed = JSON.parse(raw) as Partial<QuestState>;
    const base = createInitialState();
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.houses)) {
      return base;
    }
    return {
      ...base,
      ...parsed,
      settings: {
        ...base.settings,
        ...(parsed.settings ?? {}),
        volume:
          typeof parsed.settings?.volume === 'number'
            ? Math.max(0, Math.min(1, parsed.settings.volume))
            : base.settings.volume,
      },
      recipients: Array.isArray(parsed.recipients)
        ? [parsed.recipients[0] ?? '', parsed.recipients[1] ?? '', parsed.recipients[2] ?? '']
        : base.recipients,
      houses:
        parsed.houses.length === base.houses.length
          ? base.houses.map((bh) => {
              const found = parsed.houses?.find((ph) => ph.id === bh.id);
              return found ? { ...bh, ...found } : bh;
            })
          : base.houses.map((bh) => {
              if (bh.id <= 4) {
                const found = parsed.houses?.find((ph) => ph.id === bh.id);
                return found ? { ...bh, ...found } : bh;
              }
              return bh;
            }),
      currentHouse:
        parsed.houses.length === base.houses.length
          ? Math.min(parsed.currentHouse ?? 1, base.houses.length + 1)
          : Math.min(parsed.currentHouse ?? 1, 5),
      cyberons:
        parsed.houses.length === base.houses.length
          ? parsed.cyberons ?? base.cyberons
          : base.houses
              .filter((bh) => bh.id <= 4 && parsed.houses?.find((ph) => ph.id === bh.id)?.passed)
              .reduce((sum, bh) => sum + (bh.id === 1 || bh.id === 2 ? 1 : 2), 0),
      collected: Array.isArray(parsed.collected) ? parsed.collected : [],
      loadedGreetings: Array.isArray(parsed.loadedGreetings) ? parsed.loadedGreetings : [],
      viewedMemes: Array.isArray(parsed.viewedMemes)
        ? parsed.viewedMemes.filter((id) => ROAD_MEMES.some((m) => m.id === id))
        : [],
      memeStyles:
        parsed.memeStyles && typeof parsed.memeStyles === 'object' ? parsed.memeStyles : {},
      memeAssignments:
        parsed.memeAssignments &&
        typeof parsed.memeAssignments === 'object' &&
        Object.values(parsed.memeAssignments).every((id) => ROAD_MEMES.some((m) => m.id === id))
          ? parsed.memeAssignments
          : base.memeAssignments,
      grandmaBgIds:
        Array.isArray(parsed.grandmaBgIds) && parsed.grandmaBgIds.length > 0
          ? parsed.grandmaBgIds
          : base.grandmaBgIds,
      buttonBgOrder:
        Array.isArray(parsed.buttonBgOrder) && parsed.buttonBgOrder.length > 0
          ? parsed.buttonBgOrder
          : base.buttonBgOrder,
    };
  } catch {
    return memoryFallback ?? createInitialState();
  }
}

export function saveQuestState(state: QuestState): void {
  memoryFallback = state;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Session fallback silently kept in memoryFallback
  }
}

export function clearQuestState(): QuestState {
  memoryFallback = null;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage block errors
  }
  return createInitialState();
}

export async function copyToClipboard(text: string): Promise<boolean> {
  // Primary: modern async Clipboard API
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  // Fallback for file:// or restricted iframe permissions
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
