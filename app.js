// ===== SUPABASE =====
const SUPABASE_URL = "https://jisleyrtpojsfjtlbplp.supabase.co";
const SUPABASE_KEY = "sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG";

// ===== VI BYGGER RIKTIGA LANDMÄRKEN NEDAN =====
const landmarks = [
  { city: "Paris", accepts: ["paris"], image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800" },
  { city: "New York", accepts: ["new york", "newyork", "ny"], image: "https://images.unsplash.com/photo-1546436836-07a91091f160?w=800" },
  { city: "London", accepts: ["london"], image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800" },
  { city: "Sydney", accepts: ["sydney", "sidney"], image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800" },
  { city: "Rio de Janeiro", accepts: ["rio", "rio de janeiro"], image: "https://i.content4travel.com/seeplaces/temp/9ecc4378-3201-4070-89e8-de66534c9d9c.jpg" },
  { city: "Pisa", accepts: ["pisa"], image: "https://cdn.mos.cms.futurecdn.net/QF5qpbogF6JCsuogypL3Fd-1200-80.jpg.webp"},
  { city: "Kairo", accepts: ["kairo", "cairo"], image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800" },
  { city: "Moskva", accepts: ["moskva", "moscow"], image: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=800" },
  { city: "Tokyo", accepts: ["tokyo"], image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800" },
  { city: "Dubai", accepts: ["dubai"], image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800" },
  { city: "Barcelona", accepts: ["barcelona"], image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800" },
  { city: "Istanbul", accepts: ["istanbul", "konstantinopel"], image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800" },
  { city: "Machu Picchu", accepts: ["machu picchu", "machupicchu", "machu", "machu pichu"], image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800" },
  { city: "Washington D.C.", accepts: ["washington", "washington dc", "washington d.c."], image: "https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800" },
  { city: "Rom", accepts: ["rom", "rome", "roma"], image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800" },
  { city: "Amsterdam", accepts: ["amsterdam"], image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800" },
  { city: "Kapstaden", accepts: ["kapstaden", "cape town", "capetown"], image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800" },
  { city: "New Delhi", accepts: ["new delhi", "delhi", "newdelhi", "new dehli", "new deli"], image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800" },
  { city: "Peking", accepts: ["peking", "beijing"], image: "https://images.unsplash.com/photo-1758589482654-ae99b60d3d56?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { city: "Bangkok", accepts: ["bangkok"], image: "https://www.swedishnomad.com/wp-content/images/2016/05/Bangkok-reseguide.jpg" },
  { city: "Venedig", accepts: ["venedig", "venice"], image: "https://img.hostelworldblog.com/blog/wp-content/uploads/2024/01/dreamstime_s_39798077-1.jpg" },
  { city: "San Francisco", accepts: ["san francisco", "sanfrancisco", "sf", "san fransisco"], image: "https://www.queenanne.com/resourcefiles/things-to-do/golden-gate-bridge-at-san-francisco-california.jpg" },
  { city: "Toronto", accepts: ["toronto"], image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/8a/4e/36/toronto-downtown-harbor.jpg?w=1400&h=-1&s=1" },
  { city: "Stockholm", accepts: ["stockholm"], image: "https://www.svtstatic.se/image-news/992/wide/0.5/0.5/e-1827738-1392734178000" },
  { city: "Berlin", accepts: ["berlin"], image: "https://redsightseeing.azureedge.net/media/3/f/3/7/f/d/3f37fd9a27c0c3e797e398bc2d45ad5f8311b814.jpg" },
  { city: "Gnesta", accepts: ["gnesta"], image: "https://www.gnesta.se/images/18.2b701363158c76d165918e9f/1531141166668/Gnesta%20fr%C3%A5n%20vattnet.jpg" },
  { city: "Chicago", accepts: ["chicago", "chickago", "chikago"], image: "https://cdn.choosechicago.com/uploads/2019/08/AA_Fall_MILPARK_01-900x612.jpg" },
  { city: "Los Angeles", accepts: ["los angeles", "losangeles", "la"], image: "https://www.albomadventures.com/wp-content/uploads/2022/06/USA-CA-Hollywood-Blvd-Depositphotos_175495606_S-3.jpg" },
  { city: "Köpenhamn", accepts: ["köpenhamn", "copenhagen"], image: "https://afar.brightspotcdn.com/dims4/default/6f5c086/2147483647/strip/true/crop/983x675+8+0/resize/1320x906!/format/webp/quality/90/?url=https%3A%2F%2Fk3-prod-afar-media.s3.us-west-2.amazonaws.com%2Fbrightspot%2F63%2F6f%2F917cf702427868875494361e949a%2Foriginal-c11deed7be6db2dd7fff9f9d9e01283d.jpg" },
];

// ===== SPELSTATUS =====
let questions = [];
let currentIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 25;

// ===== HÄMTA ELEMENT =====
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const saveBtn = document.getElementById("save-btn");
const cityInput = document.getElementById("city-input");
const playerNameInput = document.getElementById("player-name");
const landmarkImage = document.getElementById("landmark-image");
const feedbackEl = document.getElementById("feedback");
const finalScoreEl = document.getElementById("final-score");
const questionNumberEl = document.getElementById("question-number");
const timerText = document.getElementById("timer-text");
const timerBar = document.getElementById("timer-bar");

// ===== STARTA SPELET =====
function startGame() {
  score = 0;
  currentIndex = 0;
  questions = shuffle([...landmarks]);
  playerNameInput.value = "";

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  loadQuestion();
  loadHighscores();
}

// ===== BLANDA ARRAY =====
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ===== LADDA FRÅGA =====
function loadQuestion() {
  if (currentIndex >= 20) {
    endGame();
    return;
  }

  const landmark = questions[currentIndex];
  questionNumberEl.textContent = currentIndex + 1;
  landmarkImage.src = landmark.image;
  cityInput.value = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  cityInput.disabled = false;
  guessBtn.disabled = false;
  cityInput.focus();

  startTimer();
}

// ===== TIMER =====
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 25;
  timerText.textContent = timeLeft;
  timerBar.style.width = "100%";
  timerBar.style.backgroundColor = "#538d4e";

  timerInterval = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;
    timerBar.style.width = `${(timeLeft / 25) * 100}%`;

    if (timeLeft <= 10) {
      timerBar.style.backgroundColor = "#e53935";
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

// ===== TIMEOUT =====
function handleTimeout() {
  const landmark = questions[currentIndex];
  cityInput.disabled = true;
  guessBtn.disabled = true;
  feedbackEl.textContent = `Tiden är ute! Rätt svar: ${landmark.city}`;
  feedbackEl.className = "wrong";

  setTimeout(() => {
    currentIndex++;
    loadQuestion();
  }, 2000);
}

// ===== KONTROLLERA SVAR =====
function checkGuess() {
  const guess = cityInput.value.trim().toLowerCase();
  if (!guess) return;

  const landmark = questions[currentIndex];
  const isCorrect = landmark.accepts.includes(guess);

  clearInterval(timerInterval);
  cityInput.disabled = true;
  guessBtn.disabled = true;

  if (isCorrect) {
    score++;
    feedbackEl.textContent = `✅ Rätt! Det är ${landmark.city}!`;
    feedbackEl.className = "correct";
  } else {
    feedbackEl.textContent = `❌ Fel! Rätt svar: ${landmark.city}`;
    feedbackEl.className = "wrong";
  }

  setTimeout(() => {
    currentIndex++;
    loadQuestion();
  }, 2000);
}

// ===== AVSLUTA SPELET =====
function endGame() {
  clearInterval(timerInterval);
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  finalScoreEl.textContent = `Du fick ${score} av 20 rätt!`;
}

// ===== SUPABASE: SPARA =====
async function saveScore(name, points) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/highscores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    },
    body: JSON.stringify({ name: name, score: points })
  });
  return response.ok;
}

// ===== SUPABASE: HÄMTA =====
async function loadHighscores() {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/highscores?select=name,score&order=score.desc&limit=10`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    }
  });
  const data = await response.json();
  renderHighscores(data);
}

// ===== RENDERA HIGHSCORE =====
function renderHighscores(scores) {
  const list = document.getElementById("highscore-list");
  list.innerHTML = "";
  scores.forEach(score => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${score.name}</span>
      <span class="score-points">${score.score} poäng</span>
    `;
    list.appendChild(li);
  });
}

// ===== EVENT LISTENERS =====
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

guessBtn.addEventListener("click", checkGuess);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});

saveBtn.addEventListener("click", async () => {
  const name = playerNameInput.value.trim();
  if (!name) return;

  const ok = await saveScore(name, score);
  if (ok) {
    saveBtn.disabled = true;
    saveBtn.textContent = "Sparat!";
    await loadHighscores();
  }
});

landmarkImage.addEventListener("error", () => {
  landmarkImage.alt = "Kunde inte ladda bild";
  landmarkImage.style.background = "#1a1a1b";
});

// ===== LADDA HIGHSCORE VID START =====
loadHighscores();