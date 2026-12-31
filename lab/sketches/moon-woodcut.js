LAB.add({title:'Storm moon, 1635',uses:'moon-raymarch, hatch-dither, papercut-sdf',paper:'night',
note:'A solid moon turns through its phases behind mist while the sea rises. Everything is cut in lines, like a block print.',
make(){
  return LAB.shader(['hatch-dither','moon-raymarch','papercut-sdf'],`
float swell(float x,float i){
  float storm=mix(.35,1.,S);
  float a=x*(.052-i*.006)+T*(.55+i*.09)*(mod(i,2.)<.5?1.:-1.)+i*2.1;
  float c=1.-abs(sin(a));                                  // sharp crests, round troughs
  return (8.+i*3.)*storm*(c*c*1.7-.3)+3.*sin(x*.021-T*.3+i);
}
vec3 paint(vec2 p){
  vec3 col=NIGHT;
  // sky: thin lines ruled around the moon, thicker near it
  vec2 m=p-vec2(98.,88.);float r=length(m);
  float air=phaseTone(r/5.2,1.-.42*exp(-max(r-58.,0.)/34.));
  col=mix(col,CREAM,air*step(60.,r)*.0+step(.5,air)*step(60.,r));
  vec2 k=moonTone(m/60.,.16+S*.40,T*.05);
  if(k.y>.5){
    float ink=phaseTone((m.y+3.*sin(m.x*.05))/3.4,k.x*1.15);
    col=mix(CREAM,NIGHT,max(ink,step(k.x,.07)));
  }
  float mist=mistTone(vec2(p.x/90.-1.,(p.y-70.)/80.),T);
  if(mist>0.)col=mix(NIGHT,CREAM,hatchLine(p,1.571,3.2,1.5*mist));
  // sea: four blocks, each printed over the last
  for(int n=0;n<4;n++){
    float i=float(n),y=190.+i*25.+(1.-S)*18.-swell(p.x,i),d=p.y-y;
    if(d>0.){
      float lit=exp(-d/(9.+i*3.));
      float cutline=phaseTone(d/(3.6+i*.5),mix(.30,1.,1.-lit));
      col=mix(n%2==0?SEA:NIGHT,CREAM,step(.5,cutline));
      if(d<1.6)col=CREAM;
    }
  }
  return col;
}`);
}});
