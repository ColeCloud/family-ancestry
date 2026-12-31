// #paddlewheel: for Garland Marion Sivley, riverboat captain. A stern wheel turns and leaves a wake that spreads behind it.
ART.scene('paddlewheel',{needs:[],make(w,h){
  const {night,red,cream,sea}=ART.ink,R=h*.27,x=w*.70,y=h*.50,water=h*.62;
  return(ctx,t)=>{
    ctx.lineCap='round';ctx.strokeStyle=sea;
    for(let i=0;i<13;i++){                                  // the wake: every line leaves the wheel together, then opens
      const v=i/12;ctx.lineWidth=i%3?1.2:2.4;ctx.beginPath();
      for(let px=x+R*.4;px>-6;px-=5){const d=(x+R*.4-px)/w,open=Math.min(1,.18+d*1.5),swell=Math.sin(px*.045+t*2.2-i*.55)*(2+7*open)*(1-v*.5);
        ctx.lineTo(px,water+v*(h-water)*open+swell)}ctx.stroke()}
    const a=t*.9,blades=10;ctx.save();ctx.beginPath();ctx.rect(0,0,w,water+R*.10);ctx.clip();ctx.translate(x,y);
    ctx.fillStyle=ctx.strokeStyle=red;ctx.lineWidth=3;for(const r of[1,.62]){ctx.beginPath();ctx.arc(0,0,R*r,0,7);ctx.stroke()}
    for(let i=0;i<blades;i++){ctx.save();ctx.rotate(a+i/blades*6.2832);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-R);ctx.stroke();ctx.fillRect(-R*.12,-R*1.08,R*.24,R*.30);ctx.restore()}
    ctx.fillStyle=night;ctx.beginPath();ctx.arc(0,0,R*.13,0,7);ctx.fill();ctx.restore();
    ctx.fillStyle=night;                                    // the stern of the boat, with its two decks and stack
    ctx.beginPath();ctx.moveTo(w,h*.56);ctx.lineTo(x+R*1.12,h*.56);ctx.lineTo(x+R*1.2,h*.69);ctx.lineTo(w,h*.69);ctx.fill();
    ctx.fillRect(x+R*1.12,h*.34,w,h*.03);ctx.fillRect(x+R*1.3,h*.16,w,h*.03);for(let i=0;i<6;i++){ctx.fillRect(x+R*1.2+i*22,h*.34,2.5,h*.22);ctx.fillRect(x+R*1.36+i*22,h*.16,2.5,h*.2)}
    ctx.strokeStyle=night;ctx.lineWidth=1.4;                // drops thrown off the top of the wheel
    for(let i=0;i<9;i++){const k=(t*.7+i*.37)%1,b=-2.2-i*.09;const px=x+Math.cos(b)*R*1.1-k*R*1.3,py=y+Math.sin(b)*R*1.1-k*R*.5+k*k*R*1.6;if(py<water){ctx.beginPath();ctx.arc(px,py,2.2*(1-k*.6),0,7);ctx.stroke()}}
  };
}});
