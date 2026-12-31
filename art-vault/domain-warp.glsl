// tags: marble, wood, smoke, weather   needs: nothing
// Noise that is fed its own output as coordinates. One pass gives marble, two give weather.
// noise2(p)  smooth 0..1.   fbm2(p)  four octaves.   warp(p,amount,t)  the folded field, with its fold in .yz
// woodgrain(p)  long rings stretched along y.   Four octaves is the phone limit: warp() costs three fbm2 calls.
float hash2(vec2 p){
  p=fract(p*vec2(123.34,456.21));
  p+=dot(p,p+45.32);
  return fract(p.x*p.y);
}

float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);
}

float fbm2(vec2 p){
  float sum=0.,amp=.5;
  // turn between octaves so that the lattice never lines up with itself
  mat2 turn=mat2(.8,.6,-.6,.8);
  for(int i=0;i<4;i++){sum+=amp*noise2(p);p=turn*p*2.03+11.7;amp*=.5;}
  return sum/.9375;
}

vec3 warp(vec2 p,float amount,float t){
  vec2 q=vec2(fbm2(p+vec2(0.,t*.05)),fbm2(p+vec2(5.2,1.3-t*.04)));
  float v=fbm2(p+amount*(q-.5));
  return vec3(v,q);
}

float woodgrain(vec2 p,float rings){
  float bend=noise2(p*vec2(1.5,.25))*1.2+noise2(p*vec2(4.,.6))*.25;
  return fract((p.x+bend)*rings);
}
