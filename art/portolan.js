// #portolan: the sea chart. Rhumb lines fan out from the six towns, a compass rose sits in the open Atlantic,
// and a tapped town swells toward the reader before its page opens.
ART.portolan=box=>{
  const svg=box.querySelector('svg'),f=v=>v.toFixed(1),dots=[...svg.querySelectorAll('.towns a')];
  const at=a=>{const c=a.querySelector('circle');return[+c.getAttribute('cx'),+c.getAttribute('cy')]};
  // sixteen winds from each town, as the old pilots ruled them; every fourth is a long one
  svg.querySelector('#rhumbs').innerHTML='<path d="'+dots.map((a,k)=>{const[x,y]=at(a);return Array.from({length:16},(_,i)=>{const t=i/16*Math.PI*2,l=i%4?(k%2?230:330):1100;return`M${f(x)} ${f(y)}l${f(Math.cos(t)*l)} ${f(Math.sin(t)*l)}`}).join('')}).join('')+'"/>';
  const R=34,rose=Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,r=i%2?R*.42:i%4?R*.68:R,b=Math.PI/16*(i%2?.8:1.1),q=R*.2,p=(t,l)=>f(Math.sin(t)*l)+' '+f(-Math.cos(t)*l);
    return{i,s:`<path fill="${i%4?'#f6edcf':'#f3bd4b'}" d="M0 0L${p(a-b*2,q)}L${p(a,r)}Z"/><path fill="${i===0?'#d7371f':'#141a44'}" d="M0 0L${p(a+b*2,q)}L${p(a,r)}Z"/>`}}).sort((a,b)=>(b.i%2)-(a.i%2)||(b.i%4)-(a.i%4)).map(q=>q.s).join('');
  svg.querySelector('#rose').innerHTML=`<g transform="translate(478 296)"><circle r="${R+4}" fill="#0d4a69" stroke="#f6edcf" stroke-width="1.5"/>${rose}<path d="M0 ${-R-7}l-4 -6 4 -4 4 4z" fill="#d7371f"/></g>`;
  // on a phone the chart is wider than the screen: open it on the Atlantic coast
  if(box.scrollWidth>box.clientWidth)box.scrollLeft=box.scrollWidth*.42-box.clientWidth/2;
  // Acton and Norwich are almost touching, so a tap goes to whichever dot it landed closest to
  const nearest=(e,a)=>e.detail?dots.map(q=>{const r=q.querySelector('circle').getBoundingClientRect();return[Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height/2-e.clientY),q]}).sort((p,q)=>p[0]-q[0])[0][1]:a;
  let leaving=false;
  dots.forEach(link=>link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();if(leaving)return;
    const a=nearest(e,link);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){location.href=a.getAttribute('href');return}
    leaving=true;
    const[x,y]=at(a),k=svg.clientWidth/1000;
    svg.style.transformOrigin=`${x*k}px ${y*k}px`;
    const go=()=>{location.href=a.getAttribute('href')};
    svg.animate([{transform:'scale(1)'},{transform:'scale(3.2)'}],{duration:420,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'}).finished.then(go,go);
  }));
  addEventListener('pageshow',()=>{leaving=false;svg.getAnimations().forEach(q=>q.cancel())});
};
