// tags: engraving, hatching, shading, one light   needs: nothing
// Shades any closed outline with straight pen strokes, clipped to its edge, denser away from the light.
// hatch(points,opts) -> [[x1,y1,x2,y2,weight],...]   weight is 0..1: use it for line width
// `shade(x,y)` is 0 for bright paper and 1 for full ink; the default darkens toward the lower right,
// because the light in this project always comes from the upper left.
(window.VAULT??={}).hatch=(points,{gap=4,angle=Math.PI/4,shade=null,dash=5,min=.12}={})=>{
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const dark=shade||((x,y)=>((x-x0)/(x1-x0||1)+(y-y0)/(y1-y0||1))/2);
  // turn the outline so that the strokes are level, then it is a plain scan-line fill
  const c=Math.cos(-angle),s=Math.sin(-angle),turn=([x,y])=>[x*c-y*s,x*s+y*c],back=(x,y)=>[x*c+y*s,-x*s+y*c];
  const poly=points.map(turn),lo=Math.min(...poly.map(p=>p[1])),hi=Math.max(...poly.map(p=>p[1])),out=[];
  // strokes sit on a grid shared by every shape, so hatching runs on from one shape to the next
  for(let y=Math.ceil(lo/gap)*gap;y<hi;y+=gap){
    const cut=[];
    poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length];
      if(p[1]<=y!==q[1]<=y)cut.push(p[0]+(y-p[1])/(q[1]-p[1])*(q[0]-p[0]))});
    cut.sort((a,b)=>a-b);
    for(let k=0;k+1<cut.length;k+=2){
      const n=Math.max(1,Math.round((cut[k+1]-cut[k])/dash)),w=(cut[k+1]-cut[k])/n;
      for(let i=0;i<n;i++){
        const a=back(cut[k]+i*w,y),b=back(cut[k]+(i+1)*w,y),ink=Math.min(1,dark((a[0]+b[0])/2,(a[1]+b[1])/2));
        if(ink>min)out.push([...a,...b,ink]);
      }
    }
  }
  return out;
};

VAULT.drawHatch=(ctx,strokes,{ink='#141a44',width=1.8}={})=>{
  ctx.strokeStyle=ink;ctx.lineCap='round';
  // three pens rather than a new width for every stroke: far fewer canvas calls
  for(const[lo,hi,w]of[[0,.4,.45],[.4,.7,.75],[.7,2,1]]){
    ctx.lineWidth=width*w;ctx.beginPath();
    for(const[a,b,c,d,k]of strokes)if(k>=lo&&k<hi){ctx.moveTo(a,b);ctx.lineTo(c,d)}
    ctx.stroke();
  }
};
