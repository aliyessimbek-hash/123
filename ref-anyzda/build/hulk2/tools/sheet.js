(function(){const B=window.SM;window.DURATION=1;
const L=[['w','smile','','law'],['w','angry','',''],['o','smirk','',''],['g','angry','','war'],['g','smile','','smart'],['r','angry','','red'],['x','angry','','stone'],['x','sad','','bug']];
const L2=[['x','happy','','silver'],['x','angry','','horn'],['c','neutral','','iron'],['c','angry','point','mage'],['c','neutral','','sci'],['c','neutral','','shadow'],['o','angry','sit',''],['b','sad','',''],['j','smile','','']];
window.renderFrame=t=>{let s=`<rect width="1920" height="1080" fill="#C8D4E0"/>`;
const row=(arr,y,sc)=>arr.map((c,i)=>`<g transform="translate(${110+i*(1700/(arr.length-1))},${y}) scale(${sc})">${B.person(c[0],c[1],c[2],c[3],{t:0.3,seed:i,k:sc,dir:1})}</g>`).join('');
s+=row(L,520,0.55)+row(L2,1060,0.55);return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">${s}</svg>`;};})();
