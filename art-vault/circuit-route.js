// tags: circuitry, traces, maps, 45 degrees   needs: noise.js (for rng)
// Traces walk a grid in eight directions, prefer to go straight, and never cross ground already taken.
// circuitRoute(w,h,opts) -> [{path:[[x,y],...], via:bool}] with only the corners kept, ready to stroke
// snapAngle(a,k) bends any heading toward the nearest 45 degrees: k=0 leaves a vine alone, k=1 is pure circuit
(window.VAULT??={}).snapAngle=(a,k=1,parts=8)=>{const q=Math.PI*2/parts;return a+(Math.round(a/q)*q-a)*k};

VAULT.circuitRoute=(w,h,{cell=10,count=60,length=26,turn=.22,seed=1,starts=null,heading=null}={})=>{
  const rnd=VAULT.rng(seed),cols=Math.floor(w/cell),rows=Math.floor(h/cell),used=new Uint8Array(cols*rows);
  const D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const free=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows&&!used[y*cols+x];
  const traces=[];
  for(let k=0;k<count;k++){
    let[x,y]=starts?.[k]?.map(v=>Math.floor(v/cell))||[Math.floor(rnd()*cols),Math.floor(rnd()*rows)];
    if(!free(x,y))continue;
    let d=heading??Math.floor(rnd()*8),since=0;
    const cells=[[x,y]];used[y*cols+x]=1;
    for(let i=0;i<length;i++){
      const side=rnd()<.5?1:-1;
      // a real board turns by 45 degrees, after a run long enough to read as a line
      const wants=since>2&&rnd()<turn?[d+side,d,d-side]:[d,d+side,d-side];
      const go=wants.map(v=>(v+8)%8).find(v=>{
        const[a,b]=D[v];
        if(!free(x+a,y+b))return false;
        return!(a&&b)||free(x+a,y)||free(x,y+b);           // do not slip diagonally between two traces
      });
      if(go===undefined)break;
      since=go===d?since+1:0;d=go;x+=D[d][0];y+=D[d][1];used[y*cols+x]=1;cells.push([x,y]);
    }
    if(cells.length<4)continue;
    const at=([a,b])=>[(a+.5)*cell,(b+.5)*cell];
    const path=cells.filter((c,i)=>!i||i===cells.length-1||
      c[0]-cells[i-1][0]!==cells[i+1][0]-c[0]||c[1]-cells[i-1][1]!==cells[i+1][1]-c[1]).map(at);
    traces.push({path,via:rnd()<.6});
  }
  return traces;
};
