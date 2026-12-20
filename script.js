const bgVideoWrap = document.getElementById("bgVideoWrap");
const bgVideo = document.getElementById("bgVideo");
const bgSparkles = document.getElementById("bgSparkles");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

// Paste your Formspree endpoint URL below so Ava's reply saves & emails you:
// Example: "https://formspree.io/f/abcdwxyz"
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
const SAVED_REPLY_KEY = "ava_purple_saved_reply_v1";

const tamagotchiShell = document.getElementById("tamagotchiShell");
const bootScreen = document.getElementById("bootScreen");
const startPowerBtn = document.getElementById("startPowerBtn");

const themeToggle = document.getElementById("themeToggle");
const soundToggle = document.getElementById("soundToggle");
const musicBadge = document.getElementById("musicBadge");

const pixelPetBtn = document.getElementById("pixelPetBtn");
const petBoba = document.getElementById("petBoba");
const petStage = document.getElementById("petStage");
const speechBubble = document.getElementById("speechBubble");
const hudStatus = document.getElementById("hudStatus");

const meterFill = document.getElementById("meterFill");
const meterPercent = document.getElementById("meterPercent");
const meterTrack = document.getElementById("meterTrack");

const openLetterBtn = document.getElementById("openLetterBtn");
const gachaBtn = document.getElementById("gachaBtn");
const bobaBtn = document.getElementById("bobaBtn");
const cheerBtn = document.getElementById("cheerBtn");
const acceptThanksBtn = document.getElementById("acceptThanksBtn");
const openReplyBtn = document.getElementById("openReplyBtn");

const gachaModal = document.getElementById("gachaModal");
const closeGachaBtn = document.getElementById("closeGachaBtn");
const gachaCapsule = document.getElementById("gachaCapsule");
const gachaRarity = document.getElementById("gachaRarity");
const gachaFortune = document.getElementById("gachaFortune");
const pullAgainBtn = document.getElementById("pullAgainBtn");

const letterModal = document.getElementById("letterModal");
const letterBody = document.getElementById("letterBody");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const modalAcceptBtn = document.getElementById("modalAcceptBtn");
const letterReplyBtn = document.getElementById("letterReplyBtn");
const typedLines = Array.from(document.querySelectorAll(".typed-line"));

const replyModal = document.getElementById("replyModal");
const closeReplyBtn = document.getElementById("closeReplyBtn");
const replyForm = document.getElementById("replyForm");
const replyName = document.getElementById("replyName");
const replyMessage = document.getElementById("replyMessage");
const replyStatus = document.getElementById("replyStatus");
const sendReplyBtn = document.getElementById("sendReplyBtn");
const savedReplyBox = document.getElementById("savedReplyBox");
const savedReplyText = document.getElementById("savedReplyText");
const writeAnotherBtn = document.getElementById("writeAnotherBtn");

const secretEggBtn = document.getElementById("secretEggBtn");
const secretModal = document.getElementById("secretModal");
const closeSecretBtn = document.getElementById("closeSecretBtn");
const secretKeepBtn = document.getElementById("secretKeepBtn");

let soundEnabled = true;
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;
let musicStep = 0;

let gratitude = 25;
let lineIndex = 0;
let excitedTimer = null;
let typingTimer = null;
let letterRevealedOnce = false;
let gachaCount = 0;
let lastGachaIndex = -1;

const gachaDrops = [
  { tag: "★ RARE DROP", text: "Top-tier chat partner detected!" },
  { tag: "★ DUO INVITE", text: "tara laro ml HAHA 🎮💜" },
  { tag: "★ 100% VERIFIED", text: "Pure good vibes — zero boring convos found." },
  { tag: "★ PURPLE FORTUNE", text: "Your replies always make the day brighter ✨" },
  { tag: "★ CHAT BADGE", text: "Elite yapping & good company unlocked!" },
  { tag: "★ BOBA BLESSING", text: "Sending free virtual taro boba luck your way 🧋" },
  { tag: "★ MINI WARNING", text: "Talking to Ava may cause accidental smiling :)" },
  { tag: "★ POCKET VERDICT", text: "Officially one of the coolest people to talk to." },
  { tag: "★ WIN STREAK", text: "Guaranteed good mood + mythic vibes every convo ★" },
  { tag: "★ BONUS DROP", text: "Deserve mo lahat ng magagandang bagay today ✨" },
  { tag: "★ COZY CARD", text: "Certified favorite notification of the day 💌" },
  { tag: "★ VERSE DROP", text: "\"I thank my God every time I remember you.\" — Philippians 1:3 ✨" },
  { tag: "★ BLESSING VERSE", text: "\"The Lord bless you and keep you.\" — Numbers 6:24 💜" },
  { tag: "★ LUCKY CHARM", text: "Hope our fun chats never run out ★" }
];

