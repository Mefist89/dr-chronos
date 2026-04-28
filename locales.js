const STATIONS_RO = [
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
      { q: 'Cifra care reprezintă „stins" în binar', a: ["zero", "0"] },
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

const STATIONS_EN = [
  {
    id: "geo",
    name: "Geography",
    emoji: "🌍",
    cssClass: "station-geo",
    code: "EASBM",
    video: "video/geo.mp4",
    acceptedGuesses: ["geography"],
    character: {
      name: "Captain Artur",
      image: "characters/Artur.png",
      speech: [
        "Greetings, young cartographers! I am Captain Artur! 👋",
        "Dr. Chronos's time machine is spinning chaotically above Earth, but the navigation system has failed! If we don't input the correct coordinates, we might land in the middle of a vanished ocean or on an active volcano! 🌋",
        "I need you to identify 5 critical points on our map. Decipher my riddles about the planet's records to stabilize the ship.",
        "Each correct answer brings us closer to home. Remember the initials of each location to form the Terrestrial Synchronization Code (EASBM).",
        "Are you ready to explore the world? Let's go!",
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
    description: "Explore the world and demonstrate your geographic knowledge!",
    questions: [
      { q: "The highest mountain in the world", a: "everest" },
      { q: "The largest river (by discharge volume)", a: "amazon" },
      { q: "The star that indicates the North", a: "north star" },
      { q: "The highest hill in Moldova", a: "balanesti" },
      { q: "The planet named after the god of war", a: "mars" },
    ],
  },
  {
    id: "math",
    name: "Mathematics",
    emoji: "➗",
    cssClass: "station-math",
    code: "91211",
    video: "video/math.mp4",
    acceptedGuesses: ["mathematics", "math"],
    character: {
      name: "Arithma",
      image: "characters/Arithma.png",
      speech: [
        "Greetings, number geniuses! I am Arithma, and welcome to the logical heart of the ship! 🔢✨",
        "Captain Artur helped us find the location, but we have a big problem: the portal's frequency is completely unstable! If we don't calculate the exact energy needed, Dr. Chronos might end up in the dinosaur era instead of the present!",
        "To stabilize the portal, you must solve the Time Algorithms. Each correct calculation will generate a fragment of the Frequency Code (SIGMA).",
        "Remember: in mathematics, there are no guesses, only certainties. Focus, use your logic, and let's put the numbers to work!",
        "Are you ready to start the great recalculation?",
      ],
    },
    miniGame: {
      type: "logic",
      title: "Logic Test",
      description:
        "Prove your intelligence! Answer the 3 logic riddles correctly to unlock the energy.",
      questions: [
        {
          q: "If 3 cats catch 3 mice in 3 minutes, how many cats are needed to catch 100 mice in 100 minutes?",
          a: "3",
        },
        {
          q: "A father and his son have a combined age of 36 years. The father is 30 years older. How old is the son?",
          a: "3",
        },
        {
          q: "A snail climbs a 10m wall. By day it climbs 3m, by night it slides down 2m. On what day does it reach the top?",
          a: "8",
        },
      ],
    },
    description:
      "Calculate, analyze, and prove you are a mathematical genius!",
    questions: [
      { q: "The degrees of a right angle", a: "90" },
      { q: "The sum of the angles in a triangle", a: "180" },
      { q: "The only even prime number", a: "2" },
      { q: "Calculation: (25 × 4) + (50 ÷ 2)", a: "125" },
      { q: "The number of edges on a cube", a: "12" },
    ],
  },
  {
    id: "phys",
    name: "Physics",
    emoji: "🍎",
    cssClass: "station-phys",
    code: "GSLPD",
    video: "video/fiz.mp4",
    acceptedGuesses: ["physics"],
    character: {
      name: "Professor Kinetic",
      image: "characters/Kinetic.png",
      speech: [
        "Greetings, masters of forces and energy! I am Professor Kinetic and I need you at the engines! 🏎️💨",
        "Arithma calculated the frequency, but we have another problem: we don't have enough propulsion force! Dr. Chronos's ship is trapped in a temporal void and we need a massive boost of energy to cross the event horizon.",
        "Newton said that every action has an equal and opposite reaction, so your action today will save the ship! You must decipher the laws of motion and balance the forces of nature to activate the Energy Core (WATT).",
        "Pay attention to details: gravity, velocity, and mass are your keys to success. If we make a single wrong calculation, we remain motionless forever!",
        "Are you ready to put time in motion? May the force be with you!",
      ],
    },
    miniGame: {
      type: "logic",
      title: "Great Inventions Test",
      description:
        "Prove your knowledge! Answer the 3 questions about the history of physics correctly:",
      questions: [
        {
          q: "Which scientist formulated the Law of Universal Gravitation, inspired by a falling apple?",
          a: "newton",
        },
        {
          q: "Who is the famous inventor of the first practical incandescent light bulb?",
          a: "edison",
        },
        {
          q: "Which ancient scientist shouted 'Eureka!' when he discovered the principle of buoyancy?",
          a: "archimedes",
        },
      ],
    },
    description: "Open the gates of the universe with the laws of physics!",
    questions: [
      { q: "The force that keeps us on the ground", a: "gravity" },
      { q: "The state of water at 0 degrees Celsius", a: "solid" },
      { q: "Which is faster: sound or light?", a: "light" },
      { q: "The ends of a magnet are called...", a: "poles" },
      { q: "The instrument used to measure force", a: "dynamometer" },
    ],
  },
  {
    id: "info",
    name: "Computer Science",
    emoji: "💻",
    cssClass: "station-info",
    code: "PZRMC",
    video: "video/info.mp4",
    acceptedGuesses: ["computer science", "it", "informatics"],
    character: {
      name: "Ada",
      image: "characters/Ada.png",
      speech: [
        "Impressive! The engines are now at maximum power, but we have a critical system error! ⚠️",
        "I am Ada, the coordinator of the Glassbird network. Although we have energy, navigating through the time stream is blocked. The time machine's operating system was corrupted by a digital virus while Dr. Chronos was passing through the year 2026!",
        "My little assistant, Bit (the robot in the picture 🤖), detected that the database is fragmented. We need your programming logic to rewrite the faulty lines of code. Without this security 'patch', the ship will drift through virtual space!",
        "Solve the algorithmic challenges to unlock the Secure Access Code (HTML).",
        "The keyboard is your weapon! Are you ready to debug time?",
      ],
    },
    miniGame: {
      type: "grid_programming",
      title: "Bit's Rescue Mission",
      description:
        "Program the robot Bit 🤖 to reach the spaceship 🚀 by avoiding the asteroids! Use the buttons to create a sequence of commands and press Execute.",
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
    description: "Hack the system with your IT knowledge!",
    questions: [
      { q: "The central processing unit – the 'brain' of the PC", a: "processor" },
      { q: "The digit representing 'off' in binary", a: ["zero", "0"] },
      { q: "The memory that is erased upon restart", a: "ram" },
      { q: "The computer screen", a: "monitor" },
      { q: "The key used for 'Copy' (+ Ctrl)", a: "c" },
    ],
  },
  {
    id: "eng",
    name: "English Language",
    emoji: "EN",
    cssClass: "station-eng",
    code: "BMGWL",
    video: "video/en.mp4",
    acceptedGuesses: ["english", "english language"],
    character: {
      name: "Miss Ema",
      image: "characters/Ema.png",
      speech: [
        "Congratulations, team! I am Miss Ema and I welcome you to the final frontier before saving the great scientist! ✨",
        "Ada fixed the code, but we have a final barrier: the ship's communication system has switched to 'Universal Language'! Dr. Chronos is trying to send us the landing coordinates, but the message is encrypted in old, jumbled English.",
        "Without a perfect translation, Dr. Chronos will be trapped in an era where no one understands his eccentric jokes! You must decipher the transmitted messages and fill out the logbooks to unlock the Golden Key (TIME).",
        "Prove that you are true citizens of the world and master the art of communication. We are one step away from victory!",
        "Are you ready to bring him home? Let's do this!",
      ],
    },
    miniGame: {
      type: "fill_in_blanks",
      title: "The Decrypted Message",
      description:
        "Help Dr. Chronos translate the message! Look at the emoji above each blank space and type the correct English word.",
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
      { q: "Translation: Frate", a: "brother" },
      { q: "The first day of the school week", a: "monday" },
      { q: "The color made from Blue + Yellow", a: "green" },
      { q: "The verb 'a scrie' in English", a: "write" },
      { q: "The 'king of the jungle' in English", a: "lion" },
    ],
  },
];

const TRANSLATIONS = {
  ro: {
    // Header
    subtitle: "Escape Room Educațional",
    time_remaining: "Timp rămas",
    btn_restart_game: "Restart",

    // Lang select
    choose_language: "Alege limba / Choose Language",
    
    // Intro
    intro_p1: "Salutare, tineri exploratori! Sunt Dr. Chronos! 👋",
    intro_p2: "Oh, nu! În ultima mea călătorie spre anul 3000, am apăsat butonul greșit și acum mașina timpului este blocată într-o buclă infinită! 🌀",
    intro_p3: "Am nevoie de mințile voastre agere pentru a recalibra nucleul de energie. Trebuie să treceți prin <strong>5 departamente critice</strong>: <span class=\"dept dept-geo\">Geografie</span>, <span class=\"dept dept-math\">Matematică</span>, <span class=\"dept dept-phys\">Fizică</span>, <span class=\"dept dept-info\">Informatică</span> și <span class=\"dept dept-eng\">Engleză</span>.",
    intro_p4: "Fiecare misiune îndeplinită vă va oferi un <strong>Cod de Sincronizare</strong>. Aveți doar <span class=\"time-highlight\">45 de minute</span> până când portalul se închide definitiv!",
    intro_p5: "Mă ajutați să mă întorc acasă? 🏠",
    start_mission: "▶ Inițiază Misiunea",

    // Guess screen
    station_guess_title: "Stația {n}: Identifică Departamentul",
    station_guess_desc: "Urmărește videoclipul și ghicește despre ce materie este vorba!",
    guess_label: "Ce materie crezi că este?",
    guess_placeholder: "Scrie numele materiei...",
    btn_verify: "Verifică",
    correct_ident: "✓ Corect! Departamentul a fost identificat!",
    wrong_ident: "✗ Nu este corect. Urmărește din nou videoclipul!",

    // Character intro
    start_challenge: "⚔️ Începe Provocarea!",

    // Questions
    station_title: "Stația {n}: {name}",
    challenge_n_of_m: "Provocarea {n} din {m}",
    your_answer: "Răspunsul tău...",
    correct_value: "✓ Corect",
    correct_feedback: "✓ Răspuns corect!",
    wrong_feedback: "✗ Încearcă din nou!",
    solved_count: "{n} / {m} rezolvate",

    // MiniGames
    enigma: "Enigma {n}",
    correct: "✓ Corect!",
    incorrect: "✗ Incorect!",
    btn_delete: "Șterge",
    btn_execute: "Execută Programul",
    executing: "Se execută...",
    err_out_of_grid: "✗ Eroare: Bit a ieșit din grilă!",
    err_asteroid: "✗ Eroare: Coliziune cu un asteroid!",
    success_mission: "✓ Succes! Misiune îndeplinită.",
    err_end_not_reached: "✗ Sfârșit program: Bit nu a ajuns la navă!",
    btn_check_translation: "Verifică Traducerea",
    success_journal: "✓ Jurnal completat cu succes!",
    err_journal: "✗ Unele cuvinte sunt incorecte sau lipsesc. Încearcă din nou!",

    // Station Code
    energy_module_active: "🔓 Modul de Energie Activat!",
    note_code: "Notează acest cod! Vei avea nevoie de el la final.",
    next_station: "➡ Următoarea Stație",
    enter_master_key: "🔑 Introdu Cheia Supremă",

    // Master
    master_title: "Nucleul Chronos",
    master_desc: "Ai activat toate cele 5 module de energie! Acum introdu parola de sincronizare a nucleului pentru a deschide portalul temporal.",
    master_hint: "Indiciu: Parola este formată din prima literă/cifră a fiecărui cod de stație.",
    btn_activate: "Activează",
    your_codes: "Codurile tale:",
    wrong_password: "✗ Parolă incorectă! Verifică codurile.",

    // Victory
    vic_thanks: "Mulțumesc!",
    vic_d1: "„Wooo-hooo! Suntem în siguranță! Simțiți asta? Timpul nu se mai scurge invers, iar ceasurile mele nu mai merg razna! Ați reușit, dragi elevi! Sunteți incredibili!”",
    vic_d2: "„Ne-ați ancorat exact unde trebuie. Datorită vouă, nava a aterizat pe coordonatele perfecte. Lumea e din nou un loc sigur de explorat!”",
    vic_d3: "„Probabilitatea de succes era de 1 la un milion, dar logica voastră a învins orice obstacol. Calculele sunt acum perfect aliniate! ✨”",
    vic_d4: "„Ce impuls! Ce energie! Ați generat suficientă forță intelectuală cât să alimentăm nava pentru încă o sută de ani de călătorii!”",
    vic_d5: "„Sistemul e curat, virusul a fost șters. Proiectul Glassbird rulează acum la parametri optimi. Good job, hackers! 🤖💻”",
    vic_d6: "„You did it! Dr. Chronos can finally say: 'There's no place like home.' Ați demonstrat că limbajul cunoașterii nu are frontiere.”",
    vic_declare: "„Din acest moment, vă declar oficial <br/> <span class=\"vic-guardians\">Păzitori ai Timpului (Time Guardians)! 🛡️⏳</span>",
    vic_body: "Ați salvat trecutul, ați securizat prezentul și ați deschis porțile către un viitor strălucit. Nu uitați: curiozitatea este cea mai puternică mașină a timpului!",
    vic_done: "MISIUNE ÎNDEPLINITĂ!",
    total_time: "⏱ Timp total quest:",
    play_again: "↺ Joacă din nou",
    min: "min",
    sec: "sec",
    mem_title: "Test de Memorie",
    mem_desc: "Găsește grupurile de câte 3 imagini identice pentru a debloca modulul de energie!"
  },
  en: {
    // Header
    subtitle: "Educational Escape Room",
    time_remaining: "Time Remaining",
    btn_restart_game: "Restart",

    // Lang select
    choose_language: "Alege limba / Choose Language",

    // Intro
    intro_p1: "Greetings, young explorers! I am Dr. Chronos! 👋",
    intro_p2: "Oh, no! On my last journey to the year 3000, I pressed the wrong button and now the time machine is stuck in an infinite loop! 🌀",
    intro_p3: "I need your sharp minds to recalibrate the energy core. You must pass through <strong>5 critical departments</strong>: <span class=\"dept dept-geo\">Geography</span>, <span class=\"dept dept-math\">Mathematics</span>, <span class=\"dept dept-phys\">Physics</span>, <span class=\"dept dept-info\">Computer Science</span>, and <span class=\"dept dept-eng\">English</span>.",
    intro_p4: "Every completed mission will give you a <strong>Synchronization Code</strong>. You only have <span class=\"time-highlight\">45 minutes</span> until the portal closes forever!",
    intro_p5: "Will you help me get back home? 🏠",
    start_mission: "▶ Start Mission",

    // Guess screen
    station_guess_title: "Station {n}: Identify the Department",
    station_guess_desc: "Watch the video and guess what subject this is about!",
    guess_label: "What subject do you think it is?",
    guess_placeholder: "Type the subject name...",
    btn_verify: "Check",
    correct_ident: "✓ Correct! The department has been identified!",
    wrong_ident: "✗ Incorrect. Watch the video again!",

    // Character intro
    start_challenge: "⚔️ Start the Challenge!",

    // Questions
    station_title: "Station {n}: {name}",
    challenge_n_of_m: "Challenge {n} of {m}",
    your_answer: "Your answer...",
    correct_value: "✓ Correct",
    correct_feedback: "✓ Correct answer!",
    wrong_feedback: "✗ Try again!",
    solved_count: "{n} / {m} solved",

    // MiniGames
    enigma: "Riddle {n}",
    correct: "✓ Correct!",
    incorrect: "✗ Incorrect!",
    btn_delete: "Clear",
    btn_execute: "Execute Program",
    executing: "Executing...",
    err_out_of_grid: "✗ Error: Bit went out of bounds!",
    err_asteroid: "✗ Error: Collision with an asteroid!",
    success_mission: "✓ Success! Mission accomplished.",
    err_end_not_reached: "✗ End of program: Bit didn't reach the ship!",
    btn_check_translation: "Check Translation",
    success_journal: "✓ Logbook successfully completed!",
    err_journal: "✗ Some words are incorrect or missing. Try again!",

    // Station Code
    energy_module_active: "🔓 Energy Module Activated!",
    note_code: "Write down this code! You will need it at the end.",
    next_station: "➡ Next Station",
    enter_master_key: "🔑 Enter the Master Key",

    // Master
    master_title: "Chronos Core",
    master_desc: "You have activated all 5 energy modules! Now enter the core synchronization password to open the time portal.",
    master_hint: "Hint: The password is made of the first letter/digit of each station code.",
    btn_activate: "Activate",
    your_codes: "Your codes:",
    wrong_password: "✗ Incorrect password! Check your codes.",

    // Victory
    vic_thanks: "Thank You!",
    vic_d1: "„Wooo-hooo! We are safe! Can you feel that? Time is no longer flowing backwards, and my clocks aren't going crazy! You did it, dear students! You are incredible!”",
    vic_d2: "„You anchored us exactly where we needed to be. Thanks to you, the ship landed on the perfect coordinates. The world is once again a safe place to explore!”",
    vic_d3: "„The probability of success was 1 in a million, but your logic overcame every obstacle. The calculations are now perfectly aligned! ✨”",
    vic_d4: "„What momentum! What energy! You generated enough intellectual force to power the ship for another hundred years of travel!”",
    vic_d5: "„The system is clean, the virus was erased. The Glassbird project is now running at optimal parameters. Good job, hackers! 🤖💻”",
    vic_d6: "„You did it! Dr. Chronos can finally say: 'There's no place like home.' You have shown that the language of knowledge has no borders.”",
    vic_declare: "„From this moment on, I officially declare you <br/> <span class=\"vic-guardians\">Time Guardians! 🛡️⏳</span>",
    vic_body: "You saved the past, secured the present, and opened the gates to a bright future. Remember: curiosity is the most powerful time machine!",
    vic_done: "MISSION ACCOMPLISHED!",
    total_time: "⏱ Total quest time:",
    play_again: "↺ Play again",
    min: "min",
    sec: "sec",
    mem_title: "Memory Test",
    mem_desc: "Find the groups of 3 identical images to unlock the energy module!"
  }
};

function t(key, replacements = {}) {
  const lang = window.gameState?.language || 'ro';
  let str = TRANSLATIONS[lang][key] || key;
  for (const [k, v] of Object.entries(replacements)) {
    str = str.replace(`{${k}}`, v);
  }
  return str;
}
