// #needle: a divider. A seismograph needle that shakes with the speed of the scroll and settles when the page rests.
ART.scene('needle',{needs:['seismograph'],make(w,h){
  const {cream,gold,night}=ART.ink,n=Math.floor(w/2),needle=VAULT.seismograph(n,{seed:4});let last=scrollY;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,still=VAULT.tremor(n,[[.2,.5],[.55,1]],6);
  return ctx=>{
    const v=calm?still:needle.push((scrollY-last)/36);last=scrollY;
    ctx.strokeStyle=cream;ctx.lineWidth=1.5;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<n;i++)ctx.lineTo(i*2,h/2+v[i]*h*.42);ctx.stroke();
    const y=h/2+v[n-1]*h*.42;ctx.fillStyle=gold;ctx.beginPath();ctx.moveTo(w-14,y);ctx.lineTo(w,y-6);ctx.lineTo(w,y+6);ctx.fill();
  };
}});
