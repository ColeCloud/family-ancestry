// tags: cut paper, clouds, waves, leaves, house style   needs: nothing
// The site's own hand: flat shapes with bumpy edges, each laid over a pale copy of itself.
// scallop(ctx,points,bulge) puts a round bump between each pair of points (cloud edges, wave tops)
// leaf(ctx,x,y,angle,length,width) a two-curve paper leaf.   layer(ctx,draw,opts) shape plus its paper shadow
(window.VAULT??={}).scallop=(ctx,points,bulge=.56,closed=true)=>{
  ctx.beginPath();ctx.moveTo(...points[0]);
  const n=points.length;
  for(let i=1;i<=(closed?n:n-1);i++){
    const[x0,y0]=points[i-1],[x1,y1]=points[i%n],c=Math.hypot(x1-x0,y1-y0);
    if(c<.01)continue;
    // circle through both points: radius = chord * bulge, and .5 is an exact half circle
    const r=c*Math.max(.5,bulge),h=Math.sqrt(Math.max(0,r*r-c*c/4));
    const mx=(x0+x1)/2-(y1-y0)/c*h,my=(y0+y1)/2+(x1-x0)/c*h;
    ctx.arc(mx,my,r,Math.atan2(y0-my,x0-mx),Math.atan2(y1-my,x1-mx));
  }
  if(closed)ctx.closePath();
};

VAULT.scallopRow=(ctx,x0,x1,y,bump,depth,shift=0)=>{
  const pts=[];for(let x=x0-bump*2+(shift%bump);x<=x1+bump*2;x+=bump)pts.push([x,y]);
  VAULT.scallop(ctx,pts,.54,false);
  ctx.lineTo(x1+bump*2,y+depth);ctx.lineTo(x0-bump*2,y+depth);ctx.closePath();
};

VAULT.leaf=(ctx,x,y,angle,length,width=length*.4,curl=.15)=>{
  const c=Math.cos(angle),s=Math.sin(angle),at=(u,v)=>[x+c*u*length-s*v*width,y+s*u*length+c*v*width];
  ctx.beginPath();ctx.moveTo(x,y);
  ctx.bezierCurveTo(...at(.2,-.9+curl),...at(.75,-.7+curl),...at(1,curl));
  ctx.bezierCurveTo(...at(.65,.6+curl),...at(.2,.8),x,y);ctx.closePath();
};

// light from the upper left, so the paper underneath shows at the lower right. No blur, ever.
VAULT.layer=(ctx,draw,{fill='#f6edcf',under='#cdbf92',lift=3}={})=>{
  ctx.save();ctx.translate(lift*.7,lift);ctx.fillStyle=under;draw(ctx);ctx.fill();ctx.restore();
  ctx.fillStyle=fill;draw(ctx);ctx.fill();
};
