const BGM_TRACKS = [
  {
    id: "cloud-waltz",
    label: "🎵 雲朵散步（內建旋律）",
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46],
    tempoMs: 420
  },
  {
    id: "berry-lullaby",
    label: "🍓 草莓午睡（內建旋律）",
    notes: [440.0, 523.25, 659.25, 523.25, 392.0, 493.88, 587.33, 493.88],
    tempoMs: 520
  }
];

const BGM_STATE_KEY = "cute_lobby_bgm_state_v1";

function loadBgmState() {
  try {
    const saved = JSON.parse(localStorage.getItem(BGM_STATE_KEY) || "{}");
    return {
      isPlaying: Boolean(saved.isPlaying),
      trackId: saved.trackId || BGM_TRACKS[0].id,
      volume: typeof saved.volume === "number" ? saved.volume : 0.35
    };
  } catch {
    return { isPlaying: false, trackId: BGM_TRACKS[0].id, volume: 0.35 };
  }
}

function saveBgmState(state) {
  localStorage.setItem(BGM_STATE_KEY, JSON.stringify(state));
}

function renderTopBar() {
  const currentPage = document.body.dataset.page || "lobby";
  const navItems = [
    { key: "lobby", label: "🌾 農村大廳", href: "index.html" },
    { key: "resume", label: "📜 履歷", href: "resume.html" },
    { key: "art", label: "🎨 繪圖", href: "art.html" },
    { key: "games", label: "🕹️ 遊戲", href: "games.html" }
  ];

  const bar = document.createElement("header");
  bar.className = "top-bar";
  bar.innerHTML = `
    <nav class="nav-links" aria-label="主要導覽">
      ${navItems
        .map(
          (item) =>
            `<a class="nav-btn ${item.key === currentPage ? "active" : ""}" href="${item.href}">${item.label}</a>`
        )
        .join("")}
    </nav>
    <div class="bgm-controls" aria-label="背景音樂控制">
      <button id="bgm-toggle-btn" class="bgm-toggle" type="button">▶ 播放 BGM</button>
      <select id="bgm-track-select" class="bgm-select" aria-label="選擇背景音樂">
        ${BGM_TRACKS.map((t) => `<option value="${t.id}">${t.label}</option>`).join("")}
      </select>
      <label class="volume-wrap" title="調整音量">
        <span>🔊</span>
        <input id="bgm-volume-slider" type="range" min="0" max="1" step="0.05" />
      </label>
    </div>
  `;

  document.body.prepend(bar);
}

function initBgmPlayer() {
  let state = loadBgmState();
  let audioCtx = null;
  let timerId = null;
  let step = 0;

  const toggleBtn = document.getElementById("bgm-toggle-btn");
  const trackSelect = document.getElementById("bgm-track-select");
  const volumeSlider = document.getElementById("bgm-volume-slider");

  trackSelect.value = state.trackId;
  volumeSlider.value = state.volume;

  function playTone(freq) {
    if (!audioCtx || state.volume <= 0) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;

    const now = audioCtx.currentTime;
    const peak = Math.max(0.001, state.volume * 0.14);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  function startLoop() {
    stopLoop();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx && AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const track = BGM_TRACKS.find((t) => t.id === state.trackId) || BGM_TRACKS[0];
    step = 0;
    timerId = setInterval(() => {
      playTone(track.notes[step % track.notes.length]);
      step++;
    }, track.tempoMs);
  }

  function stopLoop() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function syncUi() {
    toggleBtn.textContent = state.isPlaying ? "⏸ 暫停 BGM" : "▶ 播放 BGM";
    toggleBtn.classList.toggle("playing", state.isPlaying);
    saveBgmState(state);
  }

  toggleBtn.addEventListener("click", () => {
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying) {
      startLoop();
    } else {
      stopLoop();
    }
    syncUi();
  });

  trackSelect.addEventListener("change", (e) => {
    state.trackId = e.target.value;
    if (state.isPlaying) startLoop();
    syncUi();
  });

  volumeSlider.addEventListener("input", (e) => {
    state.volume = parseFloat(e.target.value);
    syncUi();
  });

  syncUi();
}

document.addEventListener("DOMContentLoaded", () => {
  renderTopBar();
  initBgmPlayer();
});