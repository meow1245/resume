let water = 0;
let harvest = 0;
const plants = [...document.querySelectorAll('.plant')];
const status = document.getElementById('status');

function update() {
  document.getElementById('water').textContent = water;
  document.getElementById('harvest').textContent = harvest;
}

plants.forEach((b, i) => {
  b.dataset.growth = '0';
  b.onclick = () => {
    let n = +b.dataset.growth;
    if (n >= 3) {
      harvest++;
      b.dataset.growth = '0';
      b.textContent = '🌱';
      b.classList.remove('grown');
      status.textContent = '收成成功！繼續種植吧。';
      window.farmSound(800);
    } else {
      n++;
      water++;
      b.dataset.growth = n;
      b.textContent = ['🌱', '🌿', '🌷', '🌻'][n];
      b.classList.toggle('grown', n === 3);
      status.textContent = n === 3 ? '花開了！再點一下就能收成。' : '澆水成功，植物長大了！';
      window.farmSound(350 + n * 110);
    }
    update();
  };
});

document.getElementById('reset').onclick = () => {
  water = harvest = 0;
  plants.forEach((b) => {
    b.dataset.growth = '0';
    b.textContent = '🌱';
    b.classList.remove('grown');
  });
  status.textContent = '點擊幼苗澆水，開花後再點一下收成。';
  update();
};

update();
