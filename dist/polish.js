const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-low');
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
document.querySelectorAll('#projectList button,#prevProject,#nextProject').forEach(button=>button.addEventListener('click',()=>{
  if(reducedMotion())return;
  document.querySelector('.project-info').animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
}));
