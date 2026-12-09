/* QCARE — Every Voice Matters | Vanilla JavaScript */
"use strict";

const STORAGE = {
  language: "qcareLanguage",
  voice: "qcareVoice",
  emotion: "qcareEmotion",
  tasks: "qcareTasks",
  points: "qcarePoints",
  learning: "qcareLastLearning"
};

const copy = {
  kk: {
    skip:"Негізгі бөлімге өту", parentShort:"Ата-ана", navigation:"БӨЛІМДЕР",
    navHome:"Басты бет",navVoice:"Менің дауысым",navLearn:"Ақылды оқу",navSkills:"Мен істей аламын",navEmotion:"Менің сезімдерім",navSafe:"Қауіпсіз әлем",navSign:"Сөздер мен белгілер",navParent:"Ата-ана кеңістігі",
    supportNote:"Сенің даусың маңызды. Өз қарқыныңмен үйрен.",heroEyebrow:"СЕНІҢ ЖЕКЕ КЕҢІСТІГІҢ",heroTitle:"Сәлем!<br>Қош келдің.",heroText:"Мұнда сен өз ойыңды білдіре аласың және жаңа нәрселерді өз қарқыныңмен үйренесің.",heroButton:"Бастайық",chooseSection:"ӨЗІҢЕ ҚАЖЕТТІ БӨЛІМДІ ТАҢДА",mySpace:"Менің кеңістігім",
    homeVoiceDesc:"Не қажет екенін көрсет",homeLearnDesc:"Ойын арқылы үйрен",homeSkillsDesc:"Күнделікті дағдылар",homeEmotionDesc:"Қазір қалай сезінесің?",homeSafeDesc:"Маңызды ережелер",homeSignDesc:"Күнделікті сөздер",
    voiceEyebrow:"ҚАРЫМ-ҚАТЫНАС",voiceTitle:"Менің дауысым",voiceIntro:"Қазір саған не қажет? Бір батырманы таңда.",voiceHelp:"Маған көмек керек",voiceRest:"Мен демалғым келеді",voiceNoise:"Маған тым қатты",voiceUnderstand:"Мен тапсырманы түсінбедім",voiceAlone:"Мен тыныш жерде болғым келеді",voiceWater:"Мен су ішкім келеді",nothingChosen:"Әзірге таңдау жасалмады",voiceResultHint:"Таңдауың осында көрсетіледі.",
    learnTitle:"Ақылды оқу",learnIntro:"Бір тақырыпты таңда. Асықпай орында.",topicColors:"Түстер",topicColorsDesc:"Түстерді таны",topicFruits:"Жемістер",topicFruitsDesc:"Жемістерді тап",topicMath:"Математика",topicMathDesc:"Қарапайым есептер",topicLogic:"Логика",topicLogicDesc:"Ойлан және тап",backTopics:"Тақырыптар",chooseAnswer:"Жауапты таңда.",next:"Келесі",lessonDone:"Жақсы жұмыс!",repeat:"Қайталау",chooseAnother:"Басқа тақырып",correct:"Дұрыс жауап!",tryAgain:"Ештеңе етпейді. Келесі сұраққа өтейік.",score:"{total} сұрақтың {correct}-іне дұрыс жауап бердің.",pointsAdded:"Ұпай қосылды.",
    skillsTitle:"Мен істей аламын",skillsIntro:"Әр қадамды өзіңе ыңғайлы уақытта орында.",skillsDone:"орындалған дағды",task1:"Тісімді тазалаймын",task2:"Қолымды жуамын",task3:"Киімімді жинаймын",task4:"Сөмкемді дайындаймын",task5:"Ойыншықтарымды жинаймын",
    emotionEyebrow:"СЕЗІМДЕР",emotionTitle:"Менің сезімдерім",emotionIntro:"Қазір өзіңді қалай сезінесің? Дұрыс немесе бұрыс жауап жоқ.",happy:"Қуаныштымын",sad:"Мұңайып тұрмын",angry:"Ашуланып тұрмын",tired:"Шаршадым",scared:"Қорқып тұрмын",calm:"Тынышпын",emotionDefault:"Сенің сезімдерің маңызды.",emotionHint:"Қаласаң, бір сезімді таңдай аласың.",
    safeTitle:"Қауіпсіз әлем",safeIntro:"Кейбір маңызды ережелерді есте сақтайық.",safeAdultTitle:"Сенімді ересек адам",safeAdultText:"Қорықсаң немесе көмек қажет болса, сенетін ересек адамға айт.",safeRoadTitle:"Жол қауіпсіздігі",safeRoadText:"Жолдан ересек адаммен бірге, жаяу жүргіншілер өткелімен өт.",safeInternetTitle:"Интернет қауіпсіздігі",safeInternetText:"Құпиясөзді, мекенжайды және жеке суреттерді бейтаныс адамдарға жіберме.",safeHelpTitle:"Шұғыл көмек",safeHelpText:"Қазақстанда шұғыл көмек нөмірі —",safeHelpNote:"Қауіп төнгенде немесе шұғыл көмек қажет болғанда қолдан.",
    signTitle:"Сөздер мен белгілер",signIntro:"Күнделікті қолданылатын сөздермен таныс.",wordHello:"Сәлем",wordThanks:"Рақмет",wordPlease:"Өтінемін",wordHelp:"Көмектес",wordGood:"Жақсы",wordFriend:"Дос",signDisclaimer:"Бұл карточкалар сөздердің мағынасын еске сақтауға арналған визуалды белгілер. Олар қазақ немесе орыс ым тіліндегі нақты қол қимылдарын көрсетпейді және ым тілінің толық курсы емес.",
    parentTitle:"Ата-ана кеңістігі",parentIntro:"Баланың осы құрылғыда сақталған белсенділігі.",pointsLabel:"Оқу ұпайлары",tasksLabel:"Орындалған дағдылар",lastEmotion:"Соңғы таңдалған сезім",lastNeed:"Соңғы қажеттілік",learningSummary:"Соңғы оқу нәтижесі",notSelected:"Әзірге таңдалмады",noLessons:"Әзірге сабақ аяқталмады",privacyNote:"Құпиялылық: ақпарат тек осы браузердегі құрылғыда сақталады. Бұл нұсқада серверге жіберу немесе бірнеше құрылғы арасында синхрондау жоқ.",
    selected:"Таңдалды",lessonResult:"{correct} / {total} дұрыс жауап",noVoice:"Әзірге таңдалмады",noEmotion:"Әзірге таңдалмады"
  },
  ru: {
    skip:"Перейти к основному содержимому",parentShort:"Родители",navigation:"РАЗДЕЛЫ",
    navHome:"Главная",navVoice:"Мой голос",navLearn:"Умное обучение",navSkills:"Я могу",navEmotion:"Мои эмоции",navSafe:"Безопасный мир",navSign:"Слова и символы",navParent:"Пространство родителей",
    supportNote:"Твой голос важен. Учись в своём темпе.",heroEyebrow:"ТВОЁ ЛИЧНОЕ ПРОСТРАНСТВО",heroTitle:"Привет!<br>Добро пожаловать.",heroText:"Здесь ты можешь выразить свои мысли и узнавать новое в удобном для тебя темпе.",heroButton:"Начать",chooseSection:"ВЫБЕРИ НУЖНЫЙ РАЗДЕЛ",mySpace:"Моё пространство",
    homeVoiceDesc:"Покажи, что тебе нужно",homeLearnDesc:"Учись через игру",homeSkillsDesc:"Повседневные навыки",homeEmotionDesc:"Что ты сейчас чувствуешь?",homeSafeDesc:"Важные правила",homeSignDesc:"Повседневные слова",
    voiceEyebrow:"ОБЩЕНИЕ",voiceTitle:"Мой голос",voiceIntro:"Что тебе сейчас нужно? Выбери одну кнопку.",voiceHelp:"Мне нужна помощь",voiceRest:"Я хочу отдохнуть",voiceNoise:"Мне слишком громко",voiceUnderstand:"Я не понял(а) задание",voiceAlone:"Я хочу побыть в тихом месте",voiceWater:"Я хочу пить",nothingChosen:"Пока ничего не выбрано",voiceResultHint:"Твой выбор появится здесь.",
    learnTitle:"Умное обучение",learnIntro:"Выбери одну тему. Не торопись.",topicColors:"Цвета",topicColorsDesc:"Изучай цвета",topicFruits:"Фрукты",topicFruitsDesc:"Найди фрукты",topicMath:"Математика",topicMathDesc:"Простые примеры",topicLogic:"Логика",topicLogicDesc:"Подумай и найди ответ",backTopics:"К темам",chooseAnswer:"Выбери ответ.",next:"Далее",lessonDone:"Хорошая работа!",repeat:"Повторить",chooseAnother:"Другая тема",correct:"Правильный ответ!",tryAgain:"Ничего страшного. Перейдём к следующему вопросу.",score:"Ты ответил(а) правильно на {correct} из {total} вопросов.",pointsAdded:"Баллы добавлены.",
    skillsTitle:"Я могу",skillsIntro:"Выполняй каждый шаг в удобное для тебя время.",skillsDone:"выполнено навыков",task1:"Чищу зубы",task2:"Мою руки",task3:"Складываю одежду",task4:"Собираю школьную сумку",task5:"Убираю игрушки",
    emotionEyebrow:"ЭМОЦИИ",emotionTitle:"Мои эмоции",emotionIntro:"Что ты сейчас чувствуешь? Здесь нет правильных или неправильных ответов.",happy:"Я радуюсь",sad:"Мне грустно",angry:"Я злюсь",tired:"Я устал(а)",scared:"Мне страшно",calm:"Я спокоен(на)",emotionDefault:"Твои чувства важны.",emotionHint:"Если хочешь, выбери одно чувство.",
    safeTitle:"Безопасный мир",safeIntro:"Давай вспомним несколько важных правил.",safeAdultTitle:"Доверенный взрослый",safeAdultText:"Если тебе страшно или нужна помощь, расскажи взрослому, которому доверяешь.",safeRoadTitle:"Безопасность на дороге",safeRoadText:"Переходи дорогу вместе со взрослым по пешеходному переходу.",safeInternetTitle:"Безопасность в интернете",safeInternetText:"Не отправляй незнакомым людям пароль, адрес и личные фотографии.",safeHelpTitle:"Экстренная помощь",safeHelpText:"Номер экстренной помощи в Казахстане —",safeHelpNote:"Используй, если есть опасность или нужна срочная помощь.",
    signTitle:"Слова и символы",signIntro:"Познакомься со словами, которые часто используют каждый день.",wordHello:"Привет",wordThanks:"Спасибо",wordPlease:"Пожалуйста",wordHelp:"Помоги",wordGood:"Хорошо",wordFriend:"Друг",signDisclaimer:"Эти карточки — визуальные символы для запоминания значений слов. Они не показывают реальные жесты казахского или русского жестового языка и не являются полноценным курсом жестового языка.",
    parentTitle:"Пространство родителей",parentIntro:"Активность ребёнка, сохранённая на этом устройстве.",pointsLabel:"Баллы за обучение",tasksLabel:"Выполненные навыки",lastEmotion:"Последнее выбранное чувство",lastNeed:"Последняя потребность",learningSummary:"Последний результат обучения",notSelected:"Пока не выбрано",noLessons:"Завершённых занятий пока нет",privacyNote:"Конфиденциальность: информация хранится только в браузере на этом устройстве. В этой версии нет отправки данных на сервер или синхронизации между устройствами.",
    selected:"Выбрано",lessonResult:"{correct} / {total} правильных ответов",noVoice:"Пока не выбрано",noEmotion:"Пока не выбрано"
  }
};

