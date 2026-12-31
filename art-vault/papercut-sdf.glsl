// tags: cut paper, collage, layers, shadow   needs: nothing
// Shapes as distances: below 0 is inside. Joining, denting and layering paper become plain arithmetic.
// sdCircle sdBox sdSegment sdLeaf   shapes, in CSS pixels
// meld(a,b,k)  joins two shapes with a soft web, k pixels wide (vines into pads)
// octo(p)  distance measured in 45 degree steps: swap it for length() and a vine becomes a circuit trace
// cut(col,d,paper,under,dHere)  lays one sheet on the picture with a hard offset shadow
float sdCircle(vec2 p,float r){return length(p)-r;}

float sdBox(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}

float sdSegment(vec2 p,vec2 a,vec2 b){
  vec2 pa=p-a,ba=b-a;
  return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));
}

// a leaf is where two equal circles overlap: tips at 0 and at `tip`
float sdLeaf(vec2 p,vec2 tip,float fat){
  float len=length(tip);vec2 u=tip/len,q=vec2(dot(p,u)-len*.5,abs(dot(p,vec2(-u.y,u.x))));
  float h=len*.5,w=h*fat,d=(h*h-w*w)/(2.*w);
  return length(q+vec2(0.,d))-(d+w);
}

float octo(vec2 p){p=abs(p);return max(max(p.x,p.y),(p.x+p.y)*.7071);}

float meld(float a,float b,float k){
  float h=max(k-abs(a-b),0.)/k;
  return min(a,b)-h*h*k*.25;
}

float inkOf(float d){return 1.-smoothstep(-.6,.6,d);}

// `under` is the same shape measured a few pixels up and to the left, so its shadow falls lower right:
//   float d=shape(p), s=shape(p-vec2(3.,4.));   col=cut(col,d,s,paper,shade);
vec3 cut(vec3 col,float d,float s,vec3 paper,vec3 shade){
  col=mix(col,shade,inkOf(s));
  return mix(col,paper,inkOf(d));
}
