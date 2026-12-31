LAB.add({title:'Current',uses:'curl-flow, circuit-route',paper:'day',
note:'Loose sea lines find their channel, snap to wiring, and end circling two atoms. Gold sparks run along them.',
make(w,h){
  const {night,gold,red,white,sea}=LAB.ink,S=VAULT.smooth,rnd=VAULT.rng(5),atoms=[[w*.34,h*.80,1],[w*.70,h*.885,-1]];
  const angle=(x,y)=>{
    const drift=Math.PI/2+VAULT.fbm(x*.013,y*.011,2,4)*2.6;             // mostly down the page
    const wired=VAULT.snapAngle(drift,S(h*.30,h*.42,y));
    let ox=0,oy=0;
    for(const[a,b,d]of atoms){const r=Math.hypot(x-a,y-b)+1,f=Math.exp(-r/24);ox+=-(y-b)/r*f*d;oy+=(x-a)/r*f*d}
    const k=S(h*.62,h*.74,y);
    return Math.atan2(Math.sin(wired)*(1-k)+oy*4*k,Math.cos(wired)*(1-k)+ox*4*k);
  };
  const lines=VAULT.evenLines(w,h,angle,{gap:6.5,step:2,max:110,tries:1500,min:12,rnd,inside:(x,y)=>x>6&&x<w-6})
    .map((p,i)=>({p,y:Math.min(...p.map(q=>q[1])),heavy:rnd(),run:rnd()*9,spark:i%4===0}));
  return(ctx,t,s)=>{
    const upto=s*(h+60);ctx.lineCap='round';ctx.lineJoin='round';
    const part=q=>q.p.slice(0,Math.max(0,Math.ceil((upto-q.y)/2)));
    for(const[color,width,pick]of[[white,2.4,q=>q.heavy>.72],[sea,1.3,q=>q.heavy<=.4],[night,2,q=>q.heavy>.4&&q.heavy<=.72]]){
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
      for(const q of lines)if(pick(q))part(q).forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));
      ctx.stroke();
    }
    ctx.lineWidth=1.6;ctx.strokeStyle=night;                              // solder points where wires begin
    for(const q of lines)if(q.y>h*.36&&q.y<h*.66&&upto>q.y&&q.heavy>.4){ctx.beginPath();ctx.arc(...q.p[0],2.4,0,7);ctx.fillStyle=white;ctx.fill();ctx.stroke()}
    ctx.fillStyle=gold;ctx.lineWidth=1;
    for(const q of lines)if(q.spark){const p=part(q),i=Math.floor((t*22+q.run*30)%(q.p.length+30));if(i<p.length){ctx.beginPath();ctx.arc(...p[i],3,0,7);ctx.fill();ctx.stroke()}}
    for(const[x,y]of atoms){const g=S(0,40,upto-y);ctx.beginPath();ctx.arc(x+2,y+2.5,8*g,0,7);ctx.fillStyle=night;ctx.fill();ctx.beginPath();ctx.arc(x,y,8*g,0,7);ctx.fillStyle=red;ctx.fill()}
  };
}});
