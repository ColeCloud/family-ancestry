// #hero-cloud: each generation is a layer of cut paper cloud, laid over the one behind it. Returns SVG.
// people: ancestor numbers, outermost first.  cell(n,shape,color,shadow) adds the name and makes the shape a button.
(window.ART??={}).cloud=({cx,hy,rr,small,f,p,gen,arc},people,cell)=>{
  let o='';
  const tone=['','#d3eaf8','#e2f1fb','#edf7fd','#f7fbfe','#ffffff'],bumps=[0,4,3,2,1,1];
  const puffy=(n,r)=>{const g=gen(n),[a0,a1]=arc(n),m=bumps[g];let d=`M${cx} ${hy}L${p(r,a0)}`;
    for(let i=1;i<=m;i++){const c=2*r*Math.sin((a0-a1)/m/2*Math.PI/180);d+=`A${f(c*.56)} ${f(c*.56)} 0 0 1 ${p(r,a0+(a1-a0)*i/m)}`}return d+'Z'};
  people.forEach(n=>{const g=gen(n),r=rr[g]-(small?3:6);
    o+=cell(n,puffy(n,r),tone[g],`<path d="${puffy(n,r+(small?3:6))}" fill="#a9d2ea"/>`)});
  return o;
};
