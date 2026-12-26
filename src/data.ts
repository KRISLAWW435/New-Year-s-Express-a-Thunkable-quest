import type { HouseDefinition, MemeCardDef, PaletteOption, QuestState, ScarfColor } from './types';

export const STORAGE_KEY = 'kiberone_sled_v1';

export const TEACHER_CODES = ['KIBER10', 'МОЛОДЕЦ', 'SLED10', 'КИБЕРОН'];

export const VERBATIM_GREETINGS: string[] = [
  'Пусть Новый год принесёт больше радости, чем забот!',
  'Желаю, чтобы мечты сбывались быстрее, чем ты успеваешь их загадывать.',
  'Пусть каждый день нового года будет поводом для улыбки.',
  'Здоровья, тепла и людей рядом, которые делают тебя счастливее.',
  'Пусть удача идёт с тобой весь год, не отставая ни на шаг.',
  'Желаю ярких моментов, тёплых встреч и лёгких решений.',
  'Пусть новый год будет добрее, чем уходящий, и щедрее на хорошие новости.',
];

export const LABEL_TEXT = 'Нажми, чтобы получить поздравление';
export const BUTTON_TEXT = 'Получить поздравление';
export const PROJECT_NAME = 'Новогоднее поздравление';

export const GRANDMA_GREETINGS: string[] = [
  'С Новым годом! Пусть сбудутся все твои самые заветные мечты!',
  'Желаю крепкого здоровья, тепла и весёлых зимних чудес!',
  'Пусть каждый день нового года приносит радость и улыбки!',
  'Счастья, отличного настроения и горы приятных сюрпризов!',
  'Пусть рядом всегда будут любимые друзья и родные!',
];

export const GRANDMA_BACKGROUNDS = [
  {
    id: 'midnight-gold',
    title: 'Ночная рамка со звёздами',
    url: './src/assets/images/bg_card_midnight_gold_1798265133981.jpg',
    filename: 'new-year-midnight-gold.jpg',
  },
  {
    id: 'pastel-frost',
    title: 'Карамель и снежинки',
    url: './src/assets/images/bg_card_pastel_frost_1798265136664.jpg',
    filename: 'new-year-pastel-frost.jpg',
  },
  {
    id: 'aurora-snow',
    title: 'Сияние и белый снег',
    url: './src/assets/images/bg_card_aurora_snow_1798265149224.jpg',
    filename: 'new-year-aurora-snow.jpg',
  },
  {
    id: 'gingerbread-cozy',
    title: 'Пряничная рамка',
    url: './src/assets/images/bg_card_gingerbread_cozy_1798265150900.jpg',
    filename: 'new-year-gingerbread.jpg',
  },
  {
    id: 'cozy-pink',
    title: 'Уютный домик и звёзды',
    url: './assets/aistudio/___________________________bab0090c_f3678c96.jpg',
    filename: 'new-year-cozy-house.jpg',
  },
  {
    id: 'frost-tree',
    title: 'Морозные узоры и ёлочка',
    url: './assets/aistudio/Snowflakes_and_winter_blizzard_p__4610f2af_768c964c.jpg',
    filename: 'new-year-frost-tree.jpg',
  },
  {
    id: 'aurora-cabin',
    title: 'Северное сияние',
    url: './assets/aistudio/_______________________________5d88d6cb_651da38a.jpg',
    filename: 'new-year-aurora.jpg',
  },
  {
    id: 'festive-frame',
    title: 'Еловые ветки и подарки',
    url: './assets/aistudio/Create_New_Year_card_background_e254692b_4b50b1bb.jpg',
    filename: 'new-year-festive-frame.jpg',
  },
];

export const BUTTON_BACKGROUNDS = [
  {
    id: 'btn-candy-gold',
    title: 'Рубин и золото',
    url: './src/assets/images/btn_candy_gold_1798265149791.jpg',
    filename: 'button-candy-gold.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-ice-crystal',
    title: 'Ледяной сапфир',
    url: './src/assets/images/btn_ice_crystal_1798265151389.jpg',
    filename: 'button-ice-crystal.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-aurora-mint',
    title: 'Изумрудные звёзды',
    url: './src/assets/images/btn_aurora_mint_1798265150727.jpg',
    filename: 'button-aurora-mint.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-berry-sparkle',
    title: 'Ягодный блеск',
    url: './src/assets/images/btn_berry_sparkle_1798265166056.jpg',
    filename: 'button-berry-sparkle.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-starlight-indigo',
    title: 'Звёздная ночь',
    url: './src/assets/images/btn_starlight_indigo_1798265167435.jpg',
    filename: 'button-starlight-indigo.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-snowflakes',
    title: 'Синие снежинки',
    url: './assets/aistudio/_____________________d04a0773_e7a9f329.jpg',
    filename: 'button-snowflakes.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-sparkles',
    title: 'Золотые огоньки',
    url: './assets/aistudio/___________________________________8d90dbad_d32c284c.jpg',
    filename: 'button-sparkles.jpg',
    textColor: '#FFFFFF',
  },
  {
    id: 'btn-pine',
    title: 'Хвоя и огоньки',
    url: './assets/aistudio/_____________________________5f3b4b8a_4a9d94f4.jpg',
    filename: 'button-pine.jpg',
    textColor: '#FFFFFF',
  },
];

