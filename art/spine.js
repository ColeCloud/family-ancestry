// #spine: runs beside the whole tree. It starts at today's end as brass circuit traces and, going back in time,
// loosens into a vine. Each generation opens a node: the electron petals gain a pair with every step back.
ART.scene('spine',{needs:['circuit-route','orbital-lobes','scallop-cut'],moves:false,make(w,h,canvas){
  const {gold,cream,red,night}=ART.ink,S=VAULT.smooth,rnd=VAULT.rng(32),mid=w*.5,top=canvas.getBoundingClientRect().top;
  const nodes=[...canvas.closest('.gens').querySelectorAll('summary')].map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2-top});
  const vine=y=>S(h*.35,h*.75,y),line=[[mid,0]];let a=Math.PI/2,x=mid,y=0;
  while(y<h){                                              // one walk: hard 45 degree turns above, a slow sway below
    const k=vine(y),pull=(mid-x)/w*2.4,sway=Math.PI/2-Math.sin(y*.035)*.75-pull*.5;
    if(!(line.length%4)){const r=rnd();a=Math.PI/2+(Math.abs(x-mid)>w*.17?Math.sign(x-mid):r<.3?1:r<.6?-1:0)*Math.PI/4}
    if(nodes.some(n=>Math.abs(n-y)<26))a=Math.PI/2+Math.max(-1,Math.min(1,(x-mid)/9))*Math.PI/4;
    const b=a*(1-k)+sway*k;x+=Math.cos(b)*4;y+=Math.sin(b)*4;line.push([x,y])}
  const buds=[];line.forEach(([px,py],i)=>{if(i%9||nodes.some(n=>Math.abs(n-py)<30)||py<14)return;buds.push({x:px,y:py,d:buds.length%2?1:-1,k:vine(py),r:rnd()})});
  const petals=nodes.map((n,i)=>({y:n,lobes:VAULT.orbitalLobes(i+1,Math.min(i,2),w*.36)}));
  // the thumb is the pen: ink follows the middle of the screen, not the top of the canvas
  let drawn=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const paint=()=>{const ctx=canvas.getContext('2d'),r=canvas.getBoundingClientRect(),upto=calm?h+60:Math.max(drawn,innerHeight*.78-r.top);if(upto===drawn&&!calm)return;drawn=upto;
    ctx.clearRect(0,0,w,h);ctx.lineCap=ctx.lineJoin='round';
    for(let i=1;i<line.length&&line[i][1]<upto;i++){const k=vine(line[i][1]);ctx.strokeStyle=k<.5?gold:cream;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(...line[i-1]);ctx.lineTo(...line[i]);ctx.stroke()}
    for(const b of buds){const g=S(0,30,upto-b.y);if(g<=0)continue;
      if(b.k<.42){const l=w*.24*g;ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();
        if(b.r<.4)for(const o of[-3.5,0,3.5]){ctx.moveTo(b.x-5,b.y+o);ctx.lineTo(b.x+5,b.y+o)}   // resistor ticks
        else{ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+b.d*l,b.y+l);ctx.stroke();ctx.beginPath();ctx.arc(b.x+b.d*(l+2),b.y+l+2,3,0,7)}ctx.stroke()}
      else{ctx.fillStyle=cream;VAULT.leaf(ctx,b.x,b.y,b.d>0?.5:Math.PI-.5,w*.36*g,w*.15*g,b.d*.15);ctx.fill()}}
    for(const p of petals){const g=S(0,40,upto-p.y);if(g<=0)continue;ctx.save();ctx.translate(mid,p.y);ctx.fillStyle=night;ctx.beginPath();ctx.arc(0,0,w*.42*g,0,7);ctx.fill();ctx.scale(g,g);
      p.lobes.forEach(l=>{ctx.beginPath();l.points.forEach(q=>ctx.lineTo(...q));ctx.closePath();ctx.fillStyle=l.sign>0?cream:gold;ctx.fill()});ctx.fillStyle=red;ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.fill();ctx.restore()}
  };
  canvas.repaint?.stop();const on=()=>paint();addEventListener('scroll',on,{passive:true});canvas.repaint={stop:()=>removeEventListener('scroll',on)};
  return paint;
}});
