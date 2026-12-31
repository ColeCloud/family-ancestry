// tags: contours, maps, isolines, topography   needs: nothing
// Marching squares: the line where a field crosses a level, as on a hiking map.
// sampleField(fn,w,h,cell) -> grid.   contour(grid,level) -> [x1,y1,x2,y2, x1,y1,x2,y2, ...]
// Sample once, then draw as many levels as you like. A 6 to 8 pixel cell is plenty on a phone.
(window.VAULT??={}).sampleField=(fn,w,h,cell=7)=>{
  const cols=Math.ceil(w/cell)+1,rows=Math.ceil(h/cell)+1,v=new Float32Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)v[j*cols+i]=fn(i*cell,j*cell);
  return{v,cols,rows,cell};
};

VAULT.contour=({v,cols,rows,cell},level)=>{
  const out=[];
  for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
    const k=j*cols+i,a=v[k]-level,b=v[k+1]-level,c=v[k+cols+1]-level,d=v[k+cols]-level;
    const n=(a>0)+(b>0)*2+(c>0)*4+(d>0)*8;
    if(n===0||n===15)continue;
    const x=i*cell,y=j*cell;
    const T=()=>out.push(x+cell*a/(a-b),y),R=()=>out.push(x+cell,y+cell*b/(b-c));
    const B=()=>out.push(x+cell*d/(d-c),y+cell),L=()=>out.push(x,y+cell*a/(a-d));
    switch(n){
      case 1:case 14:L();T();break;
      case 2:case 13:T();R();break;
      case 4:case 11:R();B();break;
      case 8:case 7:B();L();break;
      case 3:case 12:L();R();break;
      case 6:case 9:T();B();break;
      // two opposite corners are high: the middle decides which way the ridge runs
      case 5:if(a+b+c+d>0){T();R();B();L()}else{L();T();R();B()}break;
      case 10:if(a+b+c+d>0){L();T();R();B()}else{T();R();B();L()}break;
    }
  }
  return out;
};