export const ROAD_MEMES: MemeCardDef[] = [
  {
    id: 'meme-render',
    houseId: 2,
    number: 1,
    title: 'Котик загружается!',
    subtitle: 'После каникул просыпаемся примерно так же: медленно, но в очень красивой шапочке!',
    imageUrl: './assets/aistudio/Cat_wearing_holiday_hat_rendering_2cfa1b73_cab45be4.jpg',
    filename: 'otkrytka-mem-render.jpg',
  },
  {
    id: 'meme-mug-list',
    houseId: 3,
    number: 2,
    title: 'Поместился в кружку!',
    subtitle: 'Если очень захотеть — даже самый пушистый кот поместится в кружку с зимним чаем!',
    imageUrl: './assets/aistudio/Cat_in_mug_meme_d5c6c76d_b48a95d9.jpg',
    filename: 'otkrytka-mem-kruzhka.jpg',
  },
  {
    id: 'meme-keyboard-meow',
    houseId: 4,
    number: 3,
    title: 'Кот-помощник!',
    subtitle: 'Главное — не пускать пушистика на клавиатуру, иначе в открытке появится «мяуфывджэ»!',
    imageUrl: './assets/aistudio/Cat_sitting_on_keyboard_3ff9d757_cd758e89.jpg',
    filename: 'otkrytka-mem-klaviatura.jpg',
  },
  {
    id: 'meme-olivier-random',
    houseId: 5,
    number: 4,
    title: 'Секретный дегустатор!',
    subtitle: 'Кто-то должен был проверить салат оливье до прихода гостей — котик взял это на себя!',
    imageUrl: './assets/aistudio/Cat_stealing_New_Year_salad_04c116c1_000d5b71.jpg',
    filename: 'otkrytka-mem-olivie.jpg',
  },
];

export const MEME_STATION_HOUSE_IDS = [2, 3, 4, 5] as const;

export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandomMemeAssignments(): Record<number, string> {
  const shuffled = shuffleArray(ROAD_MEMES);
  const assignments: Record<number, string> = {};
  MEME_STATION_HOUSE_IDS.forEach((houseId, idx) => {
    assignments[houseId] = shuffled[idx % shuffled.length].id;
  });
  return assignments;
}

export function pickRandomGrandmaBgIds(): string[] {
  const openCenter = shuffleArray(GRANDMA_BACKGROUNDS.slice(0, 4));
  const others = shuffleArray(GRANDMA_BACKGROUNDS.slice(4));
  // Ensure at least 2 clean open-center backgrounds + 2 random others, shuffled together!
  const chosen = shuffleArray([...openCenter.slice(0, 2), ...others.slice(0, 1), ...openCenter.slice(2), ...others.slice(1)].slice(0, 4));
  return chosen.map((b) => b.id);
}

export function pickRandomButtonBgOrder(): string[] {
  return shuffleArray(BUTTON_BACKGROUNDS).map((b) => b.id);
}

export function getMemeForHouse(state: QuestState, houseId: number): MemeCardDef | undefined {
  if (!MEME_STATION_HOUSE_IDS.includes(houseId as (typeof MEME_STATION_HOUSE_IDS)[number])) {
    return undefined;
  }
  const assignedId = state.memeAssignments?.[houseId];
  if (assignedId) {
    const found = ROAD_MEMES.find((m) => m.id === assignedId);
    if (found) return found;
  }
  return ROAD_MEMES.find((m) => m.houseId === houseId);
}

export function getUnlockedMemesForState(state: QuestState): { houseId: number; meme: MemeCardDef }[] {
  const result: { houseId: number; meme: MemeCardDef }[] = [];
  for (const hid of MEME_STATION_HOUSE_IDS) {
    if (!state.houses.find((h) => h.id === hid)?.passed) continue;
    const meme = getMemeForHouse(state, hid);
    if (meme) {
      result.push({ houseId: hid, meme });
    }
  }
  return result;
}

export function getGrandmaBackgroundsForState(state: QuestState) {
  const ids = state.grandmaBgIds;
  if (ids && ids.length > 0) {
    const picked = ids
      .map((id) => GRANDMA_BACKGROUNDS.find((b) => b.id === id))
      .filter((b): b is (typeof GRANDMA_BACKGROUNDS)[number] => Boolean(b));
    if (picked.length > 0) return picked;
  }
  return GRANDMA_BACKGROUNDS.slice(0, 4);
}

export function getButtonBackgroundsForState(state: QuestState, limit = 4) {
  const order = state.buttonBgOrder;
  if (order && order.length > 0) {
    const ordered = order
      .map((id) => BUTTON_BACKGROUNDS.find((b) => b.id === id))
      .filter((b): b is (typeof BUTTON_BACKGROUNDS)[number] => Boolean(b));
    if (ordered.length > 0) return ordered.slice(0, limit);
  }
  return BUTTON_BACKGROUNDS.slice(0, limit);
}

export const MEME_FRAMES = [
  {
    id: 'candy-classic',
    name: 'Карамель и снег',
    outerBg: 'linear-gradient(135deg, #FFFDF9 0%, #EAF4FF 100%)',
    borderColor: '#E23B3B',
    accentBg: '#E23B3B',
    accentText: '#FFFFFF',
    textColor: '#12294A',
    canvasBg: '#FFFDF9',
    canvasBorder: '#E23B3B',
    canvasStripe: '#2E7D5B',
  },
  {
    id: 'pine-gold',
    name: 'Еловый праздник',
    outerBg: 'linear-gradient(135deg, #1E5A40 0%, #2E7D5B 100%)',
    borderColor: '#F5B324',
    accentBg: '#F5B324',
    accentText: '#12294A',
    textColor: '#FFF9F2',
    canvasBg: '#1D593F',
    canvasBorder: '#F5B324',
    canvasStripe: '#E23B3B',
  },
  {
    id: 'aurora-night',
    name: 'Зимняя ночь',
    outerBg: 'linear-gradient(135deg, #12294A 0%, #1F4782 100%)',
    borderColor: '#9CC8F5',
    accentBg: '#2F80ED',
    accentText: '#FFFFFF',
    textColor: '#FFF9F2',
    canvasBg: '#12294A',
    canvasBorder: '#9CC8F5',
    canvasStripe: '#F5B324',
  },
  {
    id: 'berry-sparkle',
    name: 'Ягодный уют',
    outerBg: 'linear-gradient(135deg, #FFF5F9 0%, #FDE2EE 100%)',
    borderColor: '#D64B8A',
    accentBg: '#D64B8A',
    accentText: '#FFFFFF',
    textColor: '#5B1A39',
    canvasBg: '#FFF5F9',
    canvasBorder: '#D64B8A',
    canvasStripe: '#F5B324',
  },
];

export const MEME_STICKERS = [
  { id: 'tree', label: 'Ёлочка', emoji: '🎄' },
  { id: 'santa', label: 'Колпак', emoji: '🎅' },
  { id: 'gift', label: 'Подарок', emoji: '🎁' },
  { id: 'snowflake', label: 'Снежинка', emoji: '❄️' },
  { id: 'star', label: 'Звезда', emoji: '⭐' },
  { id: 'paw', label: 'Лапка', emoji: '🐾' },
];

