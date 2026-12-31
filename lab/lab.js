// The sketchbook's runner. A sketch is one file in lab/sketches that calls LAB.add({...}).
//   make(w,h) runs once and returns draw(ctx,t,s): t is seconds, s is 0..1, how far the visitor has scrolled past.
//   Every sketch draws in a 180 x 300 space, whatever size the tile is on screen.
window.LAB={W:180,H:300,list:[],scrub:null,
  ink:{night:'#141a44',red:'#d7371f',gold:'#f3bd4b',sea:'#0d4a69',cream:'#f6edcf',day:'#6fbfea',white:'#fff',shade:'#cdbf92'},
  add(s){LAB.list.push(s)}};

// grow for 12 seconds, hold the finished piece for 5, start again. The slider takes over when touched.
LAB.at=t=>LAB.scrub??(matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(t%17)/12));

LAB.mount=(canvas,sketch)=>VAULT.stage(canvas,(w,h)=>{
  const draw=sketch.make(LAB.W,LAB.H),k=w/LAB.W;
  return(ctx,t)=>{ctx.scale(k,k);ctx.fillStyle=LAB.ink[sketch.paper]||sketch.paper;ctx.fillRect(0,0,LAB.W,h/k);draw(ctx,t,LAB.at(t),k)};
});

// a shader sketch works in the same 180-wide space
LAB.shader=(files,body)=>VAULT.shader(files,body,{inks:LAB.ink,wide:LAB.W});

// page: the round of sketches, or every vault snippet with #vault
LAB.start=(view,first=1)=>{
  const vault=view==='vault',grid=document.querySelector('#grid'),big=document.querySelector('#big');
  const list=vault?LAB.vault:LAB.list,stages=[];
  document.querySelector(`nav a[href='#${view}']`).setAttribute('aria-current','page');
  let zoom=null;
  list.forEach((s,i)=>{
    const b=document.createElement('button'),c=document.createElement('canvas'),h=document.createElement('b'),p=document.createElement('span');
    b.type='button';b.className='tile';h.textContent=vault?s.title:`${i+first}. ${s.title}`;p.textContent=s.uses;
    c.setAttribute('aria-hidden','true');b.append(c,h,p);grid.append(b);stages.push(LAB.mount(c,s));
    b.onclick=()=>{
      zoom?.stop();const old=big.querySelector('canvas'),fresh=document.createElement('canvas');old.replaceWith(fresh);
      big.querySelector('h2').textContent=h.textContent;big.querySelector('p').textContent=[s.note,'Uses '+s.uses+'.'].filter(Boolean).join(' ');
      big.showModal();zoom=LAB.mount(fresh,s);
    };
  });
  const redraw=()=>{stages.forEach(s=>s.redraw());zoom?.redraw()};
  big.addEventListener('close',()=>{zoom?.stop();zoom=null});
  big.addEventListener('click',e=>{if(e.target===big)big.close()});
  addEventListener('shader-ready',redraw);
  document.querySelectorAll('input[type=range]').forEach(r=>r.oninput=()=>{
    LAB.scrub=+r.value;document.querySelectorAll('input[type=range]').forEach(o=>o.value=r.value);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)redraw()});
};
