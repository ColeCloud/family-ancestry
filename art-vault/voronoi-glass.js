// tags: stained glass, cells, cracked glaze, patchwork   needs: nothing
// Every point owns the ground nearest to it. Each cell is a box trimmed by the halfway line to each neighbour.
// voronoi(points,w,h) -> [{site,points:[[x,y],...]}].   relax(points,w,h,rounds) evens the cells out
// inset(cell,d) pulls the walls in by d for the lead between the panes. Good up to about 300 points.
(window.VAULT??={}).voronoi=(points,w,h)=>points.map((s,i)=>{
  let poly=[[0,0],[w,0],[w,h],[0,h]];
  const near=points.map((p,j)=>[j===i?Infinity:(p[0]-s[0])**2+(p[1]-s[1])**2,p]).sort((a,b)=>a[0]-b[0]);
  for(const[d2,p]of near){
    if(d2===Infinity)break;
    // once a neighbour is twice as far as our furthest corner it cannot trim anything
    if(d2>4*Math.max(...poly.map(q=>(q[0]-s[0])**2+(q[1]-s[1])**2)))break;
    poly=VAULT.clipHalf(poly,(p[0]+s[0])/2,(p[1]+s[1])/2,p[0]-s[0],p[1]-s[1]);
    if(poly.length<3)break;
  }
  return{site:s,points:poly};
});

// keep the part of a polygon behind the line through (mx,my) that faces (nx,ny)
VAULT.clipHalf=(poly,mx,my,nx,ny)=>{
  const side=p=>(p[0]-mx)*nx+(p[1]-my)*ny,out=[];
  poly.forEach((p,i)=>{
    const q=poly[(i+1)%poly.length],a=side(p),b=side(q);
    if(a<=0)out.push(p);
    if(a<0&&b>0||a>0&&b<0){const t=a/(a-b);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}
  });
  return out;
};

VAULT.inset=(cell,d)=>{
  let poly=cell.points;const n=poly.length,src=poly;
  for(let i=0;i<n;i++){
    const p=src[i],q=src[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(l<1e-6)continue;
    const nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;              // outward, for corners listed clockwise on screen
    poly=VAULT.clipHalf(poly,p[0]-nx*d,p[1]-ny*d,nx,ny);
  }
  return poly;
};

VAULT.relax=(points,w,h,rounds=2)=>{
  for(let r=0;r<rounds;r++)points=VAULT.voronoi(points,w,h).map(({site,points:q})=>q.length<3?site:
    [q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length]);
  return points;
};
