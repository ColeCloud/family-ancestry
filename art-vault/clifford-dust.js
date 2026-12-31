// tags: chaos, dust, nebula, stipple   needs: nothing
// A strange attractor: one point hops millions of times and its footprints build folded veils.
// cliffordDust(cols,rows,{a,b,c,d,hops}) -> {v,cols,rows,max} a density grid. Bake it once, never per frame.
// Print it as stipple (keep a dot when density beats a threshold), or give it to contour-march.js.
(window.VAULT??={}).cliffordDust=(cols,rows,{a=-1.4,b=1.6,c=1,d=.7,hops=400000,zoom=.92}={})=>{
  const v=new Float32Array(cols*rows);
  const rx=1+Math.abs(c),ry=1+Math.abs(d),k=Math.min(cols/rx,rows/ry)/2*zoom;
  let x=.1,y=.1,max=0;
  for(let i=0;i<hops;i++){
    const nx=Math.sin(a*y)+c*Math.cos(a*x),ny=Math.sin(b*x)+d*Math.cos(b*y);
    x=nx;y=ny;
    if(i<20)continue;                                      // let it fall onto the shape first
    const p=Math.floor(cols/2+x*k),q=Math.floor(rows/2+y*k);
    if(p<0||q<0||p>=cols||q>=rows)continue;
    const n=++v[q*cols+p];if(n>max)max=n;
  }
  // log tone, so the thin veils are visible beside the bright folds
  const top=Math.log1p(max);
  for(let i=0;i<v.length;i++)v[i]=Math.log1p(v[i])/top;
  return{v,cols,rows,max};
};

// ordered stipple: a fixed threshold pattern, so the dots look printed rather than noisy
VAULT.stipple=(ctx,{v,cols,rows},{cell=2,ink='#141a44',cut=.35}={})=>{
  const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  ctx.fillStyle=ink;ctx.beginPath();
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
    if(v[j*cols+i]>cut+(1-cut)*(B[(j&3)*4+(i&3)]+.5)/16*.8)ctx.rect(i*cell,j*cell,cell*.9,cell*.9);
  ctx.fill();
};
// shapes to try (a,b,c,d): -1.4,1.6,1,.7   1.7,1.7,.6,1.2   -1.7,1.3,-.1,-1.2   1.5,-1.8,1.6,.9
