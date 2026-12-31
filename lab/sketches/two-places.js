LAB.add({title:'Counted twice',uses:'plate-frame, hatch-strokes, ink-edge',paper:'cream',
note:'Edward S. Mooney Sr. is in the 1875 census twice. Two printings of his card drift apart, then lock into register.',
make(w,h){
  const {night,red,sea}=LAB.ink,S=VAULT.smooth,cw=142,ch=196,f=VAULT.plateFrame(cw,ch,{number:16,lean:0});
  // a house for home and a barn for the farm, drawn on the same footing so that they line up
  const house=[[-30,0],[-30,-28],[0,-50],[30,-28],[30,0]],barn=[[-36,0],[-36,-24],[-24,-42],[0,-52],[24,-42],[36,-24],[36,0]];
  const sides=[{shape:house,color:sea,angle:.785,door:[[-6,0],[-6,-17],[6,-17],[6,0]]},{shape:barn,color:red,angle:-.785,door:[[-11,0],[-11,-22],[11,-22],[11,0]]}]
    .map(q=>({...q,edge:VAULT.inkEdge(q.shape,{wobble:.8}),ink:VAULT.hatch(q.shape,{gap:3.4,angle:q.angle,shade:()=>.55})}));
  return(ctx,t,s)=>{
    const lock=S(.35,.85,s),off=(1-lock)*(15+1.5*Math.sin(t*1.1));
    ctx.globalCompositeOperation='multiply';                 // two passes of a printing press
    sides.forEach((q,i)=>{
      const d=i?1:-1;
      ctx.save();ctx.translate(w/2+d*off,h/2-12+d*off*.7);ctx.rotate(d*(1-lock)*.07);ctx.translate(-cw/2,-ch/2);
      ctx.strokeStyle=ctx.fillStyle=q.color;ctx.lineJoin='round';
      ctx.lineWidth=2.4;VAULT.trace(ctx,f.outer).stroke();ctx.lineWidth=.8;VAULT.trace(ctx,f.inner).stroke();
      ctx.textAlign='center';ctx.font='19px Abril';ctx.fillText('Edward',cw/2,42);ctx.fillText('S. Mooney',cw/2,62);
      ctx.save();ctx.translate(cw/2,134);VAULT.trace(ctx,q.edge);ctx.lineWidth=1.8;ctx.stroke();VAULT.drawHatch(ctx,q.ink,{ink:q.color,width:1.3});VAULT.trace(ctx,q.door);ctx.fill();ctx.restore();
      ctx.font='11px Alegreya';(i?['On John McNair’s','farm, Sparta']:['At home, North Dansville']).forEach((l,j)=>ctx.fillText(l,cw/2,(i?166:152)+j*12));
      ctx.restore();
    });
    ctx.globalCompositeOperation='source-over';ctx.fillStyle=night;ctx.textAlign='center';ctx.font='17px Abril';ctx.fillText('1875',w/2,h-20);
  };
}});
