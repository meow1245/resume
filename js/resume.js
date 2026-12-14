const TIMELINE_ITEMS = [
  {
    period: "2021・讀書",
    category: "📚 讀書",
    title: "大學／系所探索期",
    place: "設計與數位媒體相關課程",
    desc: "開始系統性學習版面設計、色彩搭配與程式基礎，做了許多課堂小作業。"
  },
  {
    period: "2022・打工",
    category: "☕ 打工",
    title: "咖啡廳／門市打工",
    place: "日常服務與現場應變",
    desc: "學會快速理解客人需求、在忙碌時段保持微笑與溝通協調。"
  },
  {
    period: "2024・實習／上班",
    category: "💼 上班",
    title: "前端／視覺專案參與",
    place: "工作室／團隊合作",
    desc: "把設計稿變成互動網頁或視覺素材，與夥伴一起完成完整專案。"
  },
  {
    period: "現在・持續成長",
    category: "✨ 進行中",
    title: "打造個人作品宇宙",
    place: "個人網站、小遊戲與插畫",
    desc: "持續累積作品、優化互動體驗，準備迎接下一段有趣挑戰！"
  }
];

// 每個技能對應自己獨立的 HTML 分頁
const SKILL_NODES = [
  {
    id: "web-ui",
    name: "🎨 可愛網頁與互動介面",
    level: "Lv.4 熟練",
    featuredWork: "草莓甜點店互動訂購頁",
    href: "skill-web-ui.html"
  },
  {
    id: "illustration",
    name: "✏️ 角色與場景插畫",
    level: "Lv.4 熟練",
    featuredWork: "農村大廳角色與背景物件設定集",
    href: "skill-illustration.html"
  }
];

const CERTIFICATES = [
  {
    id: "toeic",
    name: "多益英語測驗 TOEIC",
    score: "820 分",
    note: "可閱讀英文技術文件與設計靈感文章。"
  },
  {
    id: "web-cert",
    name: "網頁設計丙級／相關認證",
    score: "91 分（通過）",
    note: "熟悉 HTML、CSS 語法規範與基礎切版。"
  },
  {
    id: "jlpt",
    name: "日文檢定 N3",
    score: "132 / 180 分",
    note: "喜歡看日文 ACG 與插畫教學，能進行基礎閱讀。"
  }
];

function initTimeline() {
  const slider = document.getElementById("timeline-slider");
  const rangeLabel = document.getElementById("timeline-range-label");
  const track = document.getElementById("timeline-track");
  const detail = document.getElementById("timeline-detail");

  track.innerHTML = TIMELINE_ITEMS.map(
    (item, idx) => `
      <div class="timeline-node ${idx === 0 ? "active" : ""}" data-idx="${idx}">
        <span class="node-type">${item.category}</span>
        <div><strong>${item.period}</strong></div>
        <div style="font-size:0.88rem;color:var(--muted)">${item.title}</div>
      </div>
    `
  ).join("");

  function updateTimeline(index) {
    const idx = Number(index);
    const item = TIMELINE_ITEMS[idx];
    slider.value = idx;
    rangeLabel.textContent = item.period;

    document.querySelectorAll(".timeline-node").forEach((node, i) => {
      node.classList.toggle("active", i === idx);
    });

    detail.innerHTML = `
      <div style="font-weight:800;font-size:1.05rem;margin-bottom:4px;">
        ${item.category}｜${item.title}（${item.place}）
      </div>
      <p>${item.desc}</p>
    `;
  }

  slider.addEventListener("input", (e) => updateTimeline(e.target.value));
  track.addEventListener("click", (e) => {
    const node = e.target.closest(".timeline-node");
    if (node) updateTimeline(node.dataset.idx);
  });

  updateTimeline(0);
}

function initSkillTree() {
  const grid = document.getElementById("skill-tree-grid");
  grid.innerHTML = SKILL_NODES.map(
    (skill) => `
      <a class="skill-node" href="${skill.href}">
        <span class="node-type">${skill.level}</span>
        <strong>${skill.name}</strong>
        <span style="font-size:0.88rem;color:var(--muted)">相關作品：${skill.featuredWork}</span>
        <span class="skill-go">進入該技能專屬作品分頁 →</span>
      </a>
    `
  ).join("");
}

function initCertificates() {
  const grid = document.getElementById("cert-grid");
  const scoreBox = document.getElementById("cert-score-box");

  grid.innerHTML = CERTIFICATES.map(
    (cert, i) => `
      <div class="cert-card" tabindex="0" data-cert-idx="${i}">
        <strong>🏅 ${cert.name}</strong>
        <div style="font-size:0.82rem;color:var(--muted);margin-top:4px;">Hover 或點擊看成績</div>
      </div>
    `
  ).join("");

  function showCert(idx) {
    const cert = CERTIFICATES[idx];
    if (!cert) return;
    document.querySelectorAll(".cert-card").forEach((c, i) => {
      c.classList.toggle("selected", i === idx);
    });
    scoreBox.textContent = `📌 ${cert.name}｜成績：${cert.score} — ${cert.note}`;
  }

  grid.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".cert-card");
    if (card) showCert(Number(card.dataset.certIdx));
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".cert-card");
    if (card) showCert(Number(card.dataset.certIdx));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTimeline();
  initSkillTree();
  initCertificates();
});