const emailsDiv = document.getElementById("emails");
const fill = document.getElementById("fill");
const endScreen = document.getElementById("endScreen");
const endMessage = document.getElementById("endMessage");

const menuScreen = document.getElementById("menuScreen");
const gameScreen = document.getElementById("gameScreen");
const howToPlayScreen = document.getElementById("howToPlayScreen");
const difficultyDisplay = document.getElementById("difficultyDisplay");
const livesDisplay = document.getElementById("livesDisplay");

let inbox = [];
let inboxLimit = 15;
let gameInterval;
let spawnRate;
let running = true;
let darkMode = true;
let lives = 3;
let difficulty = "rookie"; // default
let score = 0;
let timer = 30;
let timerInterval;

const spamSubjects = [
  "You won a free toaster!",
  "Claim your prize NOW",
  "Make $1000/day from home",
  "Grandma wants to connect",
  "Exclusive deal: click fast!"
];
const friendSubjects = [
  "Help! My WiFi is haunted",
  "Are you safe?",
  "Meet me before the system crashes",
  "We found a clue in the spam",
  "Urgent: don’t ignore this one"
];

// menu navigation
function showMenu() {
  hideAll();
  menuScreen.classList.remove("hidden");
  stopGame();
}
function showHowToPlay() {
  hideAll();
  howToPlayScreen.classList.remove("hidden");
}
function hideAll() {
  menuScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  howToPlayScreen.classList.add("hidden");
}

// start game with chosen difficulty
function startGame(mode) {
  hideAll();
  gameScreen.classList.remove("hidden");

  running = true;
  inbox = [];
  emailsDiv.innerHTML = "";
  endScreen.classList.add("hidden");
  fill.style.width = "0%";
  score = 0;
  timer = 30;
  updateScore();
  updateTimer();

  difficulty = mode;
  setDifficulty(mode);
  updateLives();

  difficultyDisplay.textContent =
    "Mode: " +
    (mode === "rookie"
      ? "Rookie"
      : mode === "intermediate"
      ? "Intermediate"
      : "Impossible");

  gameInterval = setInterval(spawnEmail, spawnRate);
  timerInterval = setInterval(countdown, 1000); // start countdown
}

// set difficulty parameters
function setDifficulty(mode) {
  if (mode === "rookie") {
    spawnRate = 2500;
    inboxLimit = 20;
    lives = 5;
  } else if (mode === "intermediate") {
    spawnRate = 1500;
    inboxLimit = 15;
    lives = 3;
  } else if (mode === "impossible") {
    spawnRate = 900;
    inboxLimit = 10;
    lives = 1;
  }
}

// spawn new email
function spawnEmail() {
  if (!running) return;

  const type = Math.random() < 0.7 ? "spam" : "friend";
  const subject = type === "spam"
    ? spamSubjects[Math.floor(Math.random() * spamSubjects.length)]
    : friendSubjects[Math.floor(Math.random() * friendSubjects.length)];

  const email = document.createElement("div");
  email.classList.add("email");
  email.innerHTML = `
    <h3>${type === "spam" ? "SpamBot" : "Friend"}</h3>
    <p>${subject}</p>
    <button onclick="handleEmail(this,'delete','${type}')">Delete</button>
    <button onclick="handleEmail(this,'reply','${type}')">Reply</button>
  `;
  emailsDiv.prepend(email);
  inbox.push(email);

  updateMeter();
  if (inbox.length >= inboxLimit) endGame("📥 Inbox Overloaded!");
}

// handle actions
function handleEmail(btn, action, type) {
  const email = btn.parentElement;
  inbox = inbox.filter(e => e !== email);
  email.remove();

  if (action === "delete" && type === "friend") {
    loseLife("❌ You deleted a vital message!");
  } else if (action === "reply" && type === "spam") {
    loseLife("⚠️ You got scammed!");
  } else {
    // correct actions
    score += 10;
    updateScore();
  }

  updateMeter();
}

// lose life
function loseLife(reason) {
  lives--;
  updateLives();

  if (lives <= 0) {
    endGame(reason + " No lives left!");
  }
}

// update lives display
function updateLives() {
  livesDisplay.textContent = "Lives: " + "❤️".repeat(lives);
}

// update inbox meter
function updateMeter() {
  const percent = (inbox.length / inboxLimit) * 100;
  fill.style.width = percent + "%";
}

// countdown timer
function countdown() {
  if (!running) return;
  timer--;
  updateTimer();
  if (timer <= 0) {
    endGame("⏰ Time’s up!");
  }
}

function updateTimer() {
  document.getElementById("timerDisplay").textContent = "Time: " + timer + "s";
}

function updateScore() {
  document.getElementById("scoreDisplay").textContent = "Score: " + score;
}

// end game
function endGame(msg) {
  running = false;
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  endMessage.textContent = `${msg}\n${difficultyDisplay.textContent}\nFinal Score: ${score}`;
  endScreen.classList.remove("hidden");
}

// stop all timers when leaving game
function stopGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);
}

// restart
function restartGame() {
  startGame(difficulty);
}

// theme toggle
function toggleTheme() {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
  }
}

// show menu on load
showMenu();
