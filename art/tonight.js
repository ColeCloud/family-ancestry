// #tonight: the real moon in its phase tonight, beside the choice of town. The moon side of the page.
ART.tonightMoon=(el,town)=>{
  const[name,lat,lon]=ART.towns[town],{moon}=ART.skyAt(ART.tonight(lon),lat,lon),tilt=-22;
  // earthshine: the dark part of the disc is just visible, as a second flat ink
  el.innerHTML=`<svg viewBox="-20 -20 40 40" role="img" aria-label="Tonight the moon is ${moon.name}, ${Math.round(moon.lit*100)}% lit"><g transform="rotate(${tilt})"><circle r="18" fill="#3a4489"/><path d="${ART.moonPath(moon,18)}" fill="#f6edcf"/>${
    [[-6,-5,3.4],[5,3,4.2],[-3,8,2.4],[8,-7,2.2],[-10,3,2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#141a44" stroke-width="1" opacity=".35"/>`).join('')}</g></svg>`;
  el.title=`The moon tonight: ${moon.name}, ${Math.round(moon.lit*100)}% lit`;
};
