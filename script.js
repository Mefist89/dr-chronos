/* ============================================
   THE CHRONOS MISSION – Game Logic (ES6)
   ============================================ */

// ── Station data ────────────────────────────────────────────────────
const STATIONS = [
  {
    id: "geo",
    name: "Geografie",
    emoji: "🌍",
    cssClass: "station-geo",
    code: "EASBM",
    video: "video/geo.mp4",
    acceptedGuesses: ["geografie", "geografia"],
    character: {
      name: "Căpitanul Artur",
      image: "characters/Artur.png",
      speech: [
        "Salutare, tineri cartografi! Sunt Căpitanul Artur! 👋",
        "Mașina timpului a lui Dr. Chronos se rotește haotic deasupra Terrei, dar sistemul de navigație a cedat! Dacă nu îi dăm coordonatele corecte, s-ar putea să aterizăm în mijlocul unui ocean dispărut sau pe un vulcan activ! 🌋",
        "Am nevoie să identificați 5 puncte critice de pe harta noastră. Descifrați ghicitorile mele despre recordurile planetei pentru a stabiliza nava.",
        "Fiecare răspuns corect ne apropie de casă. Rețineți inițialele fiecărei locații pentru a forma Codul de Sincronizare Terestră (EASBM).",
        "Sunteți gata să explorăm lumea? Să pornim!",
      ],
    },
    miniGame: {
      type: "memory",
      images: [
        "game/geo/cetatea soroca.jpg",
        "game/geo/pestera cenusareasa.jpg",
        "game/geo/taul.jpg",
      ],
    },
    description: "Explorează lumea și demonstrează-ți cunoștințele geografice!",
    questions: [
      { q: "Cel mai înalt munte din lume", a: "everest" },
      { q: "Cel mai mare fluviu (ca debit)", a: "amazon" },
      { q: "Steaua care indică Nordul", a: "steaua polară" },
      { q: "Cel mai înalt deal din Moldova", a: "bălănești" },
      { q: "Planeta numită după zeul războiului", a: "marte" },
    ],
  },
  {
    id: "math",
    name: "Matematică",
    emoji: "➗",
    cssClass: "station-math",
    code: "91211",
    video: "video/math.mp4",
    acceptedGuesses: ["matematica", "matematică"],
    character: {
      name: "Arithma",
      image: "characters/Arithma.png",
      speech: [
        "Salutare, genii ale numerelor! Eu sunt Arithma, și bine ați venit în inima logică a navei! 🔢✨",
        "Căpitanul Artur ne-a ajutat să găsim locația, dar avem o mare problemă: frecvența portalului este complet instabilă! Dacă nu calculăm exact energia necesară, Dr. Chronos s-ar putea să ajungă în epoca dinozaurilor în loc de prezent!",
        "Pentru a stabiliza portalul, trebuie să rezolvați Algoritmii Timpului. Fiecare calcul corect va genera un fragment din Codul de Frecvență (SIGMA).",
        "Nu uitați: în matematică nu există presupuneri, doar certitudini. Concentrați-vă, folosiți-vă logica și haideți să punem cifrele la treabă!",
        "Sunteți gata să pornim marea recalculare?",
      ],
    },
    miniGame: {
      type: "logic",
      title: "Test de Logică",
      description:
        "Demonstrează-ți inteligența! Răspunde corect la cele 3 ghicitori logice pentru a debloca energia.",
      questions: [
        {
          q: "Dacă 3 pisici prind 3 șoareci în 3 minute, de câte pisici e nevoie pentru a prinde 100 de șoareci în 100 de minute?",
          a: "3",
        },
        {
          q: "Un tată și fiul său au împreună 36 de ani. Tatăl este cu 30 de ani mai în vârstă. Câți ani are fiul?",
          a: "3",
        },
        {
          q: "Un melc urcă pe un perete de 10m. Ziua urcă 3m, noaptea coboară 2m. În a câta zi ajunge în vârf?",
          a: "8",
        },
      ],
    },
    description:
      "Calculează, analizează și demonstrează că ești un geniu matematic!",
    questions: [
      { q: "Gradele unui unghi drept", a: "90" },
      { q: "Suma unghiurilor unui triunghi", a: "180" },
      { q: "Singurul număr prim par", a: "2" },
      { q: "Calcul: (25 × 4) + (50 ÷ 2)", a: "125" },
      { q: "Numărul de muchii ale unui cub", a: "12" },
    ],
  },
  {
    id: "phys",
    name: "Fizică",
    emoji: "🍎",
    cssClass: "station-phys",
    code: "GSLPD",
    video: "video/fiz.mp4",
    acceptedGuesses: ["fizica", "fizică"],
    character: {
      name: "Profesorul Kinetic",
      image: "characters/Kinetic.png",
      speech: [
        "Salutare, maeștri ai forțelor și energiei! Sunt Profesorul Kinetic și am nevoie de voi la motoare! 🏎️💨",
        "Arithma a calculat frecvența, dar avem o altă problemă: nu avem suficientă forță de propulsie! Nava lui Dr. Chronos este prinsă într-un vid temporal și avem nevoie de un impuls masiv de energie pentru a trece de orizontul evenimentelor.",
        "Newton spunea că orice acțiune are o reacțiune, deci acțiunea voastră de astăzi va salva nava! Trebuie să descifrați legile mișcării și să echilibrați forțele naturii pentru a activa Nucleul Energetic (WATT).",
        "Fiți atenți la detalii: gravitația, viteza și masa sunt cheile voastre către succes. Dacă greșim un singur calcul, rămânem imobili pentru totdeauna!",
        "Sunteți gata să puneți timpul în mișcare? Forța fie cu voi!",
      ],
    },
    miniGame: {
      type: "logic",
      title: "Testul Marilor Invenții",
      description:
        "Demonstrează-ți cunoștințele! Răspunde corect la cele 3 întrebări despre istoria fizicii:",
      questions: [
        {
          q: "Ce om de știință a formulat Legea atracției universale, inspirat de căderea unui măr?",
          a: "newton",
        },
        {
          q: "Cine este inventatorul faimos pentru crearea primului bec electric cu incandescență?",
          a: "edison",
        },
        {
          q: "Ce savant antic a strigat „Evrika!” atunci când a descoperit principiul flotabilității?",
          a: "arhimede",
        },
      ],
    },
    description: "Deschide porțile universului cu legile fizicii!",
    questions: [
      { q: "Forța care ne ține pe sol", a: "gravitația" },
      { q: "Starea apei la 0 grade Celsius", a: "solidă" },
      { q: "Cine e mai rapid: sunetul sau lumina?", a: "lumina" },
      { q: "Extremitățile unui magnet se numesc...", a: "poli" },
      { q: "Instrumentul de măsură a forței", a: "dinamometru" },
    ],
  },
  {
    id: "info",
    name: "Informatică",
    emoji: "💻",
    cssClass: "station-info",
    code: "PZRMC",
    video: "video/info.mp4",
    acceptedGuesses: ["informatica", "informatică"],
    character: {
      name: "Ada",
      image: "characters/Ada.png",
      speech: [
        "Impresionant! Motoarele sunt acum la putere maximă, dar avem o eroare critică de sistem! ⚠️",
        "Sunt Ada, coordonatoarea rețelei Glassbird. Deși avem energie, navigarea prin fluxul temporal este blocată. Sistemul de operare al mașinii timpului a fost corupt de un virus digital în timp ce Dr. Chronos trecea prin anul 2026!",
        'Micul meu asistent, Bit (robotul din imagine 🤖), a detectat că baza de date este fragmentată. Avem nevoie de logica voastră de programatori pentru a rescrie liniile de cod defecte. Fără acest „patch" de securitate, nava va pluti în derivă prin spațiul virtual!',
        "Rezolvați provocările algoritmice pentru a debloca Codul de Acces Securizat (HTML).",
        "Tastatura este arma voastră! Sunteți gata să debug-uim timpul?",
      ],
    },
    miniGame: {
      type: "grid_programming",
      title: "Misiunea de Salvare a lui Bit",
      description:
        "Programează-l pe robotul Bit 🤖 să ajungă la nava spațială 🚀 ocolind asteroizii! Folosește butoanele pentru a crea o secvență de comenzi și apasă Execută.",
      gridSize: 5,
      start: { x: 0, y: 0 },
      target: { x: 4, y: 4 },
      obstacles: [
        { x: 2, y: 0 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 3, y: 3 },
        { x: 1, y: 4 },
      ],
    },
    description: "Hack-uiește sistemul cu cunoștințele tale IT!",
    questions: [
      { q: 'Unitatea centrală – „Creierul" PC-ului', a: "procesor" },
      { q: 'Cifra care reprezintă „stins" în binar', a: "zero" },
      { q: "Memoria care se șterge la restart", a: "ram" },
      { q: "Ecranul calculatorului", a: "monitor" },
      { q: 'Tasta folosită pentru „Copiere" (+ Ctrl)', a: "c" },
    ],
  },
  {
    id: "eng",
    name: "Limba Engleză",
    emoji: "EN",
    cssClass: "station-eng",
    code: "BMGWL",
    video: "video/en.mp4",
    acceptedGuesses: ["engleza", "engleză", "limba engleza", "limba engleză"],
    character: {
      name: "Miss Ema",
      image: "characters/Ema.png",
      speech: [
        "Congratulations, team! Sunt Miss Ema și vă urez bun venit la ultima frontieră înainte de salvarea marelui savant! ✨",
        "Ada a reparat codul, dar avem o barieră finală: sistemul de comunicare al navei a trecut pe 'Limbaj Universal'! Dr. Chronos încearcă să ne transmită coordonatele de aterizare, dar mesajul este criptat într-o engleză veche și amestecată.",
        "Fără o traducere perfectă, Dr. Chronos va rămâne blocat într-o eră în care nimeni nu îi înțelege glumele excentrice! Trebuie să descifrați mesajele transmise și să completați jurnalele de bord pentru a debloca Cheia de Aur (TIME).",
        "Demonstrați că sunteți adevărați cetățeni ai lumii și stăpâniți arta comunicării. Suntem la un pas de victorie!",
        "Are you ready to bring him home? Let's do this!",
      ],
    },
    miniGame: {
      type: "fill_in_blanks",
      title: "Mesajul Decriptat",
      description:
        "Ajută-l pe Dr. Chronos să traducă mesajul! Privește emoji-ul de deasupra fiecărui spațiu gol și scrie cuvântul corect în limba engleză.",
      textSegments: [
        "Dr. Chronos is traveling in his ",
        "... Wait! The system failed. He looks at his ",
        " to check the time. Suddenly, he sees a huge ",
        " with long teeth. He quickly grabs his magic ",
        " to open the portal and escape to the safe ",
        "!",
      ],
      blanks: [
        { emoji: "🚀", answer: "spaceship" },
        { emoji: "⌚", answer: "watch" },
        { emoji: "🦖", answer: "dinosaur" },
        { emoji: "🔑", answer: "key" },
        { emoji: "🌍", answer: "earth" },
      ],
    },
    description: "Translate your way through the time vortex!",
    questions: [
      { q: "Traducere: Frate", a: "brother" },
      { q: "Prima zi a săptămânii de școală", a: "monday" },
      { q: "Culoarea rezultată din Blue + Yellow", a: "green" },
      { q: 'Verbul „a scrie" (în engleză)', a: "write" },
      { q: '„Regele junglei" (în engleză)', a: "lion" },
    ],
  },
];

