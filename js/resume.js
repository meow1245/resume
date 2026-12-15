const entries = [
  ['🎓 求學階段', '【學校／科系／期間】', '請填入在校經歷、專題、社團與學習成果。'],
  ['☕ 打工階段', '【單位／職稱／期間】', '請填入打工內容、服務經驗與具體收穫。'],
  ['💼 工作階段', '【公司／職稱／期間】', '請填入專案職責、成果與使用工具。'],
];

const slider = document.getElementById('time-range');
const nodes = [...document.querySelectorAll('.node')];
const detail = document.getElementById('detail');

function show(i) {
  i = Math.max(0, Math.min(2, +i || 0));
  slider.value = i;
  nodes.forEach((b, j) => {
    b.classList.toggle('active', i === j);
    b.setAttribute('aria-pressed', i === j);
  });
  detail.innerHTML = `
    <h3>${entries[i][0]}</h3>
    <strong>${entries[i][1]}</strong>
    <p>${entries[i][2]}</p>
  `;
}

slider.oninput = () => show(slider.value);
nodes.forEach((b, i) => (b.onclick = () => show(i)));

show(0);
