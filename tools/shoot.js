// The visual loop: open a page at phone size, take a picture at each scroll stop, and report what went wrong.
//   node tools/shoot.js                       the site, 390 x 844, into shots/
//   node tools/shoot.js lab.html --motion     the sketchbook, moving, with its drawing time per frame
//   node tools/shoot.js index.html --stops 4 --width 360 --only '#map'
//   node tools/shoot.js index.html --against main   compare every pixel with another git version (exit 1 if any differ)
// Needs Playwright:  npm i --no-save playwright && npx playwright install chromium
const http=require('http'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),args=process.argv.slice(2),flag=(n,d)=>{const i=args.indexOf('--'+n);return i<0?d:args[i+1]};
const page0=args[0]&&!args[0].startsWith('--')?args[0]:'index.html',motion=args.includes('--motion'),against=flag('against');
const width=+flag('width',390),height=+flag('height',844),max=+flag('stops',12),only=flag('only'),out=path.join(root,'shots');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml'};

// serves the working copy, and under /~ref/ the same files as they are in the other git version
const server=http.createServer((q,r)=>{
  let p=decodeURIComponent(new URL(q.url,'http://x').pathname),old=p.startsWith('/~ref/');if(old)p=p.slice(5);
  const f=path.normalize(p).replace(/^\/+/,'')||'index.html';
  try{
    const body=old?execFileSync('git',['show',`${against}:${f}`],{cwd:root,maxBuffer:1e8,stdio:['ignore','pipe','ignore']}):fs.readFileSync(path.join(root,f));
    r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'});r.end(body);
  }catch{r.writeHead(404);r.end()}
});

(async()=>{
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  const base=`http://127.0.0.1:${server.address().port}/`,browser=await chromium.launch();let bad=0;
  const open=async(url,w=width,h=height)=>{
    const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:against?1:2,isMobile:w<1000,hasTouch:w<1000,reducedMotion:motion?'no-preference':'reduce'});
    p.on('pageerror',e=>{bad++;console.log('ERROR',e.message)});
    p.on('console',m=>{if(m.type()==='error'&&!/favicon/.test(m.location().url)){bad++;console.log('CONSOLE',m.text())}});
    await p.goto(base+url,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);return p};

  if(against){
    for(const[w,h]of[[width,height],[1280,800]]){
      const shots=[];for(const u of[page0,'~ref/'+page0]){const p=await open(u,w,h);shots.push((await p.screenshot({fullPage:true})).toString('base64'));await p.close()}
      const p=await browser.newPage();
      const d=await p.evaluate(async s=>{const[a,b]=await Promise.all(s.map(async x=>{const i=new Image();i.src='data:image/png;base64,'+x;await i.decode();const c=new OffscreenCanvas(i.width,i.height).getContext('2d');c.drawImage(i,0,0);return c.getImageData(0,0,i.width,i.height)}));
        if(a.width!==b.width||a.height!==b.height)return`size ${a.width}x${a.height} against ${b.width}x${b.height}`;
        let n=0,top=1e9;for(let i=0;i<a.data.length;i+=4)if(a.data[i]!==b.data[i]||a.data[i+1]!==b.data[i+1]||a.data[i+2]!==b.data[i+2]){n++;top=Math.min(top,Math.floor(i/4/a.width))}return n?`${n} pixels, first at y=${top}`:0},shots);
      if(d)bad++;console.log(`${w} wide: ${d?'DIFFERENT, '+d:'identical to '+against}`);
    }
  }else{
    fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
    const p=await open(page0);if(motion)await p.waitForTimeout(3000);
    const wide=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(wide>0){bad++;console.log(`TOO WIDE by ${wide}px: the page scrolls sideways`)}
    if(only)await p.locator(only).screenshot({path:path.join(out,'only.png')});
    else{
      const total=await p.evaluate(()=>document.documentElement.scrollHeight),n=Math.min(max,Math.ceil(total/height));
      for(let i=0;i<n;i++){
        await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),n>1?Math.round((total-height)*i/(n-1)):0);await p.waitForTimeout(motion?900:350);
        await p.screenshot({path:path.join(out,String(i+1).padStart(2,'0')+'.png')});
      }
      console.log(`${n} pictures in shots/`);
    }
    if(motion){const ms=await p.evaluate(()=>new Promise(ok=>{let n=0,last=performance.now(),worst=0;const start=last,f=now=>{worst=Math.max(worst,now-last);last=now;++n<90?requestAnimationFrame(f):ok([(now-start)/n,worst])};requestAnimationFrame(f)}));
      console.log(`frame ${ms[0].toFixed(1)} ms on average, ${ms[1].toFixed(0)} ms at worst (this computer, not a phone)`)}
  }
  await browser.close();server.close();process.exitCode=bad?1:0;
})().catch(e=>{console.error(e);process.exit(1)});
