// tags: branching, trees, veins, roots, lightning   needs: nothing
// Branches grow toward scattered points of "light" and use each one up as they reach it.
// spaceColonize(points,seeds,opts) -> nodes {x,y,parent,born,r}: parent is an index, born the round it grew in,
// r a thickness from the pipe rule (a limb is as thick as everything it feeds)
(window.VAULT??={}).spaceColonize=(points,seeds,{step=6,reach=70,eat=10,rounds=300,tip=.8,thicken=2.3}={})=>{
  const nodes=seeds.map(([x,y])=>({x,y,parent:-1,born:0,r:0}));
  // each point remembers its nearest node, so a round only compares it with the newest growth
  const light=points.map(([x,y])=>({x,y,near:-1,d:Infinity}));
  let fresh=0;
  for(let round=1;round<=rounds;round++){
    const pull=new Map();
    for(let i=light.length-1;i>=0;i--){
      const p=light[i];
      for(let n=fresh;n<nodes.length;n++){
        const d=Math.hypot(nodes[n].x-p.x,nodes[n].y-p.y);
        if(d<p.d){p.d=d;p.near=n}
      }
      if(p.d<eat){light.splice(i,1);continue}
      if(p.d>reach)continue;
      const n=nodes[p.near],v=pull.get(p.near)||[0,0];
      v[0]+=(p.x-n.x)/p.d;v[1]+=(p.y-n.y)/p.d;pull.set(p.near,v);
    }
    fresh=nodes.length;
    for(const[i,[vx,vy]]of pull){
      const m=Math.hypot(vx,vy);
      if(m<.05)continue;                                   // pulled equally both ways: stay put
      const n=nodes[i],x=n.x+vx/m*step,y=n.y+vy/m*step;
      if(nodes.some(q=>q.parent===i&&Math.hypot(q.x-x,q.y-y)<step*.3))continue;
      nodes.push({x,y,parent:i,born:round,r:0});
    }
    if(nodes.length===fresh)break;
  }
  const load=new Float64Array(nodes.length);
  for(let i=nodes.length-1;i>=0;i--){
    if(!load[i]){load[i]=tip**thicken;nodes[i].tip=true}
    nodes[i].r=load[i]**(1/thicken);
    if(nodes[i].parent>=0)load[nodes[i].parent]+=load[i];
  }
  return nodes;
};
