"use strict";

/* QCARE — Every Voice Matters */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const STORAGE_KEY = "qcare_app_v1";

const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
})();

const state = {
  language: saved.language || "kk",
  role: null,
  page: "home",
  childName: saved.childName || "",
  points: saved.points || 0,
  completedSkills: saved.completedSkills || [],
  activities: saved.activities || [],
  emotion: saved.emotion || "",
  voiceURI: saved.voiceURI || "",
  voiceRate: saved.voiceRate || 0.88,
  gameType: "colors",
  gameIndex: 0,
  gameScore: 0
};

const translations = {
  kk: {
    welcomeEyebrow: "ҚОЛДАУ. ТҮСІНІСТІК. ДАМУ.",
    welcomeTitle: "Әр баланың<br><span>дауысы маңызды.</span>",
    welcomeText: "QCARE — баланың өзін білдіруіне, үйренуіне және күнделікті өмірде сенімді сезінуіне көмектесетін жылы цифрлық орта.",
    welcomeNote: "Өз қарқыныңмен. Өз жолыңмен.",
    chooseRole: "БАСТАУ",
    whoAreYou: "Сіз кімсіз?",
    roleHint: "Өзіңізге сәйкес кабинетті таңдаңыз.",
    childRole: "Бала",
    childRoleHint: "Менің жеке кеңістігім",
    parentRole: "Ата-ана",
    parentRoleHint: "Баланың дамуын бақылау",
    teacherRole: "Мұғалім",
    teacherRoleHint: "Оқу мен қолдауды ұйымдастыру",
    privacyNote: "Бұл демо-нұсқада ақпарат осы құрылғыда сақталады.",
    footerTag: "Әр дауыс естілуге лайық.",
    sidebarTip: "Кішкентай қадамдар да — үлкен жетістік.",
    switchRole: "Рөлді ауыстыру",
    menu: "Мәзір",
    child: "Бала",
    parent: "Ата-ана",
    teacher: "Мұғалім",
    home: "Басты бет",
    voice: "Менің дауысым",
    learn: "Ақылды оқу",
    emotions: "Эмоциялар",
    skills: "Күнделікті дағдылар",
    safety: "Қауіпсіз әлем",
    dashboard: "Бақылау тақтасы",
    settings: "Баптаулар",
    welcomeChild: "Сәлем!",
    childIntro: "Бүгін өзіңе ыңғайлы қарқынмен үйрене аласың.",
    yourChoice: "Мен не айтқым келеді?",
    choiceHint: "Қажеттілігіңді таңда. QCARE оны дауыстап оқиды.",
    help: "Маған көмек керек",
    rest: "Мен демалғым келеді",
    noise: "Маған тым қатты",
    understand: "Мен тапсырманы түсінбедім",
    alone: "Мен тыныш жерде болғым келеді",
    water: "Мен су ішкім келеді",
    voiceTitle: "Менің дауысым",
    voiceIntro: "Өзіңе керекті сөзді таңда. Оны дауыс арқылы жеткізуге болады.",
    phrases: "Менің сөздерім",
    voiceSettings: "Дауыс баптауы",
    chooseVoice: "Дауысты таңдау",
    voiceSpeed: "Сөйлеу жылдамдығы",
    testVoice: "Дауысты тыңдау",
    repeat: "Қайталау",
    voiceReady: "Дауыс дайын",
    voiceHint: "Сөзді таңдағанда, ол осы жерде көрсетіледі.",
    voiceUnavailable: "Бұл браузерде сөйлеу функциясы қолжетімсіз.",
    voiceInfo: "Қолжетімді дауыстар құрылғы мен браузерге байланысты. Бұл жерде адамның дауысын көшірмейміз.",
    learningTitle: "Ақылды оқу",
    learningIntro: "Ойын арқылы үйрен. Әр дұрыс жауап — жаңа қадам!",
    colors: "Түстер",
    fruits: "Жемістер",
    math: "Сандар",
    logic: "Логика",
    play: "Ойынды бастау",
    question: "Сұрақ",
    correct: "Дұрыс жауап! Жарайсың!",
    incorrect: "Тағы бір рет байқап көр!",
    gameFinished: "Ойын аяқталды!",
    score: "Ұпай",
    playAgain: "Қайта ойнау",
    emotionTitle: "Менің сезімім",
    emotionIntro: "Қазір өзіңді қалай сезініп тұрсың? Кез келген жауап дұрыс.",
    happy: "Қуаныштымын",
    calm: "Тынышпын",
    sad: "Көңілсізбін",
    worried: "Уайымдап тұрмын",
    tired: "Шаршадым",
    angry: "Ашулымын",
    emotionThanks: "Сезіміңмен бөліскеніңе рақмет.",
    skillsTitle: "Күнделікті дағдылар",
    skillsIntro: "Күн сайын кішкентай қадам жасап көрейік.",
    wash: "Қолымды жуу",
    brush: "Тісімді тазалау",
    dress: "Киімімді реттеу",
    bag: "Сөмкемді дайындау",
    tidy: "Ойыншықтарды жинау",
    done: "Орындалды",
    notDone: "Әлі орындамадым",
    progress: "Бүгінгі жетістік",
    safetyTitle: "Қауіпсіз әлем",
    safetyIntro: "Күнделікті өмірде көмектесетін қарапайым ережелер.",
    safety1: "Өзіңе жайсыз болса, айт",
    safety1Text: "Қандай да бір жағдай ұнамаса, сенімді ересек адамға хабарла.",
    safety2: "Көмек сұрауға болады",
    safety2Text: "Қажет кезде мұғалімнен, ата-анаңнан немесе сенімді адамнан көмек сұра.",
    safety3: "Жеке шекараң маңызды",
    safety3Text: "Саған жайсыз әрекетке келіспеуге құқығың бар.",
    safety4: "Қауіпсіз жерде бол",
    safety4Text: "Бейтаныс адаммен бірге кетпе. Қауіп сезсең, сенімді ересек адамға айт.",
    parentTitle: "Ата-ана кабинеті",
    parentIntro: "Баланың күнделікті белсенділігі мен оқу барысын бақылаңыз.",
    teacherTitle: "Мұғалім кабинеті",
    teacherIntro: "Оқушының белсенділігі мен қолдау қажеттілігін бақылаңыз.",
    activity: "Соңғы белсенділік",
    totalPoints: "Жиналған ұпай",
    finishedSkills: "Орындалған дағдылар",
    selectedEmotion: "Соңғы эмоция",
    noEmotion: "Әзірге таңдалмады",
    childProfile: "Бала туралы",
    childName: "Баланың аты",
    save: "Сақтау",
    saved: "Сақталды!",
    recentActions: "Соңғы әрекеттер",
    action: "Әрекет",
    time: "Уақыты",
    result: "Нәтиже",
    noActivity: "Әзірге белсенділік жоқ.",
    childNameDefault: "Оқушы",
    settingsTitle: "Баптаулар",
    settingsIntro: "Қолданбаны өзіңізге ыңғайлы етіп баптаңыз.",
    language: "Тіл",
    reset: "Демо деректерін тазарту",
    resetConfirm: "Барлық сақталған демо деректерін тазартқыңыз келе ме?",
    resetDone: "Демо деректері тазартылды.",
    choose: "Таңдау",
    today: "Бүгін",
    taskCompleted: "Тапсырма орындалды",
    emotionRecorded: "Сезім белгіленді",
    voiceSelected: "Сөз таңдалды",
    learningDone: "Оқу ойыны аяқталды",
    childNameSaved: "Баланың аты сақталды.",
    noVoices: "Бұл құрылғыда таңдайтын дауыс табылмады.",
    demoNotice: "Демо режимі: нақты мектеп жүйесіне қосылмаған."
  },
  ru: {
    welcomeEyebrow: "ПОДДЕРЖКА. ПОНИМАНИЕ. РАЗВИТИЕ.",
    welcomeTitle: "Голос каждого<br><span>ребёнка важен.</span>",
    welcomeText: "QCARE — это тёплое цифровое пространство, которое помогает ребёнку выражать себя, учиться и чувствовать уверенность в повседневной жизни.",
    welcomeNote: "В своём темпе. Своим путём.",
    chooseRole: "НАЧАТЬ",
    whoAreYou: "Кто вы?",
    roleHint: "Выберите подходящий кабинет.",
    childRole: "Ребёнок",
    childRoleHint: "Моё личное пространство",
    parentRole: "Родитель",
    parentRoleHint: "Наблюдение за развитием ребёнка",
    teacherRole: "Учитель",
    teacherRoleHint: "Обучение и поддержка",
    privacyNote: "В демо-версии информация хранится на этом устройстве.",
    footerTag: "Каждый голос достоин быть услышанным.",
    sidebarTip: "Даже маленькие шаги — это большой прогресс.",
    switchRole: "Сменить роль",
    menu: "Меню",
    child: "Ребёнок",
    parent: "Родитель",
    teacher: "Учитель",
    home: "Главная",
    voice: "Мой голос",
    learn: "Умное обучение",
    emotions: "Эмоции",
    skills: "Повседневные навыки",
    safety: "Безопасный мир",
    dashboard: "Панель наблюдения",
    settings: "Настройки",
    welcomeChild: "Привет!",
    childIntro: "Сегодня можно учиться в комфортном для тебя темпе.",
    yourChoice: "Что я хочу сказать?",
    choiceHint: "Выбери, что тебе нужно. QCARE произнесёт это вслух.",
    help: "Мне нужна помощь",
    rest: "Я хочу отдохнуть",
    noise: "Мне слишком громко",
    understand: "Я не понял(а) задание",
    alone: "Я хочу побыть в тихом месте",
    water: "Я хочу пить",
    voiceTitle: "Мой голос",
    voiceIntro: "Выбери нужную фразу. Её можно озвучить.",
    phrases: "Мои фразы",
    voiceSettings: "Настройки голоса",
    chooseVoice: "Выбрать голос",
    voiceSpeed: "Скорость речи",
    testVoice: "Послушать голос",
    repeat: "Повторить",
    voiceReady: "Голос готов",
    voiceHint: "Выбранная фраза появится здесь.",
    voiceUnavailable: "Функция озвучивания недоступна в этом браузере.",
    voiceInfo: "Доступные голоса зависят от устройства и браузера. Копирование человеческого голоса здесь не используется.",
    learningTitle: "Умное обучение",
    learningIntro: "Учись играя. Каждый правильный ответ — новый шаг!",
    colors: "Цвета",
    fruits: "Фрукты",
    math: "Числа",
    logic: "Логика",
    play: "Начать игру",
    question: "Вопрос",
    correct: "Правильно! Молодец!",
    incorrect: "Попробуй ещё раз!",
    gameFinished: "Игра завершена!",
    score: "Баллы",
    playAgain: "Играть снова",
    emotionTitle: "Мои эмоции",
    emotionIntro: "Как ты себя сейчас чувствуешь? Любой ответ правильный.",
    happy: "Радостно",
    calm: "Спокойно",
    sad: "Грустно",
    worried: "Тревожно",
    tired: "Устал(а)",
    angry: "Злюсь",
    emotionThanks: "Спасибо, что поделился(ась) своими чувствами.",
    skillsTitle: "Повседневные навыки",
    skillsIntro: "Попробуем каждый день делать маленькие шаги.",
    wash: "Помыть руки",
    brush: "Почистить зубы",
    dress: "Подготовить одежду",
    bag: "Собрать рюкзак",
    tidy: "Убрать игрушки",
    done: "Выполнено",
    notDone: "Пока не выполнено",
    progress: "Сегодняшний прогресс",
    safetyTitle: "Безопасный мир",
    safetyIntro: "Простые правила, которые помогают в повседневной жизни.",
    safety1: "Говори, если тебе некомфортно",
    safety1Text: "Если ситуация тебе не нравится, сообщи взрослому, которому доверяешь.",
    safety2: "Можно просить о помощи",
    safety2Text: "Если нужно, обратись к учителю, родителю или другому надёжному человеку.",
    safety3: "Твои личные границы важны",
    safety3Text: "Ты имеешь право не соглашаться на то, что вызывает дискомфорт.",
    safety4: "Оставайся в безопасном месте",
    safety4Text: "Не уходи с незнакомыми людьми. Если чувствуешь опасность, сообщи взрослому.",
    parentTitle: "Кабинет родителя",
    parentIntro: "Следите за ежедневной активностью и обучением ребёнка.",
    teacherTitle: "Кабинет учителя",
    teacherIntro: "Отслеживайте активность ученика и его потребности в поддержке.",
    activity: "Последняя активность",
    totalPoints: "Набранные баллы",
    finishedSkills: "Выполненные навыки",
    selectedEmotion: "Последняя эмоция",
    noEmotion: "Пока не выбрана",
    childProfile: "О ребёнке",
    childName: "Имя ребёнка",
    save: "Сохранить",
    saved: "Сохранено!",
    recentActions: "Последние действия",
    action: "Действие",
    time: "Время",
    result: "Результат",
    noActivity: "Пока нет активности.",
    childNameDefault: "Ученик",
    settingsTitle: "Настройки",
    settingsIntro: "Настройте приложение под себя.",
    language: "Язык",
    reset: "Очистить демо-данные",
    resetConfirm: "Вы хотите очистить все сохранённые демо-данные?",
    resetDone: "Демо-данные очищены.",
    choose: "Выбрать",
    today: "Сегодня",
    taskCompleted: "Задание выполнено",
    emotionRecorded: "Эмоция отмечена",
    voiceSelected: "Фраза выбрана",
    learningDone: "Игра завершена",
    childNameSaved: "Имя ребёнка сохранено.",
    noVoices: "На этом устройстве не найдено доступных голосов.",
    demoNotice: "Демо-режим: приложение не подключено к реальной школьной системе."
  }
};

