// One small demo per vault snippet, for lab.html#vault. Each shows the plain behavior, not a finished piece.
{
const {night,red,gold,sea,cream,day,white,shade}=LAB.ink,V=VAULT;
const line=(ctx,p,c=night,w=1.4)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin=ctx.lineCap='round';ctx.stroke()};
const lines=(ctx,g,c=night,w=1.2)=>{ctx.beginPath();for(let i=0;i<g.length;i+=4){ctx.moveTo(g[i],g[i+1]);ctx.lineTo(g[i+2],g[i+3])}ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
const circle=(r,n=60,x=0,y=0)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*r]);
const demo=(title,uses,paper,make)=>LAB.vault.push({title,uses,paper,make});
LAB.vault=[];

demo('Noise','noise.js','cream',(w,h)=>(ctx,t)=>{for(let y=10;y<h;y+=9)line(ctx,Array.from({length:46},(_,i)=>[i*4,y+V.fbm(i*.09,y*.02+t*.15,3)*26]))});
demo('Vines','space-colonize.js','cream',(w,h)=>{const r=V.rng(4),n=V.spaceColonize(Array.from({length:420},()=>[r()*w,r()*h*.86]),[[w/2,h]],{step:5,reach:60,eat:8,tip:.6}),end=Math.max(...n.map(q=>q.born));
  return(ctx,t,s)=>{for(const q of n)if(q.parent>=0&&q.born<=s*end)line(ctx,[[n[q.parent].x,n[q.parent].y],[q.x,q.y]],night,q.r)}});
demo('Fern','l-system.js','cream',(w,h)=>{const f=V.lSystem({jitter:.25,rnd:V.rng(2)}),[a,b,c,d]=f.box,k=Math.min((w-20)/(c-a),(h-20)/(d-b)),at=(x,y)=>[(x-(a+c)/2)*k+w/2,(y-d)*k+h-8];
  const g=f.segments.flatMap(q=>[...at(q[0],q[1]),...at(q[2],q[3])]);return(ctx,t,s)=>lines(ctx,g.slice(0,Math.floor(g.length/4*s)*4),night,.9)});
demo('Ruffle','differential-growth.js','cream',(w,h)=>{let g=null,last=2;const start=()=>V.differentialGrowth(circle(18,30,w/2,h/2),{rnd:V.rng(6),limit:620,inside:(x,y)=>x>8&&y>8&&x<w-8&&y<h-8});
  return(ctx,t,s)=>{if(!g||s<last)g=start();if(s===1)while(!g.done&&g.points.length<600&&last!==1){const n=g.points.length;g.step(10);if(n===g.points.length&&n>600)break}else g.step(2);last=s;V.trace(ctx,g.points);ctx.fillStyle=red;ctx.fill();ctx.strokeStyle=night;ctx.lineWidth=1.6;ctx.stroke()}});
demo('Tree rings','growth-rings.js','gold',(w,h)=>{const g=V.growthRings({rings:26,size:78,knots:[{angle:-.8,year:9,bulge:.3}],seed:4}),c=V.checks({size:80});
  return(ctx,t,s)=>{ctx.translate(w/2,h/2);for(const r of g)if(r.year<=s*26){V.trace(ctx,r.points);ctx.strokeStyle=night;ctx.lineWidth=.7+r.width*.22;ctx.stroke()}if(s===1)for(const q of c){V.trace(ctx,q);ctx.fillStyle=night;ctx.fill()}}});
demo('Sunflower','phyllotaxis.js','night',(w,h)=>(ctx,t)=>{ctx.translate(w/2,h/2);for(const q of V.phyllotaxis(340,84,{turn:V.GOLDEN+Math.sin(t*.12)*.0012})){ctx.beginPath();ctx.arc(q.x,q.y,q.r*(.4+.6*q.ring),0,7);ctx.fillStyle=q.ring<.35?red:gold;ctx.fill()}});
demo('Ink maze','reaction-diffusion.js','cream',(w,h)=>{const c=2.5,rd=V.reactionDiffusion(w/c,h/c,{feed:.029,kill:.057}),r=V.rng(2);for(let i=0;i<7;i++)rd.seed(r()*w/c,r()*h/c,4);let n=0;
  return ctx=>{const go=matchMedia('(prefers-reduced-motion:reduce)').matches?2600:12;if(n<2600){rd.step(go);n+=go}lines(ctx,V.contour({v:rd.b,cols:w/c,rows:h/c,cell:c},.2),night,1.6)}});
