// #ambush: Brookfield, 1675. A small party on a road; branching strokes close in from the woods, each ending in an arrow.
ART.scene('ambush',{needs:['space-colonize'],moves:false,make(w,h){
  const {night,red,cream}=ART.ink,rnd=VAULT.rng(1675),mid=[w*.5,h*.52],pts=[];
  for(let i=0;i<w*h/260;i++){const x=rnd()*w,y=rnd()*h;if(Math.hypot((x-mid[0])/1.9,y-mid[1])>h*.17)pts.push([x,y])}
  // grown outward from the ring around the party, then drawn from the far tips inward
  const ring=Array.from({length:14},(_,i)=>{const a=i/14*6.283+.2;return[mid[0]+Math.cos(a)*h*.34,mid[1]+Math.sin(a)*h*.2]});
  const nodes=VAULT.spaceColonize(pts,ring,{step:6,reach:80,eat:9,tip:.7}),end=Math.max(...nodes.map(n=>n.born));
  const party=Array.from({length:20},(_,i)=>[mid[0]+(i%10-4.5)*h*.034+(rnd()-.5)*3,mid[1]+(i<10?-1:1)*h*.03+(rnd()-.5)*3]);
  return(ctx,t,s)=>{
    ctx.strokeStyle=night;ctx.lineCap='round';
    for(const n of nodes)if(n.parent>=0&&end-n.born<=s*(end+1)){const q=nodes[n.parent];ctx.lineWidth=Math.min(5,n.r);ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
    ctx.fillStyle=night;if(s>.95)ring.forEach(([x,y])=>{const a=Math.atan2(mid[1]-y,mid[0]-x);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-3,-5.5);ctx.lineTo(0,0);ctx.lineTo(-3,5.5);ctx.fill();ctx.restore()});
    party.forEach(([x,y],i)=>{ctx.fillStyle=red;ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill()});
  };
}});