const questions = {
  colors: [
    ["☁️","Бұлттың түсі қандай?","Какого цвета облако?",["Ақ","Жасыл","Қызыл"],["Белый","Зелёный","Красный"],0],
    ["🌱","Шөптің түсі қандай?","Какого цвета трава?",["Көк","Жасыл","Қара"],["Синий","Зелёный","Чёрный"],1],
    ["🍋","Лимонның түсі қандай?","Какого цвета лимон?",["Күлгін","Қызыл","Сары"],["Фиолетовый","Красный","Жёлтый"],2],
    ["🍓","Құлпынайдың түсі қандай?","Какого цвета клубника?",["Қызыл","Көк","Ақ"],["Красный","Синий","Белый"],0],
    ["🥕","Сәбіздің түсі қандай?","Какого цвета морковь?",["Күлгін","Ақ","Қызғылт сары"],["Фиолетовый","Белый","Оранжевый"],2]
  ],
  fruits: [
    ["🍌","Қай жеміс сары түсті?","Какой фрукт жёлтый?",["Алма","Банан","Жүзім"],["Яблоко","Банан","Виноград"],1],
    ["🍉","Қай жемістің сырты жасыл, іші қызыл?","У какого фрукта зелёная кожура и красная мякоть?",["Қарбыз","Лимон","Алмұрт"],["Арбуз","Лимон","Груша"],0],
    ["🍋","Қай жеміс қышқыл?","Какой фрукт кислый?",["Банан","Қарбыз","Лимон"],["Банан","Арбуз","Лимон"],2],
    ["🍇","Қай жеміс шоқ болып өседі?","Какой фрукт растёт гроздьями?",["Жүзім","Алма","Шабдалы"],["Виноград","Яблоко","Персик"],0],
    ["🍐","Қайсысы алмұрт?","Что из этого груша?",["Апельсин","Алмұрт","Қарбыз"],["Апельсин","Груша","Арбуз"],1]
  ],
  math: [
    ["➕","2 + 3 = ?","2 + 3 = ?",["4","5","6"],["4","5","6"],1],
    ["➖","10 − 4 = ?","10 − 4 = ?",["5","6","7"],["5","6","7"],1],
    ["✖️","3 × 2 = ?","3 × 2 = ?",["5","6","8"],["5","6","8"],1],
    ["➗","12 ÷ 3 = ?","12 ÷ 3 = ?",["3","4","5"],["3","4","5"],1],
    ["🔢","7 + 8 = ?","7 + 8 = ?",["14","15","16"],["14","15","16"],1]
  ],
  logic: [
    ["🚌","Қайсысы артық?","Что лишнее?",["Алма","Алмұрт","Автобус"],["Яблоко","Груша","Автобус"],2],
    ["🔢","Қатарды жалғастыр: 2, 4, 6, ...","Продолжи ряд: 2, 4, 6, ...",["7","8","10"],["7","8","10"],1],
    ["🐦","Қай жануар ұша алады?","Какое животное умеет летать?",["Балық","Құс","Мысық"],["Рыба","Птица","Кошка"],1],
    ["🌷","Қыстан кейін қай мезгіл келеді?","Какое время года наступает после зимы?",["Көктем","Күз","Жаз"],["Весна","Осень","Лето"],0],
    ["⚽","Қай зат домалай алады?","Какой предмет может катиться?",["Кітап","Доп","Қарындаш"],["Книга","Мяч","Карандаш"],1]
  ]
};

