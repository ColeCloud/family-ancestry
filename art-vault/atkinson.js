// tags: photos, 1-bit, engraving, Macintosh   needs: nothing
// Bill Atkinson's 1984 dither. Each dot passes on only three quarters of its error, so shadows go solid and paper stays clean.
// For still pictures only: the dots crawl if you run it every frame.
// atkinson(tones,cols,rows) -> Uint8Array, 1 for ink.  tones are 0 dark to 1 light
// atkinsonPhoto(img,width,{ink,paper,contrast}) -> canvas, for a scanned photo, a grave marker or a patent drawing
(window.VAULT??={}).atkinson=(tones,cols,rows)=>{
  const v=Float32Array.from(tones),out=new Uint8Array(cols*rows);
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const i=y*cols+x,light=v[i]>.5,e=(v[i]-(light?1:0))/8;
    out[i]=light?0:1;
    // six neighbours take an eighth each; the last two eighths are thrown away
    if(x+1<cols)v[i+1]+=e;
    if(x+2<cols)v[i+2]+=e;
    if(y+1<rows){if(x)v[i+cols-1]+=e;v[i+cols]+=e;if(x+1<cols)v[i+cols+1]+=e}
    if(y+2<rows)v[i+cols*2]+=e;
  }
  return out;
};

VAULT.atkinsonPhoto=(img,width=192,{ink='#141a44',paper='#f6edcf',contrast=1.15}={})=>{
  const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,rows=Math.round(width*h/w);
  const c=document.createElement('canvas');c.width=width;c.height=rows;
  const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,width,rows);
  const d=ctx.getImageData(0,0,width,rows).data,tones=new Float32Array(width*rows);
  for(let i=0;i<tones.length;i++)tones[i]=((.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2])/255-.5)*contrast+.5;
  const dots=VAULT.atkinson(tones,width,rows);
  ctx.fillStyle=paper;ctx.fillRect(0,0,width,rows);ctx.fillStyle=ink;
  for(let i=0;i<dots.length;i++)if(dots[i])ctx.fillRect(i%width,Math.floor(i/width),1,1);
  c.style.imageRendering='pixelated';
  return c;
};
