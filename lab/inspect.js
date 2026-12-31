// Inspect mode, loaded only when the address has ?inspect. Tap anything to see its name, tap the name to copy it.
{
const box=document.createElement('div'),panel=document.createElement('div'),css=document.createElement('style');
css.textContent=`
.insp-on [data-art],.insp-on [data-art] *{pointer-events:auto!important}
.insp-box{position:fixed;z-index:98;pointer-events:none;border:3px solid #d7371f;outline:2px solid #fff;display:none}
.insp{position:fixed;z-index:99;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;font:700 16px/1.2 Alegreya,sans-serif}
.insp button{min-height:44px;padding:8px 16px;border:2px solid #141a44;border-radius:22px;background:#fff;color:#141a44;font:inherit;cursor:pointer;text-align:left}
.insp button.main{background:#d7371f;color:#fff}`;
box.className='insp-box';panel.className='insp';panel.setAttribute('role','status');document.head.append(css);document.body.append(box,panel);
let on=true;

const nameOf=e=>e.id?'#'+e.id:'.'+e.classList[0];
// a section with no drawing of its own yet still gets a name, and the file a new drawing would go in
const label=e=>e.dataset.art?`${nameOf(e)} → ${e.dataset.art}`:e.id&&e.matches('.band')?`#${e.id} → index.html (new art: art/${e.id}.js)`:`${nameOf(e)} → index.html`;
const button=(text,main,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;if(main)b.className='main';b.onclick=fn;panel.append(b);return b};

const copy=async(text,b)=>{
  let ok=true;
  try{await navigator.clipboard.writeText(text)}
  catch{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
  b.textContent=ok?'Copied '+text:text;
};
const outline=e=>{const r=e.getBoundingClientRect();Object.assign(box.style,{display:'block',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})};

const idle=()=>{panel.replaceChildren();box.style.display='none';document.documentElement.classList.toggle('insp-on',on);
  button(on?'Inspect is on. Tap a drawing':'Inspect is off',on,()=>{on=!on;idle()})};

// runs before the page's own handlers, so a tap names the drawing instead of following a link
addEventListener('click',e=>{
  if(!on||panel.contains(e.target))return;
  e.preventDefault();e.stopPropagation();
  const found=[];
  for(const q of document.elementsFromPoint(e.clientX,e.clientY)){const m=q.closest('[data-art],.map,.ico,.band');if(m&&!found.includes(m))found.push(m)}
  if(!found.length)return idle();
  panel.replaceChildren();outline(found[0]);
  // the top drawing first, then whatever lies beneath it
  found.forEach((m,i)=>{const b=button(label(m),!i,()=>{outline(m);copy(label(m),b)})});
  button('Done',false,idle);
},true);
addEventListener('scroll',()=>box.style.display='none',{passive:true,capture:true});
idle();
}
