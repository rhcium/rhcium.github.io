(() => {
  'use strict';
  const find = q => document.querySelector(q);
  const modal = find('#badges'), grid = modal.querySelector('.badge-list');
  const detail = modal.querySelector('.badge-focus');
  const [back, prev, next] = detail.querySelectorAll('button');
  const items = [...grid.children];
  let current = 0;
  function enlarge(n) {
    current = (n + items.length) % items.length;
    const card = items[current], image = detail.querySelector('img');
    image.src = card.firstElementChild.src;
    image.alt = card.firstElementChild.alt;
    detail.querySelector('figcaption').textContent = image.alt + ' · ' + card.dataset.meta;
    grid.hidden = true;
    if (detail.hidden) {
      detail.hidden = false;
      back.focus({preventScroll:true});
    }
    modal.scrollTop = 0;
  }
  items.forEach((item, i) => item.onclick = () => enlarge(i));
  next.onclick = () => enlarge(current + 1);
  prev.onclick = () => enlarge(current - 1);
  back.onclick = () => {
    detail.hidden = true;
    grid.hidden = false;
    items[current].focus();
  };
  find('#open-badges').onclick = () => {
    grid.hidden = false;
    detail.hidden = true;
    modal.showModal();
    modal.scrollTop = 0;
  };
  modal.addEventListener('keydown', e => {
    if (detail.hidden) return;
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  });
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = find('.desk-pick');
  function align() {
    const b = pad.querySelector('[aria-pressed="true"]');
    if (!b) return;
    for (const [key, value] of Object.entries({x:b.offsetLeft, y:b.offsetTop, w:b.offsetWidth, h:b.offsetHeight})) {
      pad.style.setProperty('--pill-' + key, value + 'px');
    }
    pad.classList.add('has-pill');
  }
  align();
  new MutationObserver(align).observe(pad, {attributes:true, subtree:true, attributeFilter:['aria-pressed']});
  if ('ResizeObserver' in window) new ResizeObserver(align).observe(pad);
  window.addEventListener('resize', align);
  document.fonts?.ready.then(align);
  for (const panel of [pad, find('#gallery')]) {
    const light = e => {
      if (reduce.matches) return;
      const r = panel.getBoundingClientRect();
      panel.style.setProperty('--shine-x', (e.clientX - r.left) + 'px');
      panel.style.setProperty('--shine-y', (e.clientY - r.top) + 'px');
    };
    panel.addEventListener('pointermove', light, {passive:true});
    panel.addEventListener('pointerdown', light, {passive:true});
  }
  const title = find('#tools-title'), name = title.querySelector('.desk-name');
  title.setAttribute('aria-label',name.textContent);
  name.setAttribute('aria-hidden','true');
  const parts = [...name.textContent].map(c => {
    const s = document.createElement('span');
    s.textContent = c;
    return s;
  });
  name.replaceChildren(...parts);
  const watch = [title, ...document.querySelectorAll('.visit-name, #outlier')];
  const played = new WeakMap();
  function move(el) {
    if (reduce.matches || !el.animate) return;
    const last = played.get(el);
    if (last && performance.now() - last < 800) return;
    played.set(el, performance.now());
    const letters = el === title;
    (letters ? parts : [el]).forEach((node,i) => {
      node.animate([
        {transform:'translateY(0)'},
        {transform:letters?'translateY(-.13em) rotate(-3deg)':'translateY(-.14em)',color:'#ffdb99',offset:.38},
        {transform:'translateY(.025em)',offset:.78},
        {transform:'translateY(0)'}
      ], {duration:650,delay:i*48,easing:'ease-in-out'});
    });
  }
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) move(entry.target);
  },{threshold:.7});
  for (const el of watch) {
    if (observer) observer.observe(el);
    el.addEventListener('pointerenter', () => move(el));
    el.addEventListener('pointerdown', () => move(el));
    el.addEventListener('focus', () => move(el));
  }
})();