const t = key => translations[state.language][key] ?? key;

function saveState() {
  const data = {
    language: state.language,
    childName: state.childName,
    points: state.points,
    completedSkills: state.completedSkills,
    activities: state.activities,
    emotion: state.emotion,
    voiceURI: state.voiceURI,
    voiceRate: state.voiceRate
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  })[char]);
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function addActivity(message) {
  state.activities.unshift({
    message,
    time: new Date().toLocaleTimeString(
      state.language === "kk" ? "kk-KZ" : "ru-RU",
      { hour: "2-digit", minute: "2-digit" }
    )
  });
  state.activities = state.activities.slice(0, 12);
  saveState();
}

function roleName(role) {
  return t(role === "child" ? "child" : role === "parent" ? "parent" : "teacher");
}

const navigation = {
  child: [
    ["home", "⌂", "home"],
    ["voice", "◖", "voice"],
    ["learn", "✦", "learn"],
    ["emotions", "♡", "emotions"],
    ["skills", "✓", "skills"],
    ["safety", "♧", "safety"],
    ["settings", "⚙", "settings"]
  ],
  parent: [
    ["dashboard", "▦", "dashboard"],
    ["voice", "◖", "voice"],
    ["settings", "⚙", "settings"]
  ],
  teacher: [
    ["dashboard", "▦", "dashboard"],
    ["learn", "✦", "learn"],
    ["emotions", "♡", "emotions"],
    ["skills", "✓", "skills"],
    ["settings", "⚙", "settings"]
  ]
};