let lang = safeGet(STORAGE.language, "kk");
if (!["kk","ru"].includes(lang)) lang = "kk";

let activeTopic = "";
let currentQuestions = [];
let currentIndex = 0;
let correctCount = 0;
let answered = false;

function safeGet(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    showToast(lang === "kk" ? "Сақтау мүмкін болмады." : "Не удалось сохранить данные.");
    return false;
  }
}

function t(key) {
  return copy[lang][key] ?? copy.kk[key] ?? key;
}

function getJSON(key, fallback) {
  try {
    const value = JSON.parse(safeGet(key, JSON.stringify(fallback)));
    return value;
  } catch {
    return fallback;
  }
}

/* LANGUAGE */

function translatePage() {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;

    if (copy[lang][key] !== undefined) {
      if (key === "heroTitle") {
        el.innerHTML = copy[lang][key];
      } else {
        el.textContent = copy[lang][key];
      }
    }
  });

  document.getElementById("languageToggle").textContent =
    lang === "kk" ? "Русский" : "Қазақша";

  updateTaskStats();
  updateParent();

  if (
    activeTopic &&
    !document.getElementById("gamePanel").classList.contains("hidden") &&
    !answered
  ) {
    renderQuestion();
  }

  if (activeTopic && answered) {
    renderQuestion(true);
  }
}

