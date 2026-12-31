// tags: runner, phone budget   needs: nothing
// The one way a canvas gets on screen. It enforces the phone rules in STYLE.md so the art does not have to:
// pixel density capped at 1.5, about 30 frames a second, fully stopped off screen or in a hidden tab,
// and one finished still frame when the visitor has asked for reduced motion.
//   stage(canvas, (w,h) => (ctx,seconds) => {...draw one frame...})   make() runs once per size, on first sight
// Copy this file along with a winning sketch; the live site needs nothing else.
(window.VAULT??={}).stage=(canvas,make,{fps=30,density=1.5,still=8}={})=>{
  const ctx=canvas.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)');
  let w=0,h=0,frame=null,seen=false,id=0,last=0,clock=0,dead=false;
  canvas.style.pointerEvents='none';                       // a swipe always scrolls the page

  const fit=()=>{
    const nw=canvas.clientWidth,nh=canvas.clientHeight,d=Math.min(devicePixelRatio||1,density);
    if(!nw||!nh||(nw===w&&nh===h&&frame))return;
    w=nw;h=nh;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    frame=make(w,h);
  };
  const paint=t=>{ctx.save();frame(ctx,t);ctx.restore()};
  const tick=now=>{
    id=requestAnimationFrame(tick);
    if(now-last<1000/fps-3)return;
    clock+=Math.min(.1,(now-last)/1000);last=now;paint(clock);
  };
  const sync=()=>{
    cancelAnimationFrame(id);id=0;
    if(dead||!seen||document.hidden)return;
    fit();if(!frame)return;
    if(calm.matches)paint(still);
    else{last=performance.now();paint(clock);id=requestAnimationFrame(tick)}
  };

  const eye=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;sync()},{rootMargin:'60px'});
  const size=new ResizeObserver(sync);
  eye.observe(canvas);size.observe(canvas);
  document.addEventListener('visibilitychange',sync);calm.addEventListener('change',sync);
  return{redraw:sync,get running(){return!!id},stop(){dead=true;sync();eye.disconnect();size.disconnect();
    document.removeEventListener('visibilitychange',sync);calm.removeEventListener('change',sync)}};
};
