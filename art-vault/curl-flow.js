// tags: flow, smoke, vines, hair, water   needs: noise.js
// The curl of a noise field never bunches up or drains away, so lines that follow it drift like smoke.
// curl(x,y) -> [vx,vy].   streamline(x,y,angleAt,opts) -> [[x,y],...] walked through any field of angles
// evenLines(w,h,angleAt,opts) -> many streamlines that keep a clear gap, like engraved hatching
(window.VAULT??={}).curl=(x,y,{scale=.01,seed=0,octaves=2}={})=>{
  const e=.5,n=(a,b)=>VAULT.fbm(a*scale,b*scale,octaves,seed);
  return[(n(x,y+e)-n(x,y-e))/(2*e*scale),-(n(x+e,y)-n(x-e,y))/(2*e*scale)];
};

VAULT.streamline=(x,y,angleAt,{step=3,max=200,inside=()=>true}={})=>{
  const line=[[x,y]];
  for(let i=0;i<max;i++){
    // midpoint step: stays on tight curves where a plain step would spiral outward
    const a=angleAt(x,y),b=angleAt(x+Math.cos(a)*step/2,y+Math.sin(a)*step/2);
    x+=Math.cos(b)*step;y+=Math.sin(b)*step;
    if(!inside(x,y))break;
    line.push([x,y]);
  }
  return line;
};

VAULT.evenLines=(w,h,angleAt,{gap=8,step=3,max=160,tries=900,min=8,rnd=Math.random,inside=()=>true}={})=>{
  const cols=Math.ceil(w/gap),grid=new Map(),lines=[];
  const key=(x,y)=>Math.floor(y/gap)*cols+Math.floor(x/gap);
  const free=(x,y,d)=>{
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)
      for(const p of grid.get(key(x+i*gap,y+j*gap))||[])if((p[0]-x)**2+(p[1]-y)**2<d*d)return false;
    return true;
  };
  const ok=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&inside(x,y)&&free(x,y,gap*.55);
  for(let k=0;k<tries;k++){
    const x=rnd()*w,y=rnd()*h;
    if(!inside(x,y)||!free(x,y,gap))continue;
    const fwd=VAULT.streamline(x,y,angleAt,{step,max,inside:ok});
    const back=VAULT.streamline(x,y,(a,b)=>angleAt(a,b)+Math.PI,{step,max,inside:ok});
    const line=[...back.reverse(),...fwd.slice(1)];
    if(line.length<min)continue;
    for(const p of line){const q=key(...p);grid.has(q)?grid.get(q).push(p):grid.set(q,[p])}
    lines.push(line);
  }
  return lines;
};
