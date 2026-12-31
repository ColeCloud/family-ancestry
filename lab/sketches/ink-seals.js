LAB.add({title:'Ink seals',uses:'seal, orbital-lobes',paper:'cream',
note:'Each number in the tree makes its own mark. The rim is the family line out from Cole: a bar is a father, a ring is a mother.',
make(w){
  const {night,red}=LAB.ink,who=[[4,'Ed'],[5,'Dorothy'],[12,'William Cloud'],[44,'Erik Bergstrand'],[192,'Daniel MacCloud'],[25602,'John Clarke']];
  return(ctx,t,s)=>who.forEach(([n,name],i)=>{
    const x=w*(i%2?.74:.26),y=43+Math.floor(i/2)*98,k=Math.min(1,Math.max(0,s*2.2-i*.24));
    ctx.save();ctx.translate(x,y);ctx.rotate((VAULT.rng(n)()-.5)*.07);VAULT.drawSeal(ctx,n,38,{ink:night,accent:red,s:k});ctx.restore();
    ctx.fillStyle=night;ctx.textAlign='center';ctx.font='12px Abril';ctx.fillText(n,x,y+45);ctx.font='10px Alegreya';ctx.fillText(name,x,y+56);
  });
}});
