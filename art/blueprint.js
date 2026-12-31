// #blueprint: for William Stewart Cloud's candy patent, 1953. Drafting lines unfold into a machine: hopper, rollers, belt, sweets.
// An imagined drawing in the manner of a patent plate, not a copy of his.
ART.scene('blueprint',{needs:[],make(w,h){
  const {sea,cream,gold,red}=ART.ink,u=h/230,cx=w/2,S=VAULT.smooth;
  const L=(...p)=>({p}),C=(x,y,r)=>({p:Array.from({length:41},(_,i)=>[x+Math.cos(i/40*6.2832)*r,y+Math.sin(i/40*6.2832)*r])});
  // in a 340 x 230 space around the middle, in the order a draftsman would rule them
  const shapes=[L([-150,176],[150,176]),L([-128,150],[128,150]),L([-128,176],[128,176]),C(-128,163,13),C(128,163,13),L([-96,34],[-34,34],[-52,78],[-78,78],[-96,34]),
    L([-78,78],[-78,96]),L([-52,78],[-52,96]),C(-82,108,13),C(-50,108,13),L([-66,122],[-66,150]),C(6,104,24),C(6,104,7),L([6,80],[6,60],[64,60],[64,92]),L([50,92],[78,92],[78,134],[50,134],[50,92]),L([64,134],[64,148]),
    L([-110,176],[-110,204]),L([110,176],[110,204]),L([-122,204],[-98,204]),L([98,204],[122,204])];
  const marks=[[-96,34,-140,34,'1'],[6,80,-10,44,'2'],[78,112,122,96,'3'],[128,150,146,130,'4']],len=shapes.map(q=>q.p.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-q.p[i][0],p[1]-q.p[i][1]),0));
  return(ctx,t,s)=>{
    ctx.fillStyle=sea;ctx.fillRect(0,0,w,h);ctx.strokeStyle='#146086';ctx.lineWidth=1;ctx.beginPath();
    for(let x=cx%16;x<w;x+=16){ctx.moveTo(x,0);ctx.lineTo(x,h)}for(let y=8;y<h;y+=16){ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke();
    ctx.translate(cx,0);const f=Math.min(u,w/330);ctx.scale(f,f);ctx.translate(0,(h/f-230)/2);ctx.strokeStyle=cream;ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=2;
    shapes.forEach((q,i)=>{const k=S(0,1,s*3-i*.1);if(k<=0)return;ctx.setLineDash([len[i]*k,len[i]+9]);ctx.beginPath();q.p.forEach(p=>ctx.lineTo(...p));ctx.stroke()});ctx.setLineDash([]);
    if(s<.9)return;
    for(const[x,y,r,d]of[[6,104,24,1],[-82,108,13,1.8],[-50,108,13,-1.8]]){ctx.beginPath();for(let i=0;i<6;i++){const a=t*d*.8+i*1.047;ctx.moveTo(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35);ctx.lineTo(x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85)}ctx.lineWidth=1.4;ctx.stroke()}
    for(let i=0;i<8;i++){const x=-64+((t*16+i*26)%200);if(x>126)continue;const cut=x>64;ctx.fillStyle=cut?(i%2?red:gold):cream;if(cut){ctx.beginPath();ctx.arc(x,142,7,0,7);ctx.fill();ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+6,137);ctx.lineTo(x+12,132);ctx.stroke()}else ctx.fillRect(x-9,137,18,11)}
    ctx.fillStyle=cream;ctx.font='15px Alegreya';ctx.textAlign='center';ctx.lineWidth=1;for(const[a,b,x,y,n]of marks){ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo((a+x)/2,y,x,y);ctx.stroke();ctx.fillText(n,x+(x>a?8:-8),y+5)}
  };
}});
