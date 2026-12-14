function getSoundVolume() {
  const saved = JSON.parse(localStorage.getItem("cute_lobby_bgm_state_v1") || "{}");
  return typeof saved.volume === "number" ? saved.volume : 0.35;
}

function playTreeRustleSound() {
  const vol = getSoundVolume();
  if (vol <= 0) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const bufferSize = ctx.sampleRate * 0.22;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1400;

  const gain = ctx.createGain();
  gain.gain.value = Math.max(0.01, vol * 0.25);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();
}

function playWindmillSpinSound() {
  const vol = getSoundVolume();
  if (vol <= 0) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.18);
  osc.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + 0.38);

  gain.gain.setValueAtTime(Math.max(0.01, vol * 0.16), ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.42);
}

function spawnFallingLeaves(sceneEl, treeEl) {
  const leafEmojis = ["🍃", "🌿", "🍂"];
  const sceneRect = sceneEl.getBoundingClientRect();
  const treeRect = treeEl.getBoundingClientRect();
  const baseLeft = treeRect.left - sceneRect.left + treeRect.width / 2;
  const baseTop = treeRect.top - sceneRect.top + 16;

  for (let i = 0; i < 5; i++) {
    const leaf = document.createElement("span");
    leaf.className = "falling-leaf";
    leaf.textContent = leafEmojis[i % leafEmojis.length];
    leaf.style.left = `${baseLeft + (i - 2) * 16}px`;
    leaf.style.top = `${baseTop + (i % 2) * 8}px`;
    leaf.style.animationDelay = `${i * 0.08}s`;
    sceneEl.appendChild(leaf);

    setTimeout(() => leaf.remove(), 1600);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const scene = document.getElementById("farm-scene");
  const treeBtn = document.getElementById("tree-prop");
  const treeBox = treeBtn ? treeBtn.querySelector(".tree-box") : null;
  const millBtn = document.getElementById("windmill-prop");
  const millBlades = document.getElementById("windmill-blades");

  let millTimer = null;

  if (treeBtn && treeBox && scene) {
    treeBtn.addEventListener("click", () => {
      treeBox.classList.remove("shaking");
      void treeBox.offsetWidth;
      treeBox.classList.add("shaking");
      spawnFallingLeaves(scene, treeBox);
      playTreeRustleSound();
    });
  }

  if (millBtn && millBlades) {
    millBtn.addEventListener("click", () => {
      millBlades.classList.add("spinning");
      playWindmillSpinSound();
      clearTimeout(millTimer);
      millTimer = setTimeout(() => {
        millBlades.classList.remove("spinning");
      }, 2400);
    });
  }
});