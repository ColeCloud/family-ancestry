LAB.add({title:'Soundings',uses:'chladni, contour-march, plate-frame',paper:'cream',
note:'One formula, three worlds. A ringing plate reads as a depth chart, then as weather, then as an electron shell.',
make(w,h){
  const {night,red,sea,cream}=LAB.ink,x0=16,y0=16,W=w-32,H=h-52,cell=4;
  const frame=VAULT.plateFrame(w,h-18,{margin:7,gap:4,notch:9,number:4,year:'1635'});
  const wave=(f)=>VAULT.sampleField((x,y)=>f(x/W*2-1,y/H*2-1),W,H,cell);
  const round=f=>(x,y)=>f(x*.98,(y*H/W)*.62);
  const a=wave(VAULT.chladni(2,5,-1)),b=wave(VAULT.chladni(3,4,1)),c=wave(round(VAULT.drum(11.62,2,true)));
  const top=Math.max(...c.v),mix={...a,v:new Float32Array(a.v.length)},levels=[-.6,-.45,-.3,-.15,0,.15,.3,.45,.6];
  // little numbers, as a pilot would write them, each reading the field where it stands
  const rnd=VAULT.rng(8),marks=Array.from({length:22},()=>[Math.floor(rnd()*(a.cols-3))+1,Math.floor(rnd()*(a.rows-3))+1])
    .filter((p,i,all)=>all.slice(0,i).every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>5));
  return(ctx,t,s)=>{
    const S=VAULT.smooth,k1=S(.15,.45,s),k2=S(.6,.95,s),breath=1+.06*Math.sin(t*.7);
    for(let i=0;i<mix.v.length;i++)mix.v[i]=((a.v[i]*(1-k1)+b.v[i]*k1)*(1-k2)+c.v[i]/top*.75*k2)*breath;
    ctx.save();ctx.translate(x0,y0);ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
    levels.forEach((l,i)=>{
      const seg=VAULT.contour(mix,l);
      ctx.beginPath();for(let q=0;q<seg.length;q+=4){ctx.moveTo(seg[q],seg[q+1]);ctx.lineTo(seg[q+2],seg[q+3])}
      ctx.lineCap='round';ctx.strokeStyle=l<0?sea:night;ctx.lineWidth=l===0?2.2:i%2?.7:1.1;ctx.stroke();
    });
    ctx.font='8px Alegreya';ctx.textAlign='center';
    marks.forEach(([i,j])=>{const v=mix.v[j*mix.cols+i],n=String(Math.round(4+Math.abs(v)*60)),x=i*cell,y=j*cell;
      ctx.fillStyle=cream;ctx.fillRect(x-5,y-5,10,8);ctx.fillStyle=v<0?sea:night;ctx.fillText(n,x,y+2)});
    // a surveyor's cross rides the plate, with the ship's track behind it
    const path=u=>[W*(.88-.72*u),H*(.12+.74*u)+Math.sin(u*9)*12];
    ctx.strokeStyle=red;ctx.lineWidth=1.6;ctx.setLineDash([1,5]);ctx.beginPath();for(let u=0;u<=s;u+=.02)ctx.lineTo(...path(u));ctx.stroke();ctx.setLineDash([]);
    const[px,py]=path(s);ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.moveTo(px-10,py);ctx.lineTo(px+10,py);ctx.moveTo(px,py-10);ctx.lineTo(px,py+10);ctx.stroke();
    ctx.restore();
    ctx.strokeStyle=night;ctx.lineWidth=2.6;VAULT.trace(ctx,frame.outer).stroke();ctx.lineWidth=.8;VAULT.trace(ctx,frame.inner).stroke();
    ctx.fillStyle=night;ctx.font='13px Abril';ctx.textAlign='center';ctx.fillText(frame.label,w/2,h-8);
  };
}});
