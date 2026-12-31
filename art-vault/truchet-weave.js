// tags: tiles, weaving, mazes, knots   needs: nothing
// One tile, two ways up, endless paths. `chamfer` turns the round arcs into 45 degree corners as it goes 0 to 1.
// truchetTile(x,y,size,flip,chamfer) -> two strokes [[x,y],...] that always meet their neighbours' strokes
// weave(ctx,strokes,opts) draws them with a gap in the paper colour so that later strokes pass over earlier ones
(window.VAULT??={}).truchetTile=(x,y,size,flip=false,chamfer=0,steps=8)=>{
  const h=size/2,arc=(cx,cy,from)=>Array.from({length:steps+1},(_,i)=>{
    const t=i/steps,a=from+t*Math.PI/2;
    // on the circle, and on the straight cut between the same two edge midpoints
    const rx=Math.cos(a)*h,ry=Math.sin(a)*h;
    const x0=Math.cos(from)*h,y0=Math.sin(from)*h,x1=Math.cos(from+Math.PI/2)*h,y1=Math.sin(from+Math.PI/2)*h;
    const lx=x0+(x1-x0)*t,ly=y0+(y1-y0)*t;
    return[x+cx+rx+(lx-rx)*chamfer,y+cy+ry+(ly-ry)*chamfer];
  });
  return flip
    ?[arc(size,0,Math.PI/2),arc(0,size,-Math.PI/2)]
    :[arc(0,0,0),arc(size,size,Math.PI)];
};

VAULT.weave=(ctx,strokes,{ink='#141a44',paper='#f6edcf',width=6,gap=4}={})=>{
  ctx.lineJoin='round';
  for(const s of strokes){
    ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));
    if(gap){ctx.lineCap='butt';ctx.lineWidth=width+gap*2;ctx.strokeStyle=paper;ctx.stroke()}
    ctx.lineCap='round';ctx.lineWidth=width;ctx.strokeStyle=ink;ctx.stroke();
  }
};
