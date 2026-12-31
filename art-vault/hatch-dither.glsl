// tags: engraving, dither, shading, print   needs: nothing
// Turns a smooth tone (0 dark, 1 light) into printed line work.
// hatchTone(px,tone,gap)  crossed pen strokes: one more direction joins in at each darker step
// lineTone(px,dir,tone,gap)  one set of lines that swell and thin, like a banknote portrait
// bayer(px)  0..1 ordered threshold, for dots:  step(bayer(px),tone)
// `px` is in CSS pixels, so the weight of the line is the same on every phone.
float hatchLine(vec2 px,float angle,float gap,float weight){
  float d=abs(fract((px.x*cos(angle)+px.y*sin(angle))/gap)-.5)*gap;
  return 1.-smoothstep(weight*.5-.45,weight*.5+.45,d);
}

float hatchTone(vec2 px,float tone,float gap){
  float ink=0.,dark=1.-clamp(tone,0.,1.);
  // the first strokes run across the light, which comes from the upper left
  ink=max(ink,hatchLine(px,.785,gap,gap*.42*smoothstep(.12,.45,dark))*step(.12,dark));
  ink=max(ink,hatchLine(px,2.356,gap,gap*.40*smoothstep(.40,.70,dark))*step(.40,dark));
  ink=max(ink,hatchLine(px,1.571,gap*.9,gap*.46*smoothstep(.65,.95,dark))*step(.65,dark));
  return ink;                                             // 1 is ink, 0 is bare paper
}

float lineTone(vec2 px,vec2 dir,float tone,float gap){
  float d=abs(fract(dot(px,normalize(dir))/gap)-.5)*gap;
  float weight=gap*(1.-clamp(tone,0.,1.));
  return (1.-smoothstep(weight*.5-.5,weight*.5+.5,d))*step(.06,1.-tone);
}

// the same swelling line, but it follows the contours of any phase you give it (one line per whole number)
float phaseTone(float phase,float tone){
  float w=max(fwidth(phase),1e-4),d=abs(fract(phase)-.5);
  float weight=.5*(1.-clamp(tone,0.,1.));
  return (1.-smoothstep(weight-w,weight+w,d))*(1.-smoothstep(.35,.7,w));  // fades before it can shimmer
}

float bayer(vec2 px){
  vec2 p=floor(mod(px,4.));
  vec2 a=floor(p/2.),b=mod(p,2.);
  float hi=mod(2.*b.x+3.*b.y,4.),lo=mod(2.*a.x+3.*a.y,4.);
  return(hi*4.+lo+.5)/16.;
}