export const CARD_PALETTES: PaletteOption[] = [
  {
    id: 'pine-gold',
    name: 'Хвоя и золото',
    description: 'Тёплая зимняя классика с еловыми ветками',
    bgGradient: 'linear-gradient(180deg, #E8F3EE 0%, #FFF9F2 55%, #D9ECDF 100%)',
    cardBg: '#FFF9F2',
    buttonBg: '#E23B3B',
    buttonText: '#FFFFFF',
    labelText: '#12294A',
    accent: '#2E7D5B',
    border: '#2E7D5B',
  },
  {
    id: 'ice-aurora',
    name: 'Мороз и сияние',
    description: 'Снежный вечер с глубоким небом и золотом',
    bgGradient: 'linear-gradient(180deg, #12294A 0%, #1B3A6B 60%, #244F7A 100%)',
    cardBg: '#16315B',
    buttonBg: '#F5B324',
    buttonText: '#12294A',
    labelText: '#FFF9F2',
    accent: '#9CC8F5',
    border: '#9CC8F5',
  },
  {
    id: 'berry-snow',
    name: 'Ягодный праздник',
    description: 'Яркая открытка с тёплым снегом и румянцем',
    bgGradient: 'linear-gradient(180deg, #FCEAF2 0%, #FFF9F2 52%, #E3F0FF 100%)',
    cardBg: '#FFF9F2',
    buttonBg: '#D64B8A',
    buttonText: '#FFFFFF',
    labelText: '#12294A',
    accent: '#D64B8A',
    border: '#D64B8A',
  },
];

export const SCARF_COLORS: ScarfColor[] = [
  { id: 'classic-red', name: 'Классический красный', color: '#E23B3B', stripe: '#FFF9F2', costStars: 0 },
  { id: 'golden-star', name: 'Золотой праздник', color: '#F5B324', stripe: '#8A5326', costStars: 3 },
  { id: 'pine-forest', name: 'Еловый зелёный', color: '#2E7D5B', stripe: '#FFF9F2', costStars: 6 },
  { id: 'aurora-berry', name: 'Ягодное сияние', color: '#D64B8A', stripe: '#EAF4FF', costStars: 10 },
];