function applyTranslations() {
  document.documentElement.lang = state.language === "kk" ? "kk" : "ru";
  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[state.language][key] !== undefined) {
      element.innerHTML = t(key);
    }
  });
  $("#languageToggle").textContent = state.language === "kk" ? "ҚАЗ / РУС" : "РУС / ҚАЗ";
  $("#roleIndicator").textContent = state.role ? roleName(state.role) : t("chooseRole");
  $("#profileCaption").textContent = state.role ? roleName(state.role) : "";
  $("#profileName").textContent = state.role === "child"
    ? (state.childName || t("child"))
    : "QCARE";
}

function switchLanguage() {
  state.language = state.language === "kk" ? "ru" : "kk";
  saveState();
  applyTranslations();
  renderNavigation();
  renderPage();
}

function openRole(role) {
  state.role = role;
  state.page = role === "child" ? "home" : "dashboard";
  $("#welcomeScreen").classList.remove("active");
  $("#appScreen").classList.add("active");
  $("#sidebar").classList.remove("open");
  applyTranslations();
  renderNavigation();
  renderPage();
}

function goToWelcome() {
  stopSpeech();
  state.role = null;
  $("#appScreen").classList.remove("active");
  $("#welcomeScreen").classList.add("active");
  $("#sidebar").classList.remove("open");
  applyTranslations();
}

