// Where the moon and the stars are, for any date and place. Short formulas, good to about half a degree.
// skyAt(date,lat,lon) -> {moon:{lit 0..1, waxing, phase 0..1, name, alt, az}, place(ra,dec) -> [altitude, azimuth]} in degrees
// tonight(lon) -> nine in the evening by the sun at that longitude, on today's date
{
const R=Math.PI/180,sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),wrap=d=>(d%360+360)%360;
(window.ART??={}).tonight=(lon,now=new Date())=>{
  const local=new Date(now.getTime()+lon/15*36e5);
  return new Date(Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate(),21)-lon/15*36e5);
};
ART.skyAt=(date,lat,lon)=>{
  const d=date/864e5+2440587.5-2451545,tilt=23.4393-3.563e-7*d;
  // sun, then the moon with its six largest wobbles (after Meeus, Astronomical Algorithms)
  const g=wrap(357.529+.98560028*d),sun=wrap(280.459+.98564736*d+1.915*sin(g)+.02*sin(2*g));
  const L=218.316+13.176396*d,M=wrap(134.963+13.064993*d),F=wrap(93.272+13.22935*d),D=wrap(297.850+12.190749*d);
  const lonM=wrap(L+6.289*sin(M)-1.274*sin(M-2*D)+.658*sin(2*D)+.214*sin(2*M)-.186*sin(g)-.114*sin(2*F)),latM=5.128*sin(F)+.281*sin(M+F)-.278*sin(F-M);
  const age=wrap(lonM-sun),lit=(1-cos(age))/2;
  const ra=Math.atan2(sin(lonM)*cos(tilt)-Math.tan(latM*R)*sin(tilt),cos(lonM))/R,dec=Math.asin(sin(latM)*cos(tilt)+cos(latM)*sin(tilt)*sin(lonM))/R;
  const sidereal=wrap(280.46062+360.98564737*d+lon);
  const place=(a,b)=>{const h=sidereal-a,alt=Math.asin(sin(lat)*sin(b)+cos(lat)*cos(b)*cos(h))/R;
    return[alt,wrap(Math.atan2(-sin(h)*cos(b),cos(lat)*sin(b)-sin(lat)*cos(b)*cos(h))/R)]};
  const[alt,az]=place(ra,dec);
  const name=lit<.02?'new':lit>.98?'full':Math.abs(lit-.5)<.06?(age<180?'at first quarter':'at last quarter'):(age<180?'a waxing ':'a waning ')+(lit<.5?'crescent':'gibbous');
  return{moon:{lit,waxing:age<180,phase:age/360,name,alt,az},place};
};
// a flat moon in its true phase: the outline of the lit part, for a circle of radius r at 0,0
ART.moonPath=({lit,waxing},r)=>{
  const w=r*(1-2*lit),k=waxing?1:0,f=v=>v.toFixed(2);     // the edge of the light is half an ellipse
  return`M0 ${-r}A${r} ${r} 0 0 ${k} 0 ${r}A${f(Math.abs(w))} ${r} 0 0 ${(w>0)===waxing?0:1} 0 ${-r}Z`;
};
// the six towns on the map
ART.towns={doonbought:['Doonbought',54.98,-6.33],hedemora:['Hedemora',60.28,15.99],lancaster:['Lancaster',40.04,-76.31],
  acton:['Acton',42.49,-71.43],norwich:['Norwich',43.72,-72.31],reedville:['Reedville',45.49,-122.88]};
}
