// tags: electrons, petals, symmetry   needs: nothing
// Outlines of the angular part of a hydrogen orbital: how likely the electron is in each direction.
// orbitalLobes(l,m,size) -> [{points:[[x,y],...], sign}] one closed petal each, centred on 0,0, pointing up
//   l=1,m=0 a dumbbell   l=2,m=0 dumbbell with a waist   l=2,m=1 four-leaf clover   l=3,m=0..2 richer flowers
(window.VAULT??={}).legendre=(l,m,x)=>{
  let pmm=1;const s=Math.sqrt(Math.max(0,1-x*x));
  for(let i=1;i<=m;i++)pmm*=-(2*i-1)*s;
  if(l===m)return pmm;
  let p1=x*(2*m+1)*pmm;
  for(let n=m+2;n<=l;n++)[pmm,p1]=[p1,((2*n-1)*x*p1-(n+m-1)*pmm)/(n-m)];
  return p1;
};

VAULT.orbitalLobes=(l,m,size=1,steps=180)=>{
  const at=a=>{                                            // a runs clockwise from straight up
    const c=Math.cos(a),side=Math.sin(a)<0&&m%2?-1:1;
    return VAULT.legendre(l,m,c)*side;
  };
  // start on a zero crossing so that no petal is cut in two
  let start=0;
  for(let i=0;i<steps;i++){const a=i/steps*2*Math.PI,b=(i+1)/steps*2*Math.PI;if(at(a)*at(b)<=0){start=b;break}}
  const values=Array.from({length:steps+1},(_,i)=>{const a=start+i/steps*2*Math.PI;return[a,at(a)]});
  const top=Math.max(...values.map(v=>Math.abs(v[1])))||1,lobes=[];
  let now=null;
  for(const[a,v]of values){
    const sign=v<0?-1:1;
    if(!now||now.sign!==sign)lobes.push(now={sign,points:[[0,0]]});
    const r=Math.abs(v)/top*size;
    now.points.push([Math.sin(a)*r,-Math.cos(a)*r]);
  }
  return lobes.filter(q=>q.points.length>4);
};