function renderNavigation() {
  const items = navigation[state.role] || [];
  $("#sideNav").innerHTML = items.map(([page, icon, label]) => `
    <button class="nav-link ${state.page === page ? "active" : ""}" data-page="${page}" type="button">
      <span>${icon}</span><span>${t(label)}</span>
    </button>
  `).join("");

  $("#profileAvatar").textContent =
    state.role === "child" ? "☀" : state.role === "parent" ? "♡" : "✎";
  $("#profileName").textContent = state.role === "child"
    ? (state.childName || t("child"))
    : "QCARE";
  $("#profileCaption").textContent = roleName(state.role);
}

function pageHeading(kicker, title, description, pill = "") {
  return `
    <div class="page-heading">
      <div>
        <div class="section-kicker">${kicker}</div>
        <h1>${title}</h1>
        <p>${description}</p>
      </div>
      ${pill ? `<span class="soft-pill">${pill}</span>` : ""}
    </div>
  `;
}

function renderPage() {
  if (!state.role) return;
  renderNavigation();

  const pages = {
    home: renderChildHome,
    voice: renderVoicePage,
    learn: renderLearningPage,
    emotions: renderEmotionsPage,
    skills: renderSkillsPage,
    safety: renderSafetyPage,
    dashboard: renderDashboard,
    settings: renderSettings
  };

  const render = pages[state.page] || renderChildHome;
  $("#pageContent").innerHTML = render();
  if (state.page === "voice") populateVoices();
  if (state.page === "learn") renderGameArea();
}

function renderChildHome() {
  const name = escapeHTML(state.childName || t("welcomeChild"));
  const actions = [
    ["help", "✋", "help", "action-help"],
    ["rest", "☁", "rest", "action-rest"],
    ["noise", "♫", "noise", "action-noise"],
    ["understand", "💡", "understand", "action-understand"],
    ["alone", "🌿", "alone", "action-alone"],
    ["water", "💧", "water", "action-water"]
  ];

  return `
    <div class="child-hero">
      <div>
        <span class="section-kicker">QCARE · ${t("today")}</span>
        <h1>${t("welcomeChild")} ${name}</h1>
        <p>${t("childIntro")}</p>
      </div>
      <div class="hero-sun">☀️</div>
    </div>

    <h2 class="section-title">${t("yourChoice")}</h2>
    <p class="card-subtitle">${t("choiceHint")}</p>
    <div class="grid-3">
      ${actions.map(([key, emoji, label, color]) => `
        <button class="quick-action ${color}" data-phrase="${key}" type="button">
          <span class="action-symbol">${emoji}</span>
          <strong>${t(label)}</strong>
          <small>▶ ${t("choose")}</small>
        </button>
      `).join("")}
    </div>

    <h2 class="section-title">${t("progress")}</h2>
    <div class="card">
      <div class="stat-top"><span>${t("finishedSkills")}</span><strong>${state.completedSkills.length}/5</strong></div>
      <div class="progress-track"><div class="progress-fill" style="width:${state.completedSkills.length / 5 * 100}%"></div></div>
      <p class="card-subtitle" style="margin:12px 0 0">${t("totalPoints")}: ${state.points}</p>
    </div>
  `;
}

