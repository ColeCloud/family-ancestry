// #place-sky: the top of a town's page. The stars, constellations and moon over that town at nine this evening, looking south,
// above a stippled ground fog. The dots keep a natural distance, like grains or counted electrons (Poisson-disc).
ART.scene('place-sky',{needs:['poisson-disc'],make(w,h,canvas){
  const {night,cream,gold,sea}=ART.ink,[,lat,lon]=ART.towns[canvas.dataset.town],{moon,place}=ART.skyAt(ART.tonight(lon),lat,lon),floor=h-(w<700?118:185);
  // look south, or north for a wide screen's edges; altitude is squeezed so that the overhead stars still fit
  const span=w<700?130:220,at=(alt,az)=>{const d=((az-180+540)%360-180);return[w/2+d/span*w,floor*(1-alt/84)]},rnd=VAULT.rng(Math.round(lat*100));
  const stars=[];for(let i=0;i<ART.stars.length;i+=3){const[alt,az]=place(ART.stars[i]/10,ART.stars[i+1]/10);if(alt>1){const[x,y]=at(alt,az);if(x>0&&x<w)stars.push([x,y,3.1-ART.stars[i+2]*.055,rnd()*9])}}
  const lines=[];for(const k in ART.lines)for(const l of ART.lines[k]){const q=[];for(let i=0;i<l.length;i+=2){const[alt,az]=place(l[i]/10,l[i+1]/10),[x,y]=at(alt,az);q.push(alt>1&&Math.abs(x-w/2)<w*.56?[x,y]:null)}
    for(let i=1;i<q.length;i++)if(q[i]&&q[i-1]&&Math.abs(q[i][0]-q[i-1][0])<w*.4)lines.push([q[i-1],q[i]])}
  const hill=x=>floor-h*.05*Math.sin(x*.006+lat)-h*.028*Math.sin(x*.017+lon),tall=h*.26,fog=VAULT.poissonDisc(w,tall,3.6,{rnd,gapAt:(x,y)=>1+4.5*(1-y/tall)}),low=moon.alt>3;
  const disc=new Path2D(ART.moonPath(moon,low?17:13)),[mx,my]=low?at(moon.alt,moon.az):[w-38,40],mr=low?17:13,seen=mx>20&&mx<w-20;
  return(ctx,t,s)=>{
    ctx.fillStyle=night;ctx.fillRect(0,0,w,h);ctx.strokeStyle='#4a56a3';ctx.lineWidth=1.2;ctx.beginPath();for(const[a,b]of lines){ctx.moveTo(...a);ctx.lineTo(...b)}ctx.stroke();
    ctx.fillStyle=cream;for(const[x,y,r,q]of stars){ctx.beginPath();ctx.arc(x,y,r*(1+.16*Math.sin(t*2+q)),0,7);ctx.fill()}
    if(low&&seen){ctx.save();ctx.translate(mx,my);ctx.rotate(-.35);ctx.fillStyle='#3a4489';ctx.beginPath();ctx.arc(0,0,mr,0,7);ctx.fill();ctx.fillStyle=cream;ctx.fill(disc);ctx.restore()}
    ctx.fillStyle=sea;ctx.beginPath();ctx.moveTo(0,h);for(let x=0;x<=w+8;x+=8)ctx.lineTo(x,hill(x));ctx.lineTo(w,h);ctx.fill();
    ctx.fillStyle=cream;ctx.beginPath();for(const[x,y]of fog){const px=(x+t*3.2)%w,py=floor-tall*.86+y+Math.sin(x*.02+t*.25)*3;if(py<hill(px)-1)ctx.rect(px,py,1.5,1.5)}ctx.fill();
  };
}});