const MASTER_KEY = "E9GPB";
const TOTAL_TIME = 45 * 60; // 45 minutes in seconds

// ── State ────────────────────────────────────────────────────────────
let state = {
  phase: "intro", // intro | station | master | victory | gameover
  currentStation: 0,
  subjectGuessed: [false, false, false, false, false],
  characterIntroSeen: [false, false, false, false, false],
  miniGameSolved: [false, false, false, false, false],
  stationSolved: [false, false, false, false, false],
  questionSolved: Array.from({ length: 5 }, () => [
    false,
    false,
    false,
    false,
    false,
  ]),
  stationCodeRevealed: [false, false, false, false, false],
  timeRemaining: TOTAL_TIME,
  timerStarted: false,
};

let timerInterval = null;

// ── DOM refs ─────────────────────────────────────────────────────────
const mainContent = document.getElementById("main-content");
const timerDisplay = document.getElementById("timer-display");
const energyModules = document.querySelectorAll(".energy-module");

// ── LocalStorage ─────────────────────────────────────────────────────
const STORAGE_KEY = "chronos_mission_save";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    /* Silently fail if storage is full */
  }
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate saved state shape
      if (
        parsed &&
        typeof parsed.phase === "string" &&
        Array.isArray(parsed.stationSolved)
      ) {
        state = { ...state, ...parsed };
        return true;
      }
    }
  } catch (_) {
    /* Ignore corrupt data */
  }
  return false;
}

function clearSave() {
  localStorage.removeItem(STORAGE_KEY);
}

// ── Audio feedback (generated programmatically) ─────────────────────
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) audioCtx = new AudioCtx();
}

function playCorrectSound() {
  try {
    ensureAudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(900, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.3);
  } catch (_) {}
}

function playWrongSound() {
  try {
    ensureAudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(200, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(120, audioCtx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.35);
  } catch (_) {}
}

function playStationCompleteSound() {
  try {
    ensureAudioCtx();
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = audioCtx.currentTime + i * 0.12;
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  } catch (_) {}
}

function playVictorySound() {
  try {
    ensureAudioCtx();
    const notes = [523, 587, 659, 698, 784, 880, 988, 1047];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = audioCtx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  } catch (_) {}
}

// ── Timer ────────────────────────────────────────────────────────────
function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.timeRemaining);

  timerDisplay.classList.remove("warning", "critical");
  if (state.timeRemaining <= 120) {
    timerDisplay.classList.add("critical");
  } else if (state.timeRemaining <= 300) {
    timerDisplay.classList.add("warning");
  }
}