const phrases = [
  ["help", "✋", "help"],
  ["rest", "☁", "rest"],
  ["noise", "♫", "noise"],
  ["understand", "💡", "understand"],
  ["alone", "🌿", "alone"],
  ["water", "💧", "water"]
];

function renderVoicePage() {
  return `
    ${pageHeading("QCARE · VOICE", t("voiceTitle"), t("voiceIntro"))}
    <div class="voice-grid">
      <div class="card">
        <h3>${t("phrases")}</h3>
        <p class="card-subtitle">${t("choiceHint")}</p>
        <div class="grid-2">
          ${phrases.map(([key, emoji, label]) => `
            <button class="voice-phrase" data-phrase="${key}" type="button">
              <strong>${emoji} ${t(label)}</strong>
              <small>▶ ${t("choose")}</small>
            </button>
          `).join("")}
        </div>
        <div class="voice-player">
          <div class="voice-status">
            <strong id="voiceStatus">${t("voiceReady")}</strong>
            <small id="voiceStatusHint">${t("voiceHint")}</small>
          </div>
          <button class="secondary-button" id="repeatVoice" type="button">↻ ${t("repeat")}</button>
        </div>
      </div>
      <div class="card voice-settings">
        <div>
          <h3>${t("voiceSettings")}</h3>
          <p class="card-subtitle">${t("voiceInfo")}</p>
        </div>
        <div>
          <label class="field-label" for="voiceSelect">${t("chooseVoice")}</label>
          <select class="field-control" id="voiceSelect">
            <option value="">${t("chooseVoice")}</option>
          </select>
        </div>
        <div>
          <label class="field-label" for="voiceRate">${t("voiceSpeed")}</label>
          <input class="field-control" id="voiceRate" type="range" min="0.65" max="1.15" step="0.05" value="${state.voiceRate}">
        </div>
        <button class="primary-button full-button" id="testVoice" type="button">▶ ${t("testVoice")}</button>
        <div class="voice-note">${t("voiceInfo")}</div>
      </div>
    </div>
  `;
}

/* Speech synthesis */

let availableVoices = [];
let lastSpokenText = "";

function getSpeechLanguage() {
  return state.language === "kk" ? "kk-KZ" : "ru-RU";
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  availableVoices = window.speechSynthesis.getVoices() || [];
  if ($("#voiceSelect")) populateVoices();
}

function populateVoices() {
  const select = $("#voiceSelect");
  if (!select) return;

  if (!("speechSynthesis" in window)) {
    select.innerHTML = `<option>${t("voiceUnavailable")}</option>`;
    return;
  }

  availableVoices = window.speechSynthesis.getVoices() || [];
  const previous = state.voiceURI;

  select.innerHTML = `<option value="">${t("chooseVoice")}</option>` +
    availableVoices.map(voice => `
      <option value="${escapeHTML(voice.voiceURI)}">
        ${escapeHTML(voice.name)} · ${escapeHTML(voice.lang)}
      </option>
    `).join("");

  if (previous && availableVoices.some(v => v.voiceURI === previous)) {
    select.value = previous;
  } else {
    const preferred = availableVoices.find(v =>
      v.lang.toLowerCase().startsWith(state.language === "kk" ? "kk" : "ru")
    );
    if (preferred) {
      select.value = preferred.voiceURI;
      state.voiceURI = preferred.voiceURI;
    }
  }

  if (availableVoices.length === 0) {
    select.innerHTML = `<option value="">${t("noVoices")}</option>`;
  }
  saveState();
}

function getSelectedVoice() {
  return availableVoices.find(voice => voice.voiceURI === state.voiceURI) || null;
}

function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast(t("voiceUnavailable"));
    return;
  }

  stopSpeech();
  lastSpokenText = text;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getSpeechLanguage();
  utterance.rate = Number(state.voiceRate);
  utterance.pitch = 1.06;
  utterance.volume = 1;

  const selectedVoice = getSelectedVoice();
  if (selectedVoice) {
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
  }

  utterance.onstart = () => {
    const status = $("#voiceStatus");
    const hint = $("#voiceStatusHint");
    if (status) status.textContent = text;
    if (hint) hint.textContent = "▶";
  };

  utterance.onend = () => {
    const hint = $("#voiceStatusHint");
    if (hint) hint.textContent = t("voiceReady");
  };

  utterance.onerror = () => showToast(t("voiceUnavailable"));
  window.speechSynthesis.speak(utterance);
}

function choosePhrase(key) {
  const text = t(key);
  addActivity(`${t("voiceSelected")}: ${text}`);
  if (state.role === "child" && state.page !== "voice") {
    state.page = "voice";
    renderPage();
  }
  speakText(text);
  showToast(text);
}

/* Learning games */

