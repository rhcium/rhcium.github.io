(()=>{
const figure=document.querySelector('.hero-figure'),pad=figure.querySelector('.glass-pad'),motion=matchMedia('(prefers-reduced-motion:no-preference)');
const pageHandle = pad.querySelector('.page-handle');
const hint = figure.querySelector('.deck-hint');
const photoTools = figure.querySelector('.photo-tools');
const mainPhoto=pad.querySelector('.hero-portrait');
let dragging=false;
mainPhoto.addEventListener('dragstart',()=>{dragging=true});
mainPhoto.addEventListener('dragend',()=>setTimeout(()=>{dragging=false},150));
mainPhoto.addEventListener('click',()=>{
  if(portraitShowing&&!dragging)selectPage(false);
});
pageHandle.hidden = false;
hint.hidden = false;
let portraitShowing = false;
let gesture = null;
let skipPointerClick = false;
let settling = null;

function selectPage(portrait, animate = true) {
  portraitShowing = portrait;
  pad.toggleAttribute('data-portrait', portrait);
  photoTools.hidden = !portrait;
  pad.style.setProperty('--page-progress', portrait ? '1' : '0');
  pageHandle.setAttribute('aria-label', portrait ? 'Turn page to signature' : 'Turn page to portrait');
  hint.querySelector('span').textContent = portrait ? 'Tap to return to signature' : 'Tap or swipe to see portrait';
  pad.querySelector('.signature-slide').setAttribute('aria-hidden', String(portrait));
  pad.querySelector('.portrait-slide').setAttribute('aria-hidden', String(!portrait));
  if (animate && motion.matches && figure.animate) {
    settling?.cancel();
    settling = figure.animate([{rotate:'0deg'}, {rotate:portrait ? '-1.1deg' : '1.1deg',offset:.32}, {rotate:'0deg'}], {duration:420,easing:'ease-out'});
  }
}
function releaseGesture() {
  gesture = null;
  pad.classList.remove('turning');
  pad.style.setProperty('--page-progress', portraitShowing ? '1' : '0');
}
selectPage(false, false);

pageHandle.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  skipPointerClick = false;
  if (portraitShowing && event.pointerType === 'mouse') return;
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, width: pad.clientWidth, portrait: portraitShowing };
  pageHandle.setPointerCapture(event.pointerId);
});
pageHandle.addEventListener('pointermove', (event) => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (!motion.matches || Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy)) return;
  const progress = Math.max(0, Math.min(1, Number(gesture.portrait) - dx / gesture.width));
  pad.classList.add('turning');
  pad.style.setProperty('--page-progress', String(progress));
});
pageHandle.addEventListener('pointerup', (event) => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  skipPointerClick = Math.max(Math.abs(dx), Math.abs(dy)) > 9;
  if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy) * 1.2) selectPage(dx < 0);
  releaseGesture();
});
pageHandle.addEventListener('lostpointercapture', releaseGesture);
pageHandle.addEventListener('pointercancel', releaseGesture);
pageHandle.addEventListener('click', (event) => {
  if (!skipPointerClick || event.detail === 0) selectPage(!portraitShowing);
  skipPointerClick = false;
});


})();