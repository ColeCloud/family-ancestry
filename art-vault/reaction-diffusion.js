// tags: coral, spots, fingerprints, living texture   needs: nothing
// Two chemicals spread and eat each other (the Gray-Scott model). Spots split, stripes wander.
// const rd=reactionDiffusion(cols,rows,opts); rd.seed(x,y,radius); rd.step(n); rd.b is a 0..about .4 field
// Heavy: keep the grid under 120 x 160, take about 8 steps a frame, and stop once it settles.
// It pairs well with contour-march.js: march {v:rd.b,cols,rows,cell} at level .2 for clean cut-paper edges.
(window.VAULT??={}).reactionDiffusion=(cols,rows,{feed=.037,kill=.06,da=1,db=.5}={})=>{
  let a=new Float32Array(cols*rows).fill(1),b=new Float32Array(cols*rows);
  let a2=new Float32Array(a),b2=new Float32Array(b);
  const self={cols,rows,get a(){return a},get b(){return b},
    // feed and kill may be numbers or functions of (x,y) 0..1, so one sheet can drift from spots to stripes
    feed,kill,
    seed(x,y,r=4){
      for(let j=Math.max(1,y-r|0);j<Math.min(rows-1,y+r);j++)
        for(let i=Math.max(1,x-r|0);i<Math.min(cols-1,x+r);i++)
          if((i-x)**2+(j-y)**2<r*r){b[j*cols+i]=.5;a[j*cols+i]=.5}
    },
    step(times=8){
      const F=typeof self.feed==='function'?self.feed:null,K=typeof self.kill==='function'?self.kill:null;
      for(let s=0;s<times;s++){
        for(let j=1;j<rows-1;j++)for(let i=1;i<cols-1;i++){
          const k=j*cols+i,A=a[k],B=b[k],r=A*B*B;
          const f=F?F(i/cols,j/rows):self.feed,q=K?K(i/cols,j/rows):self.kill;
          const la=(a[k-1]+a[k+1]+a[k-cols]+a[k+cols])*.2+(a[k-cols-1]+a[k-cols+1]+a[k+cols-1]+a[k+cols+1])*.05-A;
          const lb=(b[k-1]+b[k+1]+b[k-cols]+b[k+cols])*.2+(b[k-cols-1]+b[k-cols+1]+b[k+cols-1]+b[k+cols+1])*.05-B;
          a2[k]=A+da*la-r+f*(1-A);
          b2[k]=B+db*lb+r-(q+f)*B;
        }
        // the rim copies its inner neighbour, so the pattern neither leaks out nor clings to the edge
        for(const q of[a2,b2]){
          for(let i=0;i<cols;i++){q[i]=q[i+cols];q[(rows-1)*cols+i]=q[(rows-2)*cols+i]}
          for(let j=0;j<rows;j++){q[j*cols]=q[j*cols+1];q[j*cols+cols-1]=q[j*cols+cols-2]}
        }
        [a,a2]=[a2,a];[b,b2]=[b2,b];
      }
      return self;
    }};
  return self;
};
// feed/kill to try: coral .055/.062   mazes .029/.057   dividing spots .037/.065   worms .046/.063
