// #current: a divider. Loose lines snap to 45 degree wiring from left to right, with gold sparks running along them.
ART.scene('current',{needs:['curl-flow','circuit-route'],make(w,h){
  const {night,gold,white,sea}=ART.ink,S=VAULT.smooth,rnd=VAULT.rng(5);
  const angle=(x,y)=>VAULT.snapAngle(VAULT.fbm(x*.011,y*.02,2,4)*2.4,S(w*.25,w*.55,x));
  const lines=VAULT.evenLines(w,h,angle,{gap:8,step:3,max:Math.round(w/7),tries:Math.round(w*1.3),min:14,rnd}).map((p,i)=>({p,k:rnd(),run:rnd()*300,x:Math.min(p[0][0],p.at(-1)[0])}));
  return(ctx,t,s)=>{
    const upto=s*w*1.2,part=q=>q.p.slice(0,Math.max(0,Math.ceil((upto-q.x)/3)));ctx.lineCap=ctx.lineJoin='round';
    for(const[c,lw,f]of[[white,2.6,q=>q.k>.7],[sea,1.4,q=>q.k<=.35],[night,2,q=>q.k>.35&&q.k<=.7]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(const q of lines)if(f(q))part(q).forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke()}
    ctx.strokeStyle=night;ctx.lineWidth=1.6;ctx.fillStyle=white;for(const q of lines)if(q.x>w*.5&&q.k>.35&&upto>q.x){ctx.beginPath();ctx.arc(...q.p[0],2.8,0,7);ctx.fill();ctx.stroke()}
    ctx.fillStyle=gold;ctx.lineWidth=1;lines.forEach((q,i)=>{if(i%5)return;const p=part(q),at=Math.floor((t*24+q.run)%(q.p.length+40));if(at<p.length){ctx.beginPath();ctx.arc(...p[at],3.4,0,7);ctx.fill();ctx.stroke()}});
  };
}});
