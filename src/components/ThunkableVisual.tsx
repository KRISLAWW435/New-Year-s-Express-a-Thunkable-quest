import React from 'react';
import { Check, MousePointerClick, Smartphone, ArrowRight, ZoomIn } from 'lucide-react';
import type { ScreenshotId } from '../types';
import { BUTTON_TEXT, LABEL_TEXT, PROJECT_NAME, VERBATIM_GREETINGS } from '../data';
import { PawPointer } from './Icons';

interface Props {
  id: ScreenshotId;
  highlight?: boolean;
  interactiveTargets?: boolean;
  foundTargets?: string[];
  onTargetClick?: (targetId: string) => void;
  onZoom?: (id: ScreenshotId) => void;
  compact?: boolean;
  paletteId?: string;
}

const RingOverlay: React.FC<{ label?: string; active?: boolean; className?: string }> = ({
  label,
  active = true,
  className = '',
}) => {
  if (!active) return null;
  return (
    <span
      className={`pointer-events-none absolute -inset-1 rounded-md border-[2.5px] border-[#E23B3B] shadow-[0_0_0_3px_rgba(245,179,36,0.45)] anim-ring ${className}`}
    >
      <span className="absolute -right-2.5 -top-3">
        <PawPointer />
      </span>
      {label && (
        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#12294A] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFF9F2] shadow">
          {label}
        </span>
      )}
    </span>
  );
};

export const SCREENSHOT_TITLES: Record<ScreenshotId, string> = {
  S1: 'S1 · Окно создания проекта',
  S2: 'S2 · Название и кнопка Create',
  S3: 'S3 · Список UI components (Дизайн)',
  S4: 'S4 · Перетаскивание на экран',
  S5: 'S5 · Свойство Text у Label1',
  S6: 'S6 · Свойство Text у Button1',
  S7: 'S7 · Группа Lists во вкладке Blocks',
  S8: 'S8 · Кнопки «+» и «−» в списке',
  S9: 'S9 · Заполненный список фраз',
  S10: 'S10 · Событие when Button1 Click',
  S11: 'S11 · Сеттер set Label1’s Text to',
  S12: 'S12 · Блок random item of list',
  S13: 'S13 · Вложенность всех блоков',
  S14: 'S14 · Screen1 → Background → Image',
  S15: 'S15 · Кнопка Button1 → Fill / цвет',
  S16: 'S16 · Надпись Label1 → шрифт и размер',
  S17: 'S17 · Компьютер: Live Test on Device',
  S18: 'S18 · Телефон: Generate Test Code',
  R1: 'Результат 1 · Пустой экран Screen1',
  R2: 'Результат 2 · Label и Button на холсте',
  R3: 'Результат 3 · Подписи готовы',
  R4: 'Результат 4 · Список из 3–7 поздравлений',
  R5: 'Результат 5 · Готовый алгоритм',
  R6: 'Результат 6 · Праздничный дизайн',
  R7: 'Результат 7 · Работающая открытка',
};