const buddyLines = [
  "A special delivery for Ava!",
  "Chatting with you = top tier!",
  "Thanks for always being fun to talk to ★",
  "Purple buddy approves this friendship!",
  "Try Galaxy mode (☾) or feed me Taro Boba!"
];

// --- Retro Audio + Built-in Cozy 8-Bit Music-Box Loop ---
function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playNotes(frequencies, duration = 0.08, type = "square", volume = 0.035) {
  if (!soundEnabled) return;
  try {
    const ac = ensureAudio();
    if (!ac) return;

    const now = ac.currentTime;
    frequencies.forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + idx * duration);

      gain.gain.setValueAtTime(volume, now + idx * duration);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (idx + 1) * duration);

      osc.connect(gain);
      gain.connect(ac.destination);

      osc.start(now + idx * duration);
      osc.stop(now + (idx + 1) * duration);
    });
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

// Gentle dreamy music-box melody (Cmaj7 -> Am7 -> Fmaj7 -> G6)
const lofiMelody = [
  523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 659.25,
  440.0,  523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 523.25,
  349.23, 440.0,  523.25, 659.25, 523.25, 440.0,  392.0,  440.0,
  392.0,  493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33
];

function playMusicBoxStep() {
  if (!soundEnabled || !musicPlaying) return;
  try {
    const ac = ensureAudio();
    if (!ac) return;

    const now = ac.currentTime;
    const freq = lofiMelody[musicStep % lofiMelody.length];
    musicStep += 1;

    // Soft bell/music-box tone
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.58);

    // Subtle warm bass note on bar starts
    if ((musicStep - 1) % 8 === 0) {
      const bass = ac.createOscillator();
      const bassGain = ac.createGain();
      bass.type = "sine";
      bass.frequency.setValueAtTime(freq / 4, now);
      bassGain.gain.setValueAtTime(0.022, now);
      bassGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.2);
      bass.connect(bassGain);
      bassGain.connect(ac.destination);
      bass.start(now);
      bass.stop(now + 1.25);
    }
  } catch {
    // Ignore audio errors
  }
}

function startMusicBox() {
  if (!soundEnabled || musicPlaying) return;
  ensureAudio();
  musicPlaying = true;
  soundToggle.classList.add("playing");
  musicBadge.textContent = "♪ lofi";
  musicBadge.hidden = false;
  playMusicBoxStep();
  musicTimer = setInterval(playMusicBoxStep, 390);
}

function stopMusicBox() {
  musicPlaying = false;
  soundToggle.classList.remove("playing");
  musicBadge.hidden = true;
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

function startBackgroundMusic() {
  if (!soundEnabled) return;

  if (bgVideo) {
    stopMusicBox();
    try {
      bgVideo.muted = false;
      bgVideo.volume = 0.45;
      const playPromise = bgVideo.play();
      musicPlaying = true;
      soundToggle.classList.add("playing");
      musicBadge.textContent = "♪ seasons";
      musicBadge.hidden = false;
      bgVideoWrap.classList.add("active");

      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          bgVideoWrap.classList.remove("active");
          musicPlaying = false;
          startMusicBox();
        });
      }
      return;
    } catch {
      bgVideoWrap.classList.remove("active");
    }
  }

  startMusicBox();
}

function stopBackgroundMusic() {
  stopMusicBox();
  bgVideoWrap.classList.remove("active");
  if (bgVideo) {
    try {
      bgVideo.pause();
      bgVideo.muted = true;
    } catch {
      // Ignore media errors
    }
  }
}

soundToggle.addEventListener("click", () => {
  if (!soundEnabled) {
    soundEnabled = true;
    soundToggle.classList.remove("muted");
    soundToggle.title = "Sound & Music: ON";
    startBackgroundMusic();
  } else if (!musicPlaying) {
    startBackgroundMusic();
  } else {
    soundEnabled = false;
    stopBackgroundMusic();
    soundToggle.classList.add("muted");
    soundToggle.title = "Sound & Music: OFF";
  }
});

