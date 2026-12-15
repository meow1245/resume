const symbols = ['🌽', '🍓', '🥕', '🍎', '🌻', '🐮'];
let seq = [];
let index = 0;
let round = 0;
let locked = true;

const msg = document.getElementById('status');
const display = document.getElementById('sequence');
const buttons = [...document.querySelectorAll('.choice')];

function next() {
  round++;
  index = 0;
  seq.push(Math.floor(Math.random() * symbols.length));
  locked = true;
  document.getElementById('round').textContent = round;
  msg.textContent = '記住圖案順序…';
  display.textContent = seq.map((i) => symbols[i]).join(' ');

  setTimeout(() => {
    display.textContent = '❔';
    locked = false;
    msg.textContent = '依序點擊下方圖案！';
  }, Math.max(1600, seq.length * 850));
}

document.getElementById('start').onclick = () => {
  seq = [];
  round = 0;
  next();
};

buttons.forEach((b, i) => {
  b.onclick = () => {
    if (locked) return;
    window.farmSound(400 + i * 65);

    if (seq[index] !== i) {
      locked = true;
      msg.textContent = `答錯了！你通過 ${round - 1} 關，按開始重新挑戰。`;
      display.textContent = '💫';
      return;
    }

    index++;
    if (index === seq.length) {
      locked = true;
      msg.textContent = '答對！準備下一關…';
      display.textContent = '🎉';
      setTimeout(next, 950);
    }
  };
});
