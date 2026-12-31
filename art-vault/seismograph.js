// tags: dividers, needles, rulers, scroll speed   needs: noise.js
// A trembling needle and a brass ruler, both meant as section dividers driven by how fast the page moves.
// const needle=seismograph(points); needle.push(force) once a frame -> array of heights, newest last
//   feed it scroll speed:  force = (scrollY-lastY)/20.  It rests as an almost flat line that is still alive.
// rulerTicks(length,opts) -> [{x,len,label}] with long, middle and short marks
(window.VAULT??={}).seismograph=(points=160,{spring=.32,damp=.80,idle=.012,seed=1}={})=>{
  const trace=new Float32Array(points);
  let y=0,v=0,clock=0;
  return{trace,push(force=0){
    clock++;
    // a stiff spring with little damping: a jolt rings on for a second after the scroll stops
    const jolt=Math.max(-1,Math.min(1,force));
    v+=(jolt*(clock%2?1:-1)*.9+VAULT.noise(clock*.35,0,seed)*idle-y*spring);v*=damp;
    y=Math.max(-1,Math.min(1,y+v));
    trace.copyWithin(0,1);trace[points-1]=y;
    return trace;
  }};
};

// a finished tremor for a still frame: `events` are [where 0..1, strength 0..1]
VAULT.tremor=(points,events=[[.3,.6],[.62,1]],seed=1)=>Array.from({length:points},(_,i)=>{
  const u=i/(points-1);
  // each event arrives at once and dies away slowly to its right
  const loud=events.reduce((s,[at,k])=>s+(u<at?Math.exp(-(((at-u)/.008)**2)):Math.exp(-(u-at)/.07))*k,.02);
  return Math.max(-1,Math.min(1,VAULT.noise(i*.9,3,seed)*loud*1.7));
});

VAULT.rulerTicks=(length,{unit=60,parts=10,from=0,offset=0}={})=>{
  const out=[],gap=unit/parts,first=Math.floor(offset/gap);
  for(let k=first;(k*gap-offset)<=length;k++){
    const x=k*gap-offset;if(x<0)continue;
    const major=k%parts===0,half=k%(parts/2)===0;
    out.push({x,len:major?1:half?.68:.4,label:major?String(from+k/parts):''});
  }
  return out;
};