function startTimer() {
  if (timerInterval) return;
  state.timerStarted = true;
  timerInterval = setInterval(() => {
    state.timeRemaining -= 1;
    updateTimerDisplay();
    // Save every 10 seconds
    if (state.timeRemaining % 10 === 0) saveState();

    if (state.timeRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      state.phase = "gameover";
      saveState();
      render();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// ── Particles ────────────────────────────────────────────────────────
function spawnParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.top = 60 + Math.random() * 40 + "%";
    p.style.animationDelay = Math.random() * 5 + "s";
    p.style.animationDuration = 3 + Math.random() * 4 + "s";
    const colors = ["#39ff14", "#00d4ff", "#b44aff"];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(p);
  }
}

// ── Normalize answers for comparison ─────────────────────────────────
function normalize(str) {
  return str
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove diacritics
    .replace(/\s+/g, " ");
}

// ── Progress bar update ──────────────────────────────────────────────
function updateProgressBar() {
  energyModules.forEach((el, i) => {
    el.classList.remove("active", "completed", "locked");
    if (state.stationSolved[i]) {
      el.classList.add("completed");
    } else if (i === state.currentStation && state.phase === "station") {
      el.classList.add("active");
    } else if (i > state.currentStation || state.phase === "intro") {
      el.classList.add("locked");
    } else {
      el.classList.add("locked");
    }

    // Reveal station name if subject was guessed
    const label = el.querySelector(".label");
    if (label && state.subjectGuessed[i]) {
      label.textContent = STATIONS[i].name;
    }
  });
}

// ── Render ────────────────────────────────────────────────────────────
function render() {
  updateProgressBar();
  updateTimerDisplay();

  switch (state.phase) {
    case "intro":
      renderIntro();
      break;
    case "station":
      renderStation();
      break;
    case "master":
      renderMaster();
      break;
    case "victory":
      renderVictory();
      break;
    case "gameover":
      renderGameOver();
      break;
  }
}

// ── Intro Screen ─────────────────────────────────────────────────────
function renderIntro() {
  mainContent.innerHTML = `
    <div class="intro-screen">
      <h2 class="intro-title">The Chronos Mission</h2>
      <div class="dr-chronos-intro">
        <div class="dr-chronos-character">
          <img src="characters/Dr-Chronos.png" alt="Dr. Chronos" class="dr-chronos-img" />
          <div class="dr-chronos-name-tag">Dr. Chronos</div>
        </div>
        <div class="speech-bubble">
          <div class="speech-bubble-content">
            <p>Salutare, tineri exploratori! Sunt Dr. Chronos! 👋</p>
            <p>Oh, nu! În ultima mea călătorie spre anul 3000, am apăsat butonul greșit și acum mașina timpului este blocată într-o buclă infinită! 🌀</p>
            <p>Am nevoie de mințile voastre agere pentru a recalibra nucleul de energie. Trebuie să treceți prin <strong>5 departamente critice</strong>: <span class="dept dept-geo">Geografie</span>, <span class="dept dept-math">Matematică</span>, <span class="dept dept-phys">Fizică</span>, <span class="dept dept-info">Informatică</span> și <span class="dept dept-eng">Engleză</span>.</p>
            <p>Fiecare misiune îndeplinită vă va oferi un <strong>Cod de Sincronizare</strong>. Aveți doar <span class="time-highlight">45 de minute</span> până când portalul se închide definitiv!</p>
            <p class="appeal">Mă ajutați să mă întorc acasă? 🏠</p>
          </div>
          <div class="speech-bubble-tail"></div>
        </div>
      </div>
      <button class="btn-start" id="btn-start">
        <span>▶</span> Inițiază Misiunea
      </button>
    </div>
  `;

  // Typewriter effect for speech bubble
  const bubbleContent = document.querySelector(".speech-bubble-content");
  if (bubbleContent) {
    bubbleContent.classList.add("typewriter-animate");
  }

  document.getElementById("btn-start").addEventListener("click", () => {
    state.phase = "station";
    state.currentStation = 0;
    startTimer();
    saveState();
    render();
  });
}

// ── Station Screen ───────────────────────────────────────────────────
function renderStation() {
  const idx = state.currentStation;
  const station = STATIONS[idx];

  // If station has a video and subject hasn't been guessed yet, show guess screen
  if (station.video && !state.subjectGuessed[idx]) {
    renderSubjectGuess(idx, station);
    return;
  }

  // If station has a character intro and it hasn't been seen yet, show it
  if (station.character && !state.characterIntroSeen[idx]) {
    renderCharacterIntro(idx, station);
    return;
  }

  // Otherwise show the questions
  renderStationQuestions(idx, station);
}

// ── Subject Guess Screen (Video + Guess) ─────────────────────────────
function renderSubjectGuess(idx, station) {
  mainContent.innerHTML = `
    <div class="station-screen ${station.cssClass}">
      <div class="guess-screen">
        <div class="guess-header">
          <div class="guess-icon">🔍</div>
          <h2>Stația ${idx + 1}: Identifică Departamentul</h2>
          <p class="guess-desc">Urmărește videoclipul și ghicește despre ce materie este vorba!</p>
        </div>
        <div class="guess-video-wrap">
          <video
            id="guess-video"
            class="guess-video"
            src="${station.video}"
            controls
            autoplay
            playsinline
          ></video>
          <div class="video-glow"></div>
        </div>
        <div class="guess-input-section">
          <label class="guess-label">Ce materie crezi că este?</label>
          <div class="guess-input-wrap">
            <input
              type="text"
              class="guess-input"
              id="guess-input"
              placeholder="Scrie numele materiei..."
              autocomplete="off"
            />
            <button class="guess-btn" id="guess-btn">Verifică</button>
          </div>
          <div class="guess-feedback" id="guess-feedback"></div>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById("guess-input");
  const btn = document.getElementById("guess-btn");
  const fb = document.getElementById("guess-feedback");

  const checkGuess = () => {
    const userGuess = input.value.trim().toLowerCase();
    if (!userGuess) return;

    const isCorrect = station.acceptedGuesses.some(
      (accepted) => userGuess === accepted.toLowerCase(),
    );

    if (isCorrect) {
      state.subjectGuessed[idx] = true;
      playCorrectSound();
      saveState();

      // Show success animation then render questions
      fb.innerHTML =
        '<span class="correct">✓ Corect! Departamentul a fost identificat!</span>';
      input.disabled = true;
      btn.disabled = true;

      // Update the progress bar label to show the real name
      const emLabel = document.querySelector(`#em-${idx} .label`);
      if (emLabel) emLabel.textContent = station.name;

      setTimeout(() => {
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1500);
    } else {
      playWrongSound();
      fb.innerHTML =
        '<span class="wrong">✗ Nu este corect. Urmărește din nou videoclipul!</span>';
      input.style.borderColor = "#ff2d7b";
      setTimeout(() => {
        fb.innerHTML = "";
        input.style.borderColor = "";
      }, 2000);
    }
  };

  btn.addEventListener("click", checkGuess);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkGuess();
  });

  // Focus the input
  input.focus();
}

