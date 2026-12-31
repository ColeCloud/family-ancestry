// tags: pendulum, loops, guilloche, clockwork   needs: nothing
// Pendulums swing a pen. Near-whole-number ratios give rosettes that slowly fold in on themselves.
// harmonograph({fx,fy,...}) -> [[x,y],...] within -1..1.   guilloche() gives banknote-style bands
(window.VAULT??={}).harmonograph=({fx=[2,3.002],fy=[3,2.001],px=[0,.8],py=[1.57,.3],fade=.012,turns=40,steps=2400}={})=>{
  const out=[],end=turns*Math.PI*2/Math.max(...fx,...fy);
  const swing=(f,p,t)=>f.reduce((s,q,i)=>s+Math.sin(q*t+p[i]),0)/f.length;
  for(let i=0;i<=steps;i++){
    const t=i/steps*end,k=Math.exp(-fade*t);
    out.push([swing(fx,px,t)*k,swing(fy,py,t)*k]);
  }
  return out;
};

// a ribbon of crossing waves round a ring: engraved borders, medallions, seals
VAULT.guilloche=({inner=.55,outer=.95,lobes=12,strands=9,twist=2,steps=360}={})=>{
  const mid=(inner+outer)/2,amp=(outer-inner)/2;
  return Array.from({length:strands},(_,s)=>{
    const phase=s/strands*Math.PI*2;
    return Array.from({length:steps+1},(_,i)=>{
      const a=i/steps*Math.PI*2;
      const r=mid+amp*Math.sin(lobes*a+phase)*(.7+.3*Math.cos(twist*lobes/2*a));
      return[Math.cos(a)*r,Math.sin(a)*r];
    });
  });
};
// ratios to try: 2:3 fishes   3:4 crowns   1:1.005 a slow ellipse   5:6 lace. Move px a little over time to turn it.
