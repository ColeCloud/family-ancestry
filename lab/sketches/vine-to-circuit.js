LAB.add({title:'Vine to circuit',uses:'space-colonize, circuit-route, orbital-lobes, hatch-strokes',paper:'cream',
note:'One plant grows down the page. Its limbs turn to brass traces with resistor ticks, then open into electron petals.',
make(w,h){
  const {night,gold,red,cream}=LAB.ink,rnd=VAULT.rng(12),S=VAULT.smooth,light=[];
  for(let y=6;y<h-28;y+=7)light.push([w/2+Math.sin(y/34)*13,y]);
  for(let i=0;i<300;i++){const y=14+rnd()*(h-46);light.push([w/2+(rnd()+rnd()-1)*w*.92,y])}
  const nodes=VAULT.spaceColonize(light.filter(p=>p[0]>12&&p[0]<w-12),[[w/2,0]],{step:5,reach:40,eat:6,tip:.6,thicken:2.5});
  // rebuild each limb from its parent, turning its heading toward 45 degrees the lower it sits
  const bend=y=>S(h*.30,h*.46,y),pos=[];
  nodes.forEach((n,i)=>{
    if(n.parent<0){pos[i]=[n.x,n.y];return}
    const q=nodes[n.parent],p=pos[n.parent],k=bend(n.y),a=Math.atan2(n.y-q.y,n.x-q.x),b=VAULT.snapAngle(a,k);
    // drift back toward the grown position so that the plant keeps its shape
    const x=p[0]+Math.cos(b)*5,y=p[1]+Math.sin(b)*5;
    pos[i]=[x+(n.x-x)*.12*(1-k),y+(n.y-y)*.12*(1-k)];
  });
  const end=Math.max(...nodes.map(n=>n.born)),tips=nodes.map((n,i)=>({...n,i})).filter(n=>n.tip&&n.parent>=0);
  const heading=n=>{const p=pos[n.parent],q=pos[n.i];return Math.atan2(q[1]-p[1],q[0]-p[0])};
  const flowers=[];                                         // petals need room, so skip crowded tips
  tips.filter(n=>n.y>h*.72).sort((a,b)=>b.y-a.y).forEach(n=>{const p=pos[n.i];if(p[0]>14&&p[0]<w-14&&p[1]<h-14&&flowers.every(f=>Math.hypot(f.p[0]-p[0],f.p[1]-p[1])>26))
    flowers.push({p,born:n.born,a:heading(n)+Math.PI/2,lobes:VAULT.orbitalLobes(2,flowers.length%3,15)})});
  flowers.forEach(f=>f.hatch=f.lobes.map(l=>VAULT.hatch(l.points,{gap:2,dash:3})));
  const isFlower=n=>flowers.some(f=>f.p===pos[n.i]);
  return(ctx,t,s)=>{
    const now=s*(end+14),open=n=>S(0,12,now-n.born);
    ctx.lineCap='round';
    for(const brass of[0,1])nodes.forEach((n,i)=>{
      if(n.parent<0||n.born>now)return;
      const k=bend(n.y),p=pos[n.parent],q=pos[i],r=Math.min(6,n.r*(1-.45*k)+.5);
      if(!brass){ctx.strokeStyle=night;ctx.lineWidth=r+(k>.5?1.5:0)}
      else if(k>.5&&r>.6){ctx.strokeStyle=gold;ctx.lineWidth=Math.max(.8,r-.2)}
      else if(k<=.5&&r>2.4){ctx.strokeStyle=cream;ctx.lineWidth=.7}   // a burin highlight on the lit side
      else return;
      const o=brass&&k<=.5?-r*.2:0;
      ctx.beginPath();ctx.moveTo(p[0]+o,p[1]+o);ctx.lineTo(q[0]+o,q[1]+o);ctx.stroke();
      if(brass&&k>.9&&i%19===0){                            // resistor ticks across the trace
        const a=Math.atan2(q[1]-p[1],q[0]-p[0]),c=Math.cos(a),z=Math.sin(a);ctx.strokeStyle=night;ctx.lineWidth=1;
        for(const d of[-3,0,3]){ctx.beginPath();ctx.moveTo(q[0]+c*d-z*4,q[1]+z*d+c*4);ctx.lineTo(q[0]+c*d+z*4,q[1]+z*d-c*4);ctx.stroke()}
      }
    });
    for(const n of tips){
      const g=open(n),p=pos[n.i],k=bend(n.y);
      if(g<=0||isFlower(n))continue;
      if(k<.5){const a=heading(n)+Math.sin(t*.8+n.i)*.06;ctx.fillStyle=night;VAULT.leaf(ctx,...p,a,12*g,4.6*g);ctx.fill();
        ctx.strokeStyle=cream;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(p[0]+Math.cos(a)*9*g,p[1]+Math.sin(a)*9*g);ctx.stroke()}
      else{ctx.beginPath();ctx.arc(...p,2.6*g,0,7);ctx.fillStyle=cream;ctx.fill();ctx.strokeStyle=night;ctx.lineWidth=1.3;ctx.stroke()}
    }
    for(const f of flowers){
      const g=open(f);if(g<=0)continue;
      ctx.save();ctx.translate(...f.p);ctx.rotate(f.a+Math.sin(t*.5+f.born)*.08);ctx.scale(g,g);
      f.lobes.forEach((l,i)=>{VAULT.trace(ctx,l.points);ctx.fillStyle=l.sign>0?cream:gold;ctx.fill();ctx.strokeStyle=night;ctx.lineWidth=1.1;ctx.stroke();
        VAULT.drawHatch(ctx,f.hatch[i],{ink:night,width:.9})});
      ctx.beginPath();ctx.arc(0,0,2.2,0,7);ctx.fillStyle=red;ctx.fill();ctx.restore();
    }
  };
}});
