const ARTWORKS = [
  {
    id: "cat-cafe",
    title: "🐱 雲朵貓咪下午茶",
    date: "2026・數位插畫",
    desc: "想畫出下雨天躲在窗邊喝熱可可的放鬆感，用低飽和粉紅與奶油黃營造溫暖氛圍。"
  },
  {
    id: "star-room",
    title: "🌙 星星收集者的秘密房間",
    date: "2026・場景設定",
    desc: "這張也是農村大廳與小房間的草稿靈感之一，把喜歡的物件放進同一個角落。"
  },
  {
    id: "berry-bunnies",
    title: "🍓 草莓兔兔貼紙組",
    date: "2025・角色設計",
    desc: "幫自己設計的可愛吉祥物表情包，未來打算做成網頁上的互動小貼紙。"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("art-grid");
  const modal = document.getElementById("art-modal");
  const closeBtn = document.getElementById("art-close");

  grid.innerHTML = ARTWORKS.map(
    (art, idx) => `
      <article class="art-card" data-idx="${idx}">
        <div class="art-thumb">
          <span>🖼️ 畫作預留方格</span>
          <small style="color:var(--muted);margin-top:4px;">點擊查看介紹</small>
        </div>
        <div class="art-title">${art.title}</div>
      </article>
    `
  ).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".art-card");
    if (!card) return;
    const art = ARTWORKS[Number(card.dataset.idx)];
    document.getElementById("art-modal-preview").textContent = `${art.title}（可替換為畫作圖片）`;
    document.getElementById("art-modal-title").textContent = art.title;
    document.getElementById("art-modal-meta").textContent = art.date;
    document.getElementById("art-modal-desc").textContent = art.desc;
    modal.classList.add("open");
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
});