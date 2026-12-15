let score = 0;
let time = 20;
let active = false;
let timer;
let spawn;

const field = document.getElementById('field');
const status = document.getElementById('status');
const start = document.getElementById('start');

function update() {
  document.getElementById('score').textContent = score;
  document.getElementById('seconds').textContent = time;
}

function mole() {
  field.replaceChildren();
  if (!active) return;

  const b = document.createElement('button');
  b.className = 'target';
  b.textContent = '🐹';
  b.setAttribute('aria-label', '點擊地鼠');
  b.style.left = `${Math.random() * Math.max(0, field.clientWidth - 70)}px`;
  b.style.top = `${Math.random() * Math.max(0, field.clientHeight - 70)}px`;
  b.onclick = () => {
    score++;
    window.farmSound(500);
    update();
    mole();
  };

  field.append(b);
}

start.onclick = () => {
  clearInterval(timer);
  clearInterval(spawn);
  score = 0;
  time = 20;
  active = true;
  start.disabled = true;
  status.textContent = '地鼠出現了！';
  update();
  mole();

  spawn = setInterval(mole, 850);
  timer = setInterval(() => {
    time--;
    update();
    if (time <= 0) {
      active = false;
      clearInterval(timer);
      clearInterval(spawn);
      field.replaceChildren();
      start.disabled = false;
      status.textContent = `挑戰完成！抓到 ${score} 隻地鼠。`;
    }
  }, 1000);
};

update();