// --- Boot-Up Power On Screen ---
startPowerBtn.addEventListener("click", () => {
  // Unlocks Web Audio & YouTube playback immediately on iOS/iPad Safari!
  ensureAudio();
  playNotes([523.25, 659.25, 783.99, 1046.5], 0.07, "triangle", 0.05);
  startBackgroundMusic();

  bootScreen.classList.add("hidden-boot");
  tamagotchiShell.classList.remove("is-sleeping");
  launchPurpleConfetti(42);
  bouncePet(true);

  setTimeout(() => {
    bootScreen.hidden = true;
  }, 360);
});

// --- Lavender Day <-> Galaxy Night Toggle ---
themeToggle.addEventListener("click", () => {
  const isNight = document.body.classList.toggle("night-mode");
  themeToggle.textContent = isNight ? "☀" : "☾";
  themeToggle.title = isNight ? "Theme: Galaxy Night" : "Theme: Lavender Day";
  playNotes(isNight ? [440, 554.37, 659.25] : [523.25, 659.25, 783.99], 0.06, "triangle");
  launchPurpleConfetti(22);
  if (gratitude < 100) {
    speechBubble.textContent = isNight
      ? "Galaxy purple mode unlocked! ✨"
      : "Back to pastel lavender day!";
  }
});

// --- Background Floating Pixel Stars + Interactive Tap Sparkle Trail ---
function createBackgroundStars() {
  const symbols = ["✦", "★", "·", "✧"];
  const count = 24;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "bg-star";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${Math.random() * 96 + 2}%`;
    el.style.top = `${Math.random() * 94 + 2}%`;
    el.style.animationDelay = `${(Math.random() * 4.5).toFixed(2)}s`;
    el.style.animationDuration = `${(4 + Math.random() * 3).toFixed(2)}s`;
    bgSparkles.appendChild(el);
  }
}

document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button") || e.target.closest(".pixel-modal")) return;
  const sp = document.createElement("span");
  sp.className = "tap-sparkle";
  sp.textContent = Math.random() > 0.5 ? "✦" : "★";
  sp.style.left = `${e.clientX}px`;
  sp.style.top = `${e.clientY}px`;
  document.body.appendChild(sp);
  setTimeout(() => sp.remove(), 750);
});

// --- Gratitude Meter & Buddy Mood Helpers ---
function setGratitude(value) {
  gratitude = Math.max(0, Math.min(100, value));
  meterFill.style.width = `${gratitude}%`;
  meterPercent.textContent = `${gratitude}%`;
  meterTrack.setAttribute("aria-valuenow", String(gratitude));

  if (gratitude >= 100) {
    hudStatus.textContent = "100% ★";
    speechBubble.textContent = "Thank-you delivered! You're the best, Ava!";
  }
}

function spawnFloatingSymbol(text) {
  const pop = document.createElement("span");
  pop.className = "floating-pop";
  pop.textContent = text;
  const offsetX = Math.round((Math.random() - 0.5) * 90);
  pop.style.left = `calc(50% + ${offsetX}px)`;
  pop.style.top = "48%";
  petStage.appendChild(pop);
  setTimeout(() => pop.remove(), 900);
}

function bouncePet(makeExcited = false) {
  pixelPetBtn.classList.remove("happy");
  void pixelPetBtn.offsetWidth;
  pixelPetBtn.classList.add("happy");

  if (makeExcited) {
    pixelPetBtn.classList.add("excited");
    clearTimeout(excitedTimer);
    excitedTimer = setTimeout(() => {
      pixelPetBtn.classList.remove("excited");
    }, 1500);
  }
}

// --- Pixel Confetti Engine (Pastel Purple Stars & Squares) ---
let confettiPieces = [];
let confettiFrame = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchPurpleConfetti(amount = 65) {
  const colors = ["#9D4EDD", "#C77DFF", "#E0AAFF", "#7B2CBF", "#F3C4FB", "#FFFFFF"];
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * 0.45,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 9 - 3,
      size: Math.floor(Math.random() * 6) + 5,
      color: colors[i % colors.length],
      alpha: 1,
      gravity: 0.24
    });
  }
  if (!confettiFrame) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter((p) => p.alpha > 0.03 && p.y < confettiCanvas.height + 20);

  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= 0.011;

    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;

  if (confettiPieces.length > 0) {
    confettiFrame = requestAnimationFrame(animateConfetti);
  } else {
    confettiFrame = null;
  }
}

// --- Typewriter Letter Animation ---
function finishTypingImmediately() {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
  typedLines.forEach((p) => {
    p.textContent = p.dataset.full || "";
  });
  letterRevealedOnce = true;
}

function startTypingLetter() {
  if (letterRevealedOnce) {
    finishTypingImmediately();
    return;
  }
  typedLines.forEach((p) => {
    p.textContent = "";
  });

  let lineIdx = 0;
  let charIdx = 0;

  function step() {
    if (lineIdx >= typedLines.length) {
      letterRevealedOnce = true;
      typingTimer = null;
      return;
    }
    const target = typedLines[lineIdx];
    const full = target.dataset.full || "";
    charIdx += 3; // Crisp smooth speed
    target.textContent = full.slice(0, charIdx);

    if (charIdx >= full.length) {
      lineIdx += 1;
      charIdx = 0;
      typingTimer = setTimeout(step, 120);
    } else {
      typingTimer = setTimeout(step, 20);
    }
  }

  step();
}

letterBody.addEventListener("click", (e) => {
  if (!e.target.closest("button") && typingTimer) {
    finishTypingImmediately();
  }
});

// --- Purple Compliment Gacha ---
function pullGachaCapsule() {
  let nextIdx = Math.floor(Math.random() * gachaDrops.length);
  if (nextIdx === lastGachaIndex && gachaDrops.length > 1) {
    nextIdx = (nextIdx + 1) % gachaDrops.length;
  }
  lastGachaIndex = nextIdx;
  gachaCount += 1;

  const drop = gachaDrops[nextIdx];
  gachaCapsule.classList.remove("shake");
  void gachaCapsule.offsetWidth;
  gachaCapsule.classList.add("shake");

  gachaRarity.textContent = `${drop.tag} • #${String(gachaCount).padStart(2, "0")}`;
  gachaFortune.textContent = drop.text;

  bouncePet(true);
  if (gratitude < 100) {
    setGratitude(gratitude + 8);
  }
  playNotes([587.33, 783.99, 1046.5], 0.06, "triangle");
}

