// #hero-night-sky: rings, small stars, and the unlit part of the moon (ancestors not confirmed).
// Returns SVG. W,H slot size; cx,hy the moon's centre on the horizon; R its radius; step one generation outward.
(window.ART??={}).nightSky=({W,cx,hy,R,step,small,rnd,f,P,p})=>{
  let o='';
  for(let i=9;i>0;i-=2.25)o+=`<circle cx="${cx}" cy="${hy}" r="${f(R+step*i)}" fill="#8f9dff" opacity="0.045"/>`;
  for(let i=0;i<70;i++){const x=rnd()*W,y=rnd()*hy*.92,q=rnd();if(x<W*.72&&y<(small?96:hy*.6))continue;
    o+=`<circle${i%3?'':' class="tw"'} cx="${f(x)}" cy="${f(y)}" r="${f(.7+q*1.1)}" fill="#f6edcf" opacity="${f(.35+q*.5)}"/>`}
  // the unlit part of the moon: ancestors not confirmed
  o+=`<path d="M${cx} ${hy}L${p(R,180)}A${R} ${R} 0 0 1 ${p(R,90)}Z" fill="#2a326f"/>`;
  [[.90,162,.040],[.94,130,.045],[.88,124,.022],[.95,165.5,.016],[.87,132,.014]].forEach(([r,a,s])=>{const[x,y]=P(r*R,a);o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(s*R)}" fill="#222960"/><circle cx="${f(x+s*R*.18)}" cy="${f(y+s*R*.18)}" r="${f(s*R*.8)}" fill="#313a7d"/>`});
  return o;
};