demo('Cells','voronoi-glass.js','night',(w,h)=>{const r=V.rng(9),p=V.relax(Array.from({length:60},()=>[r()*w,r()*h]),w,h,2),c=V.voronoi(p,w,h).map(q=>V.inset(q,1.6));
  return ctx=>c.forEach((q,i)=>{V.trace(ctx,q);ctx.fillStyle=[cream,cream,gold,day,cream,red][i%6];ctx.fill()})});
demo('Traces','circuit-route.js','sea',(w,h)=>{const g=V.circuitRoute(w,h,{cell:9,count:70,seed:3});return(ctx,t,s)=>g.forEach((q,i)=>{if(i>s*g.length)return;line(ctx,q.path,gold,2.2);if(q.via){const e=q.path.at(-1);ctx.beginPath();ctx.arc(...e,3.4,0,7);ctx.fillStyle=cream;ctx.fill()}})});
demo('Electron petals','orbital-lobes.js','cream',(w,h)=>{const g=[[1,0],[2,0],[2,1],[3,0],[3,1],[3,2]].map(([l,m],i)=>({x:w*(i%2?.73:.27),y:h*(.18+.32*Math.floor(i/2)),p:V.orbitalLobes(l,m,42)}));
  return(ctx,t)=>g.forEach((q,i)=>{ctx.save();ctx.translate(q.x,q.y);ctx.rotate(Math.sin(t*.4+i)*.3);q.p.forEach(l=>{V.trace(ctx,l.points);ctx.fillStyle=l.sign>0?red:gold;ctx.fill();ctx.strokeStyle=night;ctx.lineWidth=1.3;ctx.stroke()});ctx.restore()})});
demo('Electron shells','orbital-contours.glsl','cream',()=>LAB.shader(['orbital-contours'],`vec3 paint(vec2 p){float same=cos(T*.5)>0.?1.:-1.;
  float v=bond(p,vec2(90.,95.),vec2(90.,205.),1.,17.+3.*S,same);vec3 c=v>0.?mix(CREAM,GOLD,bands(v,3.)):mix(CREAM,DAY,bands(-v,3.));return mix(c,NIGHT,isoline(v,8.,1.6*K));}`));
demo('Sand plate','chladni.js','night',(w,h)=>{const r=V.rng(7),g=Array.from({length:1500},()=>[r()*2-1,r()*2-1]),f=[V.chladni(3,5,-1),V.chladni(4,5,1),V.chladni(2,7,-1)];let i=0,n=0;
  return(ctx,t,s)=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,k=calm?0:Math.floor(t/9)%3;if(k!==i){i=k;for(const q of g){q[0]=r()*2-1;q[1]=r()*2-1}}for(let j=0;j<(calm&&!n?120:1);j++)V.settle(g,f[i],{rnd:r});n++;ctx.fillStyle=cream;ctx.beginPath();for(const q of g)ctx.rect(w/2+q[0]*80,h/2+q[1]*80,1.4,1.4);ctx.fill()}});
demo('Pendulum','harmonograph.js','cream',(w,h)=>{const g=V.guilloche({lobes:14});return(ctx,t)=>{ctx.save();ctx.translate(w/2,92);line(ctx,V.harmonograph({px:[t*.1,.8],steps:1500,turns:26}).map(([x,y])=>[x*78,y*78]),night,.7);ctx.restore();ctx.translate(w/2,220);g.forEach(p=>line(ctx,p.map(([x,y])=>[x*74,y*74]),red,.7))}});
demo('Chaos dust','clifford-dust.js','cream',(w,h)=>{const g=V.cliffordDust(120,200,{hops:260000});return ctx=>V.stipple(ctx,g,{cell:1.5,ink:night,cut:.28})});
demo('Drift lines','curl-flow.js','day',(w,h)=>{const a=(x,y)=>{const[u,v]=V.curl(x,y,{scale:.014,seed:3});return Math.atan2(v,u)},g=V.evenLines(w,h,a,{gap:7,rnd:V.rng(3)});
  return(ctx,t)=>g.forEach((p,i)=>{line(ctx,p,i%5?night:white,i%5?1.3:2.6);const q=p[Math.floor(t*14+i*17)%p.length];ctx.beginPath();ctx.arc(...q,2,0,7);ctx.fillStyle=red;ctx.fill()})});
