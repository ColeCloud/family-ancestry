LAB.add({title:'Bengtson, struck out',uses:'ink-edge, paper-grain, noise',paper:'cream',
note:'Erik’s parish household book strikes out “Bengtson” and writes “Bergstrand”. Here the pen does it as you scroll.',
make(w,h){
  const {night,red,cream}=LAB.ink,grain=VAULT.paperGrain({tint:cream}),S=VAULT.smooth,rnd=VAULT.rng(44);let paper;
  // a slanted hand: each letter sits a little off the line, always in the same way
  const hand=(ctx,text,x,y,size,k,color)=>{
    ctx.font=`${size}px Alegreya`;ctx.textAlign='left';ctx.fillStyle=color;const jit=VAULT.rng(text.length*7),full=ctx.measureText(text).width+text.length*.6;let cx=0;
    ctx.save();ctx.beginPath();ctx.rect(x-6,y-size*1.1,(full+14)*k,size*1.6);ctx.clip();
    for(const c of text){ctx.save();ctx.translate(x+cx,y+(jit()-.5)*2);ctx.transform(1,0,-.28,1,0,0);ctx.rotate((jit()-.5)*.08);ctx.fillText(c,0,0);ctx.restore();cx+=ctx.measureText(c).width+.6}
    ctx.restore();return x+full*k;
  };
  const strike=(y,seed)=>Array.from({length:60},(_,i)=>[58+i/59*82,y+VAULT.fbm(i*.12,seed,3,5)*7-i*.05]);
  const cuts=[strike(124,1),strike(129,8)],rules=Array.from({length:9},(_,i)=>VAULT.inkEdge([[8,40+i*28],[w-8,40+i*28+(rnd()-.5)]],{wobble:.7,closed:false}));
  const pen=(ctx,p,k)=>{for(let i=1;i<p.length*k;i++){ctx.lineWidth=1.3+1.5*Math.sin(i/p.length*Math.PI)+VAULT.noise(i*.3,2)*.5;ctx.beginPath();ctx.moveTo(...p[i-1]);ctx.lineTo(...p[i]);ctx.stroke()}};
  return(ctx,t,s)=>{
    ctx.fillStyle=paper??=ctx.createPattern(grain,'repeat');ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#cdbf92';ctx.lineWidth=.8;for(const r of rules)VAULT.trace(ctx,r,false).stroke();
    ctx.strokeStyle=red;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(36,12);ctx.lineTo(36,h-12);ctx.moveTo(39,12);ctx.lineTo(39,h-12);ctx.stroke();
    hand(ctx,'Erik',58,93,30,1,night);hand(ctx,'Bengtson',58,134,24,1,night);
    ctx.strokeStyle=night;ctx.lineCap='round';pen(ctx,cuts[0],S(.12,.32,s));pen(ctx,cuts[1],S(.30,.42,s));
    const k=S(.46,.88,s),end=hand(ctx,'Bergstrand',52,176,24,k,red);
    if(k>0&&k<1){                                          // the nib, only while it writes
      ctx.save();ctx.translate(end,172);ctx.rotate(.6);ctx.fillStyle=night;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-4,-15);ctx.lineTo(-2.5,-46);ctx.lineTo(2.5,-46);ctx.lineTo(4,-15);ctx.closePath();ctx.fill();ctx.strokeStyle=cream;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(0,-14);ctx.stroke();ctx.restore()}
    ctx.fillStyle=night;ctx.font='11px Alegreya';ctx.textAlign='left';ctx.fillText('Hedemora parish, Dalarna',50,h-30);
  };
}});
