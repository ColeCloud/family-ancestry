// #ink-bleed: slander on paper. Ink soaks into the sheet and spreads (Gray-Scott reaction-diffusion).
// Drag a finger or the mouse across it to spill more. The page still scrolls: the canvas only listens.
ART.scene('ink-bleed',{needs:['reaction-diffusion','contour-march'],make(w,h,canvas){
  const {night,red}=ART.ink,cell=Math.max(2.6,w/320),cols=Math.ceil(w/cell),rows=Math.ceil(h/cell),S=VAULT.smooth,rnd=VAULT.rng(1660);
  const edge=(x,y)=>S(.13,.03,Math.min(y,1-y))*.05+S(.03,.0,Math.min(x,1-x))*.05;
  const rd=VAULT.reactionDiffusion(cols,rows,{da:.62,db:.31,feed:x=>.036+.017*x,kill:(x,y)=>.0632-.001*x+edge(x,y)});
  // the first spill is a line of writing: loops and strokes that then run together
  for(let i=0;i<26;i++){const u=.06+i/26*.88;rd.seed(u*cols,rows*(.5+.2*Math.sin(i*1.9)),1.4+rnd()*1.8)}
  let steps=0,spill=[];const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,end=2600;
  canvas.parentElement.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();spill.push([(e.clientX-r.left)/cell,(e.clientY-r.top)/cell])},{passive:true});
  let shape=null;
  return()=>{
    const ctx=canvas.getContext('2d');
    for(const[x,y]of spill.slice(-3)){rd.seed(x,y,2.4);steps=Math.min(steps,end-500)}spill=[];
    if(steps<end||!shape){const n=calm?end:Math.min(12,end-steps);rd.step(n);steps+=n;shape={v:rd.b,cols,rows,cell}}
    ctx.clearRect(0,0,w,h);ctx.fillStyle=ctx.strokeStyle=night;ctx.lineCap='round';ctx.beginPath();
    for(let j=1;j<rows-1;j++)for(let q=1;q<cols-1;q++){if(rd.b[j*cols+q]<.2)continue;const a=q;while(q<cols-1&&rd.b[j*cols+q]>=.2)q++;ctx.rect((a-.5)*cell,(j-.5)*cell,(q-a)*cell,cell+.2)}
    ctx.fill();
    for(const[l,lw]of[[.2,cell*1.15],[.08,.8]]){const g=VAULT.contour(shape,l);ctx.beginPath();for(let k=0;k<g.length;k+=4){ctx.moveTo(g[k],g[k+1]);ctx.lineTo(g[k+2],g[k+3])}ctx.lineWidth=lw;ctx.stroke()}
  };
}});