const games = {
  colors: {
    title: "colors",
    questions: [
      { q: "Қызыл түс қайсы?", qr: "Какой цвет красный?", options: ["🔴", "🔵", "🟢"], answer: 0 },
      { q: "Күннің түсі қандай?", qr: "Какого цвета солнце?", options: ["🟣", "🟡", "⚫"], answer: 1 },
      { q: "Шөптің түсі қандай?", qr: "Какого цвета трава?", options: ["🟢", "🔴", "🔵"], answer: 0 }
    ]
  },
  fruits: {
    title: "fruits",
    questions: [
      { q: "Қайсысы алма?", qr: "Что из этого яблоко?", options: ["🍎", "🚗", "🏠"], answer: 0 },
      { q: "Қайсысы банан?", qr: "Что из этого банан?", options: ["🍇", "🍌", "🍓"], answer: 1 },
      { q: "Қайсысы жеміс?", qr: "Что из этого фрукт?", options: ["🍐", "✏️", "⚽"], answer: 0 }
    ]
  },
  math: {
    title: "math",
    questions: [
      { q: "1 + 1 = ?", qr: "1 + 1 = ?", options: ["1", "2", "3"], answer: 1 },
      { q: "2 + 1 = ?", qr: "2 + 1 = ?", options: ["2", "3", "4"], answer: 1 },
      { q: "3 - 1 = ?", qr: "3 - 1 = ?", options: ["1", "2", "3"], answer: 1 }
    ]
  },
  logic: {
    title: "logic",
    questions: [
      { q: "Қатарды жалғастыр: 🔴 🔵 🔴 🔵 ...", qr: "Продолжи ряд: 🔴 🔵 🔴 🔵 ...", options: ["🔴", "🟢", "🟡"], answer: 0 },
      { q: "Қайсысы артық?", qr: "Что лишнее?", options: ["🐶", "🐱", "🚲"], answer: 2 },
      { q: "Таңертең аспанда не болады?", qr: "Что бывает на небе утром?", options: ["☀️", "🌙", "⭐"], answer: 0 }
    ]
  }
};

function renderLearningPage() {
  const gameCards = [
    ["colors", "🎨", "colors", "Түстерді ажырату"],
    ["fruits", "🍎", "fruits", "Жемістерді тану"],
    ["math", "🔢", "math", "Қарапайым есептер"],
    ["logic", "🧩", "logic", "Ойлану және салыстыру"]
  ];

  return `
    ${pageHeading("QCARE · LEARN", t("learningTitle"), t("learningIntro"), `✦ ${state.points} ${t("score")}`)}
    <div class="grid-4">
      ${gameCards.map(([id, emoji, label, desc]) => `
        <div class="card game-card">
          <span class="game-emoji" style="background:${id === "colors" ? "#f2edff" : id === "fruits" ? "#fff2e8" : id === "math" ? "#eaf5ff" : "#eaf8f1"}">${emoji}</span>
          <h3>${t(label)}</h3>
          <p>${desc}</p>
          <button class="secondary-button full-button" data-game="${id}" type="button">${t("play")} →</button>
        </div>
      `).join("")}
    </div>
    <div id="gameArea"></div>
  `;
}

function renderGameArea() {
  const area = $("#gameArea");
  if (!area) return;

  const game = games[state.gameType];
  const item = game.questions[state.gameIndex];

  if (!item) {
    area.innerHTML = `
      <div class="game-area">
        <div class="section-kicker">QCARE · ${t("learningTitle")}</div>
        <h2>${t("gameFinished")}</h2>
        <p class="card-subtitle">${t("score")}: ${state.gameScore} / ${game.questions.length}</p>
        <button class="primary-button" id="restartGame" type="button">${t("playAgain")}</button>
      </div>
    `;
    return;
  }

  const questionText = state.language === "kk" ? item.q : item.qr;

  area.innerHTML = `
    <div class="game-area">
      <div class="section-kicker">${t("question")} ${state.gameIndex + 1} / ${game.questions.length}</div>
      <div class="game-question">${questionText}</div>
      <div class="answer-options">
        ${item.options.map((option, index) => `
          <button class="answer-option" data-answer="${index}" type="button">${option}</button>
        `).join("")}
      </div>
      <div class="feedback" id="gameFeedback"></div>
    </div>
  `;
}

