// #glass: for Ed, a minister, and Dorothy, who played the organ. Living cells tighten and turn into leaded church glass.
ART.scene('glass',{needs:['voronoi-glass','hatch-strokes','ink-edge'],moves:true,make(w,h){
  const {night,red,gold,cream,sea,day}=ART.ink,rnd=VAULT.rng(1956),S=VAULT.smooth,n=Math.min(150,Math.round(w*h/1250));
  const sites=VAULT.relax(Array.from({length:n},()=>[rnd()*w,rnd()*h]),w,h,2);
  const soft=(p,q)=>{const out=[];p.forEach((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],k=.5*q;
    for(let j=0;j<=4;j++){const e=j/4,u=1-e,f=d=>u*u*(b[d]+(a[d]-b[d])*k)+2*u*e*b[d]+e*e*(b[d]+(c[d]-b[d])*k);out.push([f(0),f(1)])}});return out};
  const cells=VAULT.voronoi(sites,w,h).map((c,i)=>{const[x,y]=c.site,glass=S(.34,.62,x/w),p=VAULT.inset(c,1.8);if(p.length<3)return null;
    // the panes gather color toward a round window
    const d=Math.hypot((x-w*.78)/h,(y-h*.5)/h),pick=rnd(),edge=glass<.5?VAULT.inkEdge(soft(p,1-glass),{wobble:1,every:6,seed:i}):soft(p,(1-glass)*.6);
    return{edge,x,y,glass:glass>.5,fill:glass<=.5?cream:d<.16?gold:d<.36?red:d<.52?(pick<.5?gold:day):pick<.4?day:pick<.6?sea:cream,phase:rnd()*6.3,red:pick<.14,
      ink:VAULT.hatch(edge,{gap:3.2,dash:4,min:glass>.5?.55:.62,shade:(a,b)=>.5+((a-x)+(b-y))/40})}}).filter(Boolean);
  return(ctx,t,s)=>{
    const upto=s*w*1.15;
    for(const c of cells){
      const g=S(0,w*.12,upto-c.x);if(g<=0)continue;
      ctx.save();ctx.translate(c.x,c.y);const b=g*(c.glass?1:1+.02*Math.sin(t*1.2+c.phase));ctx.scale(b,b);ctx.translate(-c.x,-c.y);
      VAULT.trace(ctx,c.edge);ctx.fillStyle=c.fill;ctx.fill();ctx.strokeStyle=night;ctx.lineWidth=c.glass?3.6:1.6;ctx.stroke();
      VAULT.drawHatch(ctx,c.ink,{ink:night,width:1.1});
      if(!c.glass){ctx.beginPath();ctx.ellipse(c.x-3+Math.cos(t*.6+c.phase)*1.5,c.y-3+Math.sin(t*.7+c.phase)*1.5,5,3.4,c.phase,0,7);ctx.fillStyle=c.red?red:night;ctx.fill()}
      ctx.restore();
    }
  };
}});
