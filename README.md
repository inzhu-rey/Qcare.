<!doctype html>
<html lang="kk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f5ff">
  <meta name="description" content="QCARE — Every Voice Matters. Қолжетімді инклюзивті оқу және коммуникация кеңістігі.">
  <title>QCARE — Every Voice Matters</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./style.css">
  <script src="./script.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="skip">Негізгі бөлімге өту</a>
  <header class="topbar">
    <a class="brand" href="#home" aria-label="QCARE — басты бет" data-page="home">
      <span class="brand-mark" aria-hidden="true">Q</span>
      <span>QCARE<span class="brand-dot">.</span><small>EVERY VOICE MATTERS</small></span>
    </a>
    <div class="top-actions">
      <button class="utility-btn language-btn" id="languageToggle" type="button">Русский</button>
      <button class="utility-btn parent-shortcut" type="button" data-page="parent"><span aria-hidden="true">⌂</span><span data-i18n="parentShort">Ата-ана</span></button>
    </div>
  </header>

  <div class="app-shell">
    <aside class="sidebar" aria-label="Негізгі навигация">
      <p class="side-caption" data-i18n="navigation">БӨЛІМДЕР</p>
      <nav id="sideNav">
        <button class="nav-item active" type="button" data-page="home"><span class="nav-icon">⌂</span><span data-i18n="navHome">Басты бет</span></button>
        <button class="nav-item" type="button" data-page="voice"><span class="nav-icon">▣</span><span data-i18n="navVoice">Менің дауысым</span></button>
        <button class="nav-item" type="button" data-page="learn"><span class="nav-icon">✳</span><span data-i18n="navLearn">Ақылды оқу</span></button>
        <button class="nav-item" type="button" data-page="skills"><span class="nav-icon">✓</span><span data-i18n="navSkills">Мен істей аламын</span></button>
        <button class="nav-item" type="button" data-page="emotion"><span class="nav-icon">♡</span><span data-i18n="navEmotion">Менің сезімдерім</span></button>
        <button class="nav-item" type="button" data-page="safe"><span class="nav-icon">◇</span><span data-i18n="navSafe">Қауіпсіз әлем</span></button>
        <button class="nav-item" type="button" data-page="sign"><span class="nav-icon">✋</span><span data-i18n="navSign">Сөздер мен белгілер</span></button>
      </nav>
      <div class="sidebar-bottom">
        <div class="support-note"><span class="support-symbol">♡</span><p data-i18n="supportNote">Сенің даусың маңызды. Өз қарқыныңмен үйрен.</p></div>
        <button class="nav-item parent-nav" type="button" data-page="parent"><span class="nav-icon">◎</span><span data-i18n="navParent">Ата-ана кеңістігі</span></button>
      </div>
    </aside>

    <main class="main-content" id="main" tabindex="-1">
      <section class="page active" id="home" aria-labelledby="homeTitle">
        <div class="hero">
          <div class="hero-copy">
            <span class="eyebrow" data-i18n="heroEyebrow">СЕНІҢ ЖЕКЕ КЕҢІСТІГІҢ</span>
            <h1 id="homeTitle" data-i18n="heroTitle">Сәлем!<br>Қош келдің.</h1>
            <p data-i18n="heroText">Мұнда сен өз ойыңды білдіре аласың және жаңа нәрселерді өз қарқыныңмен үйренесің.</p>
            <button class="btn btn-primary" type="button" data-page="voice"><span data-i18n="heroButton">Бастайық</span><span aria-hidden="true">→</span></button>
          </div>
          <div class="hero-visual" aria-hidden="true"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-core">Q</div><span class="hero-star star-one">✦</span><span class="hero-star star-two">●</span></div>
        </div>
        <div class="section-heading"><div><span class="eyebrow" data-i18n="chooseSection">ӨЗІҢЕ ҚАЖЕТТІ БӨЛІМДІ ТАҢДА</span><h2 data-i18n="mySpace">Менің кеңістігім</h2></div></div>
        <div class="home-grid">
          <button class="home-card card-lilac" type="button" data-page="voice"><span class="card-icon">▣</span><span class="card-title" data-i18n="navVoice">Менің дауысым</span><span class="card-desc" data-i18n="homeVoiceDesc">Не қажет екенін көрсет</span><span class="card-arrow">→</span></button>
          <button class="home-card card-blue" type="button" data-page="learn"><span class="card-icon">✳</span><span class="card-title" data-i18n="navLearn">Ақылды оқу</span><span class="card-desc" data-i18n="homeLearnDesc">Ойын арқылы үйрен</span><span class="card-arrow">→</span></button>
          <button class="home-card card-peach" type="button" data-page="skills"><span class="card-icon">✓</span><span class="card-title" data-i18n="navSkills">Мен істей аламын</span><span class="card-desc" data-i18n="homeSkillsDesc">Күнделікті дағдылар</span><span class="card-arrow">→</span></button>
          <button class="home-card card-rose" type="button" data-page="emotion"><span class="card-icon">♡</span><span class="card-title" data-i18n="navEmotion">Менің сезімдерім</span><span class="card-desc" data-i18n="homeEmotionDesc">Қазір қалай сезінесің?</span><span class="card-arrow">→</span></button>
          <button class="home-card card-mint" type="button" data-page="safe"><span class="card-icon">◇</span><span class="card-title" data-i18n="navSafe">Қауіпсіз әлем</span><span class="card-desc" data-i18n="homeSafeDesc">Маңызды ережелер</span><span class="card-arrow">→</span></button>
          <button class="home-card card-sand" type="button" data-page="sign"><span class="card-icon">✋</span><span class="card-title" data-i18n="navSign">Сөздер мен белгілер</span><span class="card-desc" data-i18n="homeSignDesc">Күнделікті сөздер</span><span class="card-arrow">→</span></button>
        </div>
      </section>

      <section class="page" id="voice" aria-labelledby="voiceTitle">
        <div class="page-heading"><span class="eyebrow" data-i18n="voiceEyebrow">ҚАРЫМ-ҚАТЫНАС</span><h1 id="voiceTitle" data-i18n="voiceTitle">Менің дауысым</h1><p data-i18n="voiceIntro">Қазір саған не қажет? Бір батырманы таңда.</p></div>
        <div class="choice-grid" id="voiceChoices">
          <button class="choice-card" type="button" data-voice="help"><span class="choice-symbol">🙋</span><span data-i18n="voiceHelp">Маған көмек керек</span></button>
          <button class="choice-card" type="button" data-voice="rest"><span class="choice-symbol">☕</span><span data-i18n="voiceRest">Мен демалғым келеді</span></button>
          <button class="choice-card" type="button" data-voice="noise"><span class="choice-symbol">🔈</span><span data-i18n="voiceNoise">Маған тым қатты</span></button>
          <button class="choice-card" type="button" data-voice="understand"><span class="choice-symbol">📘</span><span data-i18n="voiceUnderstand">Мен тапсырманы түсінбедім</span></button>
          <button class="choice-card" type="button" data-voice="alone"><span class="choice-symbol">🌿</span><span data-i18n="voiceAlone">Мен тыныш жерде болғым келеді</span></button>
          <button class="choice-card" type="button" data-voice="water"><span class="choice-symbol">💧</span><span data-i18n="voiceWater">Мен су ішкім келеді</span></button>
        </div>
        <div class="selection-panel" id="voiceResult" role="status" aria-live="polite"><span class="panel-check">✓</span><div><strong data-i18n="nothingChosen">Әзірге таңдау жасалмады</strong><p data-i18n="voiceResultHint">Таңдауың осында көрсетіледі.</p></div></div>
      </section>

      <section class="page" id="learn" aria-labelledby="learnTitle">
        <div class="page-heading"><span class="eyebrow">LEARN AT YOUR PACE</span><h1 id="learnTitle" data-i18n="learnTitle">Ақылды оқу</h1><p data-i18n="learnIntro">Бір тақырыпты таңда. Асықпай орында.</p></div>
        <div class="topic-grid" id="topicGrid">
          <button class="topic-card card-lilac" type="button" data-topic="colors"><span>🎨</span><strong data-i18n="topicColors">Түстер</strong><small data-i18n="topicColorsDesc">Түстерді таны</small></button>
          <button class="topic-card card-peach" type="button" data-topic="fruits"><span>🍎</span><strong data-i18n="topicFruits">Жемістер</strong><small data-i18n="topicFruitsDesc">Жемістерді тап</small></button>
          <button class="topic-card card-blue" type="button" data-topic="math"><span>🔢</span><strong data-i18n="topicMath">Математика</strong><small data-i18n="topicMathDesc">Қарапайым есептер</small></button>
          <button class="topic-card card-rose" type="button" data-topic="logic"><span>🧩</span><strong data-i18n="topicLogic">Логика</strong><small data-i18n="topicLogicDesc">Ойлан және тап</small></button>
        </div>
        <div class="game-panel hidden" id="gamePanel">
          <div class="game-toolbar"><button class="btn btn-quiet" type="button" id="backTopics">← <span data-i18n="backTopics">Тақырыптар</span></button><span class="question-count" id="questionCount">1 / 5</span></div>
          <div class="progress-track" aria-label="Оқу барысы"><div id="lessonProgress"></div></div>
          <div id="questionArea">
            <div class="question-visual" id="questionVisual">🎨</div>
            <h2 class="question-title" id="questionTitle"></h2>
            <p class="question-hint" data-i18n="chooseAnswer">Жауапты таңда.</p>
            <div class="answer-grid" id="answerGrid"></div>
            <p class="feedback" id="answerFeedback" role="status" aria-live="polite"></p>
            <button class="btn btn-primary hidden" id="nextQuestion" type="button"><span data-i18n="next">Келесі</span> →</button>
          </div>
          <div class="lesson-result hidden" id="lessonResult"><div class="result-symbol">✓</div><h2 data-i18n="lessonDone">Жақсы жұмыс!</h2><p id="lessonScore"></p><button class="btn btn-primary" id="repeatLesson" type="button" data-i18n="repeat">Қайталау</button><button class="btn btn-secondary" id="chooseAnother" type="button" data-i18n="chooseAnother">Басқа тақырып</button></div>
        </div>
      </section>

      <section class="page" id="skills" aria-labelledby="skillsTitle">
        <div class="page-heading"><span class="eyebrow">EVERYDAY SKILLS</span><h1 id="skillsTitle" data-i18n="skillsTitle">Мен істей аламын</h1><p data-i18n="skillsIntro">Әр қадамды өзіңе ыңғайлы уақытта орында.</p></div>
        <div class="skill-summary"><div><strong id="skillCount">0 / 5</strong><span data-i18n="skillsDone">орындалған дағды</span></div><div class="progress-track"><div id="skillProgress"></div></div></div>
        <div class="task-list" id="taskList">
          <label class="task-row"><input type="checkbox" data-task="0"><span class="task-emoji">🪥</span><span data-i18n="task1">Тісімді тазалаймын</span><span class="task-tick">✓</span></label>
          <label class="task-row"><input type="checkbox" data-task="1"><span class="task-emoji">🧼</span><span data-i18n="task2">Қолымды жуамын</span><span class="task-tick">✓</span></label>
          <label class="task-row"><input type="checkbox" data-task="2"><span class="task-emoji">👕</span><span data-i18n="task3">Киімімді жинаймын</span><span class="task-tick">✓</span></label>
          <label class="task-row"><input type="checkbox" data-task="3"><span class="task-emoji">🎒</span><span data-i18n="task4">Сөмкемді дайындаймын</span><span class="task-tick">✓</span></label>
          <label class="task-row"><input type="checkbox" data-task="4"><span class="task-emoji">🧸</span><span data-i18n="task5">Ойыншықтарымды жинаймын</span><span class="task-tick">✓</span></label>
        </div>
      </section>

      <section class="page" id="emotion" aria-labelledby="emotionTitle">
        <div class="page-heading"><span class="eyebrow" data-i18n="emotionEyebrow">СЕЗІМДЕР</span><h1 id="emotionTitle" data-i18n="emotionTitle">Менің сезімдерім</h1><p data-i18n="emotionIntro">Қазір өзіңді қалай сезінесің? Дұрыс немесе бұрыс жауап жоқ.</p></div>
        <div class="emotion-grid" id="emotionChoices">
          <button class="emotion-card" type="button" data-emotion="happy"><span>😊</span><strong data-i18n="happy">Қуаныштымын</strong></button>
          <button class="emotion-card" type="button" data-emotion="sad"><span>😢</span><strong data-i18n="sad">Мұңайып тұрмын</strong></button>
          <button class="emotion-card" type="button" data-emotion="angry"><span>😠</span><strong data-i18n="angry">Ашуланып тұрмын</strong></button>
          <button class="emotion-card" type="button" data-emotion="tired"><span>😴</span><strong data-i18n="tired">Шаршадым</strong></button>
          <button class="emotion-card" type="button" data-emotion="scared"><span>😟</span><strong data-i18n="scared">Қорқып тұрмын</strong></button>
          <button class="emotion-card" type="button" data-emotion="calm"><span>😌</span><strong data-i18n="calm">Тынышпын</strong></button>
        </div>
        <div class="selection-panel" id="emotionResult" role="status" aria-live="polite"><span class="panel-check">♡</span><div><strong data-i18n="emotionDefault">Сенің сезімдерің маңызды.</strong><p data-i18n="emotionHint">Қаласаң, бір сезімді таңдай аласың.</p></div></div>
      </section>

      <section class="page" id="safe" aria-labelledby="safeTitle">
        <div class="page-heading"><span class="eyebrow">SAFETY FIRST</span><h1 id="safeTitle" data-i18n="safeTitle">Қауіпсіз әлем</h1><p data-i18n="safeIntro">Кейбір маңызды ережелерді есте сақтайық.</p></div>
        <div class="safety-grid">
          <article class="safety-card"><span>🧑‍🤝‍🧑</span><h2 data-i18n="safeAdultTitle">Сенімді ересек адам</h2><p data-i18n="safeAdultText">Қорықсаң немесе көмек қажет болса, сенетін ересек адамға айт.</p></article>
          <article class="safety-card"><span>🚦</span><h2 data-i18n="safeRoadTitle">Жол қауіпсіздігі</h2><p data-i18n="safeRoadText">Жолдан ересек адаммен бірге, жаяу жүргіншілер өткелімен өт.</p></article>
          <article class="safety-card"><span>🔐</span><h2 data-i18n="safeInternetTitle">Интернет қауіпсіздігі</h2><p data-i18n="safeInternetText">Құпиясөзді, мекенжайды және жеке суреттерді бейтаныс адамдарға жіберме.</p></article>
          <article class="safety-card safety-emergency"><span>📞</span><h2 data-i18n="safeHelpTitle">Шұғыл көмек</h2><p data-i18n="safeHelpText">Қазақстанда шұғыл көмек нөмірі —</p><a href="tel:112" class="emergency-number">112</a><small data-i18n="safeHelpNote">Қауіп төнгенде немесе шұғыл көмек қажет болғанда қолдан.</small></article>
        </div>
      </section>

      <section class="page" id="sign" aria-labelledby="signTitle">
        <div class="page-heading"><span class="eyebrow">VISUAL COMMUNICATION</span><h1 id="signTitle" data-i18n="signTitle">Сөздер мен белгілер</h1><p data-i18n="signIntro">Күнделікті қолданылатын сөздермен таныс.</p></div>
        <div class="word-grid">
          <div class="word-card"><span>👋</span><strong data-i18n="wordHello">Сәлем</strong></div>
          <div class="word-card"><span>❤️</span><strong data-i18n="wordThanks">Рақмет</strong></div>
          <div class="word-card"><span>🙏</span><strong data-i18n="wordPlease">Өтінемін</strong></div>
          <div class="word-card"><span>🙋</span><strong data-i18n="wordHelp">Көмектес</strong></div>
          <div class="word-card"><span>👍</span><strong data-i18n="wordGood">Жақсы</strong></div>
          <div class="word-card"><span>🤝</span><strong data-i18n="wordFriend">Дос</strong></div>
        </div>
        <p class="disclaimer" data-i18n="signDisclaimer">Бұл карточкалар сөздердің мағынасын еске сақтауға арналған визуалды белгілер. Олар қазақ немесе орыс ым тіліндегі нақты қол қимылдарын көрсетпейді және ым тілінің толық курсы емес.</p>
      </section>

      <section class="page" id="parent" aria-labelledby="parentTitle">
        <div class="page-heading"><span class="eyebrow">FAMILY SPACE</span><h1 id="parentTitle" data-i18n="parentTitle">Ата-ана кеңістігі</h1><p data-i18n="parentIntro">Баланың осы құрылғыда сақталған белсенділігі.</p></div>
        <div class="dashboard-grid">
          <article class="stat-card"><span>✳</span><strong id="parentPoints">0</strong><p data-i18n="pointsLabel">Оқу ұпайлары</p></article>
          <article class="stat-card"><span>✓</span><strong id="parentTasks">0 / 5</strong><p data-i18n="tasksLabel">Орындалған дағдылар</p></article>
        </div>
        <div class="parent-detail"><span class="detail-icon">♡</span><div><small data-i18n="lastEmotion">Соңғы таңдалған сезім</small><strong id="parentEmotion" data-i18n="notSelected">Әзірге таңдалмады</strong></div></div>
        <div class="parent-detail"><span class="detail-icon">▣</span><div><small data-i18n="lastNeed">Соңғы қажеттілік</small><strong id="parentVoice" data-i18n="notSelected">Әзірге таңдалмады</strong></div></div>
        <div class="parent-detail"><span class="detail-icon">✳</span><div><small data-i18n="learningSummary">Соңғы оқу нәтижесі</small><strong id="parentLearning" data-i18n="noLessons">Әзірге сабақ аяқталмады</strong></div></div>
        <p class="privacy-note" data-i18n="privacyNote">Құпиялылық: ақпарат тек осы браузердегі құрылғыда сақталады. Бұл нұсқада серверге жіберу немесе бірнеше құрылғы арасында синхрондау жоқ.</p>
      </section>
    </main>
  </div>

  <nav class="mobile-nav" aria-label="Мобильді навигация">
    <button type="button" data-page="home"><span>⌂</span><small data-i18n="navHome">Басты бет</small></button>
    <button type="button" data-page="voice"><span>▣</span><small data-i18n="navVoice">Дауыс</small></button>
    <button type="button" data-page="learn"><span>✳</span><small data-i18n="navLearn">Оқу</small></button>
    <button type="button" data-page="emotion"><span>♡</span><small data-i18n="navEmotion">Сезім</small></button>
    <button type="button" data-page="parent"><span>◎</span><small data-i18n="parentShort">Ата-ана</small></button>
  </nav>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html># Qcare.