// #ruler: a divider. A brass surveyor's rule, marked in years, that slides along as the page scrolls.
ART.scene('ruler',{needs:['seismograph'],make(w,h,canvas){
  const {night}=ART.ink,unit=Math.max(150,w/6);
  return ctx=>{
    const r=canvas.getBoundingClientRect(),slide=matchMedia('(prefers-reduced-motion:reduce)').matches?unit:unit*(1-r.top/innerHeight)*1.5+unit*.5;
    ctx.fillStyle=ctx.strokeStyle=night;ctx.fillRect(0,0,w,2);ctx.font='17px Abril';ctx.beginPath();
    for(const q of VAULT.rulerTicks(w,{unit,from:172,offset:slide})){ctx.rect(q.x,0,q.len===1?2:1.2,q.len*h*.44);if(q.label)ctx.fillText(q.label+'0',q.x+6,h*.82)}
    ctx.fill();
  };
}});