function startGame(type) {
  state.gameType = type;
  state.gameIndex = 0;
  state.gameScore = 0;
  renderGameArea();
  $("#gameArea")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function answerQuestion(index) {
  const game = games[state.gameType];
  const question = game.questions[state.gameIndex];
  const feedback = $("#gameFeedback");

  if (!question || !feedback) return;

  if (index === question.answer) {
    state.gameScore++;
    state.points += 1;
    feedback.textContent = t("correct");
    feedback.style.color = "#459875";
    saveState();
    setTimeout(() => {
      state.gameIndex++;
      if (state.gameIndex >= game.questions.length) {
        addActivity(t("learningDone"));
        saveState();
      }
      renderGameArea();
    }, 750);
  } else {
    feedback.textContent = t("incorrect");
    feedback.style.color = "#bd8a67";
  }
}

/* Emotions */

const emotionOptions = [
  ["happy", "😊", "happy"],
  ["calm", "😌", "calm"],
  ["sad", "😔", "sad"],
  ["worried", "😟", "worried"],
  ["tired", "😴", "tired"],
  ["angry", "😠", "angry"]
];

function renderEmotionsPage() {
  return `
    ${pageHeading("QCARE · FEELINGS", t("emotionTitle"), t("emotionIntro"))}
    <div class="grid-3">
      ${emotionOptions.map(([id, emoji, label]) => `
        <button class="emotion-option ${state.emotion === id ? "selected-emotion" : ""}" data-emotion="${id}" type="button">
          <span class="emoji">${emoji}</span>
          <strong>${t(label)}</strong>
          <small>${state.emotion === id ? "✓" : t("choose")}</small>
        </button>
      `).join("")}
    </div>
    <div class="card" style="margin-top:17px">
      <h3>${t("emotionThanks")}</h3>
      <p class="card-subtitle">${state.emotion ? t(state.emotion) : t("noEmotion")}</p>
    </div>
  `;
}

function selectEmotion(id) {
  state.emotion = id;
  addActivity(`${t("emotionRecorded")}: ${t(id)}`);
  saveState();
  renderPage();
  showToast(t("emotionThanks"));
}

/* Daily skills */

const skillOptions = [
  ["wash", "🧼"],
  ["brush", "🪥"],
  ["dress", "👕"],
  ["bag", "🎒"],
  ["tidy", "🧸"]
];

function renderSkillsPage() {
  const completed = state.completedSkills.length;
  const percent = completed / skillOptions.length * 100;

  return `
    ${pageHeading("QCARE · DAILY", t("skillsTitle"), t("skillsIntro"))}
    <div class="card" style="margin-bottom:17px">
      <div class="stat-top"><span>${t("progress")}</span><strong>${completed}/${skillOptions.length}</strong></div>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
    </div>
    <div class="grid-3">
      ${skillOptions.map(([id, emoji]) => {
        const done = state.completedSkills.includes(id);
        return `
          <button class="skill-option ${done ? "done" : ""}" data-skill="${id}" type="button">
            <span class="emoji">${emoji}</span>
            <strong>${t(id)}</strong>
            <small>${done ? `✓ ${t("done")}` : t("choose")}</small>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function toggleSkill(id) {
  if (state.completedSkills.includes(id)) {
    state.completedSkills = state.completedSkills.filter(skill => skill !== id);
  } else {
    state.completedSkills.push(id);
    state.points += 1;
    addActivity(`${t("taskCompleted")}: ${t(id)}`);
  }
  saveState();
  renderPage();
}

/* Safety */

function renderSafetyPage() {
  const rules = [
    ["♡", "safety1", "safety1Text"],
    ["✋", "safety2", "safety2Text"],
    ["◎", "safety3", "safety3Text"],
    ["⌂", "safety4", "safety4Text"]
  ];

  return `
    ${pageHeading("QCARE · SAFE SPACE", t("safetyTitle"), t("safetyIntro"))}
    <div class="card">
      ${rules.map(([icon, title, text]) => `
        <div class="safety-item">
          <span class="safety-icon">${icon}</span>
          <div><strong>${t(title)}</strong><p>${t(text)}</p></div>
        </div>
      `).join("")}
    </div>
    <div class="notice-box" style="margin-top:15px">✦ ${t("demoNotice")}</div>
  `;
}

/* Parent and teacher dashboard */

function renderDashboard() {
  const isParent = state.role === "parent";
  const title = isParent ? t("parentTitle") : t("teacherTitle");
  const intro = isParent ? t("parentIntro") : t("teacherIntro");
  const emotion = state.emotion ? t(state.emotion) : t("noEmotion");
  const activityRows = state.activities.length
    ? state.activities.map(item => `
        <tr><td>${escapeHTML(item.message)}</td><td>${escapeHTML(item.time)}</td><td><span class="status-chip">${t("done")}</span></td></tr>
      `).join("")
    : `<tr><td colspan="3">${t("noActivity")}</td></tr>`;

  return `
    ${pageHeading("QCARE · ${isParent ? "FAMILY" : "CLASSROOM"}", title, intro)}
    <div class="dashboard-banner">
      <h2>${t("childProfile")}: ${escapeHTML(state.childName || t("childNameDefault"))}</h2>
      <p>${t("demoNotice")}</p>
    </div>
    <div class="grid-3">
      <div class="card stat-card">
        <div class="stat-top"><span>${t("totalPoints")}</span><span class="stat-icon" style="background:#f1edff">✦</span></div>
        <div class="stat-value">${state.points}</div>
        <div class="stat-caption">${t("today")}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top"><span>${t("finishedSkills")}</span><span class="stat-icon" style="background:#eaf8f1">✓</span></div>
        <div class="stat-value">${state.completedSkills.length}/5</div>
        <div class="stat-caption">${t("today")}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top"><span>${t("selectedEmotion")}</span><span class="stat-icon" style="background:#fff1e9">♡</span></div>
        <div class="stat-value" style="font-size:19px">${escapeHTML(emotion)}</div>
        <div class="stat-caption">${t("today")}</div>
      </div>
    </div>

    ${isParent ? `
      <div class="card" style="margin-top:17px">
        <h3>${t("childProfile")}</h3>
        <p class="card-subtitle">${t("childName")}</p>
        <div class="profile-edit">
          <input class="field-control" id="childNameInput" maxlength="30" value="${escapeHTML(state.childName)}" placeholder="${t("childNameDefault")}">
          <button class="primary-button" id="saveChildName" type="button">${t("save")}</button>
        </div>
      </div>
    ` : `
      <div class="card" style="margin-top:17px">
        <h3>${t("progress")}</h3>
        <p class="card-subtitle">${t("finishedSkills")}: ${state.completedSkills.length} / 5</p>
        <div class="progress-track"><div class="progress-fill" style="width:${state.completedSkills.length / 5 * 100}%"></div></div>
      </div>
    `}

    <div class="card" style="margin-top:17px">
      <h3>${t("recentActions")}</h3>
      <p class="card-subtitle">${t("activity")}</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>${t("action")}</th><th>${t("time")}</th><th>${t("result")}</th></tr></thead>
          <tbody>${activityRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* Settings */

function renderSettings() {
  return `
    ${pageHeading("QCARE · SETTINGS", t("settingsTitle"), t("settingsIntro"))}
    <div class="card">
      <h3>${t("language")}</h3>
      <p class="card-subtitle">${t("settingsIntro")}</p>
      <button class="secondary-button" id="settingsLanguage" type="button">${state.language === "kk" ? "Қазақша" : "Русский"} · ${t("choose")}</button>
    </div>
    <div class="card" style="margin-top:16px">
      <h3>${t("reset")}</h3>
      <p class="card-subtitle">${t("demoNotice")}</p>
      <button class="small-button" id="resetData" type="button">${t("reset")}</button>
    </div>
  `;
}

function resetData() {
  if (!confirm(t("resetConfirm"))) return;
  localStorage.removeItem(STORAGE_KEY);
  state.childName = "";
  state.points = 0;
  state.completedSkills = [];
  state.activities = [];
  state.emotion = "";
  state.voiceURI = "";
  saveState();
  renderPage();
  showToast(t("resetDone"));
}

/* Event handling */

document.addEventListener("click", event => {
  const roleButton = event.target.closest("[data-role]");
  if (roleButton) {
    openRole(roleButton.dataset.role);
    return;
  }

  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    state.page = pageButton.dataset.page;
    $("#sidebar").classList.remove("open");
    renderPage();
    return;
  }

  const phraseButton = event.target.closest("[data-phrase]");
  if (phraseButton) {
    choosePhrase(phraseButton.dataset.phrase);
    return;
  }

  const gameButton = event.target.closest("[data-game]");
  if (gameButton) {
    startGame(gameButton.dataset.game);
    return;
  }

  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    answerQuestion(Number(answerButton.dataset.answer));
    return;
  }

  const emotionButton = event.target.closest("[data-emotion]");
  if (emotionButton) {
    selectEmotion(emotionButton.dataset.emotion);
    return;
  }

  const skillButton = event.target.closest("[data-skill]");
  if (skillButton) {
    toggleSkill(skillButton.dataset.skill);
    return;
  }

  if (event.target.closest("#repeatVoice")) {
    if (lastSpokenText) speakText(lastSpokenText);
    else showToast(t("voiceHint"));
    return;
  }

  if (event.target.closest("#testVoice")) {
    speakText(state.language === "kk"
      ? "Сәлем! Менің атым QCARE. Мен саған көмектесуге дайынмын."
      : "Привет! Меня зовут QCARE. Я готов помочь тебе.");
    return;
  }

  if (event.target.closest("#restartGame")) {
    startGame(state.gameType);
    return;
  }

  if (event.target.closest("#saveChildName")) {
    const input = $("#childNameInput");
    state.childName = input.value.trim();
    saveState();
    renderNavigation();
    showToast(t("childNameSaved"));
    return;
  }

  if (event.target.closest("#settingsLanguage")) {
    switchLanguage();
    return;
  }

  if (event.target.closest("#resetData")) {
    resetData();
    return;
  }

  if (event.target.closest("#changeRole") || event.target.closest("#sidebarRoleChange")) {
    goToWelcome();
    return;
  }

  if (event.target.closest("#mobileMenu")) {
    $("#sidebar").classList.toggle("open");
  }
});

$("#languageToggle").addEventListener("click", switchLanguage);
$("#brandHome").addEventListener("click", event => {
  event.preventDefault();
  if (state.role) {
    state.page = state.role === "child" ? "home" : "dashboard";
    renderPage();
  } else {
    goToWelcome();
  }
});

document.addEventListener("change", event => {
  if (event.target.id === "voiceSelect") {
    state.voiceURI = event.target.value;
    saveState();
    showToast(t("saved"));
  }

  if (event.target.id === "voiceRate") {
    state.voiceRate = Number(event.target.value);
    saveState();
  }
});

/* Start */

applyTranslations();

if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
