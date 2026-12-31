// tags: stamps, wax seals, identity, ancestors   needs: noise.js, orbital-lobes.js
// One mark for each ancestor, made from their number in the tree (father is 2n, mother is 2n+1, Cole is 1).
// The rim spells the family line from Cole outward, one mark for each generation: a bar for a father, a ring for a
// mother. No two numbers share a line, so no two seals can match. The middle is chosen by chance, seeded by the number.
//   sealOf(n) -> {n,gen,line:['f','m',...],side:'moon'|'cloud',motif,lobes,rnd}
//   drawSeal(ctx,n,size,{ink,accent,s}) draws it around 0,0.  s 0..1 inks it in, rim first
(window.VAULT??={}).sealOf=n=>{
  const bits=n.toString(2).slice(1),rnd=VAULT.rng(n*2654435761);
  for(let i=0;i<3;i++)rnd();                               // neighbours like 48 and 49 should look unrelated
  return{n,gen:bits.length,line:[...bits].map(b=>b==='1'?'m':'f'),side:bits[0]==='1'?'cloud':'moon',
    motif:['sprig','rose','petals'][Math.floor(rnd()*3)],lobes:3+Math.floor(rnd()*6),rnd};
};

// the edge of the seal: scalloped for the Cloud side, plain round for the Mooney side
VAULT.sealEdge=(n,size)=>{
  const cloud=VAULT.sealOf(n).side==='cloud';
  return Array.from({length:120},(_,i)=>{const a=i/120*Math.PI*2,r=size*(cloud?.95+.05*Math.abs(Math.sin(a*8)):1);return[Math.cos(a)*r,Math.sin(a)*r]});
};

VAULT.drawSeal=(ctx,n,size,{ink='#141a44',accent='#d7371f',s=1,weight=1}={})=>{
  const q=VAULT.sealOf(n),part=(a,b)=>Math.min(1,Math.max(0,(s-a)/(b-a))),w=size*.035*weight,T=Math.PI*2;
  const arc=(x,y,r,k=1)=>{ctx.beginPath();ctx.arc(x,y,Math.max(0,r),-Math.PI/2,-Math.PI/2+T*k)};
  ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=ink;
  ctx.lineWidth=w;arc(0,0,size*.62,part(0,.3));ctx.stroke();
  q.line.forEach((p,i)=>{                                  // read clockwise from the top
    if(part(.1,.5)<(i+.5)/q.gen)return;
    ctx.save();ctx.rotate(i/q.gen*T);ctx.lineWidth=w*1.5;
    if(p==='f'){ctx.beginPath();ctx.moveTo(0,-size*.70);ctx.lineTo(0,-size*.86);ctx.stroke()}
    else{arc(0,-size*.78,size*.065);ctx.stroke()}
    ctx.restore();
  });
  const g=part(.4,1);if(g<=0){ctx.restore();return q}
  ctx.lineWidth=w;
  if(q.motif==='rose'){
    const deep=.35+q.rnd()*.3,turns=2+Math.floor(q.rnd()*3),end=Math.ceil(360*g);
    ctx.beginPath();
    for(let i=0;i<=end;i++){const a=i/360*T*turns,r=size*.5*(1-deep/2+deep/2*Math.cos(a*(q.lobes+1/turns)));ctx.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}
    ctx.stroke();ctx.fillStyle=accent;arc(0,0,size*.09);ctx.fill();
  }else if(q.motif==='petals'){
    const l=1+q.lobes%3,m=Math.min(l,Math.floor(q.rnd()*(l+1)));ctx.rotate(q.rnd()*.8-.4);
    VAULT.orbitalLobes(l,m,size*.52*g,120).forEach(o=>{ctx.beginPath();o.points.forEach(p=>ctx.lineTo(...p));ctx.closePath();if(o.sign<0)ctx.fill();ctx.stroke()});
    ctx.fillStyle=accent;arc(0,0,size*.08*g);ctx.fill();
  }else{                                                   // a sprig, with a pair of leaves for every two generations
    const bend=(q.rnd()-.5)*.5,pairs=2+Math.floor(q.gen/3),fat=.28+q.rnd()*.22,at=u=>[bend*size*.5*Math.sin(u*2.6),size*(.46-.92*u)];
    ctx.beginPath();for(let u=0;u<=g;u+=.05)ctx.lineTo(...at(u));ctx.stroke();
    for(let i=0;i<pairs;i++)for(const d of[-1,1]){
      const u=.16+i/pairs*.62;if(u>g)continue;
      const[x,y]=at(u),len=size*(.42-.2*u),a=-Math.PI/2+d*.95,c=Math.cos(a),z=Math.sin(a);
      ctx.beginPath();ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+c*len*.5-z*len*fat,y+z*len*.5+c*len*fat,x+c*len,y+z*len);
      ctx.quadraticCurveTo(x+c*len*.5+z*len*fat,y+z*len*.5-c*len*fat,x,y);d<0?ctx.fill():ctx.stroke();
    }
    if(g>.95){ctx.fillStyle=accent;arc(...at(1),size*.08);ctx.fill()}
  }
  ctx.restore();return q;
};