export const ThunkableVisual: React.FC<Props> = ({
  id,
  highlight = true,
  interactiveTargets = false,
  foundTargets = [],
  onTargetClick,
  onZoom,
  compact = false,
  paletteId = 'pine-gold',
}) => {
  const wrapClass = compact
    ? 'relative w-full h-full overflow-hidden rounded-lg bg-[#F5F8FC] text-[#12294A] border border-[#9CC8F5]/70 text-[10px] leading-tight select-none'
    : 'relative w-full overflow-hidden rounded-xl bg-[#F5F8FC] text-[#12294A] border-2 border-[#9CC8F5] text-xs leading-snug select-none p-3';

  const cardPalette =
    paletteId === 'ice-aurora'
      ? { bg: 'from-[#12294A] to-[#244F7A]', btn: '#F5B324', btnText: '#12294A', text: '#FFF9F2' }
      : paletteId === 'berry-snow'
        ? { bg: 'from-[#FCEAF2] to-[#E3F0FF]', btn: '#D64B8A', btnText: '#FFFFFF', text: '#12294A' }
        : { bg: 'from-[#E8F3EE] to-[#FFF9F2]', btn: '#E23B3B', btnText: '#FFFFFF', text: '#12294A' };

  const renderContent = () => {
    switch (id) {
      case 'S1':
        return (
          <div className="flex h-full flex-col justify-between gap-1.5 p-2">
            <div className="text-[10px] font-semibold text-slate-600">Describe the app you want to generate *</div>
            <div className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[10px] text-slate-400">
              I want an app that...
            </div>
            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="hidden sm:inline text-[9px] text-slate-500">From scratch</span>
                <span className="relative inline-flex items-center rounded border border-[#2F80ED] bg-white px-2 py-1 font-mono text-[10px] font-semibold text-[#1B3A6B]">
                  Create Blank Project
                  <RingOverlay active={highlight} label={compact ? undefined : 'Пустой проект'} />
                </span>
              </div>
              <span className="rounded bg-[#7C67E6]/35 px-2 py-1 text-[9px] font-medium text-slate-600">
                Generate project
              </span>
            </div>
          </div>
        );

      case 'S2':
        return (
          <div className="flex h-full flex-col justify-between gap-1.5 p-2">
            <div className="font-bold text-[#12294A]">Create Blank Project</div>
            <div className="space-y-1">
              <div className="text-[9px] text-slate-500">Project Name (Название)</div>
              <div className="relative rounded border border-[#E23B3B] bg-white px-2 py-1 text-[10px] font-semibold">
                {PROJECT_NAME}
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[9px] text-slate-600">
                Category: Lifestyle
              </span>
              <span className="relative rounded bg-[#2F80ED] px-3 py-1 font-mono text-[10px] font-bold text-white">
                Create
                <RingOverlay active={highlight} label={compact ? undefined : 'Создать'} />
              </span>
            </div>
          </div>
        );

      case 'S3': {
        const labelFound = foundTargets.includes('label');
        const btnFound = foundTargets.includes('button');
        return (
          <div className="flex h-full gap-2 p-2">
            <div className="flex w-[58%] flex-col gap-1 rounded border border-slate-300 bg-white p-1.5">
              <div className="text-[9px] font-bold text-slate-500">UI components</div>
              {interactiveTargets ? (
                <>
                  <button
                    type="button"
                    onClick={() => onTargetClick?.('button')}
                    className={`relative flex min-h-[34px] items-center justify-between rounded border px-2 py-1 text-left font-mono text-[10px] font-semibold transition-colors ${
                      btnFound
                        ? 'border-[#34A853] bg-[#34A853]/15 text-[#175C2A]'
                        : 'border-[#2F80ED] bg-[#EAF4FF] hover:bg-[#CFE6FF] text-[#12294A]'
                    }`}
                  >
                    <span>Button (кнопка)</span>
                    {btnFound ? <Check className="h-3.5 w-3.5 text-[#34A853]" /> : <MousePointerClick className="h-3.5 w-3.5 text-[#2F80ED]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onTargetClick?.('label')}
                    className={`relative flex min-h-[34px] items-center justify-between rounded border px-2 py-1 text-left font-mono text-[10px] font-semibold transition-colors ${
                      labelFound
                        ? 'border-[#34A853] bg-[#34A853]/15 text-[#175C2A]'
                        : 'border-[#2F80ED] bg-[#EAF4FF] hover:bg-[#CFE6FF] text-[#12294A]'
                    }`}
                  >
                    <span>Label (надпись)</span>
                    {labelFound ? <Check className="h-3.5 w-3.5 text-[#34A853]" /> : <MousePointerClick className="h-3.5 w-3.5 text-[#2F80ED]" />}
                  </button>
                </>
              ) : (
                <>
                  <div className="relative rounded border border-[#E23B3B] bg-[#EAF4FF] px-2 py-1 font-mono text-[10px] font-semibold">
                    Button <span className="font-sans text-[9px] text-slate-600">(кнопка)</span>
                    <RingOverlay active={highlight} />
                  </div>
                  <div className="relative rounded border border-[#E23B3B] bg-[#EAF4FF] px-2 py-1 font-mono text-[10px] font-semibold">
                    Label <span className="font-sans text-[9px] text-slate-600">(надпись)</span>
                  </div>
                </>
              )}
              <div className="rounded bg-slate-100 px-2 py-0.5 text-[9px] text-slate-400">Text Input</div>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center rounded border-2 border-dashed border-[#9CC8F5] bg-white p-1 text-center">
              <div className="text-[9px] font-bold text-[#1B3A6B]">Screen1</div>
              <div className="mt-1 text-[9px] text-slate-500">
                {interactiveTargets ? 'Нажми на обе цели слева' : 'Тащи сюда →'}
              </div>
            </div>
          </div>
        );
      }

      case 'S4':
        return (
          <div className="flex h-full items-center justify-center gap-3 p-2">
            <div className="flex flex-col gap-1.5 text-[10px] font-semibold">
              <span className="rounded bg-[#CFE6FF] px-2 py-1 font-mono">Label</span>
              <span className="rounded bg-[#2F80ED] px-2 py-1 font-mono text-white">Button</span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#E23B3B] shrink-0" />
            <div className="relative flex h-full max-h-[110px] w-24 flex-col items-center justify-center gap-2 rounded-xl border-2 border-[#1B3A6B] bg-white p-2">
              <div className="w-full rounded border border-dashed border-[#2F80ED] px-1 py-1 text-center text-[8px] font-semibold text-slate-600">
                Label1
              </div>
              <div className="w-full rounded bg-[#2F80ED] px-1 py-1 text-center text-[8px] font-bold text-white">
                Button1
              </div>
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S5':
        return (
          <div className="flex h-full flex-col justify-between p-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-slate-500">
              <span>Свойства: Label1 (Надпись)</span>
              <span className="text-[#2F80ED]">Design</span>
            </div>
            <div className="relative rounded border-2 border-[#E23B3B] bg-white px-2 py-1.5">
              <div className="text-[8px] font-semibold text-slate-400">Text (Текст надписи)</div>
              <div className="truncate font-semibold text-[#12294A]">{LABEL_TEXT}</div>
              <RingOverlay active={highlight} label={compact ? undefined : 'Поле Text'} />
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-500">
              <span>Font: Select option</span>
              <span>Size: 18</span>
            </div>
          </div>
        );

      case 'S6':
        return (
          <div className="flex h-full flex-col justify-between p-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-slate-500">
              <span>Свойства: Button1 (Кнопка)</span>
              <span className="text-[#2F80ED]">Design</span>
            </div>
            <div className="relative rounded border-2 border-[#E23B3B] bg-white px-2 py-1.5">
              <div className="text-[8px] font-semibold text-slate-400">Text (Текст кнопки)</div>
              <div className="truncate font-semibold text-[#12294A]">{BUTTON_TEXT}</div>
              <RingOverlay active={highlight} label={compact ? undefined : 'Поле Text'} />
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-500">
              <span>Text Color: #FFFFFF</span>
              <span>Size: 16</span>
            </div>
          </div>
        );

      case 'S7':
        return (
          <div className="flex h-full gap-2 p-2">
            <div className="flex w-28 flex-col gap-0.5 rounded border border-slate-300 bg-white p-1.5 text-[9px]">
              <div className="text-[8px] font-bold text-slate-400">Core · Blocks</div>
              <div className="px-1.5 py-0.5 text-slate-500">Control</div>
              <div className="px-1.5 py-0.5 text-slate-500">Text</div>
              <div className="relative rounded bg-[#5BA4C7] px-1.5 py-1 font-mono font-bold text-white">
                Lists (Списки)
                <RingOverlay active={highlight} />
              </div>
              <div className="px-1.5 py-0.5 text-slate-500">Math</div>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center rounded border border-dashed border-[#5BA4C7] bg-[#E8F4FA] p-2">
              <div className="rounded bg-[#5BA4C7] px-2.5 py-1 font-mono text-[10px] font-bold text-white shadow-sm">
                + list − [1] [2] [3]
              </div>
              <div className="mt-1 text-[9px] text-[#1B3A6B]">Вкладка Blocks → Lists</div>
            </div>
          </div>
        );

      case 'S8':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-2">
            <div className="flex items-center gap-1 rounded-lg bg-[#5BA4C7] px-2.5 py-2 font-mono text-[11px] font-bold text-white shadow">
              <span className="relative rounded bg-[#2F80ED] px-1.5 py-0.5 ring-2 ring-[#E23B3B]">
                +
                <RingOverlay active={highlight} />
              </span>
              <span className="px-1">list</span>
              <span className="rounded bg-white/25 px-1.5 py-0.5">−</span>
              <div className="ml-1 flex flex-col gap-1 text-[9px]">
                <span className="rounded bg-[#7C67E6] px-1.5 py-0.5">“ фраза 1 ”</span>
                <span className="rounded bg-[#7C67E6] px-1.5 py-0.5">“ фраза 2 ”</span>
                <span className="flex items-center gap-1 rounded bg-[#7C67E6] px-1.5 py-0.5">
                  <span className="rounded bg-[#E23B3B] px-1">−</span> “ фраза 3 ”
                </span>
              </div>
            </div>
            <div className="text-[9px] font-medium text-[#1B3A6B]">
              «+» добавить строку · «−» убрать лишнюю
            </div>
          </div>
        );

      case 'S9':
        return (
          <div className="flex h-full flex-col justify-center gap-1 p-2">
            <div className="rounded-lg bg-[#5BA4C7] p-1.5 text-[9px] text-white">
              <div className="mb-1 font-mono font-bold">+ list − (1 фраза = 1 элемент)</div>
              <div className="space-y-0.5">
                {VERBATIM_GREETINGS.slice(0, 3).map((g, i) => (
                  <div key={i} className="truncate rounded bg-[#E06D7E] px-1.5 py-0.5">
                    “ {g} ”
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'S10':
        return (
          <div className="flex h-full items-center gap-2 p-2">
            <div className="rounded border border-[#2F80ED] bg-[#EAF4FF] px-2 py-1.5 font-mono text-[9px] font-bold text-[#12294A]">
              UI → Button1
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#1B3A6B]" />
            <div className="relative rounded-lg bg-[#F5B324] px-2.5 py-2 font-mono text-[10px] font-bold text-[#12294A] shadow">
              when [Button1] Click
              <div className="mt-1 text-[8px] opacity-80">do (выполнить)</div>
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S11':
        return (
          <div className="flex h-full items-center gap-2 p-2">
            <div className="rounded border border-[#2E7D5B] bg-[#E8F3EE] px-2 py-1.5 font-mono text-[9px] font-bold text-[#175C2A]">
              UI → Label1
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#1B3A6B]" />
            <div className="relative rounded-lg bg-[#2E7D5B] px-2.5 py-2 font-mono text-[10px] font-bold text-white shadow">
              set [Label1]’s [Text] to
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S12':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 p-2">
            <div className="relative flex items-center gap-1 rounded-lg bg-[#5BA4C7] px-2 py-1.5 font-mono text-[9.5px] font-bold text-white shadow">
              <span>random item of list</span>
              <span className="rounded bg-[#E06D7E] px-1.5 py-0.5">“ a ”</span>
              <span className="rounded bg-[#E06D7E] px-1.5 py-0.5">“ b ”</span>
              <RingOverlay active={highlight} />
            </div>
            <div className="text-[9px] text-[#1B3A6B]">Случайный элемент списка (группа Lists)</div>
          </div>
        );

      case 'S13':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="relative w-full rounded-lg bg-[#F5B324] p-2 font-mono text-[9px] font-bold text-[#12294A] shadow">
              <div>when Button1 Click</div>
              <div className="mt-1 flex flex-wrap items-center gap-1 rounded bg-[#2E7D5B] px-2 py-1.5 text-white">
                <span>set Label1’s Text to</span>
                <span className="rounded bg-[#5BA4C7] px-1.5 py-0.5">random item of list</span>
              </div>
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S14':
        return (
          <div className="flex h-full flex-col justify-between p-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-slate-600">
              <span>Screen1 → Background</span>
              <span className="rounded bg-[#E23B3B]/15 px-1.5 text-[#C62B2B]">Image</span>
            </div>
            <div className="grid grid-cols-2 rounded border border-slate-300 text-center text-[9px] font-semibold">
              <div className="bg-slate-100 py-0.5 text-slate-500">Fill (цвет)</div>
              <div className="bg-[#2F80ED] py-0.5 text-white">Image (картинка)</div>
            </div>
            <div className="flex items-center justify-center pt-1">
              <span className="relative rounded border border-[#2F80ED] bg-white px-3 py-1 font-mono text-[10px] font-bold text-[#2F80ED]">
                ↑ Upload files
                <RingOverlay active={highlight} label={compact ? undefined : 'Загрузить'} />
              </span>
            </div>
          </div>
        );

      case 'S15':
        return (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-2">
            <div className="text-[9px] font-bold text-slate-600">Button1 → Background → Fill</div>
            <div className="relative flex items-center gap-2">
              {['#E23B3B', '#2E7D5B', '#F5B324', '#D64B8A'].map((c) => (
                <span
                  key={c}
                  className="h-6 w-6 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: c }}
                />
              ))}
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S16':
        return (
          <div className="flex h-full flex-col justify-center gap-1.5 p-2">
            <div className="text-[9px] font-bold text-slate-600">Label1 → Essentials</div>
            <div className="relative flex items-center justify-between rounded border border-[#E23B3B] bg-white px-2 py-1.5 text-[10px] font-semibold">
              <span>Размер: 28–32</span>
              <span>По центру</span>
              <span className="rounded bg-[#12294A] px-1.5 py-0.5 text-[9px] text-white">Контраст</span>
              <RingOverlay active={highlight} />
            </div>
          </div>
        );

      case 'S17':
        return (
          <div className="flex h-full flex-col items-center justify-between p-2">
            <div className="text-[9px] font-bold text-[#1B3A6B]">Компьютер · Live Test on Device</div>
            <div className="relative flex w-full items-center gap-1.5">
              <div className="flex-1 rounded border border-[#E23B3B] bg-white px-2 py-1 font-mono text-[9px] text-slate-500">
                Enter your code ...
              </div>
              <span className="rounded bg-[#2F80ED] px-2 py-1 text-[9px] font-bold text-white">Connect</span>
              <RingOverlay active={highlight} />
            </div>
            <div className="text-[8.5px] text-slate-500">Введи код с телефона → нажми Connect</div>
          </div>
        );

      case 'S18':
        return (
          <div className="flex h-full items-center justify-center gap-2 p-2">
            <div className="flex h-full max-h-[100px] w-28 flex-col items-center justify-center gap-1.5 rounded-xl bg-[#12294A] p-2 text-center text-white">
              <Smartphone className="h-4 w-4 text-[#E23B3B]" />
              <div className="text-[8px] opacity-80">Thunkable Live</div>
              <div className="relative rounded border border-[#E23B3B] bg-[#1B3A6B] px-1.5 py-1 font-mono text-[8.5px] font-bold text-[#FFF9F2]">
                Generate Test Code
                <RingOverlay active={highlight} />
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#F5B324] shrink-0" />
            <div className="text-[9px] font-semibold text-[#1B3A6B]">
              Код летит
              <br />
              в компьютер
            </div>
          </div>
        );

      case 'R1':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="flex h-full max-h-[112px] w-24 flex-col items-center justify-center rounded-xl border-2 border-[#1B3A6B] bg-white p-2 text-center">
              <span className="text-[9px] font-bold text-[#2F80ED]">Screen1</span>
              <span className="mt-1 text-[8px] text-slate-400">Чистый экран</span>
            </div>
          </div>
        );

      case 'R2':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="flex h-full max-h-[112px] w-28 flex-col items-center justify-between rounded-xl border-2 border-[#1B3A6B] bg-white p-2">
              <span className="w-full rounded border border-slate-200 px-1 py-1 text-center text-[8px] text-slate-500">
                Label
              </span>
              <span className="w-full rounded bg-[#2F80ED] px-1 py-1 text-center text-[8px] font-bold text-white">
                Button
              </span>
            </div>
          </div>
        );

      case 'R3':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="flex h-full max-h-[112px] w-36 flex-col items-center justify-between rounded-xl border-2 border-[#1B3A6B] bg-white p-2 text-center">
              <span className="text-[8.5px] font-medium leading-tight text-[#12294A]">{LABEL_TEXT}</span>
              <span className="w-full rounded bg-[#2F80ED] px-1.5 py-1 text-[8px] font-bold text-white">
                {BUTTON_TEXT}
              </span>
            </div>
          </div>
        );

      case 'R4':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="w-full space-y-0.5 rounded-lg bg-[#5BA4C7] p-1.5 text-[8.5px] text-white">
              <div className="font-mono font-bold">list (5 элементов)</div>
              <div className="truncate rounded bg-[#E06D7E] px-1.5 py-0.5">{VERBATIM_GREETINGS[0]}</div>
              <div className="truncate rounded bg-[#E06D7E] px-1.5 py-0.5">{VERBATIM_GREETINGS[2]}</div>
              <div className="truncate rounded bg-[#E06D7E] px-1.5 py-0.5">{VERBATIM_GREETINGS[5]}</div>
            </div>
          </div>
        );

      case 'R5':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div className="w-full rounded-lg bg-[#F5B324] p-2 font-mono text-[8.5px] font-bold text-[#12294A]">
              when Button1 Click
              <div className="mt-1 rounded bg-[#2E7D5B] px-1.5 py-1 text-white">
                set Label1’s Text to{' '}
                <span className="rounded bg-[#5BA4C7] px-1 py-0.5">random item of list</span>
              </div>
            </div>
          </div>
        );

      case 'R6':
      case 'R7':
        return (
          <div className="flex h-full items-center justify-center p-2">
            <div
              className={`flex h-full max-h-[118px] w-36 flex-col items-center justify-between rounded-xl border-2 border-[#1B3A6B] bg-gradient-to-b ${cardPalette.bg} p-2 text-center shadow-sm`}
            >
              <span className="text-[8.5px] font-bold leading-tight" style={{ color: cardPalette.text }}>
                {VERBATIM_GREETINGS[5]}
              </span>
              <span
                className="w-full rounded-md px-1.5 py-1 text-[8px] font-bold"
                style={{ backgroundColor: cardPalette.btn, color: cardPalette.btnText }}
              >
                {BUTTON_TEXT}
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={wrapClass} role="group" aria-label={SCREENSHOT_TITLES[id]}>
      {renderContent()}
      {onZoom && !interactiveTargets && (
        <button
          type="button"
          onClick={() => onZoom(id)}
          aria-label={`Увеличить ${SCREENSHOT_TITLES[id]}`}
          className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#12294A]/75 text-[#FFF9F2] transition-colors hover:bg-[#12294A]"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
