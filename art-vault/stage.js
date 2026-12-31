// tags: runner, phone budget   needs: nothing
// The one way a canvas gets on screen. It enforces the phone rules in STYLE.md so the art does not have to:
// pixel density capped at 1.5, about 30 frames a second, fully stopped off screen or in a hidden tab,
// and one finished still frame when the visitor has asked for reduced motion.
//   stage(canvas, (w,h) => (ctx,seconds,s) => {...draw one frame...})   make() runs once per size, on first sight
//   s is how far the canvas has come up the screen: 0 as it enters at the bottom, 1 by the time it is easy to look at
//   moves:false is for drawings that change only with s. They repaint while the page scrolls and cost nothing at rest
(window.VAULT??={}).stage=(canvas,make,{fps=30,density=1.5,still=8,moves=true}={})=>{
  const ctx=canvas.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)');
  let w=0,h=0,frame=null,seen=false,id=0,last=0,clock=0,dead=false,was=-1;
  canvas.style.pointerEvents='none';                       // a swipe always scrolls the page

  const fit=()=>{
    const nw=canvas.clientWidth,nh=canvas.clientHeight,d=Math.min(devicePixelRatio||1,density);
    if(!nw||!nh||(nw===w&&nh===h&&frame))return;
    w=nw;h=nh;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    frame=make(w,h);was=-1;
  };
  const risen=()=>{const r=canvas.getBoundingClientRect(),v=innerHeight;return Math.min(1,Math.max(0,(v-r.top-Math.min(h,v)*.25)/(v*.55)))};
  const paint=(t,s)=>{ctx.save();frame(ctx,t,s);ctx.restore()};
  const tick=now=>{
    id=requestAnimationFrame(tick);
    if(now-last<1000/fps-3)return;
    clock+=Math.min(.1,(now-last)/1000);last=now;
    // never run backward: once a drawing is finished it stays finished
    const s=Math.max(was,risen());
    if(!moves&&s===was)return;
    was=s;paint(clock,s);
  };
  const sync=()=>{
    cancelAnimationFrame(id);id=0;
    if(dead||!seen||document.hidden)return;
    fit();if(!frame)return;
    if(calm.matches)paint(still,1);
    else{last=performance.now();was=Math.max(was,risen());paint(clock,was);id=requestAnimationFrame(tick)}
  };

  const eye=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;sync()},{rootMargin:'60px'});
  const size=new ResizeObserver(sync);
  eye.observe(canvas);size.observe(canvas);
  document.addEventListener('visibilitychange',sync);calm.addEventListener('change',sync);addEventListener('shader-ready',sync);
  return{redraw:sync,get running(){return!!id},stop(){dead=true;sync();eye.disconnect();size.disconnect();
    document.removeEventListener('visibilitychange',sync);calm.removeEventListener('change',sync);removeEventListener('shader-ready',sync)}};
};
