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

// Phones allow only a few WebGL contexts, so all shaders share this one hidden canvas and are copied into 2D tiles.
// LAB.shader(['hatch-dither'],body) -> draw(ctx,w,h,k,{name:number}).  body defines  vec3 paint(vec2 p)
//   with p in the 180 x 300 space, y down.  T is seconds, S is scroll, and NIGHT, RED, GOLD... are the inks.
{
  let gl,glCanvas;
  const vert='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const vec=h=>{const n=parseInt(h.length===4?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16);
    return`vec3(${[n>>16,n>>8&255,n&255].map(v=>(v/255).toFixed(4)).join(',')})`};
  const context=()=>{
    if(gl)return gl;
    glCanvas=document.createElement('canvas');
    gl=glCanvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
    if(!gl)return null;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    return gl;
  };
  LAB.shader=(files,body)=>{
    let prog=null,failed='';
    Promise.all(files.map(f=>fetch(`art-vault/${f}.glsl`).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.text()}))).then(src=>{
      if(!context())throw Error('no WebGL2 here');
      const inks=Object.entries(LAB.ink).map(([k,v])=>`#define ${k.toUpperCase()} ${vec(v)}`).join('\n');
      const frag=`#version 300 es\nprecision highp float;\nuniform float T,S,K,HT;out vec4 o;\n${inks}\n${src.join('\n')}\n${body}
void main(){o=vec4(paint(vec2(gl_FragCoord.x,HT-gl_FragCoord.y)/K),1.);}`;
      const p=gl.createProgram();
      for(const[type,text]of[[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
        const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);
        if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(p,s);
      }
      gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
      if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
      prog=p;dispatchEvent(new Event('lab-ready'));
    }).catch(e=>{failed=String(e.message);console.error('shader:',failed)});
    return(ctx,t,s)=>{
      if(!prog){if(failed){ctx.fillStyle=LAB.ink.red;ctx.font='11px Alegreya';ctx.fillText('This one needs WebGL2 and a web server.',8,20)}return}
      const W=ctx.canvas.width,H=ctx.canvas.height;
      if(glCanvas.width<W||glCanvas.height<H){glCanvas.width=Math.max(W,glCanvas.width);glCanvas.height=Math.max(H,glCanvas.height)}
      gl.viewport(0,0,W,H);gl.useProgram(prog);
      const u=(n,v)=>gl.uniform1f(gl.getUniformLocation(prog,n),v);
      u('T',t);u('S',s);u('K',W/LAB.W);u('HT',H);
      gl.drawArrays(gl.TRIANGLES,0,3);
      ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(glCanvas,0,glCanvas.height-H,W,H,0,0,W,H);ctx.restore();
    };
  };
}

// page: the round of sketches, or every vault snippet with ?vault
LAB.start=()=>{
  const vault=new URLSearchParams(location.search).has('vault'),grid=document.querySelector('#grid'),big=document.querySelector('#big');
  const list=vault?LAB.vault:LAB.list,stages=[];
  document.querySelector(vault?'#to-vault':'#to-round').setAttribute('aria-current','page');
  let zoom=null;
  list.forEach((s,i)=>{
    const b=document.createElement('button'),c=document.createElement('canvas'),h=document.createElement('b'),p=document.createElement('span');
    b.type='button';b.className='tile';h.textContent=vault?s.title:`${i+1}. ${s.title}`;p.textContent=s.uses;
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
  addEventListener('lab-ready',redraw);
  document.querySelectorAll('input[type=range]').forEach(r=>r.oninput=()=>{
    LAB.scrub=+r.value;document.querySelectorAll('input[type=range]').forEach(o=>o.value=r.value);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)redraw()});
};
