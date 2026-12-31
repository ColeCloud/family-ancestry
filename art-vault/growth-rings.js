// tags: tree rings, wood, time, generations   needs: noise.js
// A cut trunk: every ring keeps the dents of the one inside it, and wide years sit beside narrow ones.
// growthRings({rings,size,...}) -> [{points,r,width,year}] from the heart outward, centred on 0,0
// Pass `widths` (say, one per generation or decade, any scale) and the rings record real family data.
(window.VAULT??={}).growthRings=({rings=24,size=100,widths=null,rough=.16,knots=[],seed=1,steps=120}={})=>{
  const rnd=VAULT.rng(seed),w=widths||Array.from({length:rings},()=>.35+rnd()*rnd()*1.4);
  const total=w.reduce((a,b)=>a+b,0),out=[];
  let r=0;
  w.forEach((width,year)=>{
    r+=width/total*size;
    const points=[];
    for(let i=0;i<steps;i++){
      const a=i/steps*Math.PI*2,cx=Math.cos(a),cy=Math.sin(a);
      // sampled on a circle, so the ring closes. It drifts slowly with the year, so neighbours agree
      let k=1+VAULT.fbm(cx*1.3+5,cy*1.3+year*.045,3,seed)*rough*(1+r/size);
      // a knot pushes the later rings outward around a branch: {angle, year, bulge, spread}
      for(const n of knots){
        const d=Math.atan2(Math.sin(a-n.angle),Math.cos(a-n.angle))/(n.spread||.35);
        if(year>=(n.year||0))k+=(n.bulge||.2)*Math.exp(-d*d)*Math.min(1,(year-(n.year||0)+1)/5);
      }
      points.push([cx*r*k,cy*r*k]);
    }
    out.push({points,r,width:width/total*size,year});
  });
  return out;
};

// drying cracks: thin wedges from the rim toward the heart
VAULT.checks=({count=4,size=100,seed=1}={})=>{
  const rnd=VAULT.rng(seed+99);
  return Array.from({length:count},()=>{
    const a=rnd()*Math.PI*2,from=size*(.3+rnd()*.4),open=.012+rnd()*.022;
    return[[Math.cos(a)*from,Math.sin(a)*from],[Math.cos(a-open)*size,Math.sin(a-open)*size],
      [Math.cos(a+open)*size,Math.sin(a+open)*size]];
  });
};
