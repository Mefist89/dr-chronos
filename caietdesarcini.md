Acesta este un Caiet de Sarcini detaliat pentru dezvoltarea aplicației web „Misiunea Chronos”. Fiind profesor de informatică, poți folosi acest document ca structură de proiect pentru tine sau chiar ca exercițiu pentru elevii tăi mai avansați.

---

📑 Caiet de Sarcini: Aplicația Web „The Chronos Mission”

1. Conceptul Proiectului
   O aplicație web de tip Escape Room educațional, unde utilizatorii trebuie să rezolve 25 de probe (împărțite în 5 domenii) pentru a debloca „Mașina Timpului” și a-l salva pe Dr. Chronos.
   • Personaj principal: Dr. Chronos (un savant excentric pierdut în timp).
   • Rolul elevilor: Chronos Investigators (Cercetători Temporali).
   • Tehnologii: HTML5, CSS3, JavaScript (ES6).

---

2. Arhitectura Vizuală (UI/UX)
   • Tema: Dark mode / Retro-futurist (Cyberpunk soft).
   • Culori: Fundal negru (#0a0a0a), text Verde Neon (#39ff14) sau Albastru Electric (#00d4ff).
   • Structură pagină:
   o Header: Titlul misiunii și Cronometrul (45:00).
   o Main: Zona centrală unde apar întrebările.
   o Footer: Bara de progres (5 module de energie).

---

3. Logica de Funcționare (JavaScript)
1. Sistem de Secvențiere: Stațiile se deblochează una câte una. Nu poți trece la Matematică până nu ai codul de la Geografie.
1. Validare: Un câmp input verifică în timp real sau la apăsarea unui buton dacă șirul introdus corespunde codului stației.
1. Stocare: Se poate folosi localStorage pentru ca, în caz de refresh accidental, elevii să nu piardă progresul.

---

4. Conținutul Stațiilor (Probele și Răspunsurile)

🌍 Stația 1: Geografie (Cod: EASBM)
Nr. Provocare Răspuns Corect
1 Cel mai înalt munte din lume Everest
2 Cel mai mare fluviu (debit) Amazon
3 Steaua care indică Nordul Steaua Polară
4 Cel mai înalt deal din Moldova Bălănești
5 Planeta numită după zeul războiului Marte
➗ Stația 2: Matematică (Cod: 91211)
Nr. Provocare Răspuns Corect
1 Gradele unui unghi drept 90
2 Suma unghiurilor unui triunghi 180
3 Singurul număr prim par 2
4 Calcul: $(25 \times 4) + (50 : 2)$ 125
5 Numărul de laturi ale unui cub 12
🧪

Stația 3: Fizică (Cod: GSLPD)
Nr. Provocare Răspuns Corect
1 Forța care ne ține pe sol Gravitația
2 Starea apei la 0 grade Celsius Solidă
3 Cine e mai rapid: sunetul sau lumina? Lumina
4 Extremitățile unui magnet Poli
5 Instrumentul de măsură a forței Dinamometru
💻 Stația 4: Informatică (Cod: PZRMC)
Nr. Provocare Răspuns Corect
1 Unitatea centrală (Creierul PC) Procesor
2 Cifra care reprezintă „stins” în binar Zero
3 Memoria care se șterge la restart RAM
4 Ecranul calculatorului Monitor
5 Tasta folosită pentru „Copia” (+Ctrl) C

🇬🇧 Stația 5: Limba Engleză (Cod: BMGWL)
Nr. Provocare Traducere (EN)
1 Traducere: Frate Brother
2 Prima zi a săptămânii de școală Monday
3 Culoarea rezultată din Blue + Yellow Green
4 Verbul „a scrie” Write
5 Regele junglei Lion

---

5. Condiția de Victorie (The Master Key)
   După validarea celor 5 stații, apare un ecran final cu un câmp mare de text:
   • Cerință: „Introdu parola de sincronizare a nucleului Chronos!”
   • Logica: Parola este formată din primele caractere ale codurilor precedente: E9GPB.
   • Final: Mesaj video/text: "Misiune Îndeplinită! Dr. Chronos a fost salvat."

---

6. Elemente Tehnice de Implementat
   • CSS Flexbox/Grid: Pentru alinierea întrebărilor.
   • JS setInterval: Pentru cronometrul de 45 de minute.
   • JS switch/case sau if/else: Pentru verificarea răspunsurilor la fiecare stație.
   • Audio objects: new Audio('success.mp3').play() pentru feedback sonor.

---

Sugestie de implementare: Poți pune întrebările sub formă de carduri. Când elevul scrie răspunsul corect la o întrebare, cardul se întoarce sau se colorează în verde, iar la finalul stației apare butonul de „Generare Cod Modul”.
