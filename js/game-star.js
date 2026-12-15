let score = 0;
let seconds = 20;
let timer;
let spawn;
let active = false;

const field = document.getElementById('field');
const start = document.getElementById('start');
const status = document.getElementById('status');

function update() {
  document.getElementById('score').textContent = score;
  document.getElementById('seconds').textContent = seconds;
}

function star() {
  field.replaceChildren();
  if (!active) return;

  const b = document.createElement('button');
  b.className = 'target';
  b.textContent = '⭐';
  b.setAttribute('aria-label', '接星星');
  b.style.left = `${Math.random() * Math.max(0, field.clientWidth - 70)}px`;
  b.style.top = `${Math.random() * Math.max(0, field.clientHeight - 70)}px`;
  b.onclick = () => {
    score++;
    window.farmSound(760);
    update();
    star();
  };

  field.append(b);
}

start.onclick = () => {
  clearInterval(timer);
  clearInterval(spawn);
  score = 0;
  seconds = 20;
  active = true;
  start.disabled = true;
  status.textContent = '快接住星星！';
  update();
  star();

  spawn = setInterval(star, 950);
  timer = setInterval(() => {
    seconds--;
    update();
    if (seconds <= 0) {
      active = false;
      clearInterval(timer);
      clearInterval(spawn);
      field.replaceChildren();
      start.disabled = false;
      status.textContent = `完成！獲得 ${score} 分。`;
    }
  }, 1000);
};

update();
