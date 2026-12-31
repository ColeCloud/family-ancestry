// tags: base, random, smooth noise   needs: nothing (other snippets may need this one)
// rng(seed) -> function giving repeatable numbers 0..1, so a drawing you like can be drawn again
// noise(x,y,seed) -> smooth value noise, about -1..1.  fbm() stacks octaves of it for rougher terrain
(window.VAULT??={}).rng=(seed=1)=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};

VAULT.noise=(x,y,seed=0)=>{
  const hash=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(seed,2147483629)|0;
    h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j;
  // quintic fade: no visible grid creases, and a smooth slope for curl-flow
  const u=fx*fx*fx*(fx*(fx*6-15)+10),v=fy*fy*fy*(fy*(fy*6-15)+10);
  const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);
  return(a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)*2-1;
};

VAULT.fbm=(x,y,octaves=4,seed=0)=>{
  let sum=0,amp=.5,total=0;
  for(let o=0;o<octaves;o++){sum+=amp*VAULT.noise(x,y,seed+o);total+=amp;x=x*2+17.3;y=y*2-9.1;amp*=.5}
  return sum/total;
};

// 0 at a, 1 at b, eased. a may be larger than b
VAULT.smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
