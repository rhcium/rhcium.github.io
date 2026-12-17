(()=>{
 const card=document.querySelector('.glass-pad');
 card.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const r=card.getBoundingClientRect();
  card.style.setProperty('--gx',e.clientX-r.left+'px');
  card.style.setProperty('--gy',e.clientY-r.top+'px');
 });
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const heading=document.querySelector('#contact h2'),original=heading.textContent;
 heading.setAttribute('aria-label',original);
 let n=0;
 heading.replaceChildren();
 for(const word of original.split(' ')){
  const group=document.createElement('span');group.className='word';group.setAttribute('aria-hidden','true');
  for(const c of word){
   const span=document.createElement('span');span.className='letter';span.textContent=c;
   span.style.setProperty('--n',n++);group.append(span);
  }
  heading.append(group,' ');
 }
 if(!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    entry.target.classList.add('reveal-now');observer.unobserve(entry.target);
  }
 }),{rootMargin:'0px 0px -5% 0px'});
 document.querySelectorAll('#experience .split>div:first-child,.intro,.hero-figure,.facts .wrap>div,.block>h2,.project figure,.desk,.studio,.entries article,.book-grid li,#contact .actions').forEach(x=>observer.observe(x));
})();