export const HOUSES: HouseDefinition[] = [
  {
    id: 1,
    resident: 'Сбор подарков',
    residentRole: 'Старт пути мишки',
    residentEmojiKey: 'keeper',
    request: 'Соберём мешок подарков!',
    wishDetail: 'Чтобы развезти поздравления по всем домикам, сначала создадим пустой проект в Thunkable — это наш мешок с сюрпризами!',
    taskShort: 'Создай пустой проект в Thunkable',
    stepDetail: 'Создай пустой проект, впиши название для проекта (например, «Новогоднее поздравление»), выбери категорию Lifestyle и жми Create!',
    realScreenshots: [
      {
        url: './assets/aistudio/1_5fae17b9.jpg',
        label: 'Шаг 1',
        shortTitle: 'Открой мастерскую x.thunkable.com и жми «Create Blank Project»',
        caption: 'Открой сайт-мастерскую x.thunkable.com, найди такое же окно и нажми «Create Blank Project» внизу слева — так мы создадим свой проект!',
        infoNote: '«Create Blank Project» — это как чистый лист бумаги в мастерской Thunkable! На нём мы сами с нуля соберём свою новогоднюю открытку для телефона.',
      },
      {
        url: './assets/aistudio/________-20261224-113449_da25833d.jpg',
        label: 'Шаг 2',
        shortTitle: 'Впиши название для проекта и выбери «Lifestyle»',
        caption: 'В своём проекте на сайте Thunkable впиши название, например «Новогоднее поздравление», и выбери категорию Lifestyle!',
        copyLabel: 'Скопировать название',
        copyValue: PROJECT_NAME,
        infoNote: 'Название нужно, чтобы потом легко найти свою открытку среди проектов, а «Lifestyle» подсказывает сайту, что это приложение для праздника и жизни.',
      },
      {
        url: './assets/aistudio/________-20261224-113544_e4dd15f0.jpg',
        label: 'Шаг 3',
        shortTitle: 'Жми синюю кнопку «Create»!',
        caption: 'Проверь галочку Drag and Drop Builder и нажми синюю кнопку «Create» справа внизу — откроется экран телефона в мастерской!',
        infoNote: 'Слово «Create» переводится «Создать». Когда нажмёшь её на сайте x.thunkable.com, откроется экран телефона — твоя волшебная мастерская!',
      },
    ],
    externalLink: {
      label: 'Открыть x.thunkable.com',
      url: 'https://x.thunkable.com/',
    },
    letterSteps: [
      '1. Жми «Create Blank Project» (пустой проект)',
      '2. Впиши название для проекта и выбери «Lifestyle»',
      '3. Жми синюю кнопку «Create»!',
    ],
    cyberons: 1,
    skyGradient: 'linear-gradient(180deg, #CBE5FF 0%, #EAF4FF 55%, #FFF4DC 100%)',
    hillFar: '#B7D5F2',
    hillNear: '#DDEEFF',
    roofColor: '#9B3A3A',
    wallColor: '#C98A4E',
    trimColor: '#FFF9F2',
    bearSpeech: 'Ура! Открой сайт-мастерскую x.thunkable.com и собери мешок с подарками по шагам!',
    successSpeech: 'Ура! Мы собрали мешок подарков — отправляемся в путь!',
    hints: {
      l1: 'Ищи кнопку «Create Blank Project» (пустой проект) — она внизу слева.',
      l2: 'Впиши название для проекта (например, «Новогоднее поздравление»), выбери категорию Lifestyle и жми «Create».',
      l3: 'Посмотри на скриншоты с помощью снежной лупы: сначала Create Blank Project, потом название и категория Lifestyle, потом кнопка Create.',
    },
    screenshots: ['S1', 'S2'],
    l3Screenshot: 'S1',
    resultScreenshot: 'R1',
    resultCaption: 'Открылся чистый белый экран Screen1 — сюда мы сейчас добавим детали.',
    copySnippets: [{ label: 'Название проекта', text: PROJECT_NAME }],
    skipQuiz: true,
    quizType: 'mc',
    quizPrompt: 'С чего начинаем проект с чистого листа?',
    mcOptions: [
      { id: 'blank', label: 'Create Blank Project', sublabel: 'Создать пустой проект' },
      { id: 'ai', label: 'Generate project', sublabel: 'Сгенерировать ИИ' },
      { id: 'template', label: 'Взять чужую игру', sublabel: 'Из галереи' },
    ],
    mcCorrectId: 'blank',
    trapNote: 'Не нажимай фиолетовую кнопку Generate project — нам нужен чистый лист Create Blank Project!',
    collectibles: [
      { id: 'c1-1', houseId: 1, kind: 'star', stars: 1, label: 'Утренняя звезда', xPercent: 18, yPercent: 72 },
      { id: 'c1-2', houseId: 1, kind: 'gift', stars: 1, label: 'Подарочная лента', xPercent: 78, yPercent: 64 },
    ],
  },
  {
    id: 2,
    resident: 'Даша',
    residentRole: 'Любительница нажимать кнопки',
    residentEmojiKey: 'dasha',
    portraitUrl: './src/assets/images/kid_friendly_portrait_1798103201649.jpg',
    houseImageUrl: './assets/images/house_dasha_cutout.png',
    giftImageUrl: './assets/images/gift_cutout.png',
    thankYou: 'Ура! Спасибо за подарок! Теперь у меня есть своя яркая кнопка и надпись!',
    request: 'Хочу яркую кнопку для подарков!',
    wishDetail: 'Даша обожает нажимать на яркие кнопки. Поставим на экран надпись и кнопку, чтобы вызывать чудо одним кликом!',
    taskShort: 'Добавь и подпиши Label и Button',
    stepDetail: '1. Перетащи Label и Button на экран. 2. Выдели Label1 и впиши текст справа. 3. Выдели Button1 и впиши текст кнопки!',
    introStory: {
      greeting: 'Привет! Помоги мне, пожалуйста: сделай кнопку и надпись для нашего экрана поздравления!',
      ctaLabel: 'Давай помогу!',
      portraitUrl: './src/assets/images/kid_friendly_portrait_1798103201649.jpg',
    },
    dragDemo: {
      leftUrl: './assets/aistudio/________-20261224-125903_1a8e7eba.jpg',
      rightUrl: './assets/aistudio/________-20261224-125943_f6cf5edf.jpg',
      leftTitle: 'Панель Basic — отсюда берём',
      rightTitle: 'Экран телефона — сюда тащим',
      infoNote: '«Label» — это табличка для текста, где потом появится поздравление. А «Button» — волшебная кнопка, на которую будем нажимать!',
    },
    renameSteps: [
      {
        url: './assets/aistudio/________-20261224-131714_f912bd47.jpg',
        objectName: 'Label1',
        shortTitle: 'В мастерской Thunkable подпиши Label1',
        caption: 'В своём проекте на x.thunkable.com: 1. Нажми на Label1 на экране телефона. 2. Справа впиши: «Нажми, чтобы получить поздравление»!',
        infoNote: '«Label1» — это имя нашей надписи на экране. Повторяй это в своём проекте на сайте Thunkable — так друзья сразу поймут, зачем нажимать кнопку!',
        copyLabel: 'Скопировать текст надписи',
        copyValue: LABEL_TEXT,
        selectBox: { left: 7.2, top: 47.5, width: 27.6, height: 7.8 },
        inputBox: { left: 76.5, top: 15.8, width: 22.3, height: 5.0 },
      },
      {
        url: './assets/aistudio/________-20261224-131751_3e312404.jpg',
        objectName: 'Button1',
        shortTitle: 'В мастерской Thunkable подпиши Button1',
        caption: 'В своём проекте на x.thunkable.com: 1. Нажми на синюю кнопку Button1. 2. Справа впиши: «Получить поздравление»!',
        infoNote: '«Button1» — это имя нашей кнопки в мастерской Thunkable. Если написать на кнопке «Получить поздравление», сразу станет ясно, что она делает!',
        copyLabel: 'Скопировать текст кнопки',
        copyValue: BUTTON_TEXT,
        selectBox: { left: 5.7, top: 64.7, width: 28.0, height: 7.6 },
        inputBox: { left: 76.1, top: 14.9, width: 22.6, height: 4.7 },
      },
    ],
    cyberons: 1,
    skyGradient: 'linear-gradient(180deg, #B5D9FA 0%, #DFEEFF 60%, #FFF9F2 100%)',
    hillFar: '#A9CAE9',
    hillNear: '#D7E9FA',
    roofColor: '#2E7D5B',
    wallColor: '#B9793F',
    trimColor: '#FFF9F2',
    bearSpeech: 'Открой мастерскую x.thunkable.com и перетащи Label и Button из левой панели Basic на телефон, как показано на примере!',
    successSpeech: 'Ура! Надпись и кнопка готовы и красиво подписаны! Даша в восторге — едем дальше!',
    hints: {
      l1: 'На первом шаге перетащи Label и Button. На шагах 2 и 3 сначала нажми на объект на телефоне — и справа откроется поле для текста!',
      l2: 'Можно нажать жёлтую кнопку «Скопировать текст» сверху и просто вставить в верхнее поле правой панели (Ctrl+V).',
      l3: 'Сначала выдели Label1 и впиши «Нажми, чтобы получить поздравление». Потом выдели Button1 и впиши «Получить поздравление»!',
    },
    screenshots: ['S3', 'S4'],
    l3Screenshot: 'S3',
    resultScreenshot: 'R2',
    resultCaption: 'На экране появились надпись Label и синяя кнопка Button.',
    copySnippets: [],
    skipQuiz: true,
    quizType: 'click-target',
    quizPrompt: 'Покажи на панели UI components сразу ОБА элемента: Button и Label!',
    clickTargets: [
      { id: 'label', label: 'Label (надпись)' },
      { id: 'button', label: 'Button (кнопка)' },
    ],
    trapNote: 'Мы сейчас во вкладке Design (Дизайн), не Blocks! И компоненты нужно именно перетаскивать на телефон.',
    collectibles: [
      { id: 'c2-1', houseId: 2, kind: 'coin', stars: 1, label: 'Зимний жетон', xPercent: 24, yPercent: 68 },
      { id: 'c2-2', houseId: 2, kind: 'star', stars: 1, label: 'Снежная звезда', xPercent: 74, yPercent: 58 },
    ],
  },
  {
    id: 3,
    resident: 'Соня',
    residentRole: 'Мастер первых блоков',
    residentEmojiKey: 'sonya',
    portraitUrl: './src/assets/images/portrait_sonya_winter_1798107029037.jpg',
    houseImageUrl: './assets/images/house_sonya_cutout.png',
    giftImageUrl: './assets/images/gift_blue_cutout.png',
    thankYou: 'Ура! Теперь наша кнопка живая и умеет менять надпись! Спасибо тебе!',
    request: 'Оживим нашу кнопку в Blocks!',
    wishDetail: 'Дизайн готов — пора научить открытку работать! Перейдём во вкладку Blocks и соберём первые команды.',
    taskShort: 'Перейди в Blocks и соедини первые блоки',
    stepDetail: 'Открой вкладку Blocks, найди группу Lists, затем под Button1 возьми «when Button1 Click», вложи «set Label1’s Text to» и добавь из Lists блок «random item of list».',
    introStory: {
      greeting: 'Привет! Теперь нам нужно запрограммировать открытку! Перейдём во вкладку Blocks и научим кнопку выдавать случайное поздравление — поможешь?',
      ctaLabel: 'Давай помогу!',
      portraitUrl: './src/assets/images/portrait_sonya_winter_1798107029037.jpg',
    },
    realScreenshots: [
      {
        url: './assets/aistudio/________-20261224-134304_cafec20e.jpg',
        label: 'Шаг 1',
        shortTitle: 'Перейди во вкладку «Blocks»',
        caption: 'Нажми вкладку «Blocks» сверху справа рядом с Design — здесь мы собираем команды программы!',
        infoNote: '«Design» — это как открытка выглядит (кнопка, надпись, фон). А «Blocks» — это мозг открытки: команды из цветных кусочков, которые говорят ей, что делать!',
      },
      {
        url: './assets/aistudio/________-20261224-134433_06aa0bff.jpg',
        label: 'Шаг 2',
        shortTitle: 'Найди группу «Lists» (Списки)',
        caption: 'Слева в разделе Core найди голубую группу «Lists» — запомни, где она! Здесь живут списки поздравлений.',
        infoNote: 'Что такое «Lists» (Списки)? Представь мешок Деда Мороза или коробку с карточками: внутри хранится сразу много поздравлений под одним именем!',
      },
      {
        url: './assets/aistudio/________-20261224-140815_18e495d9.jpg',
        label: 'Шаг 3',
        shortTitle: 'Перетащи блок «when Button1 Click»',
        caption: 'В группе UI components нажми «Button1» и перетащи жёлтый блок «when Button1 Click» — стрелочка показывает прямо на него!',
        infoNote: '«when Button1 Click» значит «когда нажали на кнопку Button1». Всё, что мы вложим внутрь этого жёлтого блока, случится сразу после нажатия!',
      },
      {
        url: './assets/aistudio/________-20261224-135720_1dc54f15.jpg',
        label: 'Шаг 4',
        shortTitle: 'Перетащи зелёный «set Label1’s Text to»',
        caption: 'Теперь нажми «Label1» слева и перетащи зелёный блок «set Label1’s Text to» с розовым словом «Label».',
        infoNote: '«set Label1’s Text to» переводится «поменяй текст у надписи Label1 на новый». Этот зелёный блок стирает старую фразу и пишет поздравление!',
      },
      {
        url: './assets/aistudio/________-20261224-135819_0eefb24a.jpg',
        label: 'Шаг 5',
        shortTitle: 'Вложи зелёный блок внутрь жёлтого',
        caption: 'Соедини их как детали конструктора: перетащи зелёный «set Label1’s Text to» внутрь жёлтого «when Button1 Click»!',
        infoNote: 'Мы соединили команды как LEGO! Теперь программа понимает: «Когда нажмут на кнопку → сразу поменяй текст на открытке».',
      },
      {
        url: './assets/aistudio/________-20261225-191320_a74e755a.jpg',
        label: 'Шаг 6',
        shortTitle: 'Найдем группу Lists и перетащим блок «random item of list»',
        caption: 'Нажми слева на группу «Списки» (Lists) и перетащи голубой блок «random item of list» внутрь зелёного блока (на место розового слова «Label»)!',
        infoNote: '«random item of list» значит «достань случайный предмет из списка» — словно вытянуть с закрытыми глазами любой подарок из мешка! При каждом нажатии будет новое поздравление.',
        resultPreview: {
          url: './assets/aistudio/________-20261226-104238_771ccc99.jpg',
          label: 'Вот так должно получиться!',
        },
      },
    ],
    cyberons: 2,
    skyGradient: 'linear-gradient(180deg, #9CC8F5 0%, #CFE6FF 55%, #FFEED6 100%)',
    hillFar: '#92BCE5',
    hillNear: '#CBE2F7',
    roofColor: '#2F5FA3',
    wallColor: '#C58548',
    trimColor: '#FFF9F2',
    bearSpeech: 'В своём проекте на сайте-мастерской x.thunkable.com иди по шагам 1→6: соедини жёлтый и зелёный блоки и добавь «random item of list»!',
    successSpeech: 'Ура! Программа готова — кнопка уже умеет выбирать случайное поздравление!',
    hints: {
      l1: 'Вкладка Blocks находится сверху рядом с Design. Кнопка — в UI components, а списки — в Lists.',
      l2: 'Внимательно: бери самый верхний жёлтый блок «when Button1 Click», а не «Long Click».',
      l3: 'Вложи зелёный «set Label1’s Text to» внутрь жёлтого, а в зелёный вставь блок «random item of list» из группы Lists (шаг 6)!',
    },
    screenshots: ['S10', 'S11'],
    l3Screenshot: 'S10',
    resultScreenshot: 'R5',
    resultCaption: 'Жёлтый блок Click обнимает зелёный блок set Label1’s Text to.',
    copySnippets: [],
    quizType: 'mc',
    quizPrompt: 'Мини-игра: собери и проверь живую кнопку!',
    mcOptions: [
      { id: 'when-click', label: 'when Button1 Click', sublabel: 'Когда нажали на кнопку' },
      { id: 'long-click', label: 'when Button1 Long Click', sublabel: 'Долгое удержание' },
      { id: 'set-btn', label: 'set Button1’s Text', sublabel: 'Меняет текст самой кнопки' },
    ],
    mcCorrectId: 'when-click',
    trapNote: 'Нам нужно обычное нажатие — самый верхний блок «when Button1 Click»!',
    collectibles: [
      { id: 'c3-1', houseId: 3, kind: 'gift', stars: 1, label: 'Красный свёрток', xPercent: 20, yPercent: 60 },
      { id: 'c3-2', houseId: 3, kind: 'star', stars: 2, label: 'Двойная звезда', xPercent: 82, yPercent: 72 },
    ],
  },
  {
    id: 4,
    resident: 'Бабушка и внуки',
    residentRole: 'Охотники за сюрпризами',
    residentEmojiKey: 'grandma',
    portraitUrl: './src/assets/images/portrait_grandma_kids_1798107028821.jpg',
    houseImageUrl: './assets/images/house_grandma_cutout.png',
    giftImageUrl: './assets/images/gift_green_cutout.png',
    thankYou: 'Спасибо за такие добрые слова! Забирай от меня подарок — 4 волшебных фона для твоей открытки!',
    request: 'Добавь ещё 3 строчки и 5 пожеланий!',
    wishDetail: 'У бабушки большая семья — целых 4 внука! Сделаем список длиннее, продублируем розовые блоки и заполним их тёплыми поздравлениями!',
    taskShort: 'Увеличь список и впиши 5 поздравлений',
    stepDetail: 'Нажми «+» 3 раза, продублируй розовые блоки (правая кнопка → Duplicate или Ctrl+C / Ctrl+V) и впиши поздравления!',
    introStory: {
      greeting: 'Здравствуй! У нас большая семья — целых 4 внука, а в списке всего две строчки! Поможешь добавить ещё 3 строчки и написать 5 поздравлений? А я подарю тебе красивые зимние фоны для твоей открытки!',
      ctaLabel: 'Давай помогу!',
      portraitUrl: './src/assets/images/portrait_grandma_kids_1798107028821.jpg',
    },
    realScreenshots: [
      {
        url: './assets/aistudio/________-20261224-142858_0e1bff55.jpg',
        label: 'Шаг 1',
        shortTitle: 'Добавь ещё 3 строчки кнопкой «+»',
        caption: 'Убедись, что блок random item of list на месте, и нажми «+» 3 раза — так появится целых 5 мест для поздравлений!',
        infoNote: 'Сейчас в нашем списке всего две ячейки («a» и «b»). Нажимая плюсик «+», мы пришиваем к мешку ещё три кармашка, чтобы поместилось целых 5 поздравлений!',
      },
      {
        url: './assets/aistudio/________-20261224-142925_cc67ed56.jpg',
        label: 'Шаг 2',
        shortTitle: 'Продублируй розовые блоки',
        caption: 'Нажми правой кнопкой мыши на розовый блок «b» → «Duplicate» (или Ctrl+C и Ctrl+V), чтобы быстро сделать копии для всех пустых мест!',
        infoNote: '«Duplicate» (Дубликат) — значит сделать точную копию блока! Это как волшебная палочка программиста, чтобы не искать каждый розовый блок заново.',
      },
      {
        url: './assets/aistudio/________-20261224-143128_f1e8901d.jpg',
        label: 'Шаг 3',
        shortTitle: 'Напиши 5 разных поздравлений в 5 розовых блоков',
        caption: 'Нужно написать ровно 5 разных поздравлений — по одному в каждом из 5 розовых блоков! Придумай свои пожелания или скопируй готовые варианты ниже (правая кнопка мыши → «Вставить»).',
        infoNote: 'Розовые блоки с кавычками « » — это карточки со словами. Впишем 5 разных поздравлений, чтобы при каждом нажатии выпадал новый тёплый сюрприз!',
        showGreetingBuilder: true,
      },
    ],
    greetingTemplates: GRANDMA_GREETINGS,
    cyberons: 2,
    skyGradient: 'linear-gradient(180deg, #88B6E8 0%, #BFD9F5 48%, #FFD8B5 100%)',
    hillFar: '#7EA5CF',
    hillNear: '#C3D7EE',
    roofColor: '#8A5326',
    wallColor: '#D49A62',
    trimColor: '#FFF9F2',
    bearSpeech: 'В мастерской x.thunkable.com нажми «+» 3 раза, продублируй розовые блоки и вставь 5 поздравлений!',
    successSpeech: 'Ура! Бабушка дарит тебе 4 красивых фона для твоей открытки — забери их на карте!',
    hints: {
      l1: 'На синем блоке list нажми белый плюсик «+» 3 раза, чтобы стало 5 ячеек.',
      l2: 'Кликни правой кнопкой мыши по розовому блоку и выбери «Duplicate» — либо нажми Ctrl+C, а потом Ctrl+V!',
      l3: 'Кликни внутрь розового блока и вставь любое из 5 готовых поздравлений ниже кнопкой «Скопировать»!',
    },
    screenshots: ['S12', 'S13'],
    l3Screenshot: 'S13',
    resultScreenshot: 'R5',
    resultCaption: 'Жёлтый Click → зелёный set Text → голубой random item of list!',
    copySnippets: [],
    quizType: 'mini-load-mc',
    quizPrompt: 'Мини-игра: собери список пожеланий для бабушки и внуков!',
    orderBlocks: [
      { id: 'set', label: "set Label1's Text to", ruHint: 'Поменять текст надписи (под Label1)', color: '#2E7D5B' },
      { id: 'random', label: 'random item of list', ruHint: 'Случайный выбор (в Lists)', color: '#2F80ED' },
      { id: 'when', label: 'when Button1 Click', ruHint: 'Когда нажали кнопку (под Button1)', color: '#F5B324' },
    ],
    orderCorrectIds: ['when', 'set', 'random'],
    trapNote: 'Сначала событие кнопки → потом замена текста → потом случайный выбор!',
    collectibles: [
      { id: 'c4-1', houseId: 4, kind: 'coin', stars: 1, label: 'Семейная монетка', xPercent: 16, yPercent: 66 },
      { id: 'c4-2', houseId: 4, kind: 'gift', stars: 2, label: 'Большой подарок', xPercent: 72, yPercent: 70 },
    ],
  },
  {
    id: 5,
    resident: 'Аня',
    residentRole: 'Дизайнер зимнего двора',
    residentEmojiKey: 'anya',
    portraitUrl: './src/assets/images/portrait_anya_winter_1798107029452.jpg',
    houseImageUrl: './assets/images/house_anya_cutout.png',
    giftImageUrl: './assets/images/gift_cutout.png',
    thankYou: 'Какая сказочная открытка! И фон, и кнопка, и надпись просто чудо — с Новым годом!',
    request: 'Украсим открытку, кнопку и текст!',
    wishDetail: 'Аня обожает красоту! Поставим картинку на кнопку (или покрасим её в любимый цвет), настроим шрифт и увеличим поздравление в Label1!',
    taskShort: 'Укрась кнопку Button1 и надпись Label1',
    stepDetail: '1. Выдели Screen1 → Background → Image → Upload files и загрузи фон. 2. Выдели Button1 → Background → Image → Upload files (или Fill для цвета). 3. Выдели Label1 и сделай текст крупнее!',
    introStory: {
      greeting: 'Привет! Открытка уже работает — давай сделаем её невероятно красивой! Сначала поставим зимний фон на экран Screen1, а потом украсим кнопку Button1 и надпись Label1!',
      ctaLabel: 'Давай помогу!',
      portraitUrl: './src/assets/images/portrait_anya_winter_1798107029452.jpg',
    },
    realScreenshots: [
      {
        url: './assets/aistudio/________-20261226-100119_e840f7a4.jpg',
        label: 'Шаг 1',
        shortTitle: 'Фон экрана: Screen1 → Background → Image → Upload files',
        caption: 'Выделим Screen1 и в свойстве «Background» выберем вкладку «Image», после чего нажмём на «Upload files» и загрузим нужную картинку!',
        infoNote: '«Screen1» — это весь экран телефона, а «Background» — его задний фон (как обои в комнате). Загрузим красивую зимнюю картинку вместо белого экрана!',
        showGrandmaBackgrounds: true,
      },
      {
        url: './assets/aistudio/________-20261224-151407_79115e2a.jpg',
        label: 'Шаг 2',
        shortTitle: 'Кнопка: выдели Button1 и открой «Background»',
        caption: 'Выделим Button1 в дереве слева (или нажми на кнопку на телефоне), а справа в разделе Style нажмём на «Background».',
        infoNote: 'Чтобы украсить саму кнопку, нужно сначала на неё нажать — так программа поймёт, что мы наряжаем именно «Button1», а не весь экран!',
        showButtonBackgrounds: true,
      },
      {
        url: './assets/aistudio/________-20261224-151433_6628d2bd.jpg',
        label: 'Шаг 3',
        shortTitle: 'Кнопка Button1: Image → Upload files или Fill (цвет)',
        caption: 'В свойстве «Background» выберем вкладку «Image» → «Upload files» и загрузим картинку (как для фона). Или перейди на вкладку «Fill» и выбери понравившийся цвет в палитре!',
        infoNote: 'Вкладка «Image» (Картинка) ставит на кнопку узор из файла, а «Fill» (Заливка) просто красит кнопку одним красивым цветом из палитры!',
        showButtonBackgrounds: true,
      },
      {
        url: './assets/aistudio/________-20261224-151723_74649345.jpg',
        label: 'Шаг 4',
        shortTitle: 'Настрой шрифт и цвет текста у «Button1»',
        caption: 'При желании укрась текст кнопки: измени шрифт (Font), цвет текста (Text Color), жирность и размер шрифта (Essentials)!',
        infoNote: '«Font» — это форма буковок, а «Text Color» — их цвет. Если кнопка тёмная, выбери белый цвет букв, чтобы надпись легко читалась!',
      },
      {
        url: './assets/aistudio/________-20261224-152018_47a683bf.jpg',
        label: 'Шаг 5',
        shortTitle: 'Выдели «Label1» и сделай текст крупнее (28–32)',
        caption: 'Выдели «Label1», выбери шрифт, выровняй текст по центру, увеличь размер шрифта (например, 28–32) и выбери цвет, который хорошо виден на фоне!',
        infoNote: 'Здесь будет появляться само поздравление! Сделаем буквы большими (28–32) и контрастными, чтобы их было легко читать поверх зимнего фона.',
      },
    ],
    cyberons: 2,
    skyGradient: 'linear-gradient(180deg, #27487D 0%, #4E76B2 52%, #A9CBEF 100%)',
    hillFar: '#3C5E92',
    hillNear: '#7FA2CF',
    roofColor: '#E23B3B',
    wallColor: '#BD814C',
    trimColor: '#FFF9F2',
    isEvening: true,
    hasAurora: true,
    bearSpeech: 'Скачай картинки здесь и загрузи их в своём проекте на сайте x.thunkable.com: укрась экран, кнопку и надпись Label1!',
    successSpeech: 'Какая красота! Твоя открытка и кнопка сияют ярче праздничной гирлянды!',
    hints: {
      l1: 'Выдели Button1 слева, затем справа нажми Background → выбери Fill (цвет) или Image → Upload files (картинка).',
      l2: 'В Button1 можно поменять Font, Text Color и размер в Essentials.',
      l3: 'Не забудь выделить Label1 на последнем шаге: выровняй по центру, поставь размер 28–32 и контрастный цвет!',
    },
    screenshots: ['S14', 'S15', 'S16'],
    l3Screenshot: 'S14',
    resultScreenshot: 'R6',
    resultCaption: 'Красивый праздничный фон, стильная кнопка и крупный читаемый текст по центру.',
    copySnippets: [],
    quizType: 'palette-mc',
    quizPrompt: 'Мини-игра: укрась открытку, кнопку и текст!',
    mcOptions: [
      { id: 'bg-image', label: 'Screen1 → Background → Image', sublabel: 'Затем Upload files' },
      { id: 'btn-fill', label: 'Button1 → Fill', sublabel: 'Только цвет кнопки' },
      { id: 'lbl-font', label: 'Label1 → Font', sublabel: 'Только шрифт текста' },
    ],
    mcCorrectId: 'bg-image',
    trapNote: 'Fill = сплошной цвет, Image = картинка! И проверяй, чтобы текст хорошо читался на фоне.',
    collectibles: [
      { id: 'c5-1', houseId: 5, kind: 'star', stars: 2, label: 'Звезда палитры', xPercent: 18, yPercent: 64 },
      { id: 'c5-2', houseId: 5, kind: 'coin', stars: 2, label: 'Золотой жетон', xPercent: 80, yPercent: 60 },
    ],
  },
  {
    id: 6,
    resident: 'Твой дом',
    residentRole: 'Главная праздничная станция',
    residentEmojiKey: 'home',
    portraitUrl: './assets/images/house_lit_cutout.png',
    houseImageUrl: './assets/images/house_lit_cutout.png',
    giftImageUrl: './assets/images/gift_green_cutout.png',
    thankYou: 'Ура! Твоё приложение готово — можно поздравлять родных и друзей!',
    request: 'Проверим открытку прямо на компьютере!',
    wishDetail: 'Главная мечта — проверить, как работает твоё настоящее приложение! Запустим открытку прямо на компьютере и испытаем кнопку поздравлений!',
    taskShort: 'Запусти и проверь открытку прямо на компьютере',
    stepDetail: 'Нажми на кнопку запуска предпросмотра (значок ▶ наверху справа, куда показывает красная стрелка) и проверь прямо на компьютере, как меняются поздравления при нажатии на кнопку!',
    introStory: {
      greeting: 'Финишная прямая! Пора запустить и проверить твою новогоднюю открытку прямо на компьютере — убедимся, что при каждом нажатии выпадает новое поздравление!',
      ctaLabel: 'Поехали проверять!',
      portraitUrl: './assets/images/house_lit_cutout.png',
    },
    realScreenshots: [
      {
        url: './assets/aistudio/________-20261224-153204_4d0ca8d7.jpg',
        label: 'Шаг 1',
        shortTitle: 'Нажми кнопку запуска ▶ наверху справа и проверь открытку!',
        caption: 'Нажми кнопку предпросмотра в Thunkable (красная стрелка наверху справа) и покликай по кнопке «Получить поздравление» прямо на компьютере!',
        infoNote: 'Значок ▶ запускает твою открытку как настоящее приложение прямо на компьютере! Проверь, меняются ли поздравления при каждом нажатии.',
      },
    ],
    cyberons: 2,
    skyGradient: 'linear-gradient(180deg, #12294A 0%, #1B3A6B 55%, #3B5F94 100%)',
    hillFar: '#24416E',
    hillNear: '#4D70A4',
    roofColor: '#F5B324',
    wallColor: '#B9793F',
    trimColor: '#FFF9F2',
    isEvening: true,
    hasAurora: true,
    bearSpeech: 'Открой свою открытку на сайте-мастерской x.thunkable.com, нажми кнопку запуска ▶ наверху справа и проверь её прямо на компьютере!',
    successSpeech: 'Все домики сияют! Поздравляю — ты собрал(а) и проверил(а) своё приложение и заработал(а) 10 киберонов!',
    hints: {
      l1: 'Ищи кнопку предпросмотра с иконкой экрана и стрелочки ▶ наверху справа в Thunkable (на неё указывает красная стрелка).',
      l2: 'Нажми на неё и кликни по кнопке «Получить поздравление» несколько раз прямо в окне браузера на компьютере.',
      l3: 'Если текст поздравления каждый раз меняется и красиво смотрится — смело жми «Я сделал(а)!» и проверь открытку ещё раз в мини-игре!',
    },
    screenshots: ['S17'],
    l3Screenshot: 'S17',
    resultScreenshot: 'R7',
    resultCaption: 'Готовая открытка работает прямо на компьютере: при каждом нажатии выпадает новое тёплое поздравление!',
    copySnippets: [],
    quizType: 'phone-test-mc',
    quizPrompt: 'Мини-игра: проверь работу своей открытки 3 нажатиями!',
    mcOptions: [
      { id: 'preview', label: 'Кнопка ▶ Web Preview', sublabel: 'Запуск прямо на компьютере' },
      { id: 'back', label: 'Back to editing', sublabel: 'Вернуться в редактор' },
      { id: 'cloud', label: 'Облако', sublabel: 'Сохранение проекта' },
    ],
    mcCorrectId: 'preview',
    trapNote: 'Нажми кнопку запуска предпросмотра ▶ наверху справа (красная стрелка на скриншоте), чтобы сразу проверить открытку на компьютере!',
    collectibles: [
      { id: 'c6-1', houseId: 6, kind: 'star', stars: 3, label: 'Звезда финала', xPercent: 50, yPercent: 55 },
    ],
  },
];

export function createInitialState(): QuestState {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return {
    version: 1,
    introDone: false,
    childName: '',
    recipients: ['', '', ''],
    currentHouse: 1,
    houses: HOUSES.map((h) => ({
      id: h.id,
      status: h.id === 1 ? 'current' : 'locked',
      hintsUsed: 0,
      passed: false,
    })),
    cyberons: 0,
    stars: 0,
    collected: [],
    settings: {
      sound: true,
      motion: Boolean(prefersReduced),
      volume: 0.4,
    },
    palette: CARD_PALETTES[0].id,
    scarfColor: SCARF_COLORS[0].id,
    loadedGreetings: [],
    postcardTaps: 0,
    paletteBonusClaimed: false,
    viewedMemes: [],
    memeStyles: {},
    memeAssignments: pickRandomMemeAssignments(),
    grandmaBgIds: pickRandomGrandmaBgIds(),
    buttonBgOrder: pickRandomButtonBgOrder(),
  };
}
