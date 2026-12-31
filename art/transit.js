// #transit: Venus crosses the sun, 6 December 1882, as Miles Rock watched it from Santiago. Crosshairs and engraved rings.
ART.scene('transit',{needs:['harmonograph'],moves:false,make(w,h){
  const {night,red,gold}=ART.ink,R=h*.385,x=w*.5,y=h*.5,lace=VAULT.guilloche({inner:.80,outer:.98,lobes:36,strands:6,steps:720});
  const path=u=>[x+(-1.32+2.64*u)*R,y+R*(.62-.20*u)];
  return(ctx,t,s)=>{
    ctx.strokeStyle=night;ctx.lineWidth=1;ctx.beginPath();
    for(let i=0;i<120;i++){const a=i/120*6.2832,l=i%10?1.10:1.18;ctx.moveTo(x+Math.cos(a)*R*1.05,y+Math.sin(a)*R*1.05);ctx.lineTo(x+Math.cos(a)*R*l,y+Math.sin(a)*R*l)}
    ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();
    ctx.fillStyle=gold;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();ctx.lineWidth=2;ctx.stroke();
    ctx.lineWidth=.7;for(const p of lace){ctx.beginPath();for(const q of p)ctx.lineTo(x+q[0]*R,y+q[1]*R);ctx.stroke()}
    ctx.setLineDash([2,6]);ctx.lineCap='round';ctx.lineWidth=1.8;ctx.strokeStyle=red;ctx.beginPath();ctx.moveTo(...path(0));ctx.lineTo(...path(1));ctx.stroke();ctx.setLineDash([]);
    for(let i=0;i<=6;i++){const u=i/6;if(u>s+.001)break;const[a,b]=path(u),last=u+1/6>s+.001;ctx.beginPath();ctx.arc(a,b,R*.055,0,7);last?(ctx.fillStyle=night,ctx.fill()):(ctx.strokeStyle=night,ctx.lineWidth=1.3,ctx.stroke())}
  };
}});
