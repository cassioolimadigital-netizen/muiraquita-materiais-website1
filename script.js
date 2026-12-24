const PHONE = '5591984217563';
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener';
});

// Moeda 3D com a logo (camadas empilhadas dão a espessura)
const coin = document.getElementById('coin');
for (let z = -10; z <= 10; z += 2) {
  const layer = document.createElement('i');
  if (z === 10) layer.className = 'face';
  layer.style.transform = `translateZ(${z}px)`;
  coin.append(layer);
}

// Muro de tijolos que se monta em 3D
const wall = document.getElementById('wall');
[4, 3, 2].forEach((count, row) => {
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'brick';
    b.style.transform = `translate3d(${(i - count / 2) * 80}px, ${-row * 37}px, 0)`;
    b.style.animationDelay = `${row * .45 + i * .12}s`;
    b.innerHTML = ['f', 'k', 't', 'l', 'r'].map(c => `<span class="${c}"></span>`).join('');
    wall.append(b);
  }
});

if (!calm) {
  const scene = document.getElementById('scene');
  addEventListener('pointermove', e => {
    scene.style.setProperty('--ry', `${(e.clientX / innerWidth - .5) * 24}deg`);
    scene.style.setProperty('--rx', `${(.5 - e.clientY / innerHeight) * 14}deg`);
  });
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(12px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); }
    }), { threshold: .1 });
    document.querySelectorAll('section:not(.hero)').forEach(s => { s.classList.add('reveal'); io.observe(s); });
  }
}

const chips = [...document.querySelectorAll('#chips button')];
chips.forEach(c => c.addEventListener('click', () =>
  c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true')));
document.getElementById('enviar').addEventListener('click', () => {
  const items = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent);
  const extra = document.getElementById('detalhes').value.trim();
  let msg = 'Olá! Vim pelo site e quero um orçamento.';
  if (items.length) msg += `\nPreciso de: ${items.join(', ')}.`;
  if (extra) msg += `\nDetalhes: ${extra}`;
  open(wa(msg), '_blank', 'noopener');
});
document.getElementById('ano').textContent = new Date().getFullYear();
