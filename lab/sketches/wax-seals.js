LAB.add({title:'Wax seals',uses:'seal, ink-edge, hatch-strokes',paper:'night',
note:'The same marks pressed into wax. Mooney seals are round and red. Cloud seals are scalloped and gold.',
make(w,h){
  const {night,red,gold,cream}=LAB.ink,all=[[8,55,58,46],[13,128,82,40],[38,52,146,40],[50,126,172,48],[128,50,240,42],[25602,130,258,34]];
  const drops=all.map(([n,x,y,r],i)=>{
    // wax squeezes out unevenly: push the edge with slow noise, then wobble it finely
    const rim=VAULT.sealEdge(n,r).map(([a,b])=>{const d=1+.09*VAULT.noise(a*.05+i*9,b*.05,2);return[a*d,b*d]}),edge=VAULT.inkEdge(rim,{wobble:.8});
    const cloud=n.toString(2)[1]==='1';
    return{n,x,y,r,edge,fill:cloud?gold:red,dark:cloud?'#b9822a':'#a82a17',
      // shade only the rolled lip, on the side away from the light
      ink:VAULT.hatch(edge,{gap:2.4,dash:3,angle:-.785,min:.3,shade:(a,b)=>Math.hypot(a,b)>r*.83?.5+(a+b)/r*.55:0})};
  });
  return(ctx,t,s)=>drops.forEach((d,i)=>{
    const k=VAULT.smooth(0,1,s*3.2-i*.4);if(k<=0)return;
    const press=1.25-.25*k;
    ctx.save();ctx.translate(d.x,d.y);ctx.scale(press*Math.min(1,k*3),press*Math.min(1,k*3));
    VAULT.layer(ctx,c=>VAULT.trace(c,d.edge),{fill:d.fill,under:'#0c1030',lift:3.5});
    VAULT.drawHatch(ctx,d.ink,{ink:d.dark,width:1.6});
    // pressed in: a dark cut, with a lit edge just below and to the right of it
    ctx.save();ctx.translate(.8,1);VAULT.drawSeal(ctx,d.n,d.r*.86,{ink:cream,accent:cream,s:k,weight:1.2});ctx.restore();
    VAULT.drawSeal(ctx,d.n,d.r*.86,{ink:night,accent:night,s:k,weight:1.2});
    ctx.restore();
  });
}});
