// #hero-day-sky: pale rings and far clouds behind the big cloud. Returns SVG.
(window.ART??={}).daySky=({W,cx,hy,R,step,small,f})=>{
  let o='';
  for(let i=9;i>0;i-=2.25)o+=`<circle cx="${cx}" cy="${hy}" r="${f(R+step*i)}" fill="#fff" opacity="0.09"/>`;
  const puff=(x,y,s,c)=>`<path transform="translate(${f(x)} ${f(y)}) scale(${s})" fill="${c}" d="M0 0a17 17 0 0 1 3-33 26 26 0 0 1 47-9 22 22 0 0 1 36 10 17 17 0 0 1 6 32z"/>`;
  o+=puff(W*.72,hy-R*.30,small?.75:1.5,'#8fcdef')+puff(W*.5,hy-R*.06,small?.7:1.35,'#a4d7f3')+(small?'':puff(W*.86,hy-R*.62,1,'#8fcdef'));
  return o;
};
