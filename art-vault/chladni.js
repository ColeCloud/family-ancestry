// tags: standing waves, sound, depth charts, orbits   needs: nothing
// Sand on a ringing plate gathers where the plate stays still. Those still lines are the zero level of the field.
// chladni(m,n,mix) -> f(x,y) for x,y in -1..1, a square plate.   drum(k,petals) -> the same for a round one
// March it with contour-march.js: level 0 is the sand figure, evenly spaced levels are a depth chart.
// settle() moves loose grains toward the still lines, so the figure can gather itself from scattered sand
(window.VAULT??={}).chladni=(m=3,n=5,mix=-1)=>(x,y)=>{
  const P=Math.PI,u=(x+1)/2,v=(y+1)/2;
  return(Math.cos(m*P*u)*Math.cos(n*P*v)+mix*Math.cos(n*P*u)*Math.cos(m*P*v))/2;
};

// Bessel J of whole order, by its integral. Slow, so sample it once into a grid
VAULT.bessel=(order,x)=>{
  let s=0;const N=36;
  for(let i=0;i<N;i++){const t=(i+.5)/N*Math.PI;s+=Math.cos(order*t-x*Math.sin(t))}
  return s/N;
};

// k picks how many rings fit. A clamped rim needs J(k)=0: petals 0: 2.405 5.520 8.654 11.79
// open=true lets the waves run on past the rim.  petals 1: 3.832 7.016 10.17   petals 2: 5.136 8.417 11.62   petals 3: 6.380 9.761 13.02
VAULT.drum=(k=8.417,petals=2,open=false)=>(x,y)=>{
  const r=Math.hypot(x,y);
  return r>1&&!open?0:VAULT.bessel(petals,k*r)*Math.cos(petals*Math.atan2(y,x));
};

VAULT.settle=(grains,field,{pace=.02,shake=.05,rnd=Math.random}={})=>{
  const e=.004;
  for(const g of grains){
    const v=field(g[0],g[1]);
    // downhill on |v|, plus a shake that dies away on the still lines, as real sand does
    const s=Math.sign(v),dx=(field(g[0]+e,g[1])-v)/e*s,dy=(field(g[0],g[1]+e)-v)/e*s,l=Math.hypot(dx,dy)+1;
    g[0]=Math.min(1,Math.max(-1,g[0]-dx/l*pace*Math.min(1,Math.abs(v)*4)+(rnd()-.5)*shake*Math.abs(v)));
    g[1]=Math.min(1,Math.max(-1,g[1]-dy/l*pace*Math.min(1,Math.abs(v)*4)+(rnd()-.5)*shake*Math.abs(v)));
  }
  return grains;
};
