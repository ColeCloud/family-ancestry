LAB.add({title:'Tissue plate',uses:'voronoi-glass, hatch-strokes, ink-edge',paper:'cream',
note:'Living cells tighten into folded protein, then into leaded glass. One wall pattern carries all three.',
make(w,h){
  const {night,red,gold,cream}=LAB.ink,rnd=VAULT.rng(21),S=VAULT.smooth;
  let sites=Array.from({length:74},()=>[rnd()*w,Math.pow(rnd(),.85)*h]);
  sites=VAULT.relax(sites,w,h,2);
  // walk each corner off with a curve: q=0 leaves a glass pane, q=1 a soft round cell
  const soften=(p,q,n=5)=>{const out=[];p.forEach((b,i)=>{
    const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],k=.5*q,u=[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k],v=[b[0]+(c[0]-b[0])*k,b[1]+(c[1]-b[1])*k];
    for(let j=0;j<=n;j++){const e=j/n;out.push([(1-e)**2*u[0]+2*e*(1-e)*b[0]+e*e*v[0],(1-e)**2*u[1]+2*e*(1-e)*b[1]+e*e*v[1]])}});return out};
  const cells=VAULT.voronoi(sites,w,h).map((c,i)=>{
    const y=c.site[1]/h,glass=S(.60,.78,y),fold=S(.24,.42,y)*(1-glass),p=VAULT.inset(c,1.7);
    if(p.length<3)return null;
    let edge=soften(p,1-glass);if(glass<.5)edge=VAULT.inkEdge(edge,{wobble:1.2,every:5,seed:i});
    const cx=c.site[0],cy=c.site[1],kind=glass>.5?'glass':fold>.5?'fold':'cell';
    const pick=rnd(),dark=(x,y)=>.5+((x-cx)+(y-cy))/34;
    return{edge,cx,cy,kind,pick,phase:rnd()*6.28,ink:VAULT.hatch(edge,{gap:kind==='fold'?2.1:2.8,dash:3,angle:kind==='glass'?-.7:.785,shade:dark,min:kind==='cell'?.62:.38})};
  }).filter(Boolean);
  return(ctx,t,s)=>{
    const upto=s*(h+60);
    ctx.fillStyle=night;ctx.fillRect(0,Math.max(0,h*.64),w,Math.max(0,Math.min(h,upto)-h*.64));   // the lead
    for(const c of cells){
      const g=S(0,40,upto-c.cy);if(g<=0)continue;
      ctx.save();ctx.translate(c.cx,c.cy);const b=g*(c.kind==='cell'?1+.025*Math.sin(t*1.3+c.phase):1);ctx.scale(b,b);ctx.translate(-c.cx,-c.cy);
      VAULT.trace(ctx,c.edge);ctx.fillStyle=c.kind==='glass'&&c.pick<.3?gold:c.kind==='glass'&&c.pick<.42?red:cream;ctx.fill();
      ctx.strokeStyle=night;ctx.lineWidth=c.kind==='glass'?1:1.5;ctx.stroke();
      if(!(c.kind==='glass'&&c.pick<.42&&c.pick>.3))VAULT.drawHatch(ctx,c.ink,{ink:night,width:1.1});
      if(c.kind==='fold')for(const k of[.72,.46,.22]){        // contour steps, like a density map
        ctx.beginPath();c.edge.forEach(([x,y],i)=>{const u=c.cx+(x-c.cx)*k-(1-k)*2.4,v=c.cy+(y-c.cy)*k-(1-k)*2.4;i?ctx.lineTo(u,v):ctx.moveTo(u,v)});ctx.closePath();
        if(k===.46){ctx.fillStyle=cream;ctx.fill()}ctx.lineWidth=.9;ctx.stroke()}
      if(c.kind==='cell'){const x=c.cx-2+Math.cos(t*.6+c.phase)*1.5,y=c.cy-2+Math.sin(t*.7+c.phase)*1.5;
        ctx.beginPath();ctx.ellipse(x,y,4.6,3,c.phase,0,7);ctx.fillStyle=c.pick<.14?red:night;ctx.fill()}
      ctx.restore();
    }
  };
}});
