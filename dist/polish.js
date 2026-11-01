const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-low');
const portraitFrame=document.querySelector('.portrait-frame');
if(portraitFrame&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  const filterSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  filterSvg.setAttribute('width','0');filterSvg.setAttribute('height','0');filterSvg.setAttribute('aria-hidden','true');filterSvg.style.position='absolute';
  filterSvg.innerHTML='<defs><filter id="portrait-liquid" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
  document.body.append(filterSvg);const displacement=filterSvg.querySelector('feDisplacementMap');let morphFrame;let start;
  portraitFrame.addEventListener('pointerenter',()=>{if(reducedMotion())return;cancelAnimationFrame(morphFrame);start=performance.now();function ripple(now){const progress=Math.min(1,(now-start)/900);const strength=Math.sin(progress*Math.PI)*10;displacement.setAttribute('scale',String(strength));if(progress<1)morphFrame=requestAnimationFrame(ripple)}morphFrame=requestAnimationFrame(ripple)});
  portraitFrame.addEventListener('pointerleave',()=>{cancelAnimationFrame(morphFrame);displacement.setAttribute('scale','0')});
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const halo=document.createElement('div');halo.className='cursor-halo';halo.setAttribute('aria-hidden','true');document.body.append(halo);
  let targetX=0,targetY=0,x=0,y=0,seen=false,visible=false;
  document.addEventListener('pointermove',e=>{targetX=e.clientX;targetY=e.clientY;if(!seen){x=targetX;y=targetY;seen=true}visible=true;halo.classList.toggle('engaged',!!e.target.closest('a,button,summary'))},{passive:true});
  document.addEventListener('pointerdown',()=>halo.classList.add('pressed'));
  document.addEventListener('pointerup',()=>halo.classList.remove('pressed'));
  document.addEventListener('pointerleave',()=>{visible=false;halo.classList.remove('pressed')});
  function follow(){x+=(targetX-x)*.18;y+=(targetY-y)*.18;halo.style.opacity=visible&&!reducedMotion()?'.75':'0';halo.style.transform=`translate(${x-halo.offsetWidth/2}px,${y-halo.offsetHeight/2}px)`;requestAnimationFrame(follow)}follow();
}
document.querySelectorAll('.accordion details').forEach(details=>{
  const summary=details.querySelector('summary');let animation;
  summary.addEventListener('click',event=>{
    if(reducedMotion())return;
    event.preventDefault();const start=details.getBoundingClientRect().height;
    if(animation)animation.cancel();
    const closing=details.open;
    if(!closing)details.open=true;
    const end=closing?summary.getBoundingClientRect().height:details.scrollHeight;
    animation=details.animate({height:[`${start}px`,`${end}px`]},{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
    animation.onfinish=()=>{details.open=!closing;animation=null};
  });
});
