// #soundings: a depth chart for John Cogswell's wreck in 1635. The contours are those of a ringing plate (a Chladni figure).
ART.scene('soundings',{needs:['chladni','contour-march'],moves:false,make(w,h){
  const {night,red,sea,cream}=ART.ink,cell=5,f=VAULT.chladni(2,3,1),g=VAULT.chladni(3,5,-1);
  const a=VAULT.sampleField((x,y)=>f(x/w*2-1,y/h*2-1),w,h,cell),b=VAULT.sampleField((x,y)=>g(x/w*2-1,y/h*2-1),w,h,cell),mix={...a,v:new Float32Array(a.v.length)};
  const rnd=VAULT.rng(8),marks=Array.from({length:40},()=>[1+Math.floor(rnd()*(a.cols-3)),2+Math.floor(rnd()*(a.rows-4))])
    .filter((p,i,l)=>l.slice(0,i).every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>8));
  const track=u=>[w*(.93-.66*u),h*(.24+.42*u)+Math.sin(u*8)*h*.06];
  return(ctx,t,s)=>{
    const k=VAULT.smooth(0,1,s);for(let i=0;i<mix.v.length;i++)mix.v[i]=a.v[i]*(1-k)+b.v[i]*k*.95;
    ctx.lineCap='round';
    [-.6,-.42,-.26,-.12,0,.12,.26,.42,.6].forEach((l,i)=>{const q=VAULT.contour(mix,l);ctx.beginPath();
      for(let j=0;j<q.length;j+=4){ctx.moveTo(q[j],q[j+1]);ctx.lineTo(q[j+2],q[j+3])}ctx.strokeStyle=l<0?sea:night;ctx.lineWidth=l===0?2.2:i%2?.7:1.1;ctx.stroke()});
    ctx.font='12px Alegreya';ctx.textAlign='center';
    marks.forEach(([i,j])=>{const v=mix.v[j*mix.cols+i],x=i*cell,y=j*cell;ctx.fillStyle=cream;ctx.fillRect(x-7,y-7,14,11);ctx.fillStyle=v<0?sea:night;ctx.fillText(Math.round(4+Math.abs(v)*50),x,y+3)});
    ctx.strokeStyle=red;ctx.lineWidth=2;ctx.setLineDash([2,6]);ctx.beginPath();for(let u=0;u<=s;u+=.02)ctx.lineTo(...track(u));ctx.stroke();ctx.setLineDash([]);
    const[x,y]=track(s);ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.moveTo(x-14,y);ctx.lineTo(x+14,y);ctx.moveTo(x,y-14);ctx.lineTo(x,y+14);ctx.stroke();
  };
}});
