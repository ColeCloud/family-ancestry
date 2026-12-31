// tags: hand-cut, wobble, borders, stamps   needs: noise.js
// Turns a perfect outline into one cut with scissors or pressed from a block. It runs once, not every frame,
// which is what makes it safe on phones where an animated SVG filter is not.
// inkEdge(points,opts) -> new closed outline.   dryEdge() also bites small chips out, like a worn printing block
(window.VAULT??={}).inkEdge=(points,{wobble=1.6,every=7,scale=.05,seed=1,closed=true}={})=>{
  const out=[],n=points.length;
  let walked=0;
  for(let i=0;i<(closed?n:n-1);i++){
    const[x0,y0]=points[i],[x1,y1]=points[(i+1)%n];
    const len=Math.hypot(x1-x0,y1-y0),steps=Math.max(1,Math.round(len/every));
    if(!len)continue;
    const nx=-(y1-y0)/len,ny=(x1-x0)/len;
    for(let s=0;s<steps;s++){
      const t=s/steps,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;
      // noise is read by position, so the two sides of a shared edge wobble together and still fit
      const push=VAULT.fbm(x*scale,y*scale,2,seed)*wobble;
      out.push([x+nx*push,y+ny*push]);
    }
    walked+=len;
  }
  if(!closed)out.push(points[n-1]);
  return out;
};

VAULT.dryEdge=(points,{bite=2.4,chance=.08,rnd=Math.random,...rest}={})=>{
  const line=VAULT.inkEdge(points,rest);
  const cx=line.reduce((s,p)=>s+p[0],0)/line.length,cy=line.reduce((s,p)=>s+p[1],0)/line.length;
  return line.map(([x,y])=>{
    if(rnd()>chance)return[x,y];
    const d=Math.hypot(x-cx,y-cy)||1,k=bite*(.4+rnd()*.6)/d;
    return[x+(cx-x)*k,y+(cy-y)*k];
  });
};

// trace any list of points onto a canvas path
VAULT.trace=(ctx,points,closed=true)=>{
  ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(closed)ctx.closePath();return ctx};
