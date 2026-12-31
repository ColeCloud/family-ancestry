// #struck-name: Erik's page in the Hedemora parish book. The pen strikes out "Bengtson" and writes "Bergstrand".
ART.scene('struck-name',{needs:['paper-grain','ink-edge'],moves:false,make(w,h){
  const {night,red,cream,shade}=ART.ink,grain=VAULT.paperGrain({tint:cream}),S=VAULT.smooth,u=h/230,x0=w*.20;let paper;
  const hand=(ctx,text,x,y,size,k,color)=>{                 // a slanted hand: each letter sits a little off the line, always the same way
    ctx.font=`${size}px Alegreya`;ctx.textAlign='left';ctx.fillStyle=color;const jit=VAULT.rng(text.length*7),full=ctx.measureText(text).width+text.length*.8;let cx=0;
    ctx.save();ctx.beginPath();ctx.rect(x-6,y-size*1.1,(full+14)*k,size*1.6);ctx.clip();
    for(const c of text){ctx.save();ctx.translate(x+cx,y+(jit()-.5)*2.5);ctx.transform(1,0,-.28,1,0,0);ctx.rotate((jit()-.5)*.08);ctx.fillText(c,0,0);ctx.restore();cx+=ctx.measureText(c).width+.8}
    ctx.restore();return[x+full*k,full]};
  const big=Math.min(52*u,w*.145),strike=(y,seed,len)=>Array.from({length:70},(_,i)=>[x0-6+i/69*(len+14),y+VAULT.fbm(i*.11,seed,3,5)*12*u-i*.07]);
  const rules=Array.from({length:8},(_,i)=>VAULT.inkEdge([[8,(24+i*27)*u],[w-8,(24+i*27)*u]],{wobble:.8,closed:false,seed:i}));
  const pen=(ctx,p,k)=>{for(let i=1;i<p.length*k;i++){ctx.lineWidth=1.8+2*Math.sin(i/p.length*Math.PI)+VAULT.noise(i*.3,2)*.6;ctx.beginPath();ctx.moveTo(...p[i-1]);ctx.lineTo(...p[i]);ctx.stroke()}};
  return(ctx,t,s)=>{
    ctx.fillStyle=paper??=ctx.createPattern(grain,'repeat');ctx.fillRect(0,0,w,h);
    ctx.strokeStyle=shade;ctx.lineWidth=.9;for(const r of rules)VAULT.trace(ctx,r,false).stroke();
    ctx.strokeStyle=red;ctx.beginPath();for(const x of[x0-22,x0-18]){ctx.moveTo(x,10);ctx.lineTo(x,h-10)}ctx.stroke();
    hand(ctx,'Erik',x0,75*u,big,1,night);const[,len]=hand(ctx,'Bengtson',x0,129*u,big*.86,1,night);
    ctx.strokeStyle=night;ctx.lineCap='round';pen(ctx,strike(114*u,1,len),S(.2,.4,s));pen(ctx,strike(120*u,8,len),S(.38,.5,s));
    const k=S(.52,.95,s),[end]=hand(ctx,'Bergstrand',x0,186*u,big,k,red);
    if(k>0&&k<1){ctx.save();ctx.translate(end,180*u);ctx.rotate(.6);ctx.scale(1.5,1.5);ctx.fillStyle=night;ctx.beginPath();for(const p of[[0,0],[-4,-15],[-2.5,-60],[2.5,-60],[4,-15]])ctx.lineTo(...p);ctx.fill();ctx.strokeStyle=cream;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(0,-14);ctx.stroke();ctx.restore()}
  };
}});
