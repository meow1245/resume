(() => {
  const links = [
    ['index.html', '🏡 大廳'],
    ['resume.html', '📜 履歷'],
    ['art.html', '🎨 繪圖'],
    ['games.html', '🎮 遊戲'],
  ];
  const current = location.pathname.split('/').pop() || 'index.html';

  document.getElementById('header').innerHTML = `
    <header>
      <div class="bar">
        <a href="index.html" class="brand">🌾 小麥農場</a>
        <nav class="nav">
          ${links
            .map(([u, n]) => `<a class="${u === current ? 'on' : ''}" href="${u}">${n}</a>`)
            .join('')}
        </nav>
        <div class="audio">
          <button id="bgm">♫ 播放</button>
          <label>曲目
            <select id="song">
              <option value="0">晨光田野</option>
              <option value="1">星夜散步</option>
            </select>
          </label>
          <label>音量
            <input id="vol" aria-label="音量" type="range" min="0" max="100" />
          </label>
        </div>
      </div>
    </header>
  `;

  let ctx;
  let timer;
  let step = 0;
  let playing = false;

  const vol = document.getElementById('vol');
  const song = document.getElementById('song');
  const bgm = document.getElementById('bgm');

  try {
    vol.value = localStorage.getItem('farm-volume') || '25';
    song.value = localStorage.getItem('farm-song') || '0';
  } catch {
    vol.value = 25;
  }

  const tunes = [
    [262, 330, 392, 330, 294, 349, 440, 392],
    [220, 262, 330, 392, 330, 262, 247, 196],
  ];

  function tone(f = 400, d = 0.2) {
    try {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();

      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;

      o.type = 'sine';
      o.frequency.value = f;

      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.00011, Number(vol.value) * 0.0007), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);

      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + d + 0.02);
    } catch {}
  }

  window.farmSound = tone;

  function stop() {
    clearInterval(timer);
    playing = false;
    bgm.textContent = '♫ 播放';
  }

  bgm.onclick = () => {
    if (playing) {
      stop();
      return;
    }
    playing = true;
    bgm.textContent = '❚❚ 暫停';
    tone(tunes[+song.value][step++ % 8]);
    timer = setInterval(() => tone(tunes[+song.value][step++ % 8]), 390);
  };

  song.onchange = () => {
    step = 0;
    try {
      localStorage.setItem('farm-song', song.value);
    } catch {}
  };

  vol.oninput = () => {
    try {
      localStorage.setItem('farm-volume', vol.value);
    } catch {}
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
})();
