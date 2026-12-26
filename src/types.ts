export type HouseStatus = 'locked' | 'current' | 'done';

export type BearPose = 'ride' | 'wave' | 'give' | 'think' | 'pick';

export type MonitorMode = 'task' | 'hint' | 'quiz' | 'delivery' | 'review';

export type QuizType = 'mc' | 'click-target' | 'order' | 'mini-load-mc' | 'palette-mc' | 'phone-test-mc';

export type ScreenshotId =
  | 'S1'
  | 'S2'
  | 'S3'
  | 'S4'
  | 'S5'
  | 'S6'
  | 'S7'
  | 'S8'
  | 'S9'
  | 'S10'
  | 'S11'
  | 'S12'
  | 'S13'
  | 'S14'
  | 'S15'
  | 'S16'
  | 'S17'
  | 'S18'
  | 'R1'
  | 'R2'
  | 'R3'
  | 'R4'
  | 'R5'
  | 'R6'
  | 'R7';

export interface CopySnippet {
  label: string;
  text: string;
}

export interface HouseProgress {
  id: number;
  status: HouseStatus;
  hintsUsed: number;
  passed: boolean;
}

export interface CollectibleDef {
  id: string;
  houseId: number;
  kind: 'coin' | 'gift' | 'star';
  stars: number;
  label: string;
  xPercent: number;
  yPercent: number;
}

export interface PaletteOption {
  id: string;
  name: string;
  description: string;
  bgGradient: string;
  cardBg: string;
  buttonBg: string;
  buttonText: string;
  labelText: string;
  accent: string;
  border: string;
}

export interface ScarfColor {
  id: string;
  name: string;
  color: string;
  stripe: string;
  costStars: number;
}

export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface OrderBlock {
  id: string;
  label: string;
  ruHint: string;
  color: string;
}

export interface HouseDefinition {
  id: number;
  resident: string;
  residentRole: string;
  residentEmojiKey: 'keeper' | 'dasha' | 'sonya' | 'grandma' | 'twins' | 'anya' | 'home';
  portraitUrl?: string;
  houseImageUrl?: string;
  giftImageUrl?: string;
  thankYou?: string;
  request: string;
  wishDetail?: string;
  taskShort: string;
  stepDetail: string;
  cyberons: number;
  skyGradient: string;
  hillFar: string;
  hillNear: string;
  roofColor: string;
  wallColor: string;
  trimColor: string;
  isEvening?: boolean;
  hasAurora?: boolean;
  bearSpeech: string;
  successSpeech: string;
  hints: {
    l1: string;
    l2: string;
    l3: string;
  };
  screenshots: ScreenshotId[];
  l3Screenshot: ScreenshotId;
  resultScreenshot: ScreenshotId;
  resultCaption: string;
  realScreenshots?: {
    url: string;
    label: string;
    shortTitle?: string;
    caption: string;
    arrowX?: number;
    arrowY?: number;
    copyLabel?: string;
    copyValue?: string;
    infoNote?: string;
    resultPreview?: { url: string; label: string };
    showGreetingBuilder?: boolean;
    showButtonBackgrounds?: boolean;
    showGrandmaBackgrounds?: boolean;
  }[];
  showGreetingBuilder?: boolean;
  greetingTemplates?: string[];
  externalLink?: { label: string; url: string };
  letterSteps?: string[];
  introStory?: {
    greeting: string;
    ctaLabel: string;
    portraitUrl: string;
  };
  dragDemo?: {
    leftUrl: string;
    rightUrl: string;
    leftTitle: string;
    rightTitle: string;
    infoNote?: string;
  };
  renameSteps?: {
    url: string;
    objectName: string;
    shortTitle: string;
    caption: string;
    infoNote?: string;
    copyLabel: string;
    copyValue: string;
    selectBox: { left: number; top: number; width: number; height: number };
    inputBox: { left: number; top: number; width: number; height: number };
  }[];
  copySnippets: CopySnippet[];
  quizType: QuizType;
  quizPrompt: string;
  mcOptions?: QuizOption[];
  mcCorrectId?: string;
  clickTargets?: { id: string; label: string }[];
  orderBlocks?: OrderBlock[];
  orderCorrectIds?: string[];
  trapNote: string;
  skipQuiz?: boolean;
  collectibles: CollectibleDef[];
}

export interface QuestSettings {
  sound: boolean;
  motion: boolean; // true = reduced motion enabled
  volume?: number; // 0..1, defaults to 0.4 (40%)
}

export interface MemeCardDef {
  id: string;
  houseId: number;
  number: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  filename: string;
}

export interface MemeStyleConfig {
  frameId: string;
  stickerId: string;
  note: string;
}

export interface QuestState {
  version: 1;
  introDone: boolean;
  childName: string;
  recipients: string[];
  currentHouse: number; // 1..6, or 7 when all done
  houses: HouseProgress[];
  cyberons: number;
  stars: number;
  collected: string[];
  settings: QuestSettings;
  palette: string;
  scarfColor: string;
  loadedGreetings: string[];
  postcardTaps: number;
  paletteBonusClaimed?: boolean;
  viewedMemes?: string[];
  memeStyles?: Record<string, MemeStyleConfig>;
  memeAssignments?: Record<number, string>;
  grandmaBgIds?: string[];
  buttonBgOrder?: string[];
}
