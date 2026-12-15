let cards = [];
let open = [];
let moves = 0;
let found = 0;
let locked = false;
let delay;

const symbols = ['🐮', '🐷', '🐔', '🌻', '🍎', '🚜'];
const board = document.getElementById('board');

function reset() {
  clearTimeout(delay);
  cards = [...symbols, ...symbols].map((s) => ({ s, done: false }));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  open = [];
  moves = found = 0;
  locked = false;
  document.getElementById('moves').textContent = 0;
  document.getElementById('status').textContent = '找出 6 組相同圖案！';
  draw();
}

function draw() {
  board.replaceChildren();
  cards.forEach((c, i) => {
    const b = document.createElement('button');
    const visible = c.done || open.includes(i);
    b.className = 'tile' + (visible ? ' open' : '');
    b.textContent = visible ? c.s : '❔';
    b.disabled = locked || visible;
    b.setAttribute('aria-label', visible ? c.s : '未翻開卡片');
    b.onclick = () => flip(i);
    board.append(b);
  });
}

function flip(i) {
  if (locked || cards[i].done || open.includes(i)) return;
  open.push(i);
  window.farmSound(430);
  if (open.length === 2) {
    moves++;
    document.getElementById('moves').textContent = moves;
    const [a, b] = open;
    if (cards[a].s === cards[b].s) {
      cards[a].done = cards[b].done = true;
      found++;
      open = [];
      if (found === 6) {
        document.getElementById('status').textContent = `全部完成！用了 ${moves} 步。`;
      }
    } else {
      locked = true;
      delay = setTimeout(() => {
        open = [];
        locked = false;
        draw();
      }, 800);
    }
  }
  draw();
}

document.getElementById('reset').onclick = reset;
reset();
