(()=>{
  'use strict';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ns='http://www.w3.org/2000/svg';
  const svg=(tag,attrs,parent)=>{
    const el=document.createElementNS(ns,tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    parent.append(el);
    return el;
  };
  let paused=false;
  try{paused=localStorage.getItem('silk-paused')==='1'}catch{}
  function makeScene(host,experience){
    const field=document.createElement('div');
    field.className='silk-field';
    field.setAttribute('aria-hidden','true');
    host.append(field);
    const art=svg('svg',{viewBox:'0 0 1200 700',preserveAspectRatio:'none',fill:'none'},field);
    const defs=svg('defs',{},art);
    const id=experience?'career-silk':'profile-silk';
    const glints=[];
    for(const [i,palette] of [
      ['#64b599','#86d9be','#d8f1ca','#79c7af','#53a795'],
      ['#af8851','#e8c783','#fff2be','#d8b477','#9e824e']
    ].entries()){
      const grad=svg('linearGradient',{id:id+i,gradientUnits:'userSpaceOnUse',x1:-500,x2:1300,y1:0,y2:0},defs);
      palette.forEach((color,j)=>svg('stop',{offset:[0,.41,.5,.59,1][j],'stop-color':color},grad));
      glints.push(grad);
    }
    const groups=[38,22].map((count,band)=>{
      const group=svg('g',{},art);
      return Array.from({length:count},(_,i)=>{
        const u=i/(count-1),gold=band===0?i===4||i===6||i===31:i%4!==0;
        const edge=Math.sin(Math.PI*u);
        const alpha=(gold?.34:.22)*(.46+.54*edge)*(band?.82:1);
        const path=svg('path',{stroke:'url(#'+id+Number(gold)+')','stroke-opacity':alpha.toFixed(3),'stroke-width':gold?1.12:.9},group);
        return {path,s:u-.5};
      });
    });
    const button=document.createElement('button');
    button.type='button';button.className='silk-toggle';
    const icon=svg('svg',{'aria-hidden':'true',viewBox:'0 0 24 24'},button);
    const glyph=svg('path',{},icon);
    host.append(button);
    button.addEventListener('click',()=>{
      paused=!paused;
      try{localStorage.setItem('silk-paused',paused?'1':'0')}catch{}
      sync();
    });
    // Each strand follows two cubic curves sharing a horizontal tangent at the fold.
    function draw(t){
      const a=Math.sin(t*.35),b=Math.sin(t*.27+.6),c=Math.cos(t*.31);
      const narrow=host.clientWidth<=760;
      glints.forEach((g,i)=>g.setAttribute('gradientTransform','translate('+(170+630*Math.sin(t*.29+i*1.8))+',0)'));
      for(const [band,lines] of groups.entries()){
        const center=experience?(band?495:365):(band?448:680);
        for(const {path,s} of lines){
          const bend=Math.sin(t*.32+s*2+band)*45;
          let left,mid,right,c1,c2;
          if(experience){
            left=band?680+130*s+50*c:350+230*s+64*a;
            mid=band?438-130*s+bend:516-165*s+53*b;
            right=band?315+180*s-45*a:119+200*s+63*c;
            c1=band?364+220*s:690+100*s;
            c2=band?630-180*s:130+320*s;
          }else{
            left=band?660+115*s+37*c:180+258*s+58*a;
            mid=band?592-88*s+bend:427-192*s+66*b;
            right=band?410+175*s+58*a:126+265*s+80*c;
            c1=band?513+210*s:130+300*s;
            c2=band?712-90*s:18+94*s;
          }
          const x=center+58*c+96*s;
          const scale=narrow?.78:1,offset=narrow?(experience?65:129):0;
          const y=v=>(v*scale+offset).toFixed(1);
          path.setAttribute('d','M-12 '+y(left)+' C'+(x*.46)+' '+y(c1+bend)+' '+(x*.64)+' '+y(mid)+' '+x+' '+y(mid)+' S'+(x+(1200-x)*.68)+' '+y(c2-bend)+' 1212 '+y(right));
        }
      }
    }
    draw(0);
    return {host,draw,button,glyph,visible:true,time:0};
  }
  const scenes=[makeScene(document.querySelector('.hero'),false),makeScene(document.querySelector('#experience'),true)];
  let frame=0,last=0;
  function tick(now){
    if(now-last>=1000/24){
      const dt=last?Math.min((now-last)/1000,.1):0;
      last=now;
      for(const scene of scenes)if(scene.visible)scene.draw(scene.time+=dt);
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    const still=paused||reduced.matches;
    let run=false;
    for(const {host,button,glyph,visible} of scenes){
      const idle=!visible||document.hidden;
      host.classList.toggle('silk-idle',idle);
      host.classList.toggle('silk-still',still);
      button.title=paused?'Play background motion':'Pause background motion';
      button.setAttribute('aria-label',button.title);
      glyph.setAttribute('d',paused?'M7 4 20 12 7 20Z':'M8 5v14M16 5v14');
      if(!idle&&!still)run=true;
    }
    if(run&&!frame){last=0;frame=requestAnimationFrame(tick)}
    if(!run&&frame){cancelAnimationFrame(frame);frame=0}
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)scenes.find(s=>s.host===e.target).visible=e.isIntersecting;
      sync();
    });
    scenes.forEach(s=>observer.observe(s.host));
  }
  reduced.addEventListener?.('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
})();
