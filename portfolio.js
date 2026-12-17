(()=>{
const $=s=>document.querySelector(s);
const menu=$('.menu'),nav=$('nav'),hero=$('.hero');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))setMenu(false)});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',event=>{if(!document.querySelector('header').contains(event.target))setMenu(false)});
const links=[...nav.querySelectorAll('a')];
function highlight(){
  const end=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;
  const current=end?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<140).pop();
  links.forEach(a=>{
    if(a===current&&!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location');
    else if(a!==current&&a.hasAttribute('aria-current'))a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
hero.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=hero.getBoundingClientRect();
  hero.style.setProperty('--x',e.clientX-box.left+'px');
  hero.style.setProperty('--y',e.clientY-box.top+'px');
  hero.classList.add('lit');
});
hero.onpointerleave=()=>hero.classList.remove('lit');
const copy=$('#copyEmail'),label=$('#copyEmail span');let timer;
copy.onclick=async()=>{
  try{
    await navigator.clipboard.writeText('mdrhc07@gmail.com');
    label.textContent='Copied';
  }catch{
    const range=document.createRange();range.selectNodeContents($('#contact .direct-mail'));
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    label.textContent='Email selected';
  }
  clearTimeout(timer);timer=setTimeout(()=>label.textContent='Copy email',2500);
};

const filters=document.querySelectorAll('#hobby .shelf-filters button');
for(const button of filters)button.onclick=()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  let count=0;
  for(const card of document.querySelectorAll('.book-grid li')){
    card.hidden=button.dataset.filter!=='all'&&button.dataset.filter!==card.dataset.genre;
    if(!card.hidden)count++;
  }
  $('#shelf-count').textContent=count+(count===1?' book':' books');
};

})();