// ── Character Intro Screen ───────────────────────────────────────────
function renderCharacterIntro(idx, station) {
  const char = station.character;
  const speechHTML = char.speech.map((p) => `<p>${p}</p>`).join("");

  mainContent.innerHTML = `
    <div class="station-screen ${station.cssClass}">
      <div class="character-intro-screen">
        <div class="character-intro-layout">
          <div class="character-intro-avatar">
            <img src="${char.image}" alt="${char.name}" class="character-intro-img" />
            <div class="character-intro-name">${char.name}</div>
          </div>
          <div class="speech-bubble character-speech-bubble">
            <div class="speech-bubble-content character-speech-content">
              ${speechHTML}
            </div>
            <div class="speech-bubble-tail"></div>
          </div>
        </div>
        <button class="btn-start character-start-btn" id="btn-start-challenge">
          <span>⚔️</span> Începe Provocarea!
        </button>
      </div>
    </div>
  `;

  // Typewriter animation
  const bubbleContent = document.querySelector(".character-speech-content");
  if (bubbleContent) {
    bubbleContent.classList.add("typewriter-animate");
  }

  document
    .getElementById("btn-start-challenge")
    .addEventListener("click", () => {
      state.characterIntroSeen[idx] = true;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ── Station Questions Screen ─────────────────────────────────────────
// Track which question is currently displayed
let currentQuestionIndex = 0;

function renderStationQuestions(idx, station) {
  const allSolved = state.questionSolved[idx].every(Boolean);

  // If all solved, check for mini-game or show code reveal
  if (allSolved) {
    if (station.miniGame && !state.miniGameSolved[idx]) {
      renderMiniGame(idx, station);
      return;
    }
    renderStationComplete(idx, station);
    return;
  }

  // Find first unsolved question if current is solved
  if (state.questionSolved[idx][currentQuestionIndex]) {
    const nextUnsolved = state.questionSolved[idx].findIndex((s) => !s);
    if (nextUnsolved !== -1) currentQuestionIndex = nextUnsolved;
  }

  const qi = currentQuestionIndex;
  const item = station.questions[qi];
  const solved = state.questionSolved[idx][qi];
  const solvedCount = state.questionSolved[idx].filter(Boolean).length;

  // Build question dots (pagination)
  let dotsHTML = "";
  station.questions.forEach((_, i) => {
    const isSolved = state.questionSolved[idx][i];
    const isActive = i === qi;
    let dotClass = "q-dot";
    if (isSolved) dotClass += " q-dot-solved";
    if (isActive) dotClass += " q-dot-active";
    dotsHTML += `<button class="${dotClass}" data-qi="${i}" id="qdot-${i}">${i + 1}</button>`;
  });

  mainContent.innerHTML = `
    <div class="station-screen ${station.cssClass}">
      <div class="station-header">
        <div class="station-emoji">${station.emoji}</div>
        <h2>Stația ${idx + 1}: ${station.name}</h2>
        <p class="station-desc">${station.description}</p>
      </div>

      <div class="single-question-container">
        <div class="question-card ${solved ? "solved" : ""}" id="qcard-${qi}">
          <div class="q-number">Provocarea ${qi + 1} din ${station.questions.length}</div>
          <div class="q-text">${item.q}</div>
          <div class="q-input-wrap">
            <input
              type="text"
              class="q-input"
              id="qinput-${qi}"
              placeholder="Răspunsul tău..."
              ${solved ? 'disabled value="✓ Corect"' : ""}
              autocomplete="off"
            />
            <button class="q-btn" id="qbtn-${qi}" ${solved ? "disabled" : ""}>
              ${solved ? "✓" : "Verifică"}
            </button>
          </div>
          <div class="q-feedback" id="qfb-${qi}">
            ${solved ? '<span class="correct">✓ Răspuns corect!</span>' : ""}
          </div>
        </div>
      </div>

      <div class="question-pagination">
        <div class="q-progress-bar">
          <div class="q-progress-fill" style="width: ${(solvedCount / station.questions.length) * 100}%"></div>
        </div>
        <div class="q-dots-row">
          ${dotsHTML}
        </div>
        <div class="q-progress-text">${solvedCount} / ${station.questions.length} rezolvate</div>
      </div>
    </div>
  `;

  // Attach answer check for current question
  if (!solved) {
    const input = document.getElementById(`qinput-${qi}`);
    const btn = document.getElementById(`qbtn-${qi}`);
    const fb = document.getElementById(`qfb-${qi}`);

    const checkAnswer = () => {
      const userAnswer = normalize(input.value);
      const correctAnswer = normalize(item.a);
      if (!userAnswer) return;

      if (userAnswer === correctAnswer) {
        state.questionSolved[idx][qi] = true;
        playCorrectSound();
        saveState();
        if (state.questionSolved[idx].every(Boolean)) {
          state.stationSolved[idx] = true;
          state.stationCodeRevealed[idx] = true;
          playStationCompleteSound();
          saveState();
        }
        // Auto-advance to next unsolved question
        const nextUnsolved = state.questionSolved[idx].findIndex((s) => !s);
        if (nextUnsolved !== -1) currentQuestionIndex = nextUnsolved;
        render();
      } else {
        playWrongSound();
        fb.innerHTML = '<span class="wrong">✗ Încearcă din nou!</span>';
        input.style.borderColor = "#ff2d7b";
        setTimeout(() => {
          fb.innerHTML = "";
          input.style.borderColor = "";
        }, 1500);
      }
    };

    btn.addEventListener("click", checkAnswer);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkAnswer();
    });

    input.focus();
  }

  // Dot navigation click handlers
  station.questions.forEach((_, i) => {
    document.getElementById(`qdot-${i}`).addEventListener("click", () => {
      currentQuestionIndex = i;
      renderStationQuestions(idx, station);
    });
  });
}

// ── Mini-Game Dispatcher ─────────────────────────────────────────────
function renderMiniGame(idx, station) {
  if (station.miniGame.type === "memory") {
    renderMemoryGame(idx, station);
  } else if (station.miniGame.type === "logic") {
    renderLogicGame(idx, station);
  } else if (station.miniGame.type === "grid_programming") {
    renderGridGame(idx, station);
  } else if (station.miniGame.type === "fill_in_blanks") {
    renderFillBlanksGame(idx, station);
  } else {
    // fallback
    if (station.miniGame.images) renderMemoryGame(idx, station);
  }
}

// ── Logic Mini-Game ──────────────────────────────────────────────────
function renderLogicGame(idx, station) {
  const mg = station.miniGame;
  // Local state for this minigame instance
  let logicSolved = mg.questions.map(() => false);

  const renderGridContent = () => {
    let cardsHTML = "";
    mg.questions.forEach((item, qi) => {
      const solved = logicSolved[qi];
      cardsHTML += `
        <div class="question-card ${solved ? "solved" : ""}" id="lgcard-${qi}">
          <div class="q-number">Enigma ${qi + 1}</div>
          <div class="q-text">${item.q}</div>
          <div class="q-input-wrap">
            <input
              type="text"
              class="q-input"
              id="lginput-${qi}"
              placeholder="Răspunsul tău..."
              ${solved ? 'disabled value="✓ Corect"' : ""}
              autocomplete="off"
            />
            <button class="q-btn" id="lgbtn-${qi}" ${solved ? "disabled" : ""}>
              ${solved ? "✓" : "Verifică"}
            </button>
          </div>
          <div class="q-feedback" id="lgfb-${qi}">
            ${solved ? '<span class="correct">✓ Corect!</span>' : ""}
          </div>
        </div>
      `;
    });

    mainContent.innerHTML = `
      <div class="station-screen ${station.cssClass}">
        <div class="station-header">
          <div class="station-emoji">🧠</div>
          <h2>${mg.title || "Mini-Game"}</h2>
          <p class="station-desc">${mg.description}</p>
        </div>
        <div class="cards-grid">
          ${cardsHTML}
        </div>
      </div>
    `;

    // Attach event listeners
    mg.questions.forEach((item, qi) => {
      if (logicSolved[qi]) return;

      const input = document.getElementById(`lginput-${qi}`);
      const btn = document.getElementById(`lgbtn-${qi}`);
      const fb = document.getElementById(`lgfb-${qi}`);

      const checkAnswer = () => {
        const userAnswer = normalize(input.value);
        const correctAnswer = normalize(item.a);
        if (!userAnswer) return;

        if (userAnswer === correctAnswer) {
          logicSolved[qi] = true;
          playCorrectSound();

          input.value = "✓ Corect";
          input.disabled = true;
          btn.disabled = true;
          btn.innerHTML = "✓";
          fb.innerHTML = '<span class="correct">✓ Corect!</span>';
          document.getElementById(`lgcard-${qi}`).classList.add("solved");

          if (logicSolved.every(Boolean)) {
            playStationCompleteSound();
            setTimeout(() => {
              state.miniGameSolved[idx] = true;
              saveState();
              renderStationComplete(idx, station);
            }, 1200);
          }
        } else {
          playWrongSound();
          fb.innerHTML = '<span class="wrong">✗ Incorect!</span>';
          input.style.borderColor = "#ff2d7b";
          setTimeout(() => {
            fb.innerHTML = "";
            input.style.borderColor = "";
          }, 1500);
        }
      };

      btn.addEventListener("click", checkAnswer);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkAnswer();
      });
    });
  };

  renderGridContent();
}

