const label=t=>({top:'Top',bridge:'Bridge',fcc:'FCC',hcp:'HCP'}[t]||t),num=p=>Number(p.id.split('_').at(-1));
function composition(p){return p.representatives[Object.keys(p.representatives)[0]].composition}
function code(p){let k=composition(p);return `T${k[1]} B${k[2]} F${k[3]} H${k[4]}`}
function renderScene(p,cov,thumb=false,caption='Representative'){const radius=p.radius_A||3.35,rep=p.representatives[cov],L=A.cell,u=L[0].map(v=>v/3),v=L[1].map(v=>v/3),top=[...A.Pd].sort((a,b)=>a[2]-b[2]).slice(-9),origin=top[0],frameOrigin=[origin[0]-.5*(u[0]+v[0]),origin[1]-.5*(u[1]+v[1])],viewCenter=[origin[0]+u[0]+v[0],origin[1]+u[1]+v[1]],scale=25.2,X=x=>380+(x-viewCenter[0])*scale,Y=y=>326-(y-viewCenter[1])*scale;
const det=L[0][0]*L[1][1]-L[0][1]*L[1][0];
function wrapSite(site){let q=A.sites[site],dx=q[0]-frameOrigin[0],dy=q[1]-frameOrigin[1],f=(dx*L[1][1]-dy*L[1][0])/det,g=(L[0][0]*dy-L[0][1]*dx)/det;f-=Math.floor(f+1e-10);g-=Math.floor(g+1e-10);return[frameOrigin[0]+f*L[0][0]+g*L[1][0],frameOrigin[1]+f*L[0][1]+g*L[1][1]];}
const orderedSites=[...rep.parent_sites].sort((a,b)=>{const x=wrapSite(a),y=wrapSite(b);return Math.round(y[1]*1e6)-Math.round(x[1]*1e6)||Math.round(x[0]*1e6)-Math.round(y[0]*1e6)||a-b;});
const center=wrapSite(rep.center_site),neighbours=[];
let svg=thumb?'<svg viewBox="0 0 760 690" aria-hidden="true">':'';
svg+=`<text x="24" y="31" font-family="Times New Roman,serif" font-size="24" font-weight="bold">${p.parentTitle||num(p)}</text><text x="380" y="42" text-anchor="middle" font-family="Times New Roman,serif" font-size="23">${cov}/9 ML · ${caption}</text><g data-layer="fixed-seven-by-seven">`;
function circle(xy,r,fill,stroke='black',w=1){return `<circle cx="${X(xy[0])}" cy="${Y(xy[1])}" r="${r*scale}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;}
// Exactly 49 Pd atoms; same substrate, origin, scale and orientation in every frame.
for(let i=-2;i<=4;i++)for(let j=-2;j<=4;j++)svg+=circle([origin[0]+i*u[0]+j*v[0],origin[1]+i*u[1]+j*v[1]],1.3753,'#ccc');
svg+='</g><g data-layer="co-molecules">';
// Display molecular periodic copies whose anchors lie in the same fixed surface window.
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let n=0;n<orderedSites.length;n++){let site=orderedSites[n],q=wrapSite(site),xy=[q[0]+i*L[0][0]+j*L[1][0],q[1]+i*L[0][1]+j*L[1][1]],dx=xy[0]-origin[0],dy=xy[1]-origin[1],pdDet=u[0]*v[1]-u[1]*v[0],fi=(dx*v[1]-dy*v[0])/pdDet,fj=(u[0]*dy-u[1]*dx)/pdDet;
let distance=Math.hypot(xy[0]-center[0],xy[1]-center[1]),focus=distance<1e-5,inside=distance>1e-5&&distance<=radius+1e-6;
if(fi< -2.5-1e-8||fi>4.5+1e-8||fj< -2.5-1e-8||fj>4.5+1e-8){if(inside)throw new Error('Counted neighbour outside fixed7x7 surface');continue;}
svg+=circle(xy,.53,'white')+circle(xy,.43,inside||focus?'#ff0000':'#ecc7c7');if(focus)svg+=circle(xy,.08,'#124d91');if(p.markShell&&inside&&distance>3.35+1e-6)svg+=circle(xy,.10,'#008238');if(inside||focus||(p.showAllLabels&&i===0&&j===0)){let name='CO'+(n+1)+(i||j?'*':'');if(!thumb)svg+=`<text x="${X(xy[0])+10}" y="${Y(xy[1])-12}" font-family="Times New Roman,serif" font-size="15" font-weight="bold" style="paint-order:stroke;stroke:white;stroke-width:3px;stroke-linejoin:round">${name}</text>`;if(inside)neighbours.push({name,type:A.types[site],distance});}}
let cs=[[0,0],L[0],[L[0][0]+L[1][0],L[0][1]+L[1][1]],L[1]].map(q=>[q[0]+frameOrigin[0],q[1]+frameOrigin[1]]);
svg+=`</g><polygon data-layer="fixed-central-cell" points="${cs.map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="none" stroke="black" stroke-width="2.5"/><circle data-layer="environment-radius" cx="${X(center[0])}" cy="${Y(center[1])}" r="${radius*scale}" fill="none" stroke="#174e79" stroke-width="2" stroke-dasharray="8 5"/><text x="380" y="632" text-anchor="middle" font-family="Times New Roman,serif" font-size="21" font-weight="bold">Class: ${code(p)} | 3×3 cell</text><text x="380" y="665" text-anchor="middle" font-family="Times New Roman,serif" font-size="25" font-weight="bold">${label(p.central_site)} center</text>`;
if(thumb)svg+='</svg>';return{svg,neighbours};}