demo('Marble','domain-warp.glsl','cream',()=>LAB.shader(['domain-warp','hatch-dither'],`vec3 paint(vec2 p){vec3 v=warp(p*.014,3.,T);return mix(CREAM,NIGHT,phaseTone(v.x*16.,.35+v.y*.7));}`));
demo('Weave','truchet-weave.js','cream',(w,h)=>{const r=V.rng(5),g=[];for(let y=0;y<h;y+=30)for(let x=0;x<w;x+=30)g.push([x,y,r()<.5]);return(ctx,t)=>g.forEach(([x,y,f],i)=>V.weave(ctx,V.truchetTile(x,y,30,f,.5-.5*Math.cos(t*.5+y*.008)),{ink:i%7?night:red,paper:cream,width:7,gap:2}))});
demo('Contours','contour-march.js','sea',(w,h)=>(ctx,t)=>{const g=V.sampleField((x,y)=>V.fbm(x*.012,y*.012+t*.04,3,2),w,h,6);for(let l=-.6;l<.7;l+=.1)lines(ctx,V.contour(g,l),cream,Math.abs(l)<.05?2.2:.9)});
demo('Pen hatching','hatch-strokes.js','cream',(w,h)=>{const g=[circle(46,60,60,66),V.orbitalLobes(2,0,62).flatMap(l=>l.points).map(([x,y])=>[x+112,y+160]),circle(38,6,58,248)],k=g.map(p=>V.hatch(p,{gap:3.4}));return ctx=>g.forEach((p,i)=>{V.trace(ctx,p);ctx.strokeStyle=night;ctx.lineWidth=1.8;ctx.stroke();V.drawHatch(ctx,k[i])})});
demo('Print tones','hatch-dither.glsl','cream',()=>LAB.shader(['hatch-dither'],`vec3 paint(vec2 p){float tone=clamp(p.x/180.+.12*sin(T*.6),0.,1.);float i;if(p.y<100.)i=hatchTone(p,tone,5.);else if(p.y<200.)i=lineTone(p,vec2(.4,1.),tone,5.);else i=1.-step(bayer(p*K/3.),tone);
  if(abs(p.y-100.)<1.5||abs(p.y-200.)<1.5)i=1.;return mix(CREAM,NIGHT,i);}`));
demo('Cut edges','ink-edge.js','red',(w,h)=>{const box=(y,k)=>[[24,y],[156,y],[156,y+66],[24,y+66]],a=V.inkEdge(box(24),{wobble:3}),b=V.inkEdge(box(116),{wobble:6,scale:.03}),c=V.dryEdge(box(208),{wobble:2,bite:7,chance:.2,every:4,rnd:V.rng(3)});return ctx=>[a,b,c].forEach((p,i)=>{V.trace(ctx,p);ctx.fillStyle=[cream,night,cream][i];ctx.fill()})});
demo('Rag paper','paper-grain.js','cream',(w,h)=>{const g=V.paperGrain({tint:cream}),k=V.paperGrain({tint:cream,level:.14});return ctx=>{ctx.fillStyle=ctx.createPattern(g,'repeat');ctx.fillRect(0,0,w,h/2);ctx.fillStyle=ctx.createPattern(k,'repeat');ctx.fillRect(0,h/2,w,h/2);ctx.fillStyle=night;ctx.font='14px Alegreya';ctx.fillText('4%, the limit',10,20);ctx.fillText('14%, to show the pattern',10,h/2+20)}});
demo('Cut paper','scallop-cut.js','day',(w,h)=>(ctx,t)=>{for(let i=0;i<4;i++)V.layer(ctx,c=>V.leaf(c,90,130,-2.6+i*.7+Math.sin(t+i)*.05,64,26),{fill:i%2?white:cream,under:'#4aa0d0'});
  [['#146086',190,30],[sea,222,36]].forEach(([c,y,b],i)=>{V.scallopRow(ctx,0,w,y,b,h,Math.sin(t*.6+i*2)*9);ctx.fillStyle=c;ctx.fill()})});
