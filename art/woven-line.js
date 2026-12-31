// #woven-line: a divider. One tile turned at random: round knots tighten into 45 degree corners.
ART.scene('woven-line',{needs:['truchet-weave'],moves:false,make(w,h){
  const {cream,gold,sea}=ART.ink,z=h/3,rnd=VAULT.rng(1775),tiles=[];
  for(let j=0;j<3;j++)for(let i=0;i*z<w;i++)tiles.push([i*z,j*z,rnd()<.5,rnd()<.16]);
  return(ctx,t,s)=>tiles.forEach(([x,y,f,g])=>{if(x>w*s*1.05)return;
    VAULT.weave(ctx,VAULT.truchetTile(x,y,z,f,VAULT.smooth(w*.25,w*.75,x)),{ink:g?gold:cream,paper:sea,width:z*.26,gap:1.5})});
}});
