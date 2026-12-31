LAB.add({title:'From John Clarke to Cole',uses:'seal',paper:'sea',
note:'Scroll down 14 generations. Halving the number steps to the next child, and each seal has one mark fewer on its rim.',
make(w,h){
  const {cream,gold,red,sea}=LAB.ink,line=[];for(let n=25602;n>=1;n>>=1)line.push(n);
  const gap=62,x=i=>w/2+(i%2?1:-1)*30;                      // the line zigzags, one side for each generation
  return(ctx,t,s)=>{
    const at=s*(line.length-1),top=h*.5-at*gap;
    ctx.lineCap='round';ctx.strokeStyle=gold;ctx.lineWidth=1.6;ctx.beginPath();
    line.forEach((n,i)=>{const y=top+i*gap;i?ctx.bezierCurveTo(x(i-1),y-gap*.45,x(i),y-gap*.55,x(i),y):ctx.moveTo(x(i),y)});ctx.stroke();
    line.forEach((n,i)=>{
      const y=top+i*gap,near=Math.max(0,1-Math.abs(i-at)*.8),r=25+near*9;if(y<-50||y>h+50)return;
      const edge=VAULT.sealEdge(n===1?2:n,r);
      ctx.save();ctx.translate(x(i),y);VAULT.layer(ctx,c=>VAULT.trace(c,edge),{fill:n===1?red:cream,under:'#082f44',lift:2.5});
      if(n===1){ctx.fillStyle='#fff';ctx.font='16px Abril';ctx.textAlign='center';ctx.fillText('Cole',0,5)}
      else VAULT.drawSeal(ctx,n,r*.95,{s:VAULT.smooth(-2.2,-.4,at-i),weight:1.1});
      ctx.restore();
      ctx.fillStyle=cream;ctx.font='14px Abril';ctx.textAlign=i%2?'right':'left';if(n>1)ctx.fillText(n,x(i)+(i%2?-1:1)*(r+8),y+5);
    });
  };
}});
