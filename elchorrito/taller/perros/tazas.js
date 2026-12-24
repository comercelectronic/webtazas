const S=__dirname;
const fs=require('fs'),path=require('path');const TL=path.join(__dirname,'..')+'/';
const {abrir,svgTaza}=require(TL+'render');const {t,p,c,e,r,g,rep}=require(TL+'lib');
const site=require(TL+'../datos/sitio.json');const W='#fff';


const K='#161616';





const P=(k,x,y,w)=>{const b=fs.readFileSync(S+'/oi/rec/V-'+k+'.png'),h=w*b.readUInt32BE(20)/b.readUInt32BE(16);// y = suelo
 return `<image x="${x}" y="${y-h}" width="${w}" height="${h}" href="data:image/png;base64,${b.toString('base64')}"/>`};

const X=(s,x,y,z,f,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.an||'middle'}" font-size="${z}" ${o.fit?`data-fit="${o.fit}"`:''} font-family="${f}" font-weight="${o.w||400}" font-style="${o.st||'normal'}" fill="${o.c||'#1b1817'}" letter-spacing="${o.ls||'0'}">${s}</text>`;
const arco=(id,s,R,cy,z,f,ab,o={})=>`<path id="${id}" fill="none" d="M${450-R} ${cy}A${R} ${R} 0 0 ${ab?0:1} ${450+R} ${cy}"/><text font-size="${z}" font-family="${f}" font-weight="${o.w||400}" fill="${o.c||'#1b1817'}" letter-spacing="${o.ls||0}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
const A='Dos kilos de perro.',B='Veinte de mala leche.';


const x0=108,x1=792,yb=876,marco=k=>`<rect x="${x0}" y="28" width="${x1-x0}" height="${yb-28}" rx="34" fill="${k}"/>`;
// el perro puede salirse por el lado que indique `sale` (i, d); por el otro lo corta el marco
const Car=(id,q,l1,z1,rem,z2,perro,x,w,y,sale='')=>{let by=50+z1*.80;let tx=X(l1,450,by,z1,'PopX',{c:q.t,ls:'-.045em'});rem.forEach((r,i)=>{by+=z2*(i?.94:.98);tx+=X(r,450,by,z2,'PopX',{c:q.a,ls:'-.05em'})});
const iz=sale.includes('i'),de=sale.includes('d');
const cl=`M${iz?-80:x0} 0H${de?980:x1}V${yb-34}${de?`H${x1}`:''}A34 34 0 0 1 ${x1-34} ${yb}H${x0+34}A34 34 0 0 1 ${x0} ${yb-34}${iz?'H-80':''}Z`;
return marco(q.f)+tx+`<clipPath id="q${id}"><path d="${cl}"/></clipPath><g clip-path="url(#q${id})">${P('c-'+perro,x,y,w)}</g>`};
const Esp=(id,q,nom,f,perro)=>{const z=Math.min(235,632/(nom.length*.60)),suelo=z>=180?372-z*.56+14:372-z*.78+4,b=fs.readFileSync(S+'/oi/rec/V-c-'+perro+'.png'),r=b.readUInt32BE(20)/b.readUInt32BE(16),h=Math.min((suelo-10)/.88,310*r),w=h/r;
return marco(q.f)+`<clipPath id="e${id}"><rect x="0" y="0" width="900" height="${suelo}"/></clipPath><g clip-path="url(#e${id})">${P('c-'+perro,782-w,suelo+h*.12,w)}</g>`+X('Se llama',150,118,56,'PopX',{an:'start',c:q.t,ls:'-.04em'})+X(nom,142,372,z,'PopX',{an:'start',c:q.a,ls:'-.055em'})+f.map(([k,v],i)=>{const y=436+i*146;return `<path d="M150 ${y}H750" stroke="${q.t}" stroke-width="7"/>`+X(k,150,y+50,37,'Poppins',{an:'start',w:500,c:q.t})+`<text x="148" y="${y+114}" font-size="64" ${v.length>17?'data-max="600"':''} font-family="PopX" fill="${q.t}" letter-spacing="-.045em">${v}</text>`}).join('')};
const AM={f:'#ffc233',t:'#2a1a1f',a:'#cf3017'},AZ={f:'#3b8cc9',t:'#0d1433',a:'#fffaf0'},RO={f:'#f7a3b5',t:'#3a1620',a:'#b5163a'},VE={f:'#35996d',t:'#0f1a14',a:'#fffaf0'};
const chi=['Dos kilos de perro.',62,['Veinte de','mala leche.'],110,'chihuahua-29',x0,722,952,'d'],fch=['Vigilante.','Tu manta.','Al resto del mundo.'],lab=(m)=>['Ya ha comido.',82,[(m?'Él':'Ella')+' te dirá','que no.'],m?102:100,'labrador-9',50,738,946,'i'];
const F3=v=>['Trabajo','Le gusta','No soporta'].map((k,i)=>[k,v[i]]);
const D=[
 [Car(1,AM,...chi),Esp(1,AM,'Nano',F3(fch),'chihuahua-29')],
 [Car(2,AZ,'No ronca.',92,['Respira','con carácter.'],100,'frances-108',150,600,985,'id'),Esp(2,AZ,'Paco',F3(['Ninguno.','El sofá.','Las escaleras.']),'frances-108')],
 [Car(3,RO,'Quiere a todo el mundo.',52,['A ti, un','poco más.'],114,'golden-3',x0,715,1106,'d'),Esp(3,RO,'Lola',F3(['Recibir visitas.','Todo.','Que te vayas.']),'golden-3')],
 [Car(4,VE,...lab(1)),Esp(4,VE,'Coco',F3(['Catador.','Lo tuyo.','El cuenco vacío.']),'labrador-9')],
 [Car(5,VE,...lab(0)),Esp(5,VE,'Mantequilla',F3(['Catadora.','Lo tuyo.','El cuenco vacío.']),'labrador-9')],
 [Car(6,AM,...chi),Esp(6,AM,'Chimichurri',F3(fch),'chihuahua-29')],
].map(([x,y])=>({todo:()=>'',del:()=>x,det:()=>y}));
const tipos=['PopX','Poppins'];
const src=fs.readFileSync(TL+'taza3d.js','utf8');let esc=src.slice(src.indexOf('async function escena()'),src.indexOf('(async () => {'));
esc=esc.replace('m.position.y = H / 2 + 0.02','m.position.y = H - 0.13 - PH / 2');
const three=fs.readFileSync(path.join(path.dirname(require.resolve('three')),'three.module.js'),'utf8');
(async()=>{const {b,pg}=await abrir({width:2000,height:900});await pg.evaluate(s=>{window.__three=s},three);await pg.addStyleTag({content:tipos.map(f=>`@font-face{font-family:${f};font-weight:100 900;src:url(data:font/ttf;base64,${fs.readFileSync(S+'/tipos/'+f+'.ttf').toString('base64')})}`).join('')});await pg.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await pg.evaluate('('+esc.trim()+')()');
const out=[];for(const d of D){const hex='#f7f6f3';const svg=svgTaza(d).replace('style="background:#fff"','');
await pg.evaluate(h=>{document.body.style.background='transparent';document.body.innerHTML=h;ajustar();for(const g of document.querySelectorAll('.blq')){const w=Math.max(...[...g.children].map(e=>e.getComputedTextLength()));const k=Math.min(1,690/w);const x0=450-w*k/2;g.setAttribute('transform',`translate(${450-450*k} ${(+g.dataset.cy)*(1-k)}) scale(${k})`)}},svg);if(process.env.PLANO)await pg.screenshot({path:S+'/plano'+out.length+'.png'});const u='data:image/png;base64,'+(await pg.screenshot({omitBackground:true,clip:{x:0,y:0,width:2000,height:900}})).toString('base64');
const im=[];for(const l of 'ab')im.push(await pg.evaluate(([h,l]) =>base(h,l),[hex,l]),await pg.evaluate(([u,l])=>capa(u,l),[u,l]));out.push({...d,im});}
const m=(a,b2,s)=>`<div style="position:absolute;isolation:isolate;${s}"><img src="${a}" style="width:100%;display:block"><img src="${b2}" style="position:absolute;inset:0;width:100%;mix-blend-mode:multiply"></div>`;
const cel=(o,j)=>`<div style="position:relative;overflow:hidden;background:${(j+(j>1))%2?'#e4ded6':'#eee9e2'}">${m(o.im[2],o.im[3],'width:560px;left:595px;top:14px')}${m(o.im[0],o.im[1],'width:560px;left:15px;top:14px')}</div>`;
for(const [n,l] of [['final',out.slice(0,4)],['nombres',out.slice(4)]]){await pg.setViewportSize({width:2340,height:l.length*290});await pg.evaluate(async h=>{document.body.innerHTML=h;await Promise.all([...document.images].map(i=>i.decode()))},`<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:580px;width:2340px">${l.map(cel).join('')}</div>`);await pg.screenshot({path:S+'/'+n+'.png'});}await b.close();})();
