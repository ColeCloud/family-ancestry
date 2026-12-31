LAB.add({title:'Ink bleed',uses:'reaction-diffusion, contour-march, paper-grain',paper:'cream',
note:'A pen stroke soaks into rag paper and keeps growing: spots near the top, a coral maze below. It settles, then rests.',
make(w,h){
  const {night,red,cream}=LAB.ink,cell=2,cols=w/cell,rows=h/cell,S=VAULT.smooth;
  const rd=VAULT.reactionDiffusion(cols,rows,{da:.62,db:.31,
    feed:(x,y)=>.034+.020*S(.25,.85,y),                      // from dividing spots to a coral maze
    kill:(x,y)=>.0635-.0015*S(.25,.85,y)+.010*S(.24,.5,Math.abs(x-.5+.10*Math.sin(y*7)))+.05*S(.10,.02,Math.min(x,1-x,y,1-y))});   // too dry to grow at the margins
  const pen=y=>w/2+Math.sin(y/h*7)*w*.10,rnd=VAULT.rng(3);
  for(let y=8;y<h-6;y+=9)rd.seed((pen(y)+(rnd()-.5)*12)/cell,y/cell,1.6+rnd()*2.2);
  const grain=VAULT.paperGrain({tint:cream,level:.04}),shots=[];
  const outline=()=>{const g={v:Float32Array.from(rd.b),cols,rows,cell};return g};
  // keep twelve moments of the soak, so the slider can run it backward and forward for free
  const wanted=[60,140,260,420,640,920,1260,1660,2120,2640,3220,3900];let done=0;
  const grow=n=>{while(n-->0&&shots.length<wanted.length){rd.step(20);done+=20;if(done>=wanted[shots.length])shots.push(outline())}};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)grow(1e4);
  const blend={cols,rows,cell,v:new Float32Array(cols*rows)};let pattern;
  return(ctx,t,s)=>{
    grow(1);if(!shots.length)grow(4);
    const u=Math.min(shots.length-1,s*(wanted.length-1)),i=Math.floor(u),f=u-i,a=shots[i].v,b=(shots[i+1]||shots[i]).v;
    for(let k=0;k<a.length;k++)blend.v[k]=a[k]+(b[k]-a[k])*f;
    ctx.fillStyle=pattern??=ctx.createPattern(grain,'repeat');ctx.fillRect(0,0,w,h);
    // flat ink: fill each row run, then draw the clean contour over its steps
    ctx.fillStyle=night;ctx.beginPath();
    for(let j=1;j<rows-1;j++)for(let q=1;q<cols-1;q++){if(blend.v[j*cols+q]<.2)continue;const from=q;while(q<cols-1&&blend.v[j*cols+q]>=.2)q++;ctx.rect((from-.5)*cell,(j-.5)*cell,(q-from)*cell,cell+.2)}
    ctx.fill();
    for(const[level,width,color]of[[.2,2.4,night],[.09,.8,night]]){
      const g=VAULT.contour(blend,level);ctx.beginPath();for(let k=0;k<g.length;k+=4){ctx.moveTo(g[k],g[k+1]);ctx.lineTo(g[k+2],g[k+3])}
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke()}
    const y=s*h;ctx.fillStyle=red;ctx.beginPath();ctx.arc(pen(y),Math.min(h-8,Math.max(8,y)),4,0,7);ctx.fill();
  };
}});
