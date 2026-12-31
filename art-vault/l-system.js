// tags: plants, ferns, rewriting, ornament   needs: nothing
// A short sentence rewritten by rules a few times, then walked by a pen. Tiny change in, new species out.
// lSystem({axiom,rules,turns,angle}) -> {segments:[[x1,y1,x2,y2,depth]], tips:[[x,y,heading]], box:[x0,y0,x1,y1]}
// F draw   f move   + - turn   [ ] branch and return.  Fit `box` to your slot.
(window.VAULT??={}).lSystem=({axiom='X',rules={X:'F+[[X]-X]-F[-FX]+X',F:'FF'},turns=5,angle=25,shrink=1,jitter=0,rnd=Math.random}={})=>{
  let s=axiom;
  for(let i=0;i<turns&&s.length<60000;i++)s=s.replace(/./g,c=>rules[c]??c);
  let x=0,y=0,a=-Math.PI/2,len=1;
  const da=angle*Math.PI/180,stack=[],segments=[],tips=[],box=[0,0,0,0];
  let drew=false;
  for(const c of s){
    const wob=jitter?(rnd()-.5)*jitter:0;
    if(c==='F'||c==='f'){
      const nx=x+Math.cos(a)*len,ny=y+Math.sin(a)*len;
      if(c==='F'){segments.push([x,y,nx,ny,stack.length]);drew=true}
      x=nx;y=ny;
      box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
    }
    else if(c==='+')a+=da*(1+wob);
    else if(c==='-')a-=da*(1+wob);
    else if(c==='['){stack.push([x,y,a,len]);len*=shrink}
    else if(c===']'){if(drew)tips.push([x,y,a]);[x,y,a,len]=stack.pop();drew=false}
  }
  return{segments,tips,box};
};
// species to try
// fern     X -> F+[[X]-X]-F[-FX]+X   F -> FF              angle 25  turns 5
// bush     F -> FF+[+F-F-F]-[-F+F+F]                      angle 22  turns 4, axiom F
// seaweed  F -> F[+F]F[-F]F                               angle 26  turns 4, axiom F
// lace     F -> F+F--F+F                                  angle 60  turns 4, axiom F--F--F
