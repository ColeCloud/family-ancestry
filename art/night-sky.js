// #hero-night-sky: rings, tonight's real stars and moon, and the unlit part of the big moon (ancestors not confirmed).
// The stars are the ones over the chosen town at nine this evening, looking from the east round to the west.
// Returns SVG. W,H slot size; cx,hy the moon's centre on the horizon; R its radius; step one generation outward.
(window.ART??={}).nightSky=({W,cx,hy,R,step,small,f,P,p,town})=>{
  let o='';
  for(let i=9;i>0;i-=2.25)o+=`<circle cx="${cx}" cy="${hy}" r="${f(R+step*i)}" fill="#8f9dff" opacity="0.045"/>`;
  const[,lat,lon]=ART.towns[town],sky=ART.skyAt(ART.tonight(lon),lat,lon);
  for(let i=0,n=0;i<ART.stars.length;i+=3){
    const[alt,az]=sky.place(ART.stars[i]/10,ART.stars[i+1]/10),x=(az-80)/200*W,y=hy*(1-alt/80);
    if(alt<2||x<4||x>W-4||y<4||x<W*.72&&y<(small?96:hy*.6)||x>W*.62&&y<(small?122:150))continue;   // keep clear of the words
    o+=`<circle${n++%3?'':' class="tw"'} cx="${f(x)}" cy="${f(y)}" r="${f(2.7-ART.stars[i+2]*.047)}" fill="#f6edcf"/>`}
  // the unlit part of the moon: ancestors not confirmed
  o+=`<path d="M${cx} ${hy}L${p(R,180)}A${R} ${R} 0 0 1 ${p(R,90)}Z" fill="#2a326f"/>`;
  [[.90,162,.040],[.94,130,.045],[.88,124,.022],[.95,165.5,.016],[.87,132,.014]].forEach(([r,a,s])=>{const[x,y]=P(r*R,a);o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(s*R)}" fill="#222960"/><circle cx="${f(x+s*R*.18)}" cy="${f(y+s*R*.18)}" r="${f(s*R*.8)}" fill="#313a7d"/>`});
  return o;
};
