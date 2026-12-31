// #tree-rings: Pennsylvania, 1727. A sawn trunk rolls in, one ring at a time, with a knot and drying cracks.
ART.scene('tree-rings',{needs:['growth-rings','ink-edge'],moves:false,make(w,h){
  const {night,red}=ART.ink,big=Math.max(h*1.15,w*.42),logs=[[w*.80,h*.72,big,34,4],[w*.30,h*1.05,big*.62,22,9],[w*.03,h*.30,big*.34,14,2]]
    .map(([x,y,size,rings,seed])=>({x,y,rings,g:VAULT.growthRings({rings,size,seed,knots:[{angle:2.6+seed,year:rings*.35,bulge:.2}]}),c:VAULT.checks({size:size*.95,seed,count:4})}));
  return(ctx,t,s)=>{for(const l of logs){
    ctx.save();ctx.translate(l.x,l.y);ctx.rotate((s-1)*.5);ctx.strokeStyle=ctx.fillStyle=night;
    const n=Math.ceil(s*l.rings);if(n){VAULT.trace(ctx,l.g[Math.min(n,l.rings)-1].points);ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fill();ctx.restore()}
    for(const r of l.g)if(r.year<n){VAULT.trace(ctx,r.points);ctx.lineWidth=r.year===l.rings-1?4:Math.min(2.4,.8+r.width*.14);ctx.stroke()}
    if(s>.9)for(const q of l.c){VAULT.trace(ctx,q);ctx.fill()}
    ctx.restore()}};
}});
