// tags: 3D, moon, clouds, phases   needs: nothing
// A solid moon with no image file. A ray steps forward by the distance to the surface until it lands.
// moonTone(uv,phase,spin) -> vec2(tone 0..1, inside 0..1)   uv is -1..1 across the slot
//   phase 0 new, .5 full, 1 new again. Put the tone through hatch-dither.glsl for the woodcut look.
// mistTone(uv,t) -> cover 0..1, flat drifting banks to hang in front of it
// Cost: 28 steps on a sphere with craters. Let it be the only full-width shader on screen.
float moonHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}

float craters(vec3 n){
  float d=0.,scale=2.6;
  for(int o=0;o<2;o++){
    vec3 q=n*scale,c=floor(q+.5);
    // one possible crater in each cell, pressed in with a raised rim
    float k=moonHash(c+float(o)*17.),r=.16+.26*k;
    float x=length(q-c-(vec3(moonHash(c+3.),moonHash(c+7.),moonHash(c+11.))-.5)*.3)/r;
    d+=step(.35,k)*(smoothstep(1.,.55,x)*-.055+exp(-pow((x-1.05)*7.,2.))*.022)/scale*2.;
    scale*=2.1;
  }
  return d;
}

float moonMap(vec3 p,float spin){
  float c=cos(spin),s=sin(spin);p.xz=mat2(c,-s,s,c)*p.xz;
  return length(p)-.86-craters(normalize(p));
}

vec2 moonTone(vec2 uv,float phase,float spin){
  vec3 ro=vec3(uv.x,-uv.y,2.),rd=vec3(0.,0.,-1.);
  float t=0.,d=1.;
  if(dot(uv,uv)>.85)return vec2(0.);                      // empty sky costs nothing
  for(int i=0;i<28;i++){d=moonMap(ro+rd*t,spin);if(d<.002||t>2.4)break;t+=d*.8;}
  if(d>.02)return vec2(0.);
  vec3 p=ro+rd*t;vec2 e=vec2(.012,0.);
  vec3 n=normalize(vec3(moonMap(p+e.xyy,spin)-moonMap(p-e.xyy,spin),
    moonMap(p+e.yxy,spin)-moonMap(p-e.yxy,spin),moonMap(p+e.yyx,spin)-moonMap(p-e.yyx,spin)));
  float a=(phase-.5)*6.28318;
  vec3 sun=normalize(vec3(sin(a),.25,cos(a)));
  return vec2(clamp(dot(n,sun)*1.15+.04,0.,1.),1.);
}

float mistTone(vec2 uv,float t){
  float v=0.;
  for(int i=0;i<4;i++){float k=float(i);
    float top=.25+k*.22+.07*sin(uv.x*(3.+k)+t*(.12+.05*k)+k*2.)+.03*sin(uv.x*(8.+k*2.)-t*.2);
    v=max(v,step(top,uv.y)*step(uv.y,top+.11)*(1.-.15*k));}
  return v;
}
