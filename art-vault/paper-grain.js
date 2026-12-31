// tags: paper, texture, grain, background   needs: noise.js
// Bakes one small repeating tile of paper at load. Repeating it costs a phone almost nothing.
// paperGrain({tint,level}) -> canvas.  As a page background:  el.style.background=`url(${tile.toDataURL()})`
// On a canvas:  ctx.fillStyle=ctx.createPattern(tile,'repeat')
(window.VAULT??={}).paperGrain=({size=160,tint=null,ink='20,26,68',light='255,255,255',level=.04,fibres=34,seed=1}={})=>{
  const c=document.createElement('canvas');c.width=c.height=size;
  const ctx=c.getContext('2d'),rnd=VAULT.rng(seed);
  if(tint){ctx.fillStyle=tint;ctx.fillRect(0,0,size,size)}

  // tooth: single darker and lighter specks
  for(let i=0;i<size*size*.16;i++){
    ctx.fillStyle=`rgba(${rnd()<.6?ink:light},${(rnd()*level*2).toFixed(3)})`;
    ctx.fillRect(Math.floor(rnd()*size),Math.floor(rnd()*size),1,1);
  }
  // fibres: short curved hairs, drawn nine times, once per neighbouring tile, so that the edges join
  const wrap=draw=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){ctx.save();ctx.translate(i*size,j*size);draw();ctx.restore()}};
  ctx.lineWidth=.6;
  for(let i=0;i<fibres;i++){
    const x=rnd()*size,y=rnd()*size,a=rnd()*6.28,l=5+rnd()*13,b=(rnd()-.5)*8,s=`rgba(${rnd()<.5?ink:light},${(level*2.4*rnd()).toFixed(3)})`;
    wrap(()=>{ctx.strokeStyle=s;ctx.beginPath();ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+Math.cos(a)*l/2-Math.sin(a)*b,y+Math.sin(a)*l/2+Math.cos(a)*b,x+Math.cos(a)*l,y+Math.sin(a)*l);ctx.stroke()});
  }
  return c;
};
