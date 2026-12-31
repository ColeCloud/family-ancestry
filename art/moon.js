// #hero-moon: one wedge per ancestor, then craters. Returns SVG.
// people: ancestor numbers, outermost first.  cell(n,shape,color) adds the name and makes the wedge a button.
(window.ART??={}).moon=({R,rr,f,P,p,gen,arc},people,cell)=>{
  let o='';
  const tone=['','#fff9e4','#faf1d5','#f4e9c6','#eee1b8','#f6edcf'];
  people.forEach(n=>{const g=gen(n),[a0,a1]=arc(n),r=rr[g],q=rr[g-1];
    o+=cell(n,`M${p(q,a0)}L${p(r,a0)}A${f(r)} ${f(r)} 0 0 1 ${p(r,a1)}L${p(q,a1)}A${f(q)} ${f(q)} 0 0 0 ${p(q,a0)}Z`,tone[g])});
  // craters, over the wedges but under nothing that needs reading
  [[.245,101,.017],[.235,169,.013],[.40,139,.022],[.405,96,.014],[.36,175,.013],[.585,158,.020],[.50,134.5,.013],[.60,112.5,.015],[.595,92,.011],[.79,123.7,.012],[.80,101.2,.011],[.815,146.2,.012],[.98,151.8,.010],[.98,106.9,.010]].forEach(([r,a,s])=>{
    const[x,y]=P(r*R,a);o+=`<g pointer-events="none" opacity=".8"><circle cx="${f(x)}" cy="${f(y)}" r="${f(s*R)}" fill="#cdbf92" opacity=".55"/><path d="M${f(x-s*R)} ${f(y)}A${f(s*R)} ${f(s*R)} 0 0 1 ${f(x+s*R)} ${f(y)}A${f(s*R*1.25)} ${f(s*R*1.25)} 0 0 0 ${f(x-s*R)} ${f(y)}Z" fill="#a8986a" opacity=".6"/></g>`});
  return o;
};
