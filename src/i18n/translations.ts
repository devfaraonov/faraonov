/**
 * Все тексты сайта. Чтобы поменять формулировку — редактируйте здесь.
 * `ru` — язык по умолчанию, `en` обязан иметь ту же структуру.
 */

export type Lang = "ru" | "en";

const ru = {
  meta: {
    title: "faraonov — энтузиаст программной инженерии",
    description:
      "Персональное портфолио faraonov: интерес к программированию, языки и технологии, интерактивные постеры и контакты.",
  },
  a11y: {
    skip: "Перейти к содержимому",
    logo: "faraonov — на главную",
    sections: "Разделы сайта",
    scrollProgress: "Прогресс прокрутки страницы",
  },
  nav: {
    home: "Главная",
    about: "Обо мне",
    languages: "Языки",
    posters: "Постеры",
    path: "Путь",
    contacts: "Контакты",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    menuTitle: "Навигация",
    langSwitch: "Язык интерфейса",
    calmOn: "Включить спокойный режим: меньше анимаций",
    calmOff: "Вернуть полные анимации",
    calmLabelOn: "Спокойный режим включён",
    calmLabelOff: "Спокойный режим",
  },
  hero: {
    eyebrow: "персональное портфолио",
    role: "Энтузиаст программной инженерии / Будущий инженер-программист",
    description:
      "Исследую технологии, разбираюсь, как всё устроено, и превращаю идеи в код.",
    ctaLanguages: "Языки и код",
    ctaContacts: "Связаться",
    scroll: "листайте вниз",
    replay: "Напечатать девиз ещё раз",
    hoverHint: "наведите курсор или коснитесь букв",
    mottoLabel: "Мой девиз",
  },
  about: {
    index: "01",
    eyebrow: "Обо мне",
    title: "Кто такой faraonov",
    lead1:
      "Я люблю разбираться, как устроены программы: от первой строчки кода до архитектуры целых систем. Мне мало просто пользоваться технологиями — хочется понять их изнутри и создавать своё.",
    lead2:
      "Я постоянно учусь: пробую новые языки и инструменты, экспериментирую, ошибаюсь и пишу заново. Моя цель — получить образование в области программной инженерии и стать профессиональным инженером-программистом.",
    cardHint: "Нажмите на карточку, чтобы узнать больше",
    cards: [
      {
        title: "Любопытство",
        text: "Постоянное желание узнавать, как устроены технологии.",
        detail:
          "Каждый раз, когда что-то работает, мне хочется понять — почему. Именно с этого вопроса начинается всё остальное.",
      },
      {
        title: "Инженерное мышление",
        text: "Интерес к логике, архитектуре, структуре и созданию программного обеспечения.",
        detail:
          "Хороший код — это не только «работает». Он понятный, аккуратный и готов расти вместе с задачей.",
      },
      {
        title: "Постоянный рост",
        text: "Постоянное обучение, эксперименты и движение к поставленным целям.",
        detail:
          "Маленькие шаги каждый день складываются в длинный путь. Главное — не останавливаться.",
      },
    ],
    profile: {
      file: "faraonov.profile",
      age: "возраст",
      ageUnit: "лет",
      ageTip: "Возраст считается автоматически по текущей дате",
      location: "живу",
      locationValue: "Беларусь",
      focus: "фокус",
      focusValue: "программная инженерия",
      learning: "изучаю",
      learningValue: "языки, инструменты, архитектуру",
      goal: "цель",
      goalValue: "университет по программной инженерии",
      status: "статус",
      statusValue: "учусь и создаю",
    },
  },
  languages: {
    index: "02",
    eyebrow: "Языки программирования",
    title: "Языки и технологии",
    intro:
      "Я знакомлюсь с этими языками и работаю с ними. Выберите любой на орбите — откроется короткий пример кода.",
    orbitLabel: "Орбита языков программирования",
    prev: "Предыдущий язык",
    next: "Следующий язык",
    pause: "Остановить автосмену",
    play: "Включить автосмену",
    autoOn: "автосмена",
    autoPaused: "на паузе",
    autoCalm: "автосмена отключена в спокойном режиме",
    counter: "{n} из {total}",
    select: "Показать пример: {name}",
    editorLabel: "Пример кода",
    exploring: "в изучении",
    tapHint: "нажмите на орбиту",
  },
  path: {
    index: "03",
    eyebrow: "Мой путь",
    title: "Путь к мечте",
    intro:
      "Потяните ползунок и пройдите путь целиком. Без дат и громких слов — только направление, в котором я иду.",
    sliderLabel: "Прогресс на пути к мечте",
    start: "старт",
    dream: "мечта",
    reached: "Мечта ближе, чем кажется.",
    drag: "потяните",
    statusOngoing: "идёт сейчас",
    statusNext: "впереди",
    statusGoal: "цель",
    statusBase: "основа",
    steps: [
      {
        title: "Любопытство",
        text: "Желание узнать, как всё устроено внутри.",
        status: "base",
      },
      {
        title: "Языки и инструменты",
        text: "Знакомлюсь с разными языками и учусь выбирать нужный.",
        status: "ongoing",
      },
      {
        title: "Эксперименты",
        text: "Пишу код, пробую идеи, учусь на ошибках.",
        status: "ongoing",
      },
      {
        title: "Инженерная база",
        text: "Логика, структуры данных, архитектура программ.",
        status: "ongoing",
      },
      {
        title: "Университет",
        text: "Образование в области программной инженерии.",
        status: "next",
      },
      {
        title: "Инженер-программист",
        text: "Создавать надёжное программное обеспечение профессионально.",
        status: "goal",
      },
    ],
    stepLabel: "Шаг {n}: {title}",
  },
  posters: {
    index: "04",
    eyebrow: "Галерея",
    title: "Цифровые постеры",
    intro:
      "Небольшой музей цифровых арт-объектов. Наводите курсор, касайтесь, нажимайте — они реагируют.",
    label: "постер",
    p1: { name: "THINK IN CODE", hint: "нажмите — код загорится" },
    p2: { name: "BUILD THE FUTURE", hint: "проведите по сети · нажмите" },
    p3: { name: "NEVER STOP LEARNING", hint: "проведите по символам" },
    p4: { name: "DREAM / DESIGN / DEVELOP", hint: "выберите слово" },
    words: [
      {
        word: "DREAM",
        text: "Всё начинается с идеи, которая не даёт покоя.",
      },
      {
        word: "DESIGN",
        text: "Структура, логика, форма: сначала продумать, потом строить.",
      },
      {
        word: "DEVELOP",
        text: "Строка за строкой превращать план в работающую программу.",
      },
    ],
    wordLabel: "Показать: {word}",
  },
  contacts: {
    index: "05",
    eyebrow: "Контакты",
    title: "Найди меня в цифровом мире",
    intro:
      "Напишите мне или загляните на профиль. Ник можно скопировать одним нажатием.",
    open: "Открыть",
    openLabel: "Открыть {label} в новой вкладке",
    copy: "Копировать ник",
    copyLabel: "Скопировать ник {handle}",
    copyLink: "Копировать ссылку",
    copyLinkLabel: "Скопировать ссылку на {label}",
    copyAll: "Скопировать все контакты",
    discordNote: "Прямой ссылки нет — просто скопируйте ник.",
    copiedHandle: "Скопировано: {value}",
    copiedLink: "Ссылка скопирована",
    copiedAll: "Все контакты скопированы",
    copyFailed: "Не удалось скопировать. Выделите текст вручную.",
    dismiss: "Закрыть уведомление",
  },
  footer: {
    rights: "Все права защищены.",
    status: "сайт работает",
    localTime: "ваше время",
    top: "Наверх",
    madeWith: "Сделано с любовью к коду",
  },
};