demo('Melting shapes','papercut-sdf.glsl','sea',()=>LAB.shader(['papercut-sdf'],`float sh(vec2 p){float k=.5-.5*cos(T*.5);vec2 q=p-vec2(90.,95.);float a=mix(length(q),octo(q),k)-34.;
  float b=sdBox(p-vec2(90.,200.+10.*sin(T)),vec2(46.,20.));float l=sdLeaf(p-vec2(90.,150.),vec2(62.,-30.),.4);return meld(meld(a,b,46.),l,12.);}
  vec3 paint(vec2 p){float d=sh(p);vec3 c=cut(SEA,d,sh(p-vec2(3.,4.)),CREAM,NIGHT);c=cut(c,d+14.,sh(p-vec2(1.5,2.))+14.,GOLD,SHADE);return cut(c,d+27.,sh(p-vec2(1.5,2.))+27.,RED,SHADE);}`));
demo('Solid moon','moon-raymarch.glsl','night',()=>LAB.shader(['moon-raymarch','hatch-dither'],`vec3 paint(vec2 p){vec2 m=moonTone((p-vec2(90.,150.))/84.,.14+.5*S,T*.12);return m.y<.5?NIGHT:mix(NIGHT,CREAM,step(bayer(p*K/3.),m.x));}`));
demo('Needle and ruler','seismograph.js','cream',(w,h)=>{const n=V.seismograph(170),still=V.tremor(170),k=V.rulerTicks(169,{unit:56,from:1630}).filter(q=>q.x<160);for(let i=0;i<170;i++)n.push(i===60||i===120?1:0);let last=0;
  return(ctx,t)=>{n.push(Math.sin(t*.9)>.93?1:0);line(ctx,Array.from(n.trace,(v,i)=>[5+i,70+v*44]),night,1.3);line(ctx,still.map((v,i)=>[5+i,160+v*38]),red,1.3);
    ctx.fillStyle=gold;ctx.fillRect(5,224,170,42);ctx.fillStyle=night;ctx.font='11px Alegreya';ctx.beginPath();for(const q of k){ctx.rect(5+q.x,224,1.2,q.len*20);if(q.label)ctx.fillText(q.label,8+q.x,258)}ctx.fill()}});
demo('Ancestor seals','seal.js','cream',(w,h)=>(ctx,t,s)=>{for(let i=0;i<15;i++){ctx.save();ctx.translate(32+i%3*58,34+Math.floor(i/3)*58);V.drawSeal(ctx,i+2,26,{s:Math.min(1,s*3-i*.13)});ctx.restore()}});
demo('Plate frame','plate-frame.js','cream',(w,h)=>{const f=V.plateFrame(150,120,{number:4,year:'1635'}),g=V.plateFrame(150,120,{number:9,year:'1882'});
  return ctx=>[[f,14],[g,160]].forEach(([p,y])=>{ctx.save();ctx.translate(90,y+60);ctx.rotate(p.tilt);ctx.translate(-75,-60);V.trace(ctx,p.outer);ctx.strokeStyle=night;ctx.lineWidth=2.6;ctx.stroke();V.trace(ctx,p.inner);ctx.lineWidth=.8;ctx.stroke();ctx.fillStyle=night;ctx.textAlign='center';ctx.font='15px Abril';ctx.fillText(p.label,75,65);ctx.restore()})});
demo('Stipple','poisson-disc.js','cream',(w,h)=>{const g=V.poissonDisc(w-20,h-20,3.4,{rnd:V.rng(5),gapAt:(x,y)=>1+3.4*V.smooth(20,130,Math.hypot(x-60,y-90))});
  return(ctx,t,s)=>{ctx.beginPath();g.slice(0,Math.ceil(g.length*s)).forEach(([x,y])=>{ctx.moveTo(x+11.2,y+10);ctx.arc(x+10,y+10,1.2,0,7)});ctx.fillStyle=night;ctx.fill()}});
demo('Photo dots','atkinson.js','cream',(w,h)=>{const c=w>>1,r=h>>1,g=new Float32Array(c*r);for(let y=0;y<r;y++)for(let x=0;x<c;x++){const a=(x-c/2)/34,b=(y-r/2)/34,z=1-a*a-b*b;g[y*c+x]=z>0?Math.max(.04,(-a*.55-b*.6+Math.sqrt(z)*.6)):.82+.16*V.fbm(x*.05,y*.05,3)}
  const d=V.atkinson(g,c,r);return ctx=>{ctx.beginPath();d.forEach((v,i)=>v&&ctx.rect(i%c*2,Math.floor(i/c)*2,2,2));ctx.fillStyle=night;ctx.fill()}});
}
