// tags: plates, frames, labels, cards, atlas   needs: noise.js
// The frame around an engraved plate: a thick and a thin rule, notched corners, a slight tilt, a numbered label.
// plateFrame(w,h,opts) -> {outer,inner,corners,tilt,label}   outlines are [[x,y],...], tilt is in radians
// Frame the picture, never the paragraph: text inside stays level and keeps its normal margins.
(window.VAULT??={}).roman=n=>[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],
  [10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].reduce((s,[v,r])=>{while(n>=v){s+=r;n-=v}return s},'');

VAULT.plateFrame=(w,h,{margin=8,gap=5,notch=12,number=1,year='',lean=.012,wobble=.7,seed=number}={})=>{
  const rnd=VAULT.rng(seed*7919+3);
  // a square corner bitten by a quarter circle, the way copper plates were finished
  const outline=(m,bite)=>{
    const pts=[],arc=(cx,cy,from)=>{for(let i=0;i<=6;i++){const a=from-i/6*Math.PI/2;pts.push([cx+Math.cos(a)*bite,cy+Math.sin(a)*bite])}};
    arc(m,m,Math.PI/2);arc(w-m,m,Math.PI);arc(w-m,h-m,-Math.PI/2);arc(m,h-m,0);
    return pts;
  };
  const press=pts=>pts.flatMap((p,i)=>{
    const q=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/14));
    return Array.from({length:n},(_,k)=>{const x=p[0]+(q[0]-p[0])*k/n,y=p[1]+(q[1]-p[1])*k/n;
      return[x+VAULT.noise(x*.06,y*.06,seed)*wobble,y+VAULT.noise(x*.06+40,y*.06,seed)*wobble]})});
  return{
    outer:press(outline(margin,notch)),
    inner:press(outline(margin+gap,notch)),
    corners:[[margin,margin],[w-margin,margin],[w-margin,h-margin],[margin,h-margin]],
    // the same plate always leans the same way: chosen by its number, not by chance on each visit
    tilt:(rnd()<.5?-1:1)*lean*(.4+rnd()*.6),
    label:`PLATE ${VAULT.roman(number)}${year?' — '+year:''}`,
  };
};