export type Dict = typeof ru;

const en: Dict = {
  meta: {
    title: "faraonov — software engineering enthusiast",
    description:
      "faraonov's personal portfolio: a passion for programming, languages and technologies, interactive posters and contacts.",
  },
  a11y: {
    skip: "Skip to content",
    logo: "faraonov — back to top",
    sections: "Site sections",
    scrollProgress: "Page scroll progress",
  },
  nav: {
    home: "Home",
    about: "About",
    languages: "Languages",
    posters: "Posters",
    path: "Path",
    contacts: "Contacts",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Navigation",
    langSwitch: "Interface language",
    calmOn: "Turn on calm mode: fewer animations",
    calmOff: "Restore full animations",
    calmLabelOn: "Calm mode is on",
    calmLabelOff: "Calm mode",
  },
  hero: {
    eyebrow: "personal portfolio",
    role: "Software Engineering Enthusiast / Future Software Engineer",
    description:
      "Exploring technology, learning how things work and turning ideas into code.",
    ctaLanguages: "Languages & code",
    ctaContacts: "Get in touch",
    scroll: "scroll down",
    replay: "Type the motto again",
    hoverHint: "hover or tap the letters",
    mottoLabel: "My motto",
  },
  about: {
    index: "01",
    eyebrow: "About me",
    title: "Who is faraonov",
    lead1:
      "I love figuring out how programs work, from the first line of code to the architecture of whole systems. Using technology is not enough for me — I want to understand it from the inside and build my own.",
    lead2:
      "I keep learning: trying new languages and tools, experimenting, making mistakes and writing it again. My goal is to study software engineering at university and become a professional software engineer.",
    cardHint: "Tap a card to learn more",
    cards: [
      {
        title: "Curiosity",
        text: "A constant desire to find out how technology works.",
        detail:
          "Whenever something works, I want to know why. Everything else starts with that question.",
      },
      {
        title: "Engineering Mindset",
        text: "An interest in logic, architecture, structure and building software.",
        detail:
          "Good code is more than “it works”. It is clear, tidy and ready to grow with the task.",
      },
      {
        title: "Continuous Growth",
        text: "Constant learning, experiments and moving toward my goals.",
        detail:
          "Small steps every day add up to a long path. The main thing is not to stop.",
      },
    ],
    profile: {
      file: "faraonov.profile",
      age: "age",
      ageUnit: "years",
      ageTip: "Age is calculated automatically from today's date",
      location: "based in",
      locationValue: "Belarus",
      focus: "focus",
      focusValue: "software engineering",
      learning: "learning",
      learningValue: "languages, tools, architecture",
      goal: "goal",
      goalValue: "software engineering at university",
      status: "status",
      statusValue: "learning & building",
    },
  },
  languages: {
    index: "02",
    eyebrow: "Programming languages",
    title: "Languages & technologies",
    intro:
      "These are the languages I am getting to know and working with. Pick any one on the orbit to open a short code sample.",
    orbitLabel: "Orbit of programming languages",
    prev: "Previous language",
    next: "Next language",
    pause: "Pause auto-rotation",
    play: "Start auto-rotation",
    autoOn: "auto-rotate",
    autoPaused: "paused",
    autoCalm: "auto-rotation is off in calm mode",
    counter: "{n} of {total}",
    select: "Show sample: {name}",
    editorLabel: "Code sample",
    exploring: "exploring",
    tapHint: "tap the orbit",
  },
  path: {
    index: "03",
    eyebrow: "My path",
    title: "The path to the dream",
    intro:
      "Drag the slider and walk the whole path. No dates, no big claims — just the direction I am heading in.",
    sliderLabel: "Progress along the path to the dream",
    start: "start",
    dream: "dream",
    reached: "The dream is closer than it looks.",
    drag: "drag",
    statusOngoing: "in progress",
    statusNext: "ahead",
    statusGoal: "goal",
    statusBase: "foundation",
    steps: [
      {
        title: "Curiosity",
        text: "The urge to find out how everything works inside.",
        status: "base",
      },
      {
        title: "Languages & tools",
        text: "Getting to know different languages and learning to pick the right one.",
        status: "ongoing",
      },
      {
        title: "Experiments",
        text: "Writing code, trying ideas, learning from mistakes.",
        status: "ongoing",
      },
      {
        title: "Engineering base",
        text: "Logic, data structures, software architecture.",
        status: "ongoing",
      },
      {
        title: "University",
        text: "Studying software engineering.",
        status: "next",
      },
      {
        title: "Software Engineer",
        text: "Building reliable software professionally.",
        status: "goal",
      },
    ],
    stepLabel: "Step {n}: {title}",
  },
  posters: {
    index: "04",
    eyebrow: "Gallery",
    title: "Digital posters",
    intro:
      "A small museum of digital art objects. Hover, touch, tap — they respond.",
    label: "poster",
    p1: { name: "THINK IN CODE", hint: "tap to light up the code" },
    p2: { name: "BUILD THE FUTURE", hint: "sweep the network · tap to pulse" },
    p3: { name: "NEVER STOP LEARNING", hint: "sweep across the symbols" },
    p4: { name: "DREAM / DESIGN / DEVELOP", hint: "choose a word" },
    words: [
      {
        word: "DREAM",
        text: "Everything starts with an idea that will not let go.",
      },
      {
        word: "DESIGN",
        text: "Structure, logic, form: think first, build second.",
      },
      {
        word: "DEVELOP",
        text: "Line by line, turning a plan into a working program.",
      },
    ],
    wordLabel: "Show: {word}",
  },
  contacts: {
    index: "05",
    eyebrow: "Contacts",
    title: "Find me in the digital world",
    intro:
      "Write to me or visit a profile. Any handle can be copied with one tap.",
    open: "Open",
    openLabel: "Open {label} in a new tab",
    copy: "Copy handle",
    copyLabel: "Copy handle {handle}",
    copyLink: "Copy link",
    copyLinkLabel: "Copy the {label} link",
    copyAll: "Copy all contacts",
    discordNote: "No direct link — just copy the handle.",
    copiedHandle: "Copied: {value}",
    copiedLink: "Link copied",
    copiedAll: "All contacts copied",
    copyFailed: "Could not copy. Please select the text manually.",
    dismiss: "Dismiss notification",
  },
  footer: {
    rights: "All rights reserved.",
    status: "site is online",
    localTime: "your time",
    top: "Back to top",
    madeWith: "Made with love for code",
  },
};

export const translations: Record<Lang, Dict> = { ru, en };
