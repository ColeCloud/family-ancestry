// #counted-twice: Edward S. Mooney Sr. in the 1875 census, at home and on the McNair farm. Two printings of one card.
// They drift apart until the card is tapped, then lock into register. Tapping again lets them go.
ART.scene('counted-twice',{needs:['hatch-strokes','ink-edge'],make(w,h,canvas){
  const {night,red,sea}=ART.ink,u=h/230,button=canvas.closest('button');
  const house=[[-34,0],[-34,-34],[0,-60],[34,-34],[34,0]],barn=[[-46,0],[-46,-30],[-31,-52],[0,-64],[31,-52],[46,-30],[46,0]];
  const sides=[[house,sea,.785,[[-7,0],[-7,-21],[7,-21],[7,0]]],[barn,red,-.785,[[-14,0],[-14,-28],[14,-28],[14,0]]]]
    .map(([p,color,angle,door],i)=>({color,door,edge:VAULT.inkEdge(p,{wobble:1,seed:i}),ink:VAULT.hatch(p,{gap:4,angle,shade:()=>.55})}));
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let apart=1;
  return(ctx,t)=>{
    const want=button?.getAttribute('aria-pressed')==='true'?0:1;apart=calm?want:apart+(want-apart)*.16;
    const off=apart*(Math.min(w*.1,44)+(calm?0:3*Math.sin(t*1.1)));
    ctx.globalCompositeOperation='multiply';                 // two passes of a printing press
    sides.forEach((q,i)=>{const d=i?1:-1;ctx.save();ctx.translate(w/2+d*off,h*.62+d*off*.28);ctx.rotate(d*apart*.06);ctx.scale(u,u);
      ctx.strokeStyle=ctx.fillStyle=q.color;ctx.lineJoin='round';ctx.textAlign='center';ctx.font='31px Abril';ctx.fillText('Edward S. Mooney',0,-86);
      VAULT.trace(ctx,q.edge);ctx.lineWidth=2.4;ctx.stroke();VAULT.drawHatch(ctx,q.ink,{ink:q.color,width:1.6});VAULT.trace(ctx,q.door);ctx.fill();
      ctx.font='17px Alegreya';ctx.fillText(i?'McNair’s farm, Sparta':'At home, North Dansville',0,i?46:26);ctx.restore()});
    ctx.globalCompositeOperation='source-over';
  };
}});
