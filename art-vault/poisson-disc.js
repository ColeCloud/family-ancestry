// tags: stipple, stars, fog, counting noise   needs: nothing
// Random dots that keep a polite distance, the way grains and stars look right to the eye (Bridson's method).
// poissonDisc(w,h,gap,{rnd,gapAt}) -> [[x,y],...] in the order they were found
// gapAt(x,y) from 1 (tight) upward opens the dots out, so one sheet can shade from dense to bare.
// countNoise(mean,rnd) -> a whole number the way a detector counts: about mean, give or take its square root
(window.VAULT??={}).poissonDisc=(w,h,gap=6,{rnd=Math.random,gapAt=()=>1,tries=14}={})=>{
  const cell=gap/Math.SQRT2,cols=Math.ceil(w/cell),rows=Math.ceil(h/cell),grid=new Int32Array(cols*rows).fill(-1),out=[],live=[];
  const add=(x,y)=>{grid[Math.floor(y/cell)*cols+Math.floor(x/cell)]=out.length;live.push(out.length);out.push([x,y])};
  const free=(x,y,d)=>{
    const n=Math.ceil(d/cell),i=Math.floor(x/cell),j=Math.floor(y/cell);
    for(let b=Math.max(0,j-n);b<=Math.min(rows-1,j+n);b++)for(let a=Math.max(0,i-n);a<=Math.min(cols-1,i+n);a++){
      const k=grid[b*cols+a];if(k>=0&&(out[k][0]-x)**2+(out[k][1]-y)**2<d*d)return false}
    return true;
  };
  add(w*rnd(),h*rnd());
  while(live.length){
    const k=Math.floor(rnd()*live.length),[x,y]=out[live[k]],d=gap*Math.max(1,gapAt(x,y));let found=false;
    for(let t=0;t<tries;t++){
      const a=rnd()*Math.PI*2,r=d*(1+rnd()),px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
      if(px<0||py<0||px>=w||py>=h||!free(px,py,gap*Math.max(1,gapAt(px,py))))continue;
      add(px,py);found=true;break;
    }
    if(!found){live[k]=live[live.length-1];live.pop()}
  }
  return out;
};

VAULT.countNoise=(mean,rnd=Math.random)=>{
  const stop=Math.exp(-mean);let k=0,p=rnd();
  while(p>stop&&k<1000){k++;p*=rnd()}
  return k;
};