// ── Memory Mini-Game ─────────────────────────────────────────────────
function renderMemoryGame(idx, station) {
  const images = station.miniGame.images;
  // Create 9 cards (3 identical triples)
  let deck = [];
  images.forEach((img) => {
    deck.push({ src: img, id: Math.random() });
    deck.push({ src: img, id: Math.random() });
    deck.push({ src: img, id: Math.random() });
  });
  deck.sort(() => Math.random() - 0.5);

  let flippedIndices = [];
  let matchedIndices = [];
  let isChecking = false;

  const renderGrid = () => {
    mainContent.innerHTML = `
      <div class="station-screen ${station.cssClass}">
        <div class="station-header">
          <div class="station-emoji">🧠</div>
          <h2>Test de Memorie</h2>
          <p class="station-desc">Găsește grupurile de câte 3 imagini identice pentru a debloca modulul de energie!</p>
        </div>
        <div class="memory-grid">
          ${deck
            .map((card, i) => {
              const isFlipped =
                flippedIndices.includes(i) || matchedIndices.includes(i);
              const isMatched = matchedIndices.includes(i);
              return `
              <div class="memory-card ${isFlipped ? "flipped" : ""} ${
                isMatched ? "matched" : ""
              }" data-index="${i}" id="mcard-${i}">
                <div class="memory-card-inner">
                  <div class="memory-card-front">?</div>
                  <div class="memory-card-back">
                    <img src="${card.src}" alt="memory img" />
                  </div>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>
    `;

    // Attach click listeners to cards
    document.querySelectorAll(".memory-card").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        const i = parseInt(cardEl.dataset.index);
        if (isChecking) return;
        if (matchedIndices.includes(i)) return;
        if (flippedIndices.includes(i)) return;

        flippedIndices.push(i);
        cardEl.classList.add("flipped");

        if (flippedIndices.length === 3) {
          isChecking = true;
          const [i1, i2, i3] = flippedIndices;
          if (deck[i1].src === deck[i2].src && deck[i2].src === deck[i3].src) {
            // It's a match!
            matchedIndices.push(i1, i2, i3);
            playCorrectSound();
            document.getElementById(`mcard-${i1}`).classList.add("matched");
            document.getElementById(`mcard-${i2}`).classList.add("matched");
            document.getElementById(`mcard-${i3}`).classList.add("matched");

            flippedIndices = [];
            isChecking = false;

            if (matchedIndices.length === 9) {
              setTimeout(() => {
                state.miniGameSolved[idx] = true;
                saveState();
                renderStationComplete(idx, station);
              }, 1200);
            }
          } else {
            // Not a match
            playWrongSound();
            setTimeout(() => {
              document
                .getElementById(`mcard-${i1}`)
                .classList.remove("flipped");
              document
                .getElementById(`mcard-${i2}`)
                .classList.remove("flipped");
              document
                .getElementById(`mcard-${i3}`)
                .classList.remove("flipped");
              flippedIndices = [];
              isChecking = false;
            }, 1200);
          }
        }
      });
    });
  };

  renderGrid();
}

// ── Grid Programming Mini-Game ───────────────────────────────────────
function renderGridGame(idx, station) {
  const mg = station.miniGame;
  let sequence = [];
  let isExecuting = false;

  const renderContent = () => {
    let cellsHTML = "";
    for (let y = 0; y < mg.gridSize; y++) {
      for (let x = 0; x < mg.gridSize; x++) {
        let content = "";
        let classList = ["grid-cell"];
        if (x === mg.start.x && y === mg.start.y) {
          content = '<div class="robot" id="rg-robot">🤖</div>';
        } else if (x === mg.target.x && y === mg.target.y) {
          content = "🚀";
          classList.push("target");
        } else if (mg.obstacles.some((o) => o.x === x && o.y === y)) {
          content = "☄️";
          classList.push("obstacle");
        }
        cellsHTML += `<div class="${classList.join(" ")}" id="cell-${x}-${y}">${content}</div>`;
      }
    }

    const getCmdIcon = (cmd) => {
      switch (cmd) {
        case "up":
          return "⬆️";
        case "down":
          return "⬇️";
        case "left":
          return "⬅️";
        case "right":
          return "➡️";
      }
    };

    const seqHTML = sequence
      .map(
        (cmd) => `<span class="cmd-badge cmd-${cmd}">${getCmdIcon(cmd)}</span>`,
      )
      .join("");

    mainContent.innerHTML = `
      <div class="station-screen ${station.cssClass}">
        <div class="station-header">
          <div class="station-emoji">🤖</div>
          <h2>${mg.title}</h2>
          <p class="station-desc">${mg.description}</p>
        </div>
        
        <div class="grid-game-wrap">
          <div class="gg-board">
             ${cellsHTML}
          </div>
          
          <div class="gg-controls">
            <div class="gg-buttons">
              <button class="g-btn" data-cmd="up">⬆️ UP</button>
              <button class="g-btn" data-cmd="down">⬇️ DOWN</button>
              <button class="g-btn" data-cmd="left">⬅️ LEFT</button>
              <button class="g-btn" data-cmd="right">➡️ RIGHT</button>
            </div>
            
            <div class="gg-sequence">
              <div class="gg-seq-list" id="seq-list">${seqHTML}</div>
              <div style="display:flex; justify-content:center; gap:10px;">
                <button id="gg-clear" class="btn-secondary">Șterge</button>
                <button id="gg-exec" class="btn-primary">Execută Programul</button>
              </div>
            </div>
            <div id="gg-feedback" class="q-feedback"></div>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll(".g-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isExecuting) return;
        if (sequence.length >= 15) return;
        sequence.push(btn.dataset.cmd);
        refreshSequence();
      });
    });

    document.getElementById("gg-clear").addEventListener("click", () => {
      if (isExecuting) return;
      sequence = [];
      refreshSequence();
    });

    document.getElementById("gg-exec").addEventListener("click", () => {
      if (isExecuting || sequence.length === 0) return;
      executeSequence();
    });
  };

  const getCmdIcon = (cmd) => {
    switch (cmd) {
      case "up":
        return "⬆️";
      case "down":
        return "⬇️";
      case "left":
        return "⬅️";
      case "right":
        return "➡️";
    }
  };

  const refreshSequence = () => {
    const list = document.getElementById("seq-list");
    if (list) {
      list.innerHTML = sequence
        .map(
          (cmd) =>
            `<span class="cmd-badge cmd-${cmd}">${getCmdIcon(cmd)}</span>`,
        )
        .join("");
    }
  };

  const executeSequence = async () => {
    isExecuting = true;
    let rx = mg.start.x;
    let ry = mg.start.y;
    const robotEl = document.getElementById("rg-robot");
    const feedback = document.getElementById("gg-feedback");
    feedback.innerHTML =
      '<span class="status" style="color:var(--neon-blue)">Se execută...</span>';

    const moveRobotDOM = (x, y) => {
      const cell = document.getElementById(`cell-${x}-${y}`);
      if (cell && robotEl) {
        cell.appendChild(robotEl);
      }
    };

    let failed = false;

    for (let i = 0; i < sequence.length; i++) {
      let cmd = sequence[i];

      let nx = rx;
      let ny = ry;
      if (cmd === "up") ny--;
      if (cmd === "down") ny++;
      if (cmd === "left") nx--;
      if (cmd === "right") nx++;

      await new Promise((r) => setTimeout(r, 400));

      if (nx < 0 || ny < 0 || nx >= mg.gridSize || ny >= mg.gridSize) {
        playWrongSound();
        feedback.innerHTML =
          '<span class="wrong">✗ Eroare: Bit a ieșit din grilă!</span>';
        failed = true;
        break;
      }

      if (mg.obstacles.some((o) => o.x === nx && o.y === ny)) {
        playWrongSound();
        feedback.innerHTML =
          '<span class="wrong">✗ Eroare: Coliziune cu un asteroid!</span>';
        failed = true;
        break;
      }

      rx = nx;
      ry = ny;
      moveRobotDOM(rx, ry);
    }

    if (!failed) {
      if (rx === mg.target.x && ry === mg.target.y) {
        playCorrectSound();
        feedback.innerHTML =
          '<span class="correct">✓ Succes! Misiune îndeplinită.</span>';
        setTimeout(() => {
          state.miniGameSolved[idx] = true;
          saveState();
          renderStationComplete(idx, station);
        }, 1500);
        return;
      } else {
        playWrongSound();
        feedback.innerHTML =
          '<span class="wrong">✗ Sfârșit program: Bit nu a ajuns la navă!</span>';
      }
    }

    setTimeout(() => {
      moveRobotDOM(mg.start.x, mg.start.y);
      sequence = [];
      refreshSequence();
      feedback.innerHTML = "";
      isExecuting = false;
    }, 1800);
  };

  renderContent();
}