function toggleLanguage() {
  lang = lang === "kk" ? "ru" : "kk";
  safeSet(STORAGE.language, lang);
  translatePage();
}

/* NAVIGATION */

function showPage(id) {
  const page = document.getElementById(id);
  if (!page) return;

  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  page.classList.add("active");

  document.querySelectorAll("[data-page]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === id);

    if (btn.classList.contains("nav-item")) {
      if (btn.dataset.page === id) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
  });

  document.getElementById("main").focus({ preventScroll: true });

  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"
  });
}

/* NOTIFICATIONS */

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("visible");

  window.clearTimeout(showToast.timer);

  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2200);
}

/* MY VOICE */

function selectVoice(key, button) {
  safeSet(STORAGE.voice, key);

  document.querySelectorAll("[data-voice]").forEach(b => {
    b.classList.toggle("selected", b === button);
  });

  const voiceTranslations = {
    help: "voiceHelp",
    rest: "voiceRest",
    noise: "voiceNoise",
    understand: "voiceUnderstand",
    alone: "voiceAlone",
    water: "voiceWater"
  };

  const message = t(voiceTranslations[key]);

  document.getElementById("voiceResult")
    .querySelector("strong").textContent = message;

  document.getElementById("voiceResult")
    .querySelector("p").textContent = t("selected");

  updateParent();
}

