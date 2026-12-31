LAB.add({title:'Rubbed through',uses:'seal, noise',paper:'cream',
note:'Daniel MacCloud’s seal, 192, appears as if a pencil were rubbed over paper laid on a carved stone.',
make(w,h){
  const {night}=LAB.ink,W=w*2,H=h*2,c=document.createElement('canvas');c.width=W;c.height=H;
  const m=c.getContext('2d',{willReadFrequently:true});m.scale(2,2);m.fillStyle='#fff';m.fillRect(0,0,w,h);
  m.save();m.translate(w/2,118);VAULT.drawSeal(m,192,78,{ink:'#000',accent:'#000',weight:1.5});m.restore();
  m.fillStyle='#000';m.textAlign='center';m.font='34px Abril';m.lineWidth=1.6;m.strokeStyle='#000';for(const[l,y]of[['Daniel',238],['MacCloud',272]]){m.fillText(l,w/2,y);m.strokeText(l,w/2,y)};
  const px=m.getImageData(0,0,W,H).data,cut=(x,y)=>px[(Math.min(H-1,y*2|0)*W+Math.min(W-1,x*2|0))*4]<128;
  // long soft strokes at one slant. Carved lines stay bare, and the stone's own grain breaks up the rest
  const strokes=[],rnd=VAULT.rng(192);
  for(let k=-h;k<w;k+=1.5){const q=[];for(let y=4;y<h-4;y+=1.1){const x=k+y*.62+VAULT.noise(y*.03,k*.05)*2;if(x<5||x>w-5)continue;
    const worn=VAULT.fbm(x*.03,y*.03,3,7)*.5+VAULT.noise(x*.7,y*.7,3)*.38+.74,edge=Math.min(1,x/16,(w-x)/16,y/18,(h-y)/18);
    if(!cut(x,y)&&worn*edge>.36+rnd()*.12)q.push([x,y,worn])}strokes.push({k,q})}
  return(ctx,t,s)=>{
    const upto=-h+(w+h*1.05)*s*1.02;ctx.strokeStyle=night;ctx.lineCap='round';
    for(const[lo,hi,lw]of[[0,.74,.7],[.74,9,1.15]]){ctx.lineWidth=lw;ctx.beginPath();
      for(const{k,q}of strokes)if(k<upto)for(const[x,y,v]of q)if(v>=lo&&v<hi){ctx.moveTo(x,y);ctx.lineTo(x+.6,y+1)}ctx.stroke()}
  };
}});