// ── Fill in the Blanks Mini-Game ──────────────────────────────────────
function renderFillBlanksGame(idx, station) {
  const mg = station.miniGame;
  let solvedBlanks = mg.blanks.map(() => false);

  const renderContent = () => {
    let textHTML = '<div class="fill-blanks-text">';

    mg.textSegments.forEach((segment, i) => {
      textHTML += `<span>${segment}</span>`;
      if (i < mg.blanks.length) {
        const blank = mg.blanks[i];
        const solved = solvedBlanks[i];
        textHTML += `
            <div class="blank-wrap ${solved ? "solved" : ""}">
              <div class="blank-emoji">${blank.emoji}</div>
              <input type="text" class="blank-input" id="blank-${i}" 
                ${solved ? `disabled value="${blank.answer}"` : ""} 
                autocomplete="off" spellcheck="false" />
            </div>
          `;
      }
    });

    textHTML += "</div>";

    mainContent.innerHTML = `
      <div class="station-screen ${station.cssClass}">
        <div class="station-header">
          <div class="station-emoji">🇬🇧</div>
          <h2>${mg.title}</h2>
          <p class="station-desc">${mg.description}</p>
        </div>
        
        <div class="fill-blanks-container">
           ${textHTML}
           <div style="text-align:center; margin-top:30px;">
             <button id="fb-check" class="btn-primary">Verifică Traducerea</button>
           </div>
           <div id="fb-feedback" class="q-feedback" style="margin-top:15px; text-align:center; min-height: 24px;"></div>
        </div>
      </div>
    `;

    document.getElementById("fb-check").addEventListener("click", () => {
      let allCorrect = true;

      mg.blanks.forEach((blank, i) => {
        if (solvedBlanks[i]) return;
        const input = document.getElementById(`blank-${i}`);
        // Normalizăm și acceptăm litere mici
        const userAnswer = normalize(input.value);

        if (userAnswer === normalize(blank.answer)) {
          solvedBlanks[i] = true;
          input.disabled = true;
          input.value = blank.answer;
        } else {
          allCorrect = false;
          if (userAnswer !== "") {
            input.classList.add("error-pulse");
            setTimeout(() => input.classList.remove("error-pulse"), 800);
          }
        }
      });

      const fb = document.getElementById("fb-feedback");

      if (solvedBlanks.every(Boolean)) {
        playStationCompleteSound();
        fb.innerHTML =
          '<span class="correct">✓ Jurnal completat cu succes!</span>';

        // Re-render ca să aplicăm stilul solved pe inputurile proaspăt rezolvate
        renderContent();

        setTimeout(() => {
          state.miniGameSolved[idx] = true;
          saveState();
          renderStationComplete(idx, station);
        }, 1500);
      } else if (!allCorrect) {
        playWrongSound();
        fb.innerHTML =
          '<span class="wrong">✗ Unele cuvinte sunt incorecte sau lipsesc. Încearcă din nou!</span>';
      } else {
        fb.innerHTML = "";
      }
    });

    // Enter pe input face același lucru
    mg.blanks.forEach((_, i) => {
      const input = document.getElementById(`blank-${i}`);
      if (input) {
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") document.getElementById("fb-check").click();
        });
      }
    });
  };

  renderContent();
}

