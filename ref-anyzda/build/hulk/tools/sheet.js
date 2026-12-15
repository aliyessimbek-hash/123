(function(){const B=window.SM;window.DURATION=1;
const L=[['h','neutral','','kid'],['h','smile','','lab'],['h','angry','','fug'],['h','sad','','torn'],['h','neutral','','dish'],['g','angry','','grey'],['g','angry','',''],['g','smile','','smart'],['g','happy','up','glad']];
const L2=[['b','smile','',''],['r','angry','point',''],['r','angry','','red'],['j','shock','',''],['a','angry','point',''],['m','sad','',''],['s','angry','point',''],['v','smirk','','human'],['v','angry','punch',''],['d','neutral','',''],['y','laugh','','kid'],['e','happy','up','']];
window.renderFrame=t=>{let s=`<rect width="1920" height="1080" fill="#C8D4E0"/>`;
const row=(arr,y,sc)=>arr.map((c,i)=>`<g transform="translate(${110+i*(1700/(arr.length-1))},${y}) scale(${sc})">${B.person(c[0],c[1],c[2],c[3],{t:0.3,seed:i,k:sc,dir:1})}</g>`).join('');
s+=row(L,520,0.62)+row(L2,1060,0.62);return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">${s}</svg>`;};})();
