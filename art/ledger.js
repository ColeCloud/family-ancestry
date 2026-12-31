// #ledger: Daniel MacCloud's estate, 1771. The clerk's hand fills a ruled page, one item at a time.
ART.scene('ledger',{needs:['ink-edge'],moves:false,make(w,h){
  const {night,red,shade}=ART.ink,S=VAULT.smooth,left=w*.31,row=(h-34)/5.4;
  const rules=Array.from({length:6},(_,i)=>VAULT.inkEdge([[8,26+i*row],[w-8,26+i*row]],{wobble:1,closed:false,seed:i}));
  // small pen drawings in a 40 x 30 box, then the words
  const items=[['A beaver hat','M4 25C12 29 28 29 36 25C31 24 29 22 29 19L28 7C22 5 18 5 12 7L11 19C11 22 9 24 4 25ZM11 18C17 20 23 20 29 18'],
    ['A cow','M3 11 7 8 9 11 28 10C33 10 34 13 34 17L33 27M29 20 28 27M13 20 13 27M9 19 9 27M9 19C16 21 24 21 30 19M3 11C2 15 5 16 8 15M7 8 6 5M34 12 37 20'],
    ['A cradle','M6 8 9 22 31 22 35 12 28 12 27 15 13 15 12 6ZM5 24C13 30 27 30 35 24M12 6C9 5 7 6 6 8'],
    ['An old drum','M8 8 8 23C12 28 28 28 32 23L32 8M8 8C12 4 28 4 32 8C28 12 12 12 8 8ZM8 10 14 25 20 12 26 25 32 10M25 4 36 0'],
    ['Joiner’s tools','M4 22 30 22 30 15 22 15 19 9 15 9 16 15 4 15ZM24 22 26 15M34 4 34 26M34 4 38 4 38 9 34 9']].map(([word,d])=>({word,d:new Path2D(d)}));
  return(ctx,t,s)=>{
    ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=shade;ctx.lineWidth=1;rules.forEach(r=>VAULT.trace(ctx,r,false).stroke());
    ctx.strokeStyle=red;ctx.beginPath();ctx.moveTo(left-10,10);ctx.lineTo(left-10,h-10);ctx.moveTo(left-7,10);ctx.lineTo(left-7,h-10);ctx.stroke();
    items.forEach((q,i)=>{
      const k=S(0,1,s*6.2-i*1.05),y=26+i*row,size=Math.min(23,row*.62);if(k<=0)return;
      ctx.save();ctx.beginPath();ctx.rect(0,y-6,left+(w-left)*k,row+10);ctx.clip();
      ctx.save();ctx.translate(left-20-row*1.25,y+row*.1);ctx.scale(row/36,row/36);ctx.strokeStyle=night;ctx.lineWidth=1.8;ctx.stroke(q.d);ctx.restore();
      ctx.translate(left+4,y+row*.76);ctx.transform(1,0,-.24,1,0,0);ctx.fillStyle=night;ctx.font=`${size}px Alegreya`;ctx.fillText(q.word,0,0);ctx.restore();
    });
  };
}});
