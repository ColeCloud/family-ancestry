// tags: seeds, sunflower, spirals, packing   needs: nothing
// Each seed turns by the golden angle from the last, which packs a disc with no gaps and no rows.
// phyllotaxis(count,size,opts) -> [{x,y,r,angle,ring}] from the middle outward, centred on 0,0
// Nudge `turn` by a hundredth of a degree over time and the whole head rolls into new spirals.
(window.VAULT??={}).GOLDEN=Math.PI*(3-Math.sqrt(5));

VAULT.phyllotaxis=(count=200,size=100,{turn=VAULT.GOLDEN,power=.5,fill=.86,skip=0}={})=>{
  const gap=size/count**power,out=[];
  for(let i=skip;i<count;i++){
    const angle=i*turn,d=gap*(i+.5)**power;
    // room for one seed: the slope of d gives the spacing, so seeds never overlap whatever the power
    const room=Math.sqrt(Math.max(.01,gap*power*(i+.5)**(power-1)*d*2));
    out.push({x:Math.cos(angle)*d,y:Math.sin(angle)*d,r:room*.62*fill,angle,ring:d/size});
  }
  return out;
};

// the visible spiral arms: every seed joined to the one `arm` places later. Use Fibonacci numbers: 8, 13, 21, 34
VAULT.parastichies=(seeds,arm=13)=>Array.from({length:arm},(_,k)=>{
  const line=[];for(let i=k;i<seeds.length;i+=arm)line.push([seeds[i].x,seeds[i].y]);return line});
