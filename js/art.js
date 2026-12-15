const arts = [
  ['春日小屋', '2025 春', '柔和的田野色彩與安靜的午後。', '🏡'],
  ['田野朋友', '2025 夏', '以小動物日常為靈感的角色練習。', '🐰'],
  ['星光夜晚', '2025 秋', '夜晚星光與回家的溫暖。', '🌙'],
  ['豐收時節', '2026 冬', '農村四季與收穫的想像。', '🌾'],
];

const gallery = document.getElementById('gallery');
const dlg = document.getElementById('art-dialog');

arts.forEach((a) => {
  const b = document.createElement('button');
  b.className = 'art-item';
  b.innerHTML = `
    <div class="placeholder">${a[3]}</div>
    <h3>${a[0]}</h3>
    <p>點擊查看介紹</p>
  `;
  b.onclick = () => {
    document.getElementById('art-info').innerHTML = `
      <h2>${a[0]}</h2>
      <p>創作時間：${a[1]}</p>
      <p>${a[2]}</p>
      <p>【替換成真實畫作與資料】</p>
    `;
    dlg.showModal();
  };
  gallery.append(b);
});

document.getElementById('close-art').onclick = () => dlg.close();
