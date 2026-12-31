// #storm-moon: the 1630s crossing. A solid moon turns through its phases behind mist while the sea rises, all cut in lines.
ART.scene('storm-moon',{needs:['shader'],fps:24,make(){return ART.shader(['hatch-dither','moon-raymarch'],`
float swell(float x,float i){
  float a=x*(.030-i*.0032)+T*(.5+i*.08)*(mod(i,2.)<.5?1.:-1.)+i*2.1;
  float c=1.-abs(sin(a));                                  // sharp crests, round troughs
  return (7.+i*4.)*mix(.4,1.,S)*(c*c*1.7-.3)+4.*sin(x*.013-T*.3+i);
}
vec3 paint(vec2 p){
  vec3 col=NIGHT;float R=min(SIZE.y*.27,SIZE.x*.2);
  vec2 m=p-vec2(SIZE.x*.66,SIZE.y*.37);float r=length(m);
  float air=phaseTone(r/6.,1.-max(.42*exp(-max(r-R,0.)/(R*.8)),.17));
  col=mix(col,CREAM,step(.5,air)*step(R*1.05,r));
  if(r<R*1.05){vec2 k=moonTone(m/R,.16+S*.38,T*.05);if(k.y>.5)col=mix(CREAM,NIGHT,max(phaseTone((m.y+3.*sin(m.x*.05))/3.8,k.x*1.15),step(k.x,.07)));}
  float mist=mistTone(vec2(m.x/(R*1.6),(m.y+R*.55)/(R*1.35)),T);
  if(mist>0.)col=mix(NIGHT,CREAM,hatchLine(p,1.571,3.6,1.7*mist));
  for(int n=0;n<4;n++){                                    // the sea: four blocks, each printed over the last
    float i=float(n),y=SIZE.y*(.68+.095*i)+(1.-S)*14.-swell(p.x,i),d=p.y-y;
    if(d>0.){
      float line=phaseTone(d/(4.2+i*.6),mix(.30,1.,1.-exp(-d/(10.+i*3.))));
      col=mix(n%2==0?SEA:NIGHT,CREAM,step(.5,line));
      if(d<1.8)col=CREAM;
    }
  }
  float base=SIZE.y-10.-5.*abs(sin(p.x*.05));               // the band below starts with the site's own cut-paper waves
  return p.y>base?SEA:col;
}`)}});
