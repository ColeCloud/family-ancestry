LAB.add({title:'Paper spine',uses:'scallop-cut, circuit-route, orbital-lobes, ink-edge',paper:'night',
note:'Closest to the site today: a cut-paper stem with leaves, then square brass corners, then big flat petals.',
make(w,h){
  const {cream,gold,red,shade,night}=LAB.ink,S=VAULT.smooth,mid=[];
  // one centre line: a wave at the top, 45 degree jogs in the middle, a wave with petals at the end
  const jog=y=>{const u=((y-h*.36)/60)%2,v=u<1?u:2-u;return(Math.min(1,Math.max(0,v*2-.5))*2-1)*15};
  const x=y=>{const k=S(h*.32,h*.39,y)*(1-S(h*.66,h*.72,y));return w/2+Math.sin(y/27)*24*(1-k)+jog(y)*k};
  for(let y=-6;y<=h+6;y+=2)mid.push([x(y),y]);
  const side=(d,upto)=>mid.filter(p=>p[1]<=upto).map(([a,b])=>[a+d*(5.5-b/h*1.5),b]);
  const parts=[];
  for(let i=0;i<9;i++){const y=12+i*10.5,d=i%2?1:-1;parts.push({y,kind:'leaf',d,len:34+((i*7)%4)*5})}
  for(let i=0;i<6;i++){const y=h*.40+i*13.5,d=i%2?1:-1;parts.push({y,kind:'pad',d,len:20+(i*5%3)*9})}
  parts.push({y:h*.735,kind:'orb',l:1,m:0,r:32,a:1.1},{y:h*.90,kind:'orb',l:2,m:1,r:38,a:.2});
  parts.forEach(p=>{if(p.kind==='orb')p.lobes=VAULT.orbitalLobes(p.l,p.m,p.r).map(q=>VAULT.inkEdge(q.points,{wobble:1}))});
  const scaled=(q,k)=>q.map(([a,b])=>[a*k,b*k]);
  return(ctx,t,s)=>{
    const upto=s*(h+30);
    for(const p of parts){
      const g=S(0,26,upto-p.y),px=x(p.y);if(g<=0)continue;
      const sway=Math.sin(t*.9+p.y*.05)*.07;
      if(p.kind==='leaf'){
        const a=(p.d>0?-.35:Math.PI+.35)+sway;
        VAULT.layer(ctx,c=>VAULT.leaf(c,px,p.y,a,p.len*g,p.len*.36*g,p.d*.15),{fill:p.y%3<1.5?cream:'#eee1b8',under:'#2a326f',lift:3});
        ctx.strokeStyle=shade;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px,p.y);ctx.lineTo(px+Math.cos(a)*p.len*.75*g,p.y+Math.sin(a)*p.len*.75*g);ctx.stroke();
      }else if(p.kind==='pad'){
        const l=p.len*g,ex=px+p.d*l,ey=p.y+l*.5;
        ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.lineJoin='miter';ctx.beginPath();ctx.moveTo(px,p.y);ctx.lineTo(px+p.d*l*.5,p.y+l*.5);ctx.lineTo(ex,ey);ctx.stroke();
        VAULT.layer(ctx,c=>{c.beginPath();c.arc(ex,ey,6*g,0,7)},{fill:gold,under:'#2a326f',lift:2.5});
        ctx.fillStyle=night;ctx.beginPath();ctx.arc(ex,ey,2.3*g,0,7);ctx.fill();
      }else{
        ctx.save();ctx.translate(px,p.y);ctx.rotate(p.a+sway*1.6);
        // paper laid on paper: each sheet is a smaller cut of the same petal
        for(const[k,odd,even]of[[1,cream,red],[.74,'#eee1b8','#ff7a5c'],[.46,gold,gold]])
          p.lobes.forEach((q,i)=>VAULT.layer(ctx,c=>VAULT.trace(c,scaled(q,k*g)),{fill:i%2?even:odd,under:k===1?'#2a326f':i%2?'#a82a17':shade,lift:k===1?3:1.4}));
        ctx.restore();
      }
    }
    const l=side(-1,upto),r=side(1,upto).reverse();
    if(l.length>1)VAULT.layer(ctx,c=>VAULT.trace(c,[...l,...r]),{fill:cream,under:'#2a326f',lift:3});
    parts.filter(p=>p.kind==='orb').forEach(p=>{const g=S(10,30,upto-p.y);if(g>0){ctx.fillStyle=red;ctx.beginPath();ctx.arc(x(p.y),p.y,6*g,0,7);ctx.fill()}});
  };
}});
