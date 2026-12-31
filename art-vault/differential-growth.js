// tags: ruffles, coral edges, brain folds, lichen   needs: nothing
// A loop of points that push apart, hold hands with their neighbours, and split when stretched. It buckles into frills.
// const g=differentialGrowth(startPoints,opts); g.step(n); g.points is the closed outline
// Grow it ahead of time or over the first seconds, then stop: `limit` keeps a phone safe.
(window.VAULT??={}).differentialGrowth=(points,{space=9,split=7,push=.35,pull=.3,feed=.02,limit=700,rnd=Math.random,inside=()=>true}={})=>{
  let p=points.map(q=>[...q]);
  const self={get points(){return p},get done(){return p.length>=limit},
    step(times=1){
      for(let t=0;t<times&&p.length<limit;t++){
        const grid=new Map(),key=(x,y)=>Math.floor(x/space)+','+Math.floor(y/space),n=p.length;
        p.forEach((q,i)=>{const k=key(...q);grid.has(k)?grid.get(k).push(i):grid.set(k,[i])});
        const next=p.map(([x,y],i)=>{
          const a=p[(i+n-1)%n],b=p[(i+1)%n];
          let vx=((a[0]+b[0])/2-x)*pull,vy=((a[1]+b[1])/2-y)*pull;
          for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)
            for(const j of grid.get(key(x+u*space,y+v*space))||[]){
              if(j===i)continue;
              const dx=x-p[j][0],dy=y-p[j][1],d=Math.hypot(dx,dy)||.01;
              if(d<space){const f=(1-d/space)*push*2;vx+=dx/d*f;vy+=dy/d*f}
            }
          const nx=x+vx,ny=y+vy;
          return inside(nx,ny)?[nx,ny]:[x,y];
        });
        // split long edges, and a few at random so that growth never stalls
        p=[];
        next.forEach((q,i)=>{
          const r=next[(i+1)%n];p.push(q);
          if(Math.hypot(r[0]-q[0],r[1]-q[1])>split||rnd()<feed)p.push([(q[0]+r[0])/2+(rnd()-.5)*.1,(q[1]+r[1])/2+(rnd()-.5)*.1]);
        });
      }
      return self;
    }};
  return self;
};
