(()=>{
  'use strict';
  const $=s=>document.querySelector(s);
  const trigger=$('#outlier'),note=$('#company-note');
  function describe(visible){
    trigger.setAttribute('aria-expanded',String(visible));
    note.hidden=!visible;
  }
  trigger.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')describe(true)});
  trigger.addEventListener('pointerdown',()=>describe(true));
  trigger.addEventListener('click',()=>describe(true));
  trigger.addEventListener('focus',()=>describe(true));
  trigger.addEventListener('blur',()=>describe(false));
  trigger.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&document.activeElement!==trigger)describe(false)});
  trigger.addEventListener('pointercancel',()=>describe(false));
  document.addEventListener('pointerdown',e=>{if(!trigger.contains(e.target))describe(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')describe(false)});

  const nav=$('#site-nav');
  const lens=document.createElement('span');
  lens.className='lens';lens.setAttribute('aria-hidden','true');nav.prepend(lens);
  let hover=null;
  function slide(){
    const link=hover||nav.querySelector('a:focus-visible')||nav.querySelector('[aria-current]');
    lens.classList.toggle('on',!!link&&!link.classList.contains('nav-contact'));
    if(!link)return;
    for(const [name,value] of Object.entries({lx:link.offsetLeft,ly:link.offsetTop,lw:link.offsetWidth,lh:link.offsetHeight})){
      lens.style.setProperty('--'+name,value+'px');
    }
  }
  nav.querySelectorAll('a').forEach(link=>{
    link.addEventListener('pointerenter',()=>{hover=link;slide()});
    link.addEventListener('focus',slide);
    link.addEventListener('blur',()=>requestAnimationFrame(slide));
  });
  nav.addEventListener('pointerleave',()=>{hover=null;slide()});
  new MutationObserver(slide).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']});
  window.addEventListener('resize',slide);
  document.fonts?.ready.then(slide);
  slide();

  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  // A viewport light follows one fingertip even as the page scrolls underneath.
  // Passive touch events keep working when a native pan cancels pointer events.
  function initTouchLight(){
    const light=document.createElement('span');
    light.className='touch-light';
    light.setAttribute('aria-hidden','true');
    document.body.append(light);
    const options={passive:true,capture:true};
    let active=null,frame=0,release=0,x=0,y=0;
    function position(point){
      x=point.clientX;y=point.clientY;
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        light.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';
      });
    }
    function begin(id,point){
      clearTimeout(release);
      active=id;
      position(point);
      light.classList.add('on');
    }
    function end(){
      if(active===null)return;
      active=null;
      // Keep even a tap shorter than a frame visible before fading.
      release=setTimeout(()=>light.classList.remove('on'),110);
    }
    function clear(){
      active=null;
      clearTimeout(release);
      light.classList.remove('on');
      cancelAnimationFrame(frame);frame=0;
      light.style.removeProperty('transform');
    }
    if('ontouchstart' in window || typeof TouchEvent!=='undefined'){
      window.addEventListener('touchstart',event=>{
        if(event.touches.length!==1)return clear();
        const point=event.touches[0];
        begin(point.identifier,point);
      },options);
      window.addEventListener('touchmove',event=>{
        if(active===null)return;
        const point=event.touches[0];
        if(event.touches.length!==1 || point.identifier!==active)return clear();
        position(point);
      },options);
      window.addEventListener('touchend',end,options);
      window.addEventListener('touchcancel',clear,options);
    }else{
      window.addEventListener('pointerdown',e=>{
        if(e.pointerType!=='touch')return;
        if(e.isPrimary===false)return clear();
        begin(e.pointerId,e);
      },options);
      window.addEventListener('pointermove',e=>{
        if(e.pointerType==='touch' && active===e.pointerId)position(e);
      },options);
      for(const name of ['pointerup','pointercancel']){
        window.addEventListener(name,e=>{if(active===e.pointerId)end()},options);
      }
    }
    window.addEventListener('blur',clear);
    window.addEventListener('pagehide',clear);
    document.addEventListener('visibilitychange',clear);
  }
  initTouchLight();

  const heading=$('#skill-label'),original=heading.textContent;
  heading.replaceChildren();
  const sr=document.createElement('span');sr.textContent=original;sr.className='sr-only';heading.append(sr);
  let index=0;
  for(const text of original.split(' ')){
    const word=document.createElement('span');word.className='skill-word';word.setAttribute('aria-hidden','true');
    for(const c of text){
      const ch=document.createElement('span');ch.className='skill-char';ch.textContent=c;
      ch.style.setProperty('--index',index++);word.append(ch);
    }
    heading.append(word,' ');
  }
  function track(el,magnetic,surface=el){
    let frame=0;
    function move(e){
      const {clientX:x,clientY:y}=e;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const r=el.getBoundingClientRect();
        if(!r.width||!r.height)return;
        el.classList.add('tracking');
        if(magnetic){
          const dx=Math.max(-1,Math.min(1,(x-r.left)/r.width*2-1));
          const dy=Math.max(-1,Math.min(1,(y-r.top)/r.height*2-1));
          el.style.setProperty('--dx',6*dx+'px');
          el.style.setProperty('--dy',4*dy+'px');
        }else{
          surface.style.setProperty('--mx',x-r.left+'px');
          surface.style.setProperty('--my',y-r.top+'px');
        }
      });
    }
    function stop(){
      cancelAnimationFrame(frame);el.classList.remove('tracking');
      if(surface!==el)return; // Keep the light in place while it fades out.
      for(const k of ['--dx','--dy','--mx','--my'])el.style.removeProperty(k);
    }
    el.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')move(e)},{passive:true});
    if(!magnetic && surface===el)el.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')move(e)},{passive:true});
    if(surface!==el){
      window.addEventListener('blur',stop);
      window.addEventListener('scroll',stop,{passive:true});
    }
    el.addEventListener('pointerleave',stop);el.addEventListener('pointercancel',stop);
  }
  document.querySelectorAll('#workspace,#experience,#education').forEach(el=>{
    const light=document.createElement('span');
    light.className='pointer-light';
    light.setAttribute('aria-hidden','true');
    el.append(light);
    track(el,false,light);
  });
  document.querySelectorAll('.glass,#contact').forEach(el=>track(el,false));
  document.querySelectorAll('#contact a,#contact button').forEach(el=>track(el,true));
})();