gachaBtn.addEventListener("click", () => {
  openModal(gachaModal);
  pullGachaCapsule();
});

pullAgainBtn.addEventListener("click", () => {
  pullGachaCapsule();
  launchPurpleConfetti(18);
});

closeGachaBtn.addEventListener("click", () => {
  closeModal(gachaModal);
});

// --- Interactive Controls ---
pixelPetBtn.addEventListener("click", () => {
  bouncePet(true);
  lineIndex = (lineIndex + 1) % buddyLines.length;
  if (gratitude < 100) {
    speechBubble.textContent = buddyLines[lineIndex];
    setGratitude(gratitude + 8);
  }
  spawnFloatingSymbol(Math.random() > 0.4 ? "★" : "💜");
  playNotes([587.33, 783.99], 0.06);
});

bobaBtn.addEventListener("click", () => {
  bouncePet(true);
  petBoba.classList.add("show");
  spawnFloatingSymbol("🧋");
  spawnFloatingSymbol("★");
  if (gratitude < 100) {
    setGratitude(gratitude + 14);
    speechBubble.textContent = "Yum!! Taro boba tastes like pure good vibes!";
  } else {
    speechBubble.textContent = "Sipping purple taro boba with Ava!";
  }
  playNotes([523.25, 659.25, 880], 0.06, "triangle");
});

cheerBtn.addEventListener("click", () => {
  bouncePet(true);
  spawnFloatingSymbol("✧");
  spawnFloatingSymbol("★");
  launchPurpleConfetti(32);
  if (gratitude < 100) {
    setGratitude(gratitude + 15);
    speechBubble.textContent = "Sending extra purple sparkles!";
  }
  playNotes([523.25, 659.25, 783.99], 0.06);
});

function acceptThanks() {
  setGratitude(100);
  bouncePet(true);
  launchPurpleConfetti(90);
  spawnFloatingSymbol("💜");
  spawnFloatingSymbol("★");
  playNotes([523.25, 659.25, 783.99, 1046.5], 0.08);
}

acceptThanksBtn.addEventListener("click", acceptThanks);

// --- Modal Controls ---
function openModal(modal) {
  modal.hidden = false;
}

