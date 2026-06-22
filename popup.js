let time = 25 * 60;
let interval;

let sessions = 0;
let streak = 0;
let score = 0;

const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status");
const statsEl = document.getElementById("stats");
const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");

// ---------------- TIMER ----------------

function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;
  timerEl.textContent = `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateStats() {
  statsEl.textContent = `Sessions: ${sessions} | Streak: ${streak} | Score: ${score}`;
}

// ---------------- STORAGE ----------------

chrome.storage.local.get(["sessions","streak","score"], (d) => {
  sessions = d.sessions || 0;
  streak = d.streak || 0;
  score = d.score || 0;
  updateStats();
});

function save() {
  chrome.storage.local.set({ sessions, streak, score });
}

// ---------------- START ----------------

document.getElementById("start").onclick = () => {
  chrome.storage.local.set({ focusMode: true });

  statusEl.textContent = "ON 🟢";

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      score++;
      updateTimer();
      updateStats();
    } else {
      sessions++;
      streak++;
      score += 50;

      save();

      alert("Session Complete 🎉");

      time = 25 * 60;
    }
  }, 1000);
};

// ---------------- STOP ----------------

document.getElementById("stop").onclick = () => {
  chrome.storage.local.set({ focusMode: false });

  clearInterval(interval);

  time = 25 * 60;
  updateTimer();

  statusEl.textContent = "OFF 🔴";

  save();
};

// ---------------- SIMPLE AI (WORKING) ----------------

function ai(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("lazy")) return "Get up. Start 5 min now 🔥";
  if (msg.includes("focus")) return "Remove distractions. Do 25 min work 🧘";
  if (msg.includes("tired")) return "Push gently. Discipline matters 💪";

  return "Break task into small steps and start 🚀";
}

// ---------------- CHAT (FIXED) ----------------

document.getElementById("sendBtn").onclick = () => {
  const msg = input.value;
  if (!msg) return;

  chatBox.innerHTML += `<div>🧑 You: ${msg}</div>`;

  const reply = ai(msg);

  chatBox.innerHTML += `<div>🤖 Coach: ${reply}</div>`;

  input.value = "";
};

// ---------------- UPGRADE BUTTON SAFE ----------------

const upgradeBtn = document.getElementById("upgrade");

if (upgradeBtn) {
  upgradeBtn.onclick = () => {
    chrome.tabs.create({
      url: "https://your-payment-link.com"
    });
  };
}