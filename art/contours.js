// #contours: Mount Mooney, Antarctica, as a surveyor would draw it. An invented shape, not a survey. The lines rise to the summit.
ART.scene('contours',{needs:['contour-march'],moves:false,make(w,h){
  const {night,red,sea,cream}=ART.ink,x0=w*.56,y0=h*.46;
  const g=VAULT.sampleField((x,y)=>{const a=(x-x0)/h,b=(y-y0)/h,d=Math.hypot(a*.62+b*.18,b*1.15),ridge=.16*Math.exp(-(((b-a*.35)/.09)**2))*Math.exp(-Math.abs(a)*1.1);
    return 1/(1+d*d*7)+ridge*.7+VAULT.fbm(x*.016,y*.016,4,12)*.13*Math.min(1,d*4)-.03},w,h,6);
  const top=Math.max(...g.v);
  return(ctx,t,s)=>{
    ctx.lineCap='round';
    for(let i=0;i<=20;i++){const l=.1+(top-.1)*i/20.5;if(i>s*21)break;const q=VAULT.contour(g,l);ctx.beginPath();for(let k=0;k<q.length;k+=4){ctx.moveTo(q[k],q[k+1]);ctx.lineTo(q[k+2],q[k+3])}
      ctx.strokeStyle=i%5?sea:night;ctx.lineWidth=i%5?.9:2;ctx.stroke()}
    if(s>.97){let at=0;g.v.forEach((v,i)=>{if(v>g.v[at])at=i});const x=at%g.cols*g.cell,y=Math.floor(at/g.cols)*g.cell;
      ctx.fillStyle=red;ctx.beginPath();ctx.moveTo(x,y-9);ctx.lineTo(x+8,y+5);ctx.lineTo(x-8,y+5);ctx.fill();
      ctx.font='17px Abril';ctx.textAlign='left';ctx.lineWidth=6;ctx.lineJoin='round';ctx.strokeStyle=cream;ctx.strokeText('2,850 m',x+14,y+6);ctx.fillStyle=night;ctx.fillText('2,850 m',x+14,y+6)}
  };
}});