// ── Station Complete (Code Reveal) ───────────────────────────────────
function renderStationComplete(idx, station) {
  const isLast = idx === STATIONS.length - 1;

  mainContent.innerHTML = `
    <div class="station-screen ${station.cssClass}">
      <div class="station-header">
        <div class="station-emoji">${station.emoji}</div>
        <h2>Stația ${idx + 1}: ${station.name}</h2>
        <p class="station-desc">${station.description}</p>
      </div>
      <div class="station-code-reveal">
        <h3>🔓 Modul de Energie Activat!</h3>
        <div class="code-display">${station.code}</div>
        <p style="color:var(--text-secondary); margin-bottom:20px; font-size:0.85rem;">
          Notează acest cod! Vei avea nevoie de el la final.
        </p>
        <button class="btn-next" id="btn-next-station">
          ${isLast ? "🔑 Introdu Cheia Supremă" : "➡ Următoarea Stație"}
        </button>
      </div>
    </div>
  `;

  document.getElementById("btn-next-station").addEventListener("click", () => {
    currentQuestionIndex = 0;
    if (idx < STATIONS.length - 1) {
      state.currentStation = idx + 1;
      state.phase = "station";
    } else {
      state.phase = "master";
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ── Master Key Screen ────────────────────────────────────────────────
function renderMaster() {
  mainContent.innerHTML = `
    <div class="master-screen">
      <div class="master-icon">🔑</div>
      <h2>Nucleul Chronos</h2>
      <p class="master-desc">
        Ai activat toate cele 5 module de energie!
        Acum introdu parola de sincronizare a nucleului pentru a deschide portalul temporal.
      </p>
      <p class="master-hint">
        Indiciu: Parola este formată din prima literă/cifră a fiecărui cod de stație.
      </p>
      <div class="master-input-wrap">
        <input type="text" class="master-input" id="master-input" placeholder="_ _ _ _ _" maxlength="10" autocomplete="off" />
        <button class="master-btn" id="master-btn">Activează</button>
      </div>
      <div class="master-feedback" id="master-feedback"></div>

      <div style="margin-top:40px; color:var(--text-secondary); font-size:0.8rem;">
        <p>Codurile tale:</p>
        <div style="display:flex; gap:16px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
          ${STATIONS.map(
            (s, i) =>
              `<span style="font-family:'Share Tech Mono',monospace; 
              padding:6px 14px; border:1px solid var(--border-color); 
              border-radius:8px; letter-spacing:3px; color:var(--neon-green);">
              ${s.emoji} ${state.stationSolved[i] ? s.code : "?????"}
            </span>`,
          ).join("")}
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById("master-input");
  const btn = document.getElementById("master-btn");
  const fb = document.getElementById("master-feedback");

  const checkMaster = () => {
    const val = normalize(input.value);
    const key = normalize(MASTER_KEY);
    if (!val) return;

    if (val === key) {
      stopTimer();
      state.phase = "victory";
      playVictorySound();
      saveState();
      render();
    } else {
      playWrongSound();
      fb.innerHTML =
        '<span class="wrong">✗ Parolă incorectă! Verifică codurile.</span>';
      setTimeout(() => {
        fb.innerHTML = "";
      }, 2500);
    }
  };

  btn.addEventListener("click", checkMaster);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkMaster();
  });
  input.focus();
}

// ── Victory Screen ───────────────────────────────────────────────────
function renderVictory() {
  stopTimer();
  const timeUsed = TOTAL_TIME - state.timeRemaining;
  const mins = Math.floor(timeUsed / 60);
  const secs = timeUsed % 60;

  mainContent.innerHTML = `
    <div class="victory-screen">
      <div class="victory-image">
         <div class="victory-animation-scene" id="victory-scene">
           <img src="characters/Dr-Chronos.png" id="chronos-anim" alt="Dr. Chronos" />
           <img src="characters/nava.png" id="nava-anim" alt="Nava Timpului" />
         </div>
         <div id="victory-ending-text" style="display:none; text-align:center; padding: 40px 0;">
           <h2 style="font-size:3.5rem; color:var(--neon-green); margin-bottom:15px; font-family:'Orbitron', monospace; text-transform:uppercase; text-shadow:0 0 15px #39ff14;">Mulțumesc!</h2>
           <p style="font-size:2rem; color:var(--neon-blue); font-family:'Share Tech Mono', monospace; text-shadow:0 0 10px #00d4ff;">I'll be back...</p>
         </div>
      </div>
      
      <div class="victory-dialogues">
        <div class="dialogue-box">
           <img src="characters/Dr-Chronos.png" alt="Dr. Chronos" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Dr. Chronos <span style="color:var(--text-secondary);">(sărind de bucurie)</span>:</strong>
             <p>„Wooo-hooo! Suntem în siguranță! Simțiți asta? Timpul nu se mai scurge invers, iar ceasurile mele nu mai merg razna! Ați reușit, dragi elevi! Sunteți incredibili!”</p>
           </div>
        </div>
        
        <div class="dialogue-box">
           <img src="characters/Artur.png" alt="Căpitanul Artur" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Căpitanul Artur <span style="color:var(--text-secondary);">(Geografie)</span>:</strong>
             <p>„Ne-ați ancorat exact unde trebuie. Datorită vouă, nava a aterizat pe coordonatele perfecte. Lumea e din nou un loc sigur de explorat!”</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Arithma.png" alt="Arithma" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Arithma <span style="color:var(--text-secondary);">(Matematică)</span>:</strong>
             <p>„Probabilitatea de succes era de 1 la un milion, dar logica voastră a învins orice obstacol. Calculele sunt acum perfect aliniate! ✨”</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Kinetic.png" alt="Prof. Kinetic" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Profesorul Kinetic <span style="color:var(--text-secondary);">(Fizică)</span>:</strong>
             <p>„Ce impuls! Ce energie! Ați generat suficientă forță intelectuală cât să alimentăm nava pentru încă o sută de ani de călătorii!”</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Ada.png" alt="Ada & Bit" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Ada & Bit <span style="color:var(--text-secondary);">(Informatică)</span>:</strong>
             <p>„Sistemul e curat, virusul a fost șters. Proiectul Glassbird rulează acum la parametri optimi. Good job, hackers! 🤖💻”</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Ema.png" alt="Miss Ema" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Miss Ema <span style="color:var(--text-secondary);">(Engleză)</span>:</strong>
             <p>„You did it! Dr. Chronos can finally say: 'There's no place like home.' Ați demonstrat că limbajul cunoașterii nu are frontiere.”</p>
           </div>
        </div>
      </div>

      <div class="victory-final-msg">
         <h2>🎉 Dr. Chronos:</h2>
         <p class="vic-title">
           „Din acest moment, vă declar oficial <br/>
           <span class="vic-guardians">Păzitori ai Timpului (Time Guardians)! 🛡️⏳</span>
         </p>
         <p class="vic-body">
           Ați salvat trecutul, ați securizat prezentul și ați deschis porțile către un viitor strălucit. 
           Nu uitați: curiozitatea este cea mai puternică mașină a timpului!
         </p>
         <h1 class="vic-done">MISIUNE ÎNDEPLINITĂ!</h1>
      </div>

      <div class="victory-time">
        ⏱ Timp total quest: <span>${mins} min ${secs} sec</span>
      </div>
      
      <div style="text-align: center;">
        <button class="btn-restart" id="btn-restart">
           <span>↺</span> Joacă din nou
        </button>
      </div>
    </div>
  `;

  // Spawn extra celebration particles
  spawnCelebrationParticles();

  // Animation Sequence Logic
  const chronos = document.getElementById("chronos-anim");
  const nava = document.getElementById("nava-anim");
  const scene = document.getElementById("victory-scene");
  const endText = document.getElementById("victory-ending-text");

  if (chronos && nava && scene && endText) {
    setTimeout(() => {
      // Calculate horizontal movement distance to nava
      const distance =
        nava.offsetLeft - chronos.offsetLeft - chronos.clientWidth / 2;
      chronos.style.transform = `translateX(${distance}px)`;
    }, 100);

    // Chronos intra in nava (after 3s deplasare)
    setTimeout(() => {
      chronos.style.opacity = "0";
      nava.style.filter = "brightness(1.5) drop-shadow(0 0 20px #39ff14)";
      setTimeout(() => {
        nava.style.filter = "";
      }, 500);
    }, 3100);

    // Nava zboara (dupa inca 2s de la urcare)
    setTimeout(() => {
      nava.style.transform =
        "translate(500px, -500px) scale(0.3) rotate(20deg)";
      nava.style.opacity = "0";
    }, 5100);

    // Afisare text "Mulțumesc" imediat dup ce nava a zburat
    setTimeout(() => {
      scene.style.display = "none";
      endText.style.display = "block";
    }, 7100);
  }

  // ── SMS Dialogue Typing Sequence ──────────────────────────────────────
  const dialogueBoxes = document.querySelectorAll(".dialogue-box");
  const finalMsg = document.querySelector(".victory-final-msg");

  // Hide all dialogues and final message initially
  dialogueBoxes.forEach((box) => (box.style.display = "none"));
  if (finalMsg) finalMsg.style.display = "none";

  const playDialogues = async () => {
    // Așteptăm 1.5s la început pentru impact (în timp ce Chronos merge spre navă)
    await new Promise((r) => setTimeout(r, 1500));

    for (let i = 0; i < dialogueBoxes.length; i++) {
      const box = dialogueBoxes[i];
      box.style.display = "flex";

      // Animare slide in
      box.animate(
        [
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 300, easing: "ease-out" },
      );

      const p = box.querySelector("p");
      const fullText = p.textContent || p.innerText;
      p.innerHTML =
        '<span class="typing-indicator" style="color:var(--text-secondary); font-weight:bold;">...</span>';

      // Timp de "gândire/tastare" (mai lung pentru Chronos)
      const delay = i === 0 ? 1000 : 600;
      await new Promise((r) => setTimeout(r, delay));

      p.innerHTML = "";

      // Efect typewriter
      await new Promise((resolve) => {
        let charIdx = 0;
        const interval = setInterval(() => {
          p.innerHTML += fullText.charAt(charIdx);
          charIdx++;
          if (charIdx === fullText.length) {
            clearInterval(interval);
            resolve();
          }
        }, 25); // Viteza de tastare: 25ms/caracter
      });

      // Pauză între mesaje
      await new Promise((r) => setTimeout(r, 600));
      // Boxa scroll spre vizibil dacă e cazul
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // Afișăm elementul final (Time Guardians)
    await new Promise((r) => setTimeout(r, 800));
    if (finalMsg) {
      finalMsg.style.display = "block";
      finalMsg.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  playDialogues();

  document.getElementById("btn-restart").addEventListener("click", () => {
    clearSave();
    resetState();
    render();
  });
}

function spawnCelebrationParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 50; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.top = 30 + Math.random() * 60 + "%";
    p.style.width = 2 + Math.random() * 4 + "px";
    p.style.height = p.style.width;
    p.style.animationDelay = Math.random() * 3 + "s";
    p.style.animationDuration = 2 + Math.random() * 3 + "s";
    const colors = [
      "#39ff14",
      "#00d4ff",
      "#b44aff",
      "#ff8c00",
      "#ffe600",
      "#ff2d7b",
    ];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(p);
  }
}

// ── Game Over Screen ─────────────────────────────────────────────────
function renderGameOver() {
  stopTimer();
  mainContent.innerHTML = `
    <div class="gameover-screen">
      <div class="gameover-icon">💀</div>
      <h2>Timpul a Expirat!</h2>
      <p>
        Dr. Chronos a rămas captiv în vârtejul temporal...
        Dar nu dispera! Poți încerca din nou.
      </p>
      <button class="btn-restart" id="btn-restart">
        <span>↺</span> Încearcă din nou
      </button>
    </div>
  `;

  document.getElementById("btn-restart").addEventListener("click", () => {
    clearSave();
    resetState();
    render();
  });
}

// ── Reset state ──────────────────────────────────────────────────────
function resetState() {
  stopTimer();
  state = {
    phase: "intro",
    currentStation: 0,
    subjectGuessed: [false, false, false, false, false],
    characterIntroSeen: [false, false, false, false, false],
    miniGameSolved: [false, false, false, false, false],
    stationSolved: [false, false, false, false, false],
    questionSolved: Array.from({ length: 5 }, () => [
      false,
      false,
      false,
      false,
      false,
    ]),
    stationCodeRevealed: [false, false, false, false, false],
    timeRemaining: TOTAL_TIME,
    timerStarted: false,
  };
}

// ── Init ─────────────────────────────────────────────────────────────
function init() {
  spawnParticles();

  const hasExistingSave = loadState();
  if (hasExistingSave && state.timerStarted && state.phase !== "intro") {
    // Resume timer if game was in progress
    if (state.phase !== "victory" && state.phase !== "gameover") {
      if (state.timeRemaining > 0) {
        startTimer();
      } else {
        state.phase = "gameover";
      }
    }
  }

  render();
}

init();
