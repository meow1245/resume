document.querySelectorAll('.actor').forEach((b) => {
  b.addEventListener('click', () => {
    const kind = b.dataset.kind;
    const anim = {
      tree: 'shake',
      mill: 'spin',
      dog: 'hop',
      fish: 'swim',
      duck: 'hop',
      flower: 'spin',
    }[kind];

    b.classList.remove('shake', 'spin', 'hop', 'swim');
    void b.offsetWidth;
    b.classList.add(anim);

    window.farmSound({
      tree: 330,
      mill: 520,
      dog: 260,
      fish: 680,
      duck: 450,
      flower: 760,
    }[kind]);

    if (kind === 'dog') {
      setTimeout(() => window.farmSound(230), 140);
    }

    if (kind === 'fish') {
      b.style.transform = 'translateX(0)';
      setTimeout(() => {
        b.style.left = `${15 + Math.random() * 65}%`;
        b.style.top = `${46 + Math.random() * 9}%`;
      }, 1100);
    }

    if (kind === 'tree') {
      for (let i = 0; i < 6; i++) {
        const leaf = document.createElement('span');
        leaf.className = 'leaf';
        leaf.textContent = '🍃';
        leaf.style.left = `${b.offsetLeft + Math.random() * 70}px`;
        leaf.style.top = `${b.offsetTop + Math.random() * 40}px`;
        b.parentElement.append(leaf);
        setTimeout(() => leaf.remove(), 1150);
      }
    }

    if (['dog', 'duck', 'flower'].includes(kind)) {
      const pop = document.createElement('span');
      pop.className = 'bubble';
      pop.textContent = {
        dog: '汪！汪！ 🐾',
        duck: '嘎嘎！',
        flower: '開花啦！',
      }[kind];
      pop.style.left = `${b.offsetLeft}px`;
      pop.style.top = `${b.offsetTop - 30}px`;
      b.parentElement.append(pop);
      setTimeout(() => pop.remove(), 900);
    }
  });
});