/* EMOTIONS */

function selectEmotion(key, button) {
  safeSet(STORAGE.emotion, key);

  document.querySelectorAll("[data-emotion]").forEach(b => {
    b.classList.toggle("selected", b === button);
  });

  document.getElementById("emotionResult")
    .querySelector("strong").textContent = t(key);

  document.getElementById("emotionResult")
    .querySelector("p").textContent = t("selected");

  updateParent();
}

/* LIFE SKILLS */

function updateTaskStats() {
  const tasks = getJSON(
    STORAGE.tasks,
    [false, false, false, false, false]
  );

  const normalized = Array.from(
    { length: 5 },
    (_, i) => Boolean(tasks[i])
  );

  document.querySelectorAll("[data-task]").forEach(input => {
    input.checked = normalized[Number(input.dataset.task)];
  });

  const count = normalized.filter(Boolean).length;

  document.getElementById("skillCount").textContent = `${count} / 5`;

  document.getElementById("skillProgress").style.width =
    `${count * 20}%`;

  document.getElementById("parentTasks").textContent = `${count} / 5`;

  safeSet(STORAGE.tasks, JSON.stringify(normalized));
}

function saveTasks() {
  const tasks = Array.from(
    document.querySelectorAll("[data-task]"),
    input => input.checked
  );

  safeSet(STORAGE.tasks, JSON.stringify(tasks));

  updateTaskStats();
  updateParent();
}

/* SMART LEARNING */

function startLesson(topic) {
  if (!questions[topic]) return;

  activeTopic = topic;
  currentQuestions = [...questions[topic]];
  currentIndex = 0;
  correctCount = 0;
  answered = false;

  document.getElementById("topicGrid").classList.add("hidden");
  document.getElementById("gamePanel").classList.remove("hidden");
  document.getElementById("questionArea").classList.remove("hidden");
  document.getElementById("lessonResult").classList.add("hidden");

  renderQuestion();
}

function renderQuestion(showFeedback = false) {
  const q = currentQuestions[currentIndex];

  if (!q) return;

  document.getElementById("questionCount").textContent =
    `${currentIndex + 1} / ${currentQuestions.length}`;

  document.getElementById("lessonProgress").style.width =
    `${(currentIndex / currentQuestions.length) * 100}%`;

  document.getElementById("questionVisual").textContent = q[0];

  document.getElementById("questionTitle").textContent =
    lang === "kk" ? q[1] : q[2];

  const answers = lang === "kk" ? q[3] : q[4];
  const grid = document.getElementById("answerGrid");

  grid.replaceChildren();

  answers.forEach((answer, index) => {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = "answer-option";
    btn.textContent = answer;
    btn.disabled = answered;

    if (answered && index === q[5]) {
      btn.classList.add("correct");
    }

    btn.addEventListener("click", () => checkAnswer(index));

    grid.appendChild(btn);
  });

  const feedback = document.getElementById("answerFeedback");

  feedback.textContent = showFeedback
    ? (window.lastAnswerCorrect ? t("correct") : t("tryAgain"))
    : "";

  document.getElementById("nextQuestion")
    .classList.toggle("hidden", !answered);

  document.getElementById("nextQuestion")
    .querySelector("span").textContent = t("next");
}

function checkAnswer(index) {
  if (answered) return;

  answered = true;

  const q = currentQuestions[currentIndex];
  const correct = index === q[5];

  window.lastAnswerCorrect = correct;

  if (correct) {
    correctCount++;
  }

  const buttons = [...document.querySelectorAll(".answer-option")];

  buttons.forEach((btn, i) => {
    btn.disabled = true;

    if (i === q[5]) {
      btn.classList.add("correct");
    } else if (i === index) {
      btn.classList.add("incorrect");
    }
  });

  document.getElementById("answerFeedback").textContent =
    correct ? t("correct") : t("tryAgain");

  document.getElementById("nextQuestion").classList.remove("hidden");

  document.getElementById("nextQuestion")
    .querySelector("span").textContent =
      currentIndex === currentQuestions.length - 1
        ? (lang === "kk" ? "Нәтиже" : "Результат")
        : t("next");
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex < currentQuestions.length) {
    answered = false;
    renderQuestion();
  } else {
    finishLesson();
  }
}

