document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("star-start-btn");
  const arena = document.getElementById("star-arena");
  const timeEl = document.getElementById("star-time");
  const scoreEl = document.getElementById("star-score");

  let score = 0;
  let timeLeft = 20;
  let countdown = null;
  let spawner = null;

  function spawnStar() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "star-target";
    btn.textContent = "⭐";
    const maxX = Math.max(10, arena.clientWidth - 52);
    const maxY = Math.max(10, arena.clientHeight - 52);
    btn.style.left = `${Math.random() * maxX}px`;
    btn.style.top = `${Math.random() * maxY}px`;
    btn.addEventListener("click", () => {
      score += 10;
      scoreEl.textContent = score;
      btn.remove();
    });
    arena.innerHTML = "";
    arena.appendChild(btn);
  }

  startBtn.addEventListener("click", () => {
    clearInterval(countdown);
    clearInterval(spawner);
    score = 0;
    timeLeft = 20;
    scoreEl.textContent = score;
    timeEl.textContent = timeLeft;
    startBtn.disabled = true;
    spawnStar();

    spawner = setInterval(spawnStar, 750);
    countdown = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(countdown);
        clearInterval(spawner);
        arena.innerHTML = `<div class="star-end-msg">時間到！你接到了 ${score / 10} 顆星星，共 ${score} 分 ✨</div>`;
        startBtn.disabled = false;
      }
    }, 1000);
  });
});