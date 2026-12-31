LAB.add({title:'Woven line',uses:'truchet-weave',paper:'red',
note:'A single tile, turned at random. Round knots at the top become 45 degree board traces, then close into orbits.',
make(w,h){
  const {cream,gold,red,night}=LAB.ink,z=15,cols=w/z,rows=h/z,rnd=VAULT.rng(31),S=VAULT.smooth,strokes=[],orbits=[];
  const reach=y=>.30+.20*Math.sin(y/h*7+1)+.12*S(.6,1,y/h);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const x=i*z,y=j*z,far=Math.abs(x+z/2-w/2)/w;
    if(far>reach(y))continue;
    const k=S(h*.28,h*.45,y),low=S(h*.62,h*.74,y);
    // a checkerboard of flips makes every tile close into circles, so order takes over near the bottom
    const flip=rnd()<low?(i+j)%2===0:rnd()<.5;
    VAULT.truchetTile(x,y,z,flip,k*(1-low)).forEach(p=>strokes.push({p,y,gold:rnd()<.16&&low<.5}));
    if(low>.9&&(i+j)%2&&far<.36)orbits.push([x+z,y,rnd()*6.28]);
  }
  return(ctx,t,s)=>{
    const upto=s*(h+40);
    for(const q of strokes){
      const g=Math.min(1,(upto-q.y)/24);if(g<=0)continue;
      VAULT.weave(ctx,[q.p.slice(0,Math.max(2,Math.ceil(q.p.length*g)))],{ink:q.gold?gold:cream,paper:red,width:4.4,gap:1.2});
    }
    // a thin night line down the middle of each strand makes it a wire
    ctx.strokeStyle=night;ctx.lineWidth=.9;ctx.beginPath();
    for(const q of strokes)if(q.y>h*.3&&upto-q.y>24)q.p.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));
    ctx.stroke();
    for(const[x,y,a]of orbits)if(upto-y>30){
      ctx.fillStyle=night;ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill();
      ctx.fillStyle=gold;ctx.beginPath();ctx.arc(x+Math.cos(a+t*1.4)*z/2,y+Math.sin(a+t*1.4)*z/2,2.7,0,7);ctx.fill();
    }
  };
}});