function finishLesson() {
  document.getElementById("questionArea").classList.add("hidden");
  document.getElementById("lessonResult").classList.remove("hidden");

  document.getElementById("lessonProgress").style.width = "100%";

  document.getElementById("lessonScore").textContent =
    t("score")
      .replace("{total}", currentQuestions.length)
      .replace("{correct}", correctCount);

  const oldPoints = Number(safeGet(STORAGE.points, "0")) || 0;
  const newPoints = oldPoints + correctCount;

  safeSet(STORAGE.points, String(newPoints));

  const topicNames = {
    colors: "topicColors",
    fruits: "topicFruits",
    math: "topicMath",
    logic: "topicLogic"
  };

  safeSet(
    STORAGE.learning,
    JSON.stringify({
      topic: topicNames[activeTopic],
      correct: correctCount,
      total: currentQuestions.length
    })
  );

  updateParent();
}

function closeLesson() {
  activeTopic = "";

  document.getElementById("gamePanel").classList.add("hidden");
  document.getElementById("topicGrid").classList.remove("hidden");
}

/* PARENT DASHBOARD */

function updateParent() {
  document.getElementById("parentPoints").textContent =
    Number(safeGet(STORAGE.points, "0")) || 0;

  const voice = safeGet(STORAGE.voice);
  const emotion = safeGet(STORAGE.emotion);

  const voiceTranslations = {
    help: "voiceHelp",
    rest: "voiceRest",
    noise: "voiceNoise",
    understand: "voiceUnderstand",
    alone: "voiceAlone",
    water: "voiceWater"
  };

  const voiceKey = voice ? voiceTranslations[voice] : null;

  document.getElementById("parentVoice").textContent =
    voiceKey ? t(voiceKey) : t("noVoice");

  document.getElementById("parentEmotion").textContent =
    emotion ? t(emotion) : t("noEmotion");

  const learning = getJSON(STORAGE.learning, null);

  document.getElementById("parentLearning").textContent =
    learning
      ? t("lessonResult")
          .replace("{correct}", learning.correct)
          .replace("{total}", learning.total)
      : t("noLessons");

  updateTaskStats();
}

/* RESTORE SAVED DATA */

function restoreSelections() {
  const voice = safeGet(STORAGE.voice);
  const emotion = safeGet(STORAGE.emotion);

  const voiceTranslations = {
    help: "voiceHelp",
    rest: "voiceRest",
    noise: "voiceNoise",
    understand: "voiceUnderstand",
    alone: "voiceAlone",
    water: "voiceWater"
  };

  if (voice && voiceTranslations[voice]) {
    const btn = document.querySelector(`[data-voice="${voice}"]`);

    if (btn) {
      btn.classList.add("selected");

      document.getElementById("voiceResult")
        .querySelector("strong").textContent = t(voiceTranslations[voice]);

      document.getElementById("voiceResult")
        .querySelector("p").textContent = t("selected");
    }
  }

  if (emotion && copy.kk[emotion]) {
    const btn = document.querySelector(`[data-emotion="${emotion}"]`);

    if (btn) {
      btn.classList.add("selected");

      document.getElementById("emotionResult")
        .querySelector("strong").textContent = t(emotion);

      document.getElementById("emotionResult")
        .querySelector("p").textContent = t("selected");
    }
  }
}

/* INITIALIZATION */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("languageToggle")
    .addEventListener("click", toggleLanguage);

  document.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", () => showPage(btn.dataset.page));
  });

  document.querySelectorAll("[data-voice]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectVoice(btn.dataset.voice, btn);
    });
  });

  document.querySelectorAll("[data-emotion]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectEmotion(btn.dataset.emotion, btn);
    });
  });

  document.querySelectorAll("[data-task]").forEach(input => {
    input.addEventListener("change", saveTasks);
  });

  document.querySelectorAll("[data-topic]").forEach(btn => {
    btn.addEventListener("click", () => {
      startLesson(btn.dataset.topic);
    });
  });

  document.getElementById("backTopics")
    .addEventListener("click", closeLesson);

  document.getElementById("nextQuestion")
    .addEventListener("click", nextQuestion);

  document.getElementById("repeatLesson")
    .addEventListener("click", () => startLesson(activeTopic));

  document.getElementById("chooseAnother")
    .addEventListener("click", closeLesson);

  translatePage();
  restoreSelections();
  updateParent();
});