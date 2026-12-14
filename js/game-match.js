document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("match-grid");
  const movesEl = document.getElementById("match-moves");
  const pairsEl = document.getElementById("match-pairs");
  const winEl = document.getElementById("match-win-msg");
  const restartBtn = document.getElementById("match-restart-btn");

  const symbols = ["🍓", "🐱", "🌻", "🍯", "🍃", "⭐"];
  let deck = [];
  let flippedIndices = [];
  let matchedCount = 0;
  let moves = 0;
  let lockBoard = false;

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function setupGame() {
    deck = shuffle([...symbols, ...symbols]);
    flippedIndices = [];
    matchedCount = 0;
    moves = 0;
    lockBoard = false;
    movesEl.textContent = "0";
    pairsEl.textContent = `0 / ${symbols.length}`;
    winEl.textContent = "";

    grid.innerHTML = deck
      .map(
        (sym, idx) => `
          <button type="button" class="match-card" data-idx="${idx}" data-sym="${sym}">？</button>
        `
      )
      .join("");
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".match-card");
    if (!card || lockBoard) return;
    const idx = Number(card.dataset.idx);
    if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

    card.classList.add("flipped");
    card.textContent = card.dataset.sym;
    flippedIndices.push(idx);

    if (flippedIndices.length === 2) {
      moves++;
      movesEl.textContent = String(moves);
      const [firstIdx, secondIdx] = flippedIndices;
      const firstCard = grid.querySelector(`[data-idx="${firstIdx}"]`);
      const secondCard = grid.querySelector(`[data-idx="${secondIdx}"]`);

      if (deck[firstIdx] === deck[secondIdx]) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedCount++;
        pairsEl.textContent = `${matchedCount} / ${symbols.length}`;
        flippedIndices = [];

        if (matchedCount === symbols.length) {
          winEl.textContent = `🎉 全部配對成功！總共花了 ${moves} 步～`;
        }
      } else {
        lockBoard = true;
        setTimeout(() => {
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");
          firstCard.textContent = "？";
          secondCard.textContent = "？";
          flippedIndices = [];
          lockBoard = false;
        }, 700);
      }
    }
  });

  restartBtn.addEventListener("click", setupGame);
  setupGame();
});