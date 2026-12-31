// Loads each drawing only when the reader is nearly there, then hands it to art-vault/stage.js, which keeps to the phone budget.
// In the page:  <canvas data-scene="contours">  draws art/contours.js, which calls
//   ART.scene('contours',{needs:['noise',...],moves:true,make(w,h){return (ctx,t,s)=>{...}}})
// needs: files in art-vault.  Inside a <figure class="plate"> the drawing also gets an engraved frame.
{
window.ART??={};
ART.ink={night:'#141a44',red:'#d7371f',gold:'#f3bd4b',sea:'#0d4a69',cream:'#f6edcf',day:'#6fbfea',white:'#ffffff',shade:'#cdbf92'};
const files={},defs={};
ART.load=src=>files[src]??=new Promise((ok,no)=>document.head.append(Object.assign(document.createElement('script'),{src,async:false,onload:ok,onerror:()=>no(Error('missing '+src))})));
ART.vault=(...names)=>Promise.all(names.map(n=>ART.load(`art-vault/${n}.js`)));
ART.scene=(name,def)=>defs[name]=def;
ART.shader=(list,body)=>VAULT.shader(list,body,{inks:ART.ink});

const start=async canvas=>{
  const name=canvas.dataset.scene;
  try{
    await ART.load(`art/${name}.js`);
    const def=defs[name],plate=canvas.closest('.plate');
    await ART.vault('noise','stage',...(def.needs||[]),...(plate?['ink-edge','plate-frame']:[]));
    await document.fonts.ready;
    if(!plate)return VAULT.stage(canvas,(w,h)=>def.make(w,h,canvas),def);
    VAULT.stage(canvas,(w,h)=>{
      const f=VAULT.plateFrame(w,h,{margin:6,gap:4,notch:9,seed:name.length}),draw=def.make(w,h,canvas);
      return(ctx,t,s)=>{
        ctx.fillStyle=ART.ink.cream;ctx.fillRect(0,0,w,h);
        ctx.save();VAULT.trace(ctx,f.inner).clip();draw(ctx,t,s);ctx.restore();
        ctx.strokeStyle=ART.ink.night;ctx.lineWidth=2.4;VAULT.trace(ctx,f.outer).stroke();ctx.lineWidth=.9;VAULT.trace(ctx,f.inner).stroke();
      };
    },def);
  }catch(e){console.warn('drawing left out:',e.message)}   // the story never depends on it
};
const near=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);start(e.target)}}),{rootMargin:'100% 0px'});
document.querySelectorAll('canvas[data-scene]').forEach(c=>near.observe(c));

// an ancestor's seal, for every element with data-seal="number". It takes the text color as its ink
ART.seal=async(el,n,inking=false)=>{
  await ART.vault('noise','orbital-lobes','seal');
  const c=document.createElement('canvas'),size=el.clientWidth||48,d=Math.min(devicePixelRatio||1,2),ctx=c.getContext('2d');
  c.width=c.height=size*d;c.style.cssText='display:block;width:100%';c.setAttribute('aria-hidden','true');el.replaceChildren(c);
  const look=getComputedStyle(el),draw=s=>{ctx.setTransform(d,0,0,d,size*d/2,size*d/2);ctx.clearRect(-size,-size,size*2,size*2);
    VAULT.drawSeal(ctx,n,size*.5,{ink:look.color,accent:look.getPropertyValue('--accent').trim()||ART.ink.red,s,weight:size<60?1.35:1.1})};
  if(!inking||matchMedia('(prefers-reduced-motion:reduce)').matches)return draw(1);
  const from=performance.now(),step=now=>{const s=Math.min(1,(now-from)/1100);draw(s);if(s<1&&c.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step);
};
const stamps=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){stamps.unobserve(e.target);ART.seal(e.target,+e.target.dataset.seal,true)}}),{rootMargin:'-4% 0px'});
ART.stamp=root=>root.querySelectorAll('[data-seal]').forEach(e=>stamps.observe(e));
}
