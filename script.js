/* ============================================
   THE CHRONOS MISSION – Game Logic (ES6)
   ============================================ */

// ── Station data ────────────────────────────────────────────────────
let STATIONS = [];

const MASTER_KEY = "E9GPB";
const TOTAL_TIME = 45 * 60; // 45 minutes in seconds

// ── State ────────────────────────────────────────────────────────────
let state = {
  language: null,
  phase: "lang_select", // intro | station | master | victory | gameover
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
window.gameState = state;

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
        window.gameState = state;
        if (state.language) {
          STATIONS = state.language === 'en' ? STATIONS_EN : STATIONS_RO;
          applyLanguageToDOM();
        }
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

// ── Global Restart ───────────────────────────────────────────────────
document.getElementById('btn-global-restart')?.addEventListener('click', () => {
  if (confirm(state.language === 'en' ? "Are you sure you want to restart? All progress will be lost." : "Ești sigur că vrei să restartezi? Tot progresul va fi pierdut.")) {
    clearSave();
    window.location.reload();
  }
});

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
function applyLanguageToDOM() {
  const subtitle = document.getElementById('ui-subtitle');
  if(subtitle) subtitle.textContent = t('subtitle');
  const timerLabel = document.getElementById('ui-timer-label');
  if(timerLabel) timerLabel.textContent = t('time_remaining');
  const btnRestart = document.getElementById('ui-btn-restart');
  if(btnRestart) btnRestart.textContent = t('btn_restart_game');
}

function renderLangSelect() {
  mainContent.innerHTML = `
    <div class="lang-select-screen" style="text-align:center; padding-top:100px;">
      <h2 style="color:var(--neon-blue); margin-bottom: 40px; font-family:'Orbitron', monospace;">${t('choose_language')}</h2>
      <div style="display:flex; justify-content:center; gap:30px;">
        <button class="btn-primary" id="btn-lang-ro" style="font-size:1.5rem; padding: 15px 40px;">Română</button>
        <button class="btn-primary" id="btn-lang-en" style="font-size:1.5rem; padding: 15px 40px;">English</button>
      </div>
    </div>
  `;
  document.getElementById("btn-lang-ro").addEventListener("click", () => {
    state.language = "ro";
    STATIONS = STATIONS_RO;
    applyLanguageToDOM();
    state.phase = "intro";
    saveState();
    render();
  });
  document.getElementById("btn-lang-en").addEventListener("click", () => {
    state.language = "en";
    STATIONS = STATIONS_EN;
    applyLanguageToDOM();
    state.phase = "intro";
    saveState();
    render();
  });
}

function render() {
  updateProgressBar();
  updateTimerDisplay();

  switch (state.phase) {
    case "lang_select":
      renderLangSelect();
      break;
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
            <p>${t('intro_p1')}</p>
            <p>${t('intro_p2')}</p>
            <p>${t('intro_p3')}</p>
            <p>${t('intro_p4')}</p>
            <p class="appeal">${t('intro_p5')}</p>
          </div>
          <div class="speech-bubble-tail"></div>
        </div>
      </div>
      <button class="btn-start" id="btn-start">
        <span>▶</span> ${t('start_mission')}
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
          <h2>${t('station_guess_title', {n: idx + 1})}</h2>
          <p class="guess-desc">${t('station_guess_desc')}</p>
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
          <label class="guess-label">${t('guess_label')}</label>
          <div class="guess-input-wrap">
            <input
              type="text"
              class="guess-input"
              id="guess-input"
              placeholder="${t('guess_placeholder')}"
              autocomplete="off"
            />
            <button class="guess-btn" id="guess-btn">${t('btn_verify')}</button>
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
        `<span class="correct">${t('correct_ident')}</span>`;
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
        `<span class="wrong">${t('wrong_ident')}</span>`;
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
          <span>⚔️</span> ${t('start_challenge')}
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
          <div class="q-number">${t('challenge_n_of_m', {n: qi + 1, m: station.questions.length})}</div>
          <div class="q-text">${item.q}</div>
          <div class="q-input-wrap">
            <input
              type="text"
              class="q-input"
              id="qinput-${qi}"
              placeholder="${t('your_answer')}"
              ${solved ? `disabled value="${t('correct_value')}"` : ""}
              autocomplete="off"
            />
            <button class="q-btn" id="qbtn-${qi}" ${solved ? "disabled" : ""}>
              ${solved ? "✓" : t('btn_verify')}
            </button>
          </div>
          <div class="q-feedback" id="qfb-${qi}">
            ${solved ? `<span class="correct">${t('correct_feedback')}</span>` : ""}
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
        <div class="q-progress-text">${t('solved_count', {n: solvedCount, m: station.questions.length})}</div>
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
      if (!userAnswer) return;

      let isCorrect = false;
      if (Array.isArray(item.a)) {
        isCorrect = item.a.some(ans => userAnswer === normalize(ans));
      } else {
        isCorrect = userAnswer === normalize(item.a);
      }

      if (isCorrect) {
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
        fb.innerHTML = `<span class="wrong">${t('wrong_feedback')}</span>`;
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
          <div class="q-number">${t('enigma', {n: qi + 1})}</div>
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
            ${solved ? `<span class="correct">${t('correct')}</span>` : ""}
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
          fb.innerHTML = `<span class="correct">${t('correct')}</span>`;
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
          fb.innerHTML = `<span class="wrong">${t('incorrect')}</span>`;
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
          <h2>${t('mem_title')}</h2>
          <p class="station-desc">${t('mem_desc')}</p>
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
                <button id="gg-clear" class="btn-secondary">${t('btn_delete')}</button>
                <button id="gg-exec" class="btn-primary">${t('btn_execute')}</button>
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
      `<span class="status" style="color:var(--neon-blue)">${t('executing')}</span>`;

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
          `<span class="wrong">${t('err_out_of_grid')}</span>`;
        failed = true;
        break;
      }

      if (mg.obstacles.some((o) => o.x === nx && o.y === ny)) {
        playWrongSound();
        feedback.innerHTML =
          `<span class="wrong">${t('err_asteroid')}</span>`;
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
          `<span class="correct">${t('success_mission')}</span>`;
        setTimeout(() => {
          state.miniGameSolved[idx] = true;
          saveState();
          renderStationComplete(idx, station);
        }, 1500);
        return;
      } else {
        playWrongSound();
        feedback.innerHTML =
          `<span class="wrong">${t('err_end_not_reached')}</span>`;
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
             <button id="fb-check" class="btn-primary">${t('btn_check_translation')}</button>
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
          `<span class="correct">${t('success_journal')}</span>`;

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
          `<span class="wrong">${t('err_journal')}</span>`;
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
        <h3>${t('energy_module_active')}</h3>
        <div class="code-display">${station.code}</div>
        <p style="color:var(--text-secondary); margin-bottom:20px; font-size:0.85rem;">
          ${t('note_code')}
        </p>
        <button class="btn-next" id="btn-next-station">
          ${isLast ? t('enter_master_key') : t('next_station')}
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
      <h2>${t('master_title')}</h2>
      <p class="master-desc">
        Ai activat toate cele 5 module de energie!
        Acum introdu parola de sincronizare a nucleului pentru a deschide portalul temporal.
      </p>
      <p class="master-hint">
        ${t('master_hint')}
      </p>
      <div class="master-input-wrap">
        <input type="text" class="master-input" id="master-input" placeholder="_ _ _ _ _" maxlength="10" autocomplete="off" />
        <button class="master-btn" id="master-btn">${t('btn_activate')}</button>
      </div>
      <div class="master-feedback" id="master-feedback"></div>

      <div style="margin-top:40px; color:var(--text-secondary); font-size:0.8rem;">
        <p>${t('your_codes')}</p>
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
        `<span class="wrong">${t('wrong_password')}</span>`;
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
           <h2 style="font-size:3.5rem; color:var(--neon-green); margin-bottom:15px; font-family:'Orbitron', monospace; text-transform:uppercase; text-shadow:0 0 15px #39ff14;">${t('vic_thanks')}</h2>
           <p style="font-size:2rem; color:var(--neon-blue); font-family:'Share Tech Mono', monospace; text-shadow:0 0 10px #00d4ff;">I'll be back...</p>
         </div>
      </div>
      
      <div class="victory-dialogues">
        <div class="dialogue-box">
           <img src="characters/Dr-Chronos.png" alt="Dr. Chronos" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Dr. Chronos <span style="color:var(--text-secondary);">(sărind de bucurie)</span>:</strong>
             <p>${t('vic_d1')}</p>
           </div>
        </div>
        
        <div class="dialogue-box">
           <img src="characters/Artur.png" alt="Căpitanul Artur" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Căpitanul Artur <span style="color:var(--text-secondary);">(Geografie)</span>:</strong>
             <p>${t('vic_d2')}</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Arithma.png" alt="Arithma" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Arithma <span style="color:var(--text-secondary);">(Matematică)</span>:</strong>
             <p>${t('vic_d3')}</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Kinetic.png" alt="Prof. Kinetic" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Profesorul Kinetic <span style="color:var(--text-secondary);">(Fizică)</span>:</strong>
             <p>${t('vic_d4')}</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Ada.png" alt="Ada & Bit" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Ada & Bit <span style="color:var(--text-secondary);">(Informatică)</span>:</strong>
             <p>${t('vic_d5')}</p>
           </div>
        </div>

        <div class="dialogue-box">
           <img src="characters/Ema.png" alt="Miss Ema" class="dialogue-avatar" />
           <div class="dialogue-content">
             <strong>Miss Ema <span style="color:var(--text-secondary);">(Engleză)</span>:</strong>
             <p>${t('vic_d6')}</p>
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
         <h1 class="vic-done">${t('vic_done')}</h1>
      </div>

      <div class="victory-time">
        ⏱ ${t('total_time')} <span>${mins} ${t('min')} ${secs} ${t('sec')}</span>
      </div>
      
      <div style="text-align: center;">
        <button class="btn-restart" id="btn-restart">
           <span>↺</span> ${t('play_again')}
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