function closeModal(modal) {
  modal.hidden = true;
}

openLetterBtn.addEventListener("click", () => {
  playNotes([440, 554.37, 659.25], 0.06);
  openModal(letterModal);
  startTypingLetter();
  if (soundEnabled && !musicPlaying) {
    startBackgroundMusic();
  }
});

closeLetterBtn.addEventListener("click", () => {
  playNotes([523.25, 392], 0.05);
  closeModal(letterModal);
});

modalAcceptBtn.addEventListener("click", () => {
  closeModal(letterModal);
  acceptThanks();
});

// --- Reply Modal (Formspree + Local Save) ---
function showSavedReply(message) {
  savedReplyText.textContent = `"${message}"`;
  replyForm.hidden = true;
  savedReplyBox.hidden = false;
}

function showReplyForm() {
  savedReplyBox.hidden = true;
  replyForm.hidden = false;
  replyStatus.hidden = true;
  replyStatus.classList.remove("error");
}

function openReplyModal() {
  try {
    localStorage.removeItem(SAVED_REPLY_KEY);
  } catch {
    // Ignore storage errors
  }
  replyName.value = "";
  replyMessage.value = "";
  showReplyForm();
  playNotes([523.25, 659.25], 0.06, "triangle");
  openModal(replyModal);
}

openReplyBtn.addEventListener("click", openReplyModal);

letterReplyBtn.addEventListener("click", () => {
  closeModal(letterModal);
  openReplyModal();
});

closeReplyBtn.addEventListener("click", () => {
  closeModal(replyModal);
});

writeAnotherBtn.addEventListener("click", () => {
  replyName.value = "";
  replyMessage.value = "";
  showReplyForm();
});

replyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const messageText = replyMessage.value.trim();
  const senderName = replyName.value.trim() || "Ava";
  if (!messageText) return;

  const hasFormspree = !FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID");
  const isLocalFile = window.location.protocol === "file:";

  sendReplyBtn.disabled = true;
  sendReplyBtn.textContent = "SENDING...";
  replyStatus.hidden = true;
  replyStatus.classList.remove("error");

  try {
    if (hasFormspree) {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: senderName,
          message: messageText
        })
      });
      if (!res.ok) throw new Error("SEND_FAILED");
    } else if (!isLocalFile) {
      // Netlify Forms submission (works automatically when deployed on Netlify)
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "ava-reply",
          name: senderName,
          message: messageText
        }).toString()
      });
      if (!res.ok) throw new Error("SEND_FAILED");
    } else {
      throw new Error("LOCAL_PREVIEW");
    }

    showSavedReply(messageText);
    bouncePet(true);
    launchPurpleConfetti(70);
    setGratitude(100);
    speechBubble.textContent = "Reply sent & saved! 💜";
    playNotes([523.25, 659.25, 783.99, 1046.5], 0.07, "triangle");
  } catch (err) {
    if (err && err.message === "LOCAL_PREVIEW") {
      showSavedReply(messageText);
      bouncePet(true);
      launchPurpleConfetti(45);
      speechBubble.textContent = "Preview mode: deploy on Netlify to save replies!";
    } else {
      replyStatus.textContent = "Couldn't send right now — check connection and try again!";
      replyStatus.classList.add("error");
      replyStatus.hidden = false;
    }
  } finally {
    sendReplyBtn.disabled = false;
    sendReplyBtn.textContent = "💌 SEND & SAVE REPLY";
  }
});

// Tiny Secret Easter Egg Modal
secretEggBtn.addEventListener("click", () => {
  playNotes([659.25, 783.99, 987.77, 1174.66], 0.07, "triangle", 0.05);
  openModal(secretModal);
});

secretKeepBtn.addEventListener("click", () => {
  secretKeepBtn.textContent = "💜 SECRET LOCKED SAFE!";
  launchPurpleConfetti(35);
  playNotes([659.25, 880, 1046.5], 0.07, "triangle");
  setTimeout(() => {
    closeModal(secretModal);
  }, 650);
});

closeSecretBtn.addEventListener("click", () => {
  closeModal(secretModal);
});

// Close modals when clicking backdrop or pressing Escape
[letterModal, gachaModal, replyModal, secretModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(letterModal);
    closeModal(gachaModal);
    closeModal(replyModal);
    closeModal(secretModal);
  }
});

// Initialize background stars
createBackgroundStars();
