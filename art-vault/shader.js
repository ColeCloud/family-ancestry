// tags: runner, WebGL, phone budget   needs: nothing
// Phones allow only a few WebGL contexts, so every shader on a page shares this one hidden canvas and is copied into
// an ordinary 2D canvas.
//   VAULT.shader(['hatch-dither'],body,{inks,wide}) -> draw(ctx,t,s) for stage.js
//   body defines  vec3 paint(vec2 p)  with y down.  p runs 0..SIZE, in CSS pixels, or 0..`wide` across if `wide` is given
//   T is seconds, S is scroll, K is device pixels for each unit of p, and NIGHT, RED, GOLD... are the inks
{
  let gl,sheet;
  const vert='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const vec=h=>{const n=parseInt(h.length===4?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16);
    return`vec3(${[n>>16,n>>8&255,n&255].map(v=>(v/255).toFixed(4)).join(',')})`};
  const context=()=>{
    if(gl&&!gl.isContextLost())return gl;
    sheet=document.createElement('canvas');
    gl=sheet.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
    if(!gl)return null;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    return gl;
  };
  (window.VAULT??={}).shader=(files,body,{inks={},wide=0,from='art-vault/'}={})=>{
    let prog=null,failed='',frag='';
    const build=()=>{
      if(!context())throw Error('no WebGL2 here');
      const p=gl.createProgram();
      for(const[type,text]of[[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
        const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);
        if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(p,s);
      }
      gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
      if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
      prog={p,gl};
    };
    Promise.all(files.map(f=>fetch(`${from}${f}.glsl`).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.text()}))).then(src=>{
      frag=`#version 300 es\nprecision highp float;\nuniform float T,S,K;uniform vec2 SIZE;out vec4 o;
${Object.entries(inks).map(([k,v])=>`#define ${k.toUpperCase()} ${vec(v)}`).join('\n')}\n${src.join('\n')}\n${body}
void main(){o=vec4(paint(vec2(gl_FragCoord.x/K,SIZE.y-gl_FragCoord.y/K)),1.);}`;
      build();dispatchEvent(new Event('shader-ready'));
    }).catch(e=>{failed=String(e.message);console.warn('shader:',failed)});
    return(ctx,t,s)=>{
      if(!prog)return failed;                               // the plain ground colour stays, and nothing breaks
      if(prog.gl.isContextLost()){try{build()}catch{return''}}
      const W=ctx.canvas.width,H=ctx.canvas.height,k=W/(wide||ctx.canvas.clientWidth||W);
      if(sheet.width<W||sheet.height<H){sheet.width=Math.max(W,sheet.width);sheet.height=Math.max(H,sheet.height)}
      gl.viewport(0,0,W,H);gl.useProgram(prog.p);
      const at=n=>gl.getUniformLocation(prog.p,n);
      gl.uniform1f(at('T'),t);gl.uniform1f(at('S'),s);gl.uniform1f(at('K'),k);gl.uniform2f(at('SIZE'),W/k,H/k);
      gl.drawArrays(gl.TRIANGLES,0,3);
      ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(sheet,0,sheet.height-H,W,H,0,0,W,H);ctx.restore();
    };
  };
}
