// tags: electrons, lobes, contours, glow without gradients   needs: nothing
// Slices through hydrogen-like orbitals, drawn as flat steps or as contour lines.
// orbital(p,l,size)  signed wave: l petals pairs, 0 a ball, 1 a dumbbell, 2 a clover, 3 six petals
// orbitalRing(p,l,size,nodes)  the same with rings of silence between shells
// bands(v,steps)  flattens a field into paper layers.   isoline(v,steps,px)  thin line at each step
float orbital(vec2 p,float l,float size){
  float r=length(p)/size,a=atan(p.x,-p.y);
  // r^l pulls the petals off the nucleus. The scale puts the peak of every l near 1
  float peak=max(l,.0001);
  float radial=pow(max(r,1e-4)/peak,l)*exp(l-r);
  return radial*cos(l*a);
}

float orbitalRing(vec2 p,float l,float size,float nodes){
  float r=length(p)/size;
  return orbital(p,l,size)*cos(3.14159*nodes*r/(1.+r));
}

// two atoms sharing an electron: same sign builds a bridge, opposite sign leaves a gap
float bond(vec2 p,vec2 a,vec2 b,float l,float size,float same){
  return orbital(p-a,l,size)+same*orbital(p-b,l,size);
}

float bands(float v,float steps){
  return floor(clamp(v,0.,.9999)*steps)/(steps-1.);
}

float isoline(float v,float steps,float px){
  float s=v*steps,w=max(fwidth(s),1e-4);
  float d=abs(fract(s-.5)-.5)/w;
  return (1.-smoothstep(px*.5-.5,px*.5+.5,d))*(1.-smoothstep(.5,1.,w));   // drop lines too tight to print
}
