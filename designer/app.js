import * as T3 from './v/three.js';
import {GLTFLoader} from './v/gltf.js';
import {RoundedBoxGeometry} from './v/rbox.js';
const $=i=>document.getElementById(i),HAS=(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch(e){return false}})();

/* ---------- the range: edit names, colours and options here ---------- */
const CLAD={cedar:['Red cedar'],black:['Black timber']};
const FRAME={slate:['Slate grey','#3b444c'],black:['Black','#1d1e20'],white:['White','#e4e4df'],oak:['Oak','#94683c'],green:['Dark green','#2b3d34']};
const DECK={grey:['Grey','#77797a'],char:['Charcoal','#43464a'],brown:['Brown','#6a5240']};
const WALL={white:['Soft white','#ece9e1'],cream:['Warm cream','#e3d4b6'],sage:['Pale sage','#b9c2ae'],blue:['Dusty blue','#a1b0bb'],ply:['Birch ply','#d8bd92']};
const ACC={none:['None','#ece9e1'],plum:['Plum','#45253b'],navy:['Navy','#26364b'],forest:['Forest','#2f4437'],rust:['Rust','#8f4a2c']};
const FLOOR={oak:['Oak'],ash:['Pale ash'],walnut:['Walnut'],concrete:['Concrete'],rubber:['Black rubber','#2a2b2d']};
const LAY={left:'Left corner',right:'Right corner',centre:'Centred',full:'Full width'},USE={office:'Office',lounge:'Sitting room',gym:'Gym',studio:'Studio',empty:'Empty'};
const DEF={w:5,d:3.8,lay:'left',gw:3.1,door:'slide',wf:false,wl:false,wr:true,clad:'cedar',dir:'h',frame:'slate',steps:2,deck:'char',roof:'dark',spots:true,wall:'white',acc:'none',floor:'oak',use:'office',man:false};
const PRE=[['Cedar corner',{}],['Black timber',{w:6.2,d:3.6,lay:'centre',gw:3.6,clad:'black',frame:'black',wr:false,use:'studio'}],['Right corner',{w:5.4,d:4.2,lay:'right',gw:3,deck:'grey',wf:true,wr:false,wl:true,use:'lounge'}]];
const norm=s=>{s={...DEF,...s};if(!CLAD[s.clad])s.clad='cedar';s.dir=s.clad=='black'?'v':'h';s.steps=s.steps==1||s.steps===0?1:2;delete s.sky;return s};

let S={...DEF},past=[],P={h:.42,x:0,z:-9,r:35,k:100,lens:69,eye:1.6,sun:40},view='garden',outer='garden',night=false,tab=0,photo=null,photoN=null,cam={y:.62,zoom:1},look={y:0,p:-.06,in:1};
try{const s=JSON.parse(localStorage.getItem('gr-now'));if(s)S=norm(s)}catch(e){}
/* a shared link carries the design in its address. Only known choices are accepted */
let shared=false;
(()=>{const q=new URLSearchParams(location.search);if(!q.has('d2'))return;const one={lay:LAY,clad:CLAD,frame:FRAME,deck:DECK,wall:WALL,acc:ACC,floor:FLOOR,use:USE,door:{slide:1,fold:1},roof:{dark:1,sedum:1}},num={w:[3,8],d:[3,5],gw:[2.2,6],steps:[1,2]},s={};for(const [k,v]of q){if(!Object.hasOwn(DEF,k))continue;if(one[k]){if(Object.hasOwn(one[k],v))s[k]=v}else if(num[k]){if(isFinite(+v)&&v)s[k]=Math.min(num[k][1],Math.max(num[k][0],+v))}else if(typeof DEF[k]=='boolean')s[k]=v=='1'}
 S=norm(s);S.d=Math.max(3,Math.min(S.d,Math.floor(300/S.w)/10));shared=true;history.replaceState(null,'',location.pathname)})();
const store=()=>{try{localStorage.setItem('gr-now',JSON.stringify(S))}catch(e){}};
function say(t,act,fn){const m=$('msg');m.textContent=t;if(act){const b=document.createElement(typeof fn=='string'?'a':'button');b.textContent=act;if(typeof fn=='string')b.href=fn;else b.onclick=()=>{m.textContent='';fn()};m.append(b);if(typeof fn=='string')b.onclick=()=>m.textContent=''}clearTimeout(say.t);say.t=setTimeout(()=>m.textContent='',5500)}
const m1=n=>(+n).toFixed(1),area=()=>S.w*S.d,FH=()=>S.steps*.18;

/* ---------- renderer, textures, materials ---------- */
let R,sc,ca,room,sun,hemi,inLamp,outLamp,shade,blob,glow,man,envD,envN,panoD,panoN,stageW=0,stageH=0,dirty=true,ready=false,G={};
const mgr=new T3.LoadingManager(),tl=new T3.TextureLoader(mgr),cache={},U={A:{value:new T3.Vector4()},B:{value:new T3.Vector4()},C:{value:new T3.Vector4()},L:{value:1}};
mgr.onProgress=(u,a,b)=>{$('load').hidden=false;$('load').firstChild.style.width=100*a/b+'%'};mgr.onLoad=()=>{$('load').hidden=true;ready=true;dirty=true};mgr.onError=()=>{$('load').hidden=true};
const PHONE=Math.min(innerWidth,innerHeight)<600;
const tex=(f,srgb=true)=>cache['t'+f]||(cache['t'+f]=(()=>{const t=tl.load('a/'+f,()=>dirty=true);t.wrapS=t.wrapT=T3.RepeatWrapping;if(srgb)t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return t})());
/* contact shading worked out from the room's own dimensions: corners, soffit, ground, distance from the glass */
function shadeAs(m,kind){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{gA:U.A,gB:U.B,gC:U.C,gL:U.L});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLp;varying vec3 vLn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=position;vLn=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLp;varying vec3 vLn;uniform vec4 gA,gB,gC;uniform float gL;float nr(float d,float r){return exp(-max(d,0.)/r);}').replace('#include <aomap_fragment>',kind=='in'?
 `{vec3 n=abs(vLn);float X=gA.x-gA.w,zb=-gA.y+gA.w,F=gA.z,o=1.;o*=1.-.42*nr(X-abs(vLp.x),.3)*(1.-n.x);o*=1.-.42*nr(vLp.z-zb,.3)*(1.-n.z);o*=1.-.38*nr(vLp.y-F,.28)*(1.-n.y);o*=1.-.3*nr(F+2.25-vLp.y,.3)*(1.-n.y);o*=mix(.5,1.12,nr(gB.z-vLp.z,2.6));reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*vec3(.98,.97,.94)*.62*gL,.85)*o;reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(dot(reflectedLight.indirectSpecular,vec3(.33))),.75)*min(1.,o)*.55;reflectedLight.directDiffuse*=mix(1.,min(o,1.),.35);}`:kind=='f'?`{float l=dot(reflectedLight.indirectDiffuse,vec3(.3,.45,.25));reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*vec3(.98,.97,.94)*.5*gL,.8);reflectedLight.indirectSpecular=vec3(dot(reflectedLight.indirectSpecular,vec3(.33)))*.6;}`:
 `{float o=1.-.45*nr(vLp.y,.22)*(1.-abs(vLn.y));o*=1.-.4*nr(gC.y-vLp.y,.07)*step(gC.y-.6,vLp.y)*(1.-abs(vLn.y));float rf=step(gB.x-.03,vLp.x)*step(vLp.x,gB.y+.03)*step(gB.z-.25,vLp.z)*step(vLp.z,gA.y-.015);float rs=gC.w*step(vLp.x,-gA.x+.53)*step(-gA.x+.012,vLp.x)*step(gC.z-.02,vLp.z)*step(vLp.z,gA.y+.02);float k=max(rf,rs)*step(gA.z-.02,vLp.y)*step(vLp.y,gC.x+.03);o*=mix(1.,(1.-.55*nr(gC.x-vLp.y,.45))*.8,k);reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o;reflectedLight.directDiffuse*=mix(1.,o,.3);}`)};m.customProgramCacheKey=()=>kind;return m}
function mat(key,o,kind='out',s=[1,1]){return cache[key+kind]||(cache[key+kind]=(()=>{const {ns,tag,...q}=o,m=shadeAs(new T3.MeshStandardMaterial({metalness:0,...q}),kind);if(typeof o.color=='string')m.color=new T3.Color(o.color);if(m.normalMap)m.normalScale.setScalar(o.ns||1);m.userData={s,keep:1};return m})())}
const wood=(f,s,o={},k='out')=>mat(f+(o.tag||''),{map:tex(f+'.jpg'),normalMap:tex(f+'_n.jpg',false),roughness:.68,...o},k,s);
const flat=(h,o={},k='out')=>mat(h+JSON.stringify(o),{color:h,roughness:.75,...o},k);
const plaster=(h,k='in')=>mat('pl'+h,{color:h,normalMap:tex('plaster_n.webp',false),ns:.25,roughness:.93},k,[1.1,1.1]);
const M={clad:()=>S.clad=='black'?wood('black_v',[1.84,2.76],{roughness:.62,ns:.9,color:'#cdced3'}):wood('cedar_h',[3.61,2.4],{roughness:.62,ns:.8}),
 frame:()=>S.frame=='oak'?mat('fo',{map:tex('ply.jpg'),color:'#a87848',roughness:.6},'out',[.8,.8]):flat(FRAME[S.frame][1],{roughness:.42,metalness:.15}),deck:()=>wood('deck_'+S.deck,[1.02,1.02],{roughness:.82}),
 wall:()=>S.wall=='ply'?mat('ply',{map:tex('ply.jpg'),normalMap:tex('ply_n.webp',false),color:'#fff2dc',roughness:.6},'in',[1.2,1.2]):plaster(WALL[S.wall][1]),acc:()=>S.acc=='none'?M.wall():plaster(ACC[S.acc][1]),
 floor:()=>S.floor=='rubber'?flat(FLOOR.rubber[1],{roughness:.9},'in'):S.floor=='concrete'?mat('conc',{map:tex('fl_concrete.jpg'),roughness:.55},'in',[1.6,1.6]):wood('fl_'+S.floor,[2.05,1.02],{roughness:.5,ns:.5},'in')};
let glassA,glassB;

/* ---------- geometry ---------- */
function uv(g,s){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i));let x=p.getX(i),y=p.getY(i);if(a>.6){x=p.getZ(i)+.73}else if(b>.6)y=p.getZ(i);u.setXY(i,x/s[0],y/s[1])}}
function box(x0,x1,y0,y1,z0,z1,m,to=room,sh=true,r=0){const w=x1-x0,h=y1-y0,d=z1-z0;if(w<.004||h<.004||d<.004)return;const q=Math.min(w,h,d);const g=r&&q>r*2.2?new RoundedBoxGeometry(w,h,d,2,r):new T3.BoxGeometry(w,h,d);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);const k=Array.isArray(m)?m[2]:m;uv(g,k.userData.s||[1,1]);const o=new T3.Mesh(g,m);o.castShadow=sh;o.receiveShadow=true;to.add(o);return o}
const PLAN={w:[],g:[]};
function wall(ax,a,b,o,i,y0,y1,hole,out=M.clad(),inn=M.wall()){PLAN.w.push([ax,a,b,o,i,y0,y1,hole]);const mid=o+(i-o)*.7,seg=(p0,q0,r,s)=>{for(const [u,v,m] of [[o,mid,out],[mid,i,inn]]){let p=p0,q=q0;const l=Math.min(u,v),h=Math.max(u,v);if(m===inn&&inn!==out){if(p==a)p+=.03;if(q==b)q-=.03}ax=='x'?box(p,q,r,s,l,h,m):box(l,h,r,s,p,q,m)}};
 if(!hole)return seg(a,b,y0,y1);const [c,d,e,f]=hole;seg(a,c,y0,y1);seg(d,b,y0,y1);seg(c,d,y0,e);seg(c,d,f,y1)}
function pane(ax,a,b,at,y0,y1){for(const m of[glassA,glassB]){const g=new T3.PlaneGeometry(b-a,y1-y0),o=new T3.Mesh(g,m);if(ax=='x')o.position.set((a+b)/2,(y0+y1)/2,at);else{o.position.set(at,(y0+y1)/2,(a+b)/2);o.rotation.y=Math.PI/2}o.renderOrder=m===glassA?1:2;room.add(o)}}
/* sliding or folding glazing: outer frame, then sashes on alternating tracks */
function glaze(ax,a,b,at,y0,y1,n,door,out=1){PLAN.g.push([ax,a,b,at]);const f=M.frame(),bx=(p,q,r,s,c=at,t=.05)=>ax=='x'?box(p,q,r,s,c-t,c+t,f,room,true,.006):box(c-t,c+t,r,s,p,q,f,room,true,.006),w=.05;
 bx(a,b,y0,y0+.045,at,.07);bx(a,b,y1-w,y1,at,.07);bx(a,a+w,y0,y1,at,.07);bx(b-w,b,y0,y1,at,.07);const A=a+w,L=(b-a-2*w)/n,s=.062;
 for(let i=0;i<n;i++){const p=A+i*L-(i&&door?.02:0),q=A+(i+1)*L+(i<n-1&&door?.02:0),c=door?at+(i%2?.026:-.026)*out:at,t=.022,yb=y0+.045,yt=y1-w;bx(p,p+s,yb,yt,c,t);bx(q-s,q,yb,yt,c,t);bx(p+s,q-s,yb,yb+s+.012,c,t);bx(p+s,q-s,yt-s,yt,c,t);pane(ax,p+s,q-s,c,yb+s,yt-s)}
 if(door){const i=n>2?1:n-1,c=A+i*L+(i%2?.012:L-.05),z=at+(i%2?.026:-.026)*out,h=flat('#b9bdbf',{metalness:.9,roughness:.28});for(const d of[1,-1]){const o=z+d*.022;box(c,c+.02,y0+.93,y0+1.17,o+(d>0?.022:-.036),o+(d>0?.036:-.022),h,room,true,.005);for(const y of[.94,1.14])box(c,c+.02,y0+y,y0+y+.02,o+(d>0?0:-.03),o+(d>0?.03:0),h)}}}
function cyl(r1,r2,h,x,y,z,m,to=room,rot){const o=new T3.Mesh(new T3.CylinderGeometry(r1,r2,h,28),m);o.position.set(x,y+h/2,z);if(rot)o.rotation[rot]=Math.PI/2;o.castShadow=o.receiveShadow=true;to.add(o);return o}

/* ---------- furniture: photoscanned models, loaded when first needed ---------- */
const gltf=new GLTFLoader(mgr);gltf.register(p=>{p.textureLoader=new T3.TextureLoader(mgr);return{name:'plain-images'}});const mod={},fmats=[];
function loadModel(n,ok,bad){const u='m/'+n+'.json';mgr.itemStart(u);fetch(u).then(r=>r.json()).then(j=>{const b=atob(j.glb),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);gltf.parse(a.buffer,'',g=>{ok(g);mgr.itemEnd(u)},e=>{bad(e);mgr.itemEnd(u)})}).catch(e=>{bad(e);mgr.itemEnd(u)})}
function put(n,x,z,ry=0,y=null,k=1){const F=y===null?G.F:y;if(!mod[n]){mod[n]='wait';loadModel(n,g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.userData.keep=1;for(const m of[].concat(o.material)){if(!fmats.includes(m)){fmats.push(m);shadeAs(m,'f')};if(m.transparent&&m.map){m.transparent=false;m.alphaTest=.5}}}});mod[n]=g.scene;build()},()=>{mod[n]=null});return}if(mod[n]==='wait')return;const o=mod[n].clone();o.position.set(x,F,z);o.rotation.y=ry;o.scale.setScalar(k);room.add(o)}
const PI=Math.PI;
function furnish(x0,x1,z0,z1,F){const oak=mat('oakt',{map:tex('ply.jpg'),color:'#c79a6b',roughness:.5},'in',[1.1,1.1]),dk=flat('#232527',{roughness:.45,metalness:.3},'in'),bl=flat('#1b1c1e',{roughness:.85},'in'),W=x1-x0,D=z1-z0,cx=Math.min(x1-1.15,(x0+x1)/2+.3),R=(a,b,c,d,e,f,m,r=.008)=>box(a,b,c,d,e,f,m,room,true,r);
 const table=(x,z,w,d,h)=>{R(x-w/2,x+w/2,F+h-.03,F+h,z,z+d,oak,.004);for(const a of[x-w/2+.05,x+w/2-.08]){for(const b of[z+.05,z+d-.08])R(a,a+.03,F,F+h-.03,b,b+.03,dk,.003);R(a,a+.03,F+h-.06,F+h-.03,z+.05,z+d-.05,dk,.003)}};
 const art=(i,x,y)=>{const [w,h]=i==1?[.74,.54]:[.52,.72];R(x-w/2,x+w/2,y,y+h,z0+.002,z0+.026,i==1?oak:dk,.004);R(x-w/2+.018,x+w/2-.018,y+.018,y+h-.018,z0+.02,z0+.0275,flat('#f1efe9',{roughness:.9},'in'),0);const g=new T3.PlaneGeometry(w-.15,h-.15),o=new T3.Mesh(g,mat('print'+i,{map:tex('print'+i+'.jpg'),roughness:.9},'in'));o.position.set(x,y+h/2,z0+.029);room.add(o)};
 if(S.use=='office'){table(cx,z0+.03,1.6,.7,.74);R(cx-.31,cx+.31,F+.88,F+1.24,z0+.17,z0+.2,bl,.008);R(cx-.3,cx+.3,F+.895,F+1.225,z0+.2,z0+.2055,flat('#0d1013',{roughness:.12},'in'),0);R(cx-.03,cx+.03,F+.75,F+.98,z0+.145,z0+.17,dk);R(cx-.12,cx+.12,F+.74,F+.75,z0+.1,z0+.26,dk,.003);R(cx-.21,cx+.21,F+.74,F+.755,z0+.42,z0+.54,flat('#c9cbcb',{roughness:.5},'in'),.005);
  put('chair-shell-stacking',cx+.06,z0+.98,-.3);put('plant-table',cx+.62,z0+.25,0,F+.74,1.2);const a=cx-1.45;if(a>x0+.5)put('shelf-display-oak',a,z0+.2);put('plant-floor-tall',x1-.4,Math.min(z0+.42,z1-.4),.6);if(W>4.4)art(1,cx-.05,F+1.42)}
 if(S.use=='lounge'){{const fb=mat('linen',{color:'#8b8f8c',normalMap:tex('linen_n.webp',false),ns:.9,roughness:.97},'in',[.32,.32]),w=Math.min(2.05,W-1.1),l=cx-w/2,q=cx+w/2,m=(q-l-.32)/2;R(l,q,F+.13,F+.3,z0+.06,z0+.92,fb,.035);R(l,l+.16,F+.13,F+.6,z0+.06,z0+.92,fb,.05);R(q-.16,q,F+.13,F+.6,z0+.06,z0+.92,fb,.05);R(l+.1,q-.1,F+.25,F+.74,z0+.05,z0+.24,fb,.06);for(const i of[0,1]){const x=l+.16+i*m;R(x+.006,x+m-.006,F+.29,F+.45,z0+.22,z0+.94,fb,.045);R(x+.01,x+m-.01,F+.44,F+.82,z0+.2,z0+.38,fb,.065)}const cu=(x,c,a)=>{const o=R(-.21,.21,-.21,.21,-.055,.055,mat('cu'+c,{color:c,normalMap:tex('linen_n.webp',false),roughness:.97},'in',[.3,.3]),.05);o.position.set(x,F+.66,z0+.46);o.rotation.set(-.25,a,.08)};cu(l+.42,'#8d5236',.25);cu(q-.44,'#c9bfa8',-.2);for(const x of[l+.08,q-.11])for(const z of[z0+.12,z0+.84])R(x,x+.03,F,F+.13,z,z+.03,dk,.003)};const z=Math.min(z0+1.35,z1-.42);R(cx-1.15,cx+1.15,F+.001,F+.012,z0+.75,Math.min(z1-.12,z0+2.15),mat('rug',{color:'#b9b0a0',normalMap:tex('plaster_n.webp',false),ns:1.6,roughness:1},'in',[.3,.3]),0);put('table-coffee-rect',cx,z,Math.PI/2);if(W>3.9&&D>2.1)put('chair-lounge-midcentury',cx-1.8,z0+1.25,-2.2);put('plant-floor-02',x1-.42,z0+.42);art(2,cx-.42,F+1.05);art(1,cx+.4,F+1.2)}
 if(S.use=='gym'){R(cx-1.2,cx+1,F+.35,F+2.05,z0,z0+.012,mat('mir',{color:'#c8d0d2',metalness:1,roughness:.04},'in'),0);const pad=flat('#1f2123',{roughness:.6},'in'),me=flat('#9a9fa2',{metalness:.85,roughness:.35},'in');R(cx-.16,cx+.16,F+.4,F+.47,z0+.75,z0+1.9,pad,.025);for(const z of[z0+.9,z0+1.7]){R(cx-.025,cx+.025,F+.03,F+.4,z,z+.05,dk);R(cx-.26,cx+.26,F,F+.045,z,z+.05,dk)}R(cx-.025,cx+.025,F+.33,F+.39,z0+.9,z0+1.75,dk);
  const a=x1-.42;for(const h of[.32,.68]){R(a-.02,a+.32,F+h,F+h+.025,z0+.25,z0+1.55,dk);for(let i=0;i<5;i++){const z=z0+.38+i*.25,q=.045+i*.005;cyl(.014,.014,.26,a+.15,F+h+.025+q-.13,z,me,room,'z');for(const u of[.05,.25])cyl(q,q,.09,a+u,F+h+.025+q-.045,z,bl,room,'z')}}for(const z of[z0+.27,z0+1.5])for(const u of[0,.27])R(a+u,a+u+.03,F,F+.95,z,z+.03,dk);
  R(cx-1.55,cx-.95,F+.001,F+.012,z0+.35,z0+Math.min(2.1,D-.2),flat('#49616b',{roughness:.95},'in'),.005);put('plant-floor-02',x0+.42,z0+.4)}
 if(S.use=='studio'){table(cx,z0+.03,1.7,.75,.88);put('stool-bar-metal',cx-.1,z0+1.15,2.6,F,.78);put('plant-table',cx+.65,z0+.28,0,F+.88,1.2);art(2,cx-.38,F+1.15);art(1,cx+.42,F+1.3);const a=cx-1.5;if(a>x0+.5)put('shelf-display-oak',a,z0+.2);put('plant-floor-tall',x1-.4,z0+.42);
  for(let i=0;i<4;i++)cyl(.036,.033,.1,cx-.62+i*.1,F+.88,z0+.2+(i%2)*.06,flat(['#8f4a2c','#c39a3f','#39566a','#d9d5ca'][i],{roughness:.5},'in'))}
 R(x0,x1,F,F+.1,z0,z0+.014,flat('#e9e7e0',{roughness:.6},'in'),0)}

/* ---------- the room ---------- */
const fringe=[],fr_m=()=>cache.fr||(cache.fr=new T3.MeshBasicMaterial({map:tex('fringe.webp'),transparent:true,depthWrite:false,toneMapped:false,side:T3.DoubleSide}));
const CORNER=()=>S.lay=='left'||S.lay=='right';
function build(){if(!room)return;PLAN.w=[];PLAN.g=[];for(const o of[...room.children]){room.remove(o);o.traverse(q=>{if(q.geometry&&!q.userData.keep)q.geometry.dispose()})}
 const W=S.w,D=S.d,F=FH(),X=W/2,Z=D/2,t=.17,Rz=.5,Y=F+2.15,Tp=F+2.5,cor=CORNER(),mir=S.lay=='right',c=M.clad(),fr=M.frame(),fi=M.wall();
 const gw=S.lay=='full'?W-.7:Math.min(S.gw,W-.8),a=cor?-X:-gw/2,b=cor?-X+gw:gw/2,g=Z-Rz,zs=Math.max(-Z+.7,Z-1.8),winL=mir?S.wr:S.wl,winR=mir?S.wl:S.wr,dk=M.deck();
 G={X,Z,F,t,g,b,zs,mir,Y,cor,a:cor?-X+Rz:a};U.A.value.set(X,Z,F,t);U.B.value.set(cor?-X:a,b,g-t,0);U.C.value.set(Y,Tp,zs,cor?1:0);
 const wy=[F+1.05,F+1.85],side=(z0,z1)=>{const m=(z0+z1)/2,h=Math.min(.55,(z1-z0)/2-.25);return h>.2?[m-h,m+h,...wy]:null};
 wall('x',-X,X,-Z,-Z+t,F,Tp,null,c,M.acc());
 const hr=winR&&side(-Z,Z),hl=winL&&side(-Z,cor?zs:Z);
 wall('z',-Z,Z,X,X-t,F,Tp,hr);wall('z',-Z,cor?zs:Z,-X,-X+t,F,Tp,hl);
 if(hr)glaze('z',hr[0],hr[1],X-.08,hr[2],hr[3],2);if(hl)glaze('z',hl[0],hl[1],-X+.08,hl[2],hl[3],2);
 for(const[h,s]of[[hr,1],[hl,-1]])if(h)box(s>0?X-.02:-X-.06,s>0?X+.06:-X+.02,h[2]-.035,h[2],h[0]-.04,h[1]+.04,fr,room,true,.005);
 const rw=X-b,hf=S.wf&&rw>.95?[b+rw/2-.26,b+rw/2+.26,F+1.15,F+1.8]:null;
 wall('x',b,X,Z,Z-t,F,Tp,hf);if(hf){glaze('x',hf[0],hf[1],Z-.08,hf[2],hf[3],1);box(hf[0]-.04,hf[1]+.04,hf[2]-.035,hf[2],Z-.02,Z+.06,fr,room,true,.005)}
 if(!cor)wall('x',-X,a,Z,Z-t,F,Tp);
 wall('x',a,b,Z,Z-t,Y,Tp);if(cor)wall('z',zs,Z-t,-X,-X+t,Y,Tp);
 box(a+.01,b,Y-.015,Y+.02,g,Z-.01,c);if(cor)box(-X+.01,-X+Rz,Y-.015,Y+.02,zs,g,c);
 wall('z',g-t,Z-.01,b,b+t,F,Y+.1);if(!cor)wall('z',g-t,Z-.01,a,a-t,F,Y+.1);else wall('x',-X+.01,-X+Rz+t,zs,zs-t,F,Y+.1);
 /* plaster over the inside edges of the recess */
 box(b-.012,b+t,F,F+2.3,g-t-.015,g-t,fi);box(b-.012,b,F,F+2.3,g-t,g-.141,fi);
 if(cor){const q=-X+Rz+t;box(q,q+.015,F,F+2.3,zs-t,zs+.012,fi);box(q-.029,q,F,F+2.3,zs,zs+.012,fi)}else{box(a-t,a+.012,F,F+2.3,g-t-.015,g-t,fi);box(a,a+.012,F,F+2.3,g-t,g-.141,fi)}
 /* corner boards */
 if(S.clad=='cedar'){const q=mat('trimw',{map:tex('ply.jpg'),color:'#8a583b',roughness:.65},'out',[.9,1.3]),e=.009,w=.045;const cb=(x,z,sx,sz,y0=F)=>{box(Math.min(x+sx*e,x-sx*w),Math.max(x+sx*e,x-sx*w),y0,Tp,Math.min(z+sz*e,z-sz*w),Math.max(z+sz*e,z-sz*w),q)};cb(X,Z,1,1);cb(X,-Z,1,-1);cb(-X,-Z,-1,-1);cb(-X,Z,-1,1,cor?Y:F);box(b-.004,b+.036,F,Y,Z-.02,Z+e,q);if(!cor)box(a-.036,a+.004,F,Y,Z-.02,Z+e,q);else box(-X-e,-X+.02,F,Y,zs-.036,zs+.004,q);box(a-(cor?e:.036),b+.036,Y-.022,Y+.022,Z-.03,Z+e+.002,q);if(cor)box(-X-e-.002,-X+.03,Y-.022,Y+.022,zs-.036,Z,q)}
 const ga=cor?-X+Rz:a,at=g-.09,ht=Y-.13,n=S.door=='fold'?Math.max(3,Math.round((b-ga)/.75)):Math.max(2,Math.round((b-ga)/1.25));
 /* plaster over the seams beside and above the doors */
 box(b-.034,b-.008,ht,F+2.3,g-t-.004,g-t+.004,fi,room,false);box(b+t-.02,b+t+.003,F,F+2.3,g-t-.015,g-t+.04,fi,room,false);
 if(cor)box(-X+Rz+t-.004,-X+Rz+t+.004,ht,F+2.3,zs,zs+.036,fi,room,false);else{box(a+.008,a+.034,ht,F+2.3,g-t-.004,g-t+.004,fi,room,false);box(a-t-.003,a-t+.02,F,F+2.3,g-t-.015,g-t+.04,fi,room,false)}
wall('x',ga,b,g,g-t,ht,F+2.3);glaze('x',ga+(cor?.12:0),b,at,F,ht,n,true);
 if(cor){wall('z',zs,g,-X+Rz,-X+Rz+t,ht,F+2.3);glaze('z',zs,g-.12,-X+Rz+.09,F,ht,1);box(-X+Rz,-X+Rz+.14,F,ht,g-.14,g,fr,room,true,.008)}
 box(-X+.05,X-.05,F-.05,F,-Z+.05,Z-.05,M.floor());box(-X+.05,X-.05,F+2.25,F+2.29,-Z+.05,Z-.05,flat('#efede6',{roughness:.95},'in'));
 box(a,b,F-.02,F+.012,g-.04,Z,dk);if(cor)box(-X,-X+Rz+.04,F-.02,F+.012,zs,g,dk);
 box(-X+.03,X-.03,0,F-.001,-Z+.03,Z-.03,fr);
 /* top step is the deck in the recess, flush with the wall; a second step sits one tread out */
 {const nz=.026,mm=[fr,fr,dk,fr,fr,fr],top=F+.012;
  box(cor?-X:a,b,0,top-nz,Z-.06,Z-.004,fr);box(cor?-X-.012:a,b,top-nz,top+.002,Z-.15,Z+.012,dk,room,true,.004);
  if(cor){box(-X+.004,-X+.06,0,top-nz,zs,Z-.004,fr);box(-X-.012,-X+.15,top-nz,top+.002,zs,Z,dk,room,true,.004)}
  if(S.steps>1){const e=.34,h=F-.18;box(cor?-X-e:a,b,0,h-nz,Z,Z+e,mm);if(cor)box(-X-e,-X,0,h-nz,zs,Z,mm);
   box(cor?-X-e-.012:a,b,h-nz,h,Z-.01,Z+e+.012,dk,room,true,.004);if(cor)box(-X-e-.012,-X+.01,h-nz,h,zs,Z,dk,room,true,.004)}}
 box(-X-.045,X+.045,Tp,Tp+.1,-Z-.045,Z+.045,fr,room,true,.006);box(-X+.03,X-.03,Tp+.1,Tp+(S.roof=='sedum'?.14:.105),-Z+.03,Z-.03,flat(S.roof=='sedum'?'#66703f':'#2f3234',{roughness:.95}));
 const lit=cache.lit||(cache.lit=new T3.MeshBasicMaterial({color:new T3.Color(3.2,2.7,1.9)})),ring=flat('#c4c6c6',{metalness:.7,roughness:.35});
 const spot=(x,y,z)=>{cyl(.046,.046,.008,x,y,z,ring);cyl(.034,.034,.004,x,y-.003,z,lit)};
 if(S.spots){const k=Math.max(2,Math.round((b-a)/1.15));for(let i=0;i<k;i++)spot(a+(b-a)*(i+.5)/k,Y-.023,Z-.25);if(cor)spot(-X+.25,Y-.023,zs+.45)}
 for(let i=0;i<4;i++)spot(-X+W*(i%2?.72:.3),F+2.242,-Z+D*(i<2?.25:.58));
 furnish(-X+t,X-t,-Z+t,g-t,F);
 inLamp.position.set(0,F+1.55,-.1);outLamp.position.set((a+b)/2,Y-.3,Z+.05);room.add(inLamp,outLamp);
 /* soft contact shadow and the evening light spill */
 const e=.34*(S.steps-1),bw=W+1.5+(cor?e:0),bd=D+1.5+e;blob.scale.set(bw,bd,1);blob.position.set(cor?-e/2:0,.006,e/2);room.add(blob);glow.scale.set(gw+4.2,5.2,1);glow.position.set((a+b)/2,.012,Z+e+1.3);room.add(glow);
 if(view=='garden'||1){fringe.length=0;const m=fr_m(),e=.34*(S.steps-1),fz=0,strip=(x,z,l,ry)=>{const g=new T3.PlaneGeometry(l,.085);const u=g.attributes.uv,k=(x*7.3+z*3.1)%1;for(let i=0;i<4;i++)u.setX(i,u.getX(i)*l/1.2+k);const o=new T3.Mesh(g,m);o.position.set(x,.034,z);o.rotation.y=ry;o.renderOrder=3;room.add(o);fringe.push(o)};const xl=cor&&S.steps?-X-e-.03:-X+.01,q=b+fz+.03,al=cor&&S.steps?-X-e-.03:a-fz-.03;
  if(S.steps){strip((al+q)/2,Z+e+.035,q-al,0);strip(q,Z+e/2,e,PI/2);if(!cor)strip(al,Z+e/2,e,-PI/2);if(q<X)strip((q+X)/2,Z+.0,X-q,0);if(!cor&&al>-X)strip((-X+al)/2,Z,al+X,0);if(cor){strip(al,(zs-fz+Z+e)/2,Z+e-zs+fz,-PI/2);strip(-X-e/2,zs-fz-.03,e,PI);strip(-X,(-Z+zs-fz)/2,zs-fz+Z,-PI/2)}else strip(-X,0,D,-PI/2)}else{strip(0,Z,W,0);strip(-X,0,D,-PI/2)}strip(X,0,D,PI/2);strip(0,-Z,W,PI)}
 man.position.set(b+.55,0,Z+.5);if(S.man)room.add(man);dirty=true}
function figure(){/* a plain 1.75 m scale figure, as on an architect's drawing */
 const s=new T3.Shape();s.moveTo(-.13,0);s.lineTo(-.02,0);s.lineTo(-.005,.78);s.lineTo(.015,.78);s.lineTo(.06,0);s.lineTo(.17,0);s.bezierCurveTo(.16,.35,.17,.6,.165,.86);s.lineTo(.2,.84);s.bezierCurveTo(.235,.86,.24,1.05,.225,1.28);s.bezierCurveTo(.215,1.41,.14,1.45,.055,1.475);s.lineTo(.045,1.53);s.bezierCurveTo(.1,1.56,.105,1.75,0,1.75);s.bezierCurveTo(-.105,1.75,-.1,1.56,-.045,1.53);s.lineTo(-.055,1.475);s.bezierCurveTo(-.14,1.45,-.215,1.41,-.225,1.28);s.bezierCurveTo(-.24,1.05,-.235,.86,-.2,.84);s.lineTo(-.165,.86);s.bezierCurveTo(-.17,.6,-.15,.35,-.13,0);
 const o=new T3.Mesh(new T3.ShapeGeometry(s,20),new T3.MeshBasicMaterial({color:'#3f474b',side:T3.DoubleSide,transparent:true,opacity:.9}));o.castShadow=true;o.userData.keep=1;return o}
function radial(stops){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');stops(g);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t}
/* light the scene from the garden panorama itself, so reflections in the glass are the real garden */
function envFrom(p,boost){const s=new T3.Scene(),m=new T3.ShaderMaterial({side:T3.BackSide,uniforms:{t:{value:p},b:{value:boost}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform sampler2D t;uniform float b;void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5);vec3 c=textureLod(t,u,0.).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*(1.+l*l*l*b),1.);}'});s.add(new T3.Mesh(new T3.SphereGeometry(5,48,24),m));const g=new T3.PMREMGenerator(R),r=g.fromScene(s,0,.1,20).texture;g.dispose();return r}
function init(){R=new T3.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=.9;R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFShadowMap;R.setPixelRatio(Math.min(2,devicePixelRatio||1));
 sc=new T3.Scene();ca=new T3.PerspectiveCamera(40,1,.05,140);hemi=new T3.HemisphereLight(0xffffff,0x8f8d78,0);sun=new T3.DirectionalLight(0xfff0d8,2.4);sun.castShadow=true;sun.shadow.mapSize.setScalar(PHONE?1024:2048);Object.assign(sun.shadow.camera,{left:-7.5,right:7.5,top:7.5,bottom:-7.5,near:1,far:40});sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;sun.shadow.radius=PHONE?2.5:4.5;sc.add(hemi,sun,sun.target);
 glassA=new T3.MeshBasicMaterial({color:'#1a2326',transparent:true,opacity:.13,depthWrite:false,side:T3.DoubleSide});glassB=new T3.MeshPhysicalMaterial({color:'#000',roughness:0,metalness:0,ior:1.62,transparent:true,blending:T3.AdditiveBlending,depthWrite:false,side:T3.DoubleSide,envMapIntensity:2.6});
 inLamp=new T3.PointLight(0xffd9a6,2,9,1.6);outLamp=new T3.PointLight(0xffc684,1,4,1.7);
 shade=new T3.Mesh(new T3.PlaneGeometry(120,120),new T3.ShadowMaterial({opacity:.5}));shade.rotation.x=-Math.PI/2;shade.receiveShadow=true;sc.add(shade);
 const pl=(m)=>{const o=new T3.Mesh(new T3.PlaneGeometry(1,1),m);o.rotation.x=-Math.PI/2;o.userData.keep=1;return o};
 blob=pl(new T3.MeshBasicMaterial({map:radial(g=>{g.filter='blur(12px)';g.fillStyle='#000';if(!('filter'in g)||g.filter=='none'){for(let i=0;i<14;i++){g.globalAlpha=.12;g.fillRect(18+i*2,18+i*2,220-i*4,220-i*4)}}else g.fillRect(34,34,188,188)}),transparent:true,opacity:.62,depthWrite:false,toneMapped:false}));
 glow=pl(new T3.MeshBasicMaterial({map:radial(g=>{const r=g.createRadialGradient(128,96,6,128,110,126);r.addColorStop(0,'#a8783f');r.addColorStop(.3,'#5a4022');r.addColorStop(.62,'#1c140b');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,256,256)}),transparent:true,blending:T3.AdditiveBlending,depthWrite:false,toneMapped:false,opacity:.5}));
 room=new T3.Group();sc.add(room);man=figure();
 const pano=(f,b,fn)=>tl.load('a/'+f,t=>{t.colorSpace=T3.SRGBColorSpace;t.mapping=T3.EquirectangularReflectionMapping;fn(t,envFrom(t,b));dirty=true});pano('pano.jpg',2.2,(t,e)=>{panoD=t;envD=e});pano('pano_night.jpg',.6,(t,e)=>{panoN=t;envN=e})}
function light(v){sc.environment=night?(envN||envD):envD;const inside=view=='inside';for(const k in cache){const m=cache[k];if(m.isMeshStandardMaterial)m.envMapIntensity=(k.endsWith('in')?1.05:1.15)*(night?.55:1)}for(const m of fmats)m.envMapIntensity=night?.3:.85;
 sun.intensity=night?0:2.3;U.L.value=night?.22:1;inLamp.intensity=night?6:inside?.35:.6;outLamp.intensity=S.spots?(night?5:.55):0;glow.visible=night;blob.material.opacity=night?.3:.6;R.toneMappingExposure=night?.95:inside?1.24:.95;
 const c=room.position;sun.position.set(c.x+v[0]*17,v[1]*17,c.z+v[2]*17);sun.target.position.copy(c)}
/* ---------- camera ---------- */
const RAD=Math.PI/180,PLATE={a:1.6,hf:66,eye:1.6,pitch:1.2,z:10.5};let crop=[0,0,1,1];
function rect(){const st=$('stage'),W=st.clientWidth,H=st.clientHeight,p=$('pic').style;let w=W,h=H;if(view=='photo'&&photo){const a=photo.width/photo.height;w=Math.min(W,H*a);h=w/a}p.left=(W-w)/2+'px';p.top=(H-h)/2+'px';p.width=w+'px';p.height=h+'px';p.right=p.bottom='auto';if(w!=stageW||h!=stageH){stageW=w;stageH=h;R.setSize(w,h,false)}}
function placeImg(){const [x,y,w,h]=crop,b=$('bg').style;b.width=100/w+'%';b.height=100/h+'%';b.left=-100*x/w+'%';b.top=-100*y/h+'%'}
function pose(){const ph=view=='photo',asp=stageW/stageH;ca.clearViewOffset();ca.aspect=asp;shade.visible=view!='inside';blob.visible=view!='inside';for(const o of fringe)o.visible=view=='garden'&&!night;sc.background=view=='inside'?(night?panoN:panoD):null;sc.backgroundIntensity=night?1:1.25;
 const s=ph?P.k/100:1;room.scale.set(s*(G.mir?-1:1),s,s);room.position.set(0,0,0);room.rotation.y=0;crop=[0,0,1,1];
 if(ph){const L=P.lens*RAD,v=asp>=1?2*Math.atan(Math.tan(L/2)/asp):L,k=Math.tan(v/2);ca.fov=v/RAD;ca.position.set(0,P.eye,0);ca.rotation.set(-Math.atan((1-2*P.h)*k),0,0,'YXZ');room.position.set(P.x,0,P.z);room.rotation.y=P.r*RAD;const q=P.sun*RAD;light([Math.sin(q)*.65,.76,Math.cos(q)*.65])}
 else if(view=='inside'){ca.fov=asp>1?62:78;const mx=G.mir?-1:1;if(look.in)ca.position.set(mx*(G.a+(G.b-G.a)*.36),G.F+1.5,G.g-G.t-.1);else ca.position.set(mx*(G.X-G.t-.3),G.F+1.5,-G.Z+G.t+.3);ca.rotation.set(look.p,(look.in?mx*-.2:Math.PI-mx*.75)+look.y,0,'YXZ');light([.45,.71,.54])}
 else{/* fixed viewpoint in the rendered garden; the room turns on the spot */
  const span=S.w*.98+S.d*.28+S.steps*.4+1.5,full=2*Math.tan(PLATE.hf/2*RAD);let cw=span/((PLATE.z-S.d/2)*full)/cam.zoom,ch=cw*PLATE.a/asp,back=0;const min=5.6/(full*9)*PLATE.a/asp/cam.zoom;if(ch<min){ch=min;cw=ch*asp/PLATE.a}if(ch>1){const need=cw;ch=1;cw=asp/PLATE.a;back=Math.max(0,Math.min(2.3-S.d/2+1.6,(need/cw-1)*(PLATE.z-S.d/2)))}if(cw>1){cw=1;ch=PLATE.a/asp}
  ca.fov=2*Math.atan(Math.tan(PLATE.hf/2*RAD)/PLATE.a)/RAD;ca.aspect=PLATE.a;ca.position.set(0,PLATE.eye,PLATE.z);ca.rotation.set(-PLATE.pitch*RAD,0,0,'YXZ');ca.updateProjectionMatrix();ca.updateMatrixWorld();room.position.z=-back;room.rotation.y=cam.y*(G.mir?-1:1);
  const v=new T3.Vector3(0,1.32,-back+.6).project(ca),x=(1-cw)/2,y=Math.max(0,Math.min(1-ch,(1-v.y)/2-ch*.5));crop=[x,y,cw,ch];const N=1000;ca.setViewOffset(N*PLATE.a,N,x*N*PLATE.a,y*N,cw*N*PLATE.a,ch*N);light([.45,.71,.54])}
 man.rotation.y=-room.rotation.y;ca.updateProjectionMatrix();ca.updateMatrixWorld();placeImg()}
function draw(){dirty=false;rect();pose();R.render(sc,ca)}
const loop=()=>{if(dirty&&HAS&&room)draw();requestAnimationFrame(loop)};
/* ---------- photo ---------- */
const ov=$('ov'),ox=ov.getContext('2d');let brush=false,strokes=[],bsize=5;
function backdrop(){const b=$('bg'),src=view=='photo'?(photo?(night?photoN:photo).url:''):night?'a/night.jpg':'a/day.jpg';b.hidden=view=='inside'||!src;if(src&&b.getAttribute('src')!=src)b.src=src;$('blur').hidden=!(view=='photo'&&photo);if(photo)$('blur').style.backgroundImage=`url(${photo.url})`}
function usePhoto(c){photo=c;c.url=c.toDataURL('image/jpeg',.9);const n=document.createElement('canvas');n.width=c.width;n.height=c.height;const g=n.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#3b4a6e';g.fillRect(0,0,n.width,n.height);n.url=n.toDataURL('image/jpeg',.88);photoN=n;ov.width=c.width;ov.height=c.height;strokes=[];$('drop').hidden=true;tab=4;panel();setView('photo');hz();hint('Drag the room to place it')}
function load(f){if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);P={...P,h:.42,x:0,z:-9,k:100,r:S.lay=='right'?-35:35};usePhoto(c)};im.onerror=()=>{URL.revokeObjectURL(u);say('That file could not be opened. Try a JPEG or PNG photo.')};im.src=u}
function sample(){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=1500;c.height=1125;const h=im.height*.94,w=h*4/3;c.getContext('2d').drawImage(im,(im.width-w)/2,im.height*.06,w,h,0,0,1500,1125);P={...P,h:(.474-.06)/.94,x:.3,z:-10.8,k:100,lens:2*Math.atan(Math.tan(33*RAD)*w/im.width)/RAD,eye:1.6,sun:40,r:S.lay=='right'?-35:35};usePhoto(c)};im.src='a/day.jpg'}
function hz(){const e=$('hz');e.hidden=view!='photo'||!photo;e.style.top=P.h*100+'%';clearTimeout(hz.t);hz.t=setTimeout(()=>e.hidden=true,3000)}
function hint(t){const h=$('hint');h.hidden=false;h.style.opacity=1;h.textContent=t;clearTimeout(hint.t);hint.t=setTimeout(()=>{h.style.opacity=0},3200)}
function paint(){ox.clearRect(0,0,ov.width,ov.height);if(!photo)return;ox.strokeStyle=ox.createPattern(night?photoN:photo,'no-repeat');ox.lineCap=ox.lineJoin='round';for(const s of strokes){ox.lineWidth=s.w;ox.beginPath();s.p.forEach((q,i)=>i?ox.lineTo(...q):ox.moveTo(...q));if(s.p.length==1)ox.lineTo(s.p[0][0]+.1,s.p[0][1]);ox.stroke()}}
function setBrush(b){brush=b;ov.classList.toggle('on',b);const e=$('brush');if(e){e.setAttribute('aria-pressed',b);e.textContent=b?'Done':'Bring items forward';e.classList.toggle('p',b)}if(b)hint('Paint over a shrub, pot or fence')}
ov.onpointerdown=e=>{ov.setPointerCapture(e.pointerId);strokes.push({w:ov.width*bsize/100,p:[]});ov.onpointermove(e)};
ov.onpointermove=e=>{if(!ov.hasPointerCapture(e.pointerId)||!strokes.length)return;const r=ov.getBoundingClientRect();strokes[strokes.length-1].p.push([(e.clientX-r.left)/r.width*ov.width,(e.clientY-r.top)/r.height*ov.height]);paint()};
function move(dx,dy){const v=new T3.Vector3(P.x,0,P.z).project(ca);v.x+=dx/stageW*2;v.y-=dy/stageH*2;v.y=Math.min(v.y,1-2*P.h-.03);const r=new T3.Raycaster();r.setFromCamera(v,ca);const q=r.ray.intersectPlane(new T3.Plane(new T3.Vector3(0,1,0),0),new T3.Vector3());if(q){P.z=Math.max(-45,Math.min(-3.5,q.z));P.x=Math.max(-30,Math.min(30,q.x))}dirty=true}
/* ---------- pointer ---------- */
const gl=$('gl'),pts=new Map();let pinch=0;
const zoom=k=>{if(view=='photo')P.z=Math.max(-45,Math.min(-3.5,P.z*k));else if(view=='garden')cam.zoom=Math.max(.8,Math.min(2.4,cam.zoom/k));dirty=true};
gl.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);gl.setPointerCapture(e.pointerId);pinch=0;$('hint').style.opacity=0};
gl.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size>1){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;return}nudge(dx,dy)};
gl.onpointerup=gl.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0};
gl.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(e.deltaY>0?1.06:.94)}},{passive:false});
function nudge(dx,dy){if(view=='photo')return photo&&move(dx,dy);if(view=='inside'){look.y+=dx*.004;look.p=Math.max(-.7,Math.min(.5,look.p+dy*.003))}else cam.y+=dx*.007*(G.mir?-1:1);dirty=true}
gl.onkeydown=e=>{const k={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(k){e.preventDefault();nudge(...k)}};
/* ---------- panel ---------- */
const swb=(k,i)=>k=='floor'&&i!='rubber'?`background-image:url(a/fl_${i}.jpg)`:k=='deck'?`background-image:url(a/deck_${i}.jpg);background-size:110px`:k=='wall'&&i=='ply'?'background-image:url(a/ply.jpg)':`background-color:${({frame:FRAME,wall:WALL,acc:ACC,floor:FLOOR})[k][i][1]}`;
const btn=(k,i,h)=>`<button id="${k}-${i}" data-k="${k}" data-v="${i}">${h}</button>`;
const sw=(k,n,o)=>`<fieldset class="f"><legend>${n}</legend><div class="sw">${Object.entries(o).map(([i,[t]])=>btn(k,i,`<i style="${swb(k,i)}"></i>${t}`)).join('')}</div></fieldset>`;
const ch=(k,n,o,s='')=>`<fieldset class="f"><legend>${n}</legend><div class="sg">${Object.entries(o).map(([i,t])=>btn(k,i,t)).join('')}</div>${s&&`<span class="nt">${s}</span>`}</fieldset>`;
const rg=(k,n,a,b,st,to='s',s='')=>`<div class="f"><label for="r-${k}" class="rg"><span>${n}</span><span id="o-${k}"></span></label><input type="range" id="r-${k}" data-${to}="${k}" min="${a}" max="${b}" step="${st}">${s&&`<span class="nt" style="margin-top:0">${s}</span>`}</div>`;
const ck=(k,n)=>`<label class="ck">${n}<input type="checkbox" role="switch" id="c-${k}" data-c="${k}"></label>`;
const TABS=[['Size',()=>`<div class="f"><b>Start from</b><div class="st">${PRE.map(([n],i)=>`<button id="pre-${i}" data-pre="${i}"><img src="a/pre${i}.jpg" alt="">${n}</button>`).join('')}</div></div>`+rg('w','Width',3,8,.1)+rg('d','Depth',3,5,.1)+`<div class="f"><div class="rg"><span>Floor area</span><span id="ar"></span></div><span class="nt" id="arn"></span></div><div class="f">${ck('man','Show a person for scale')}</div>`],
['Exterior',()=>`<fieldset class="f"><legend>Cladding</legend><div class="mt">${[['cedar','Red cedar','cedar_h'],['black','Black timber','black_v']].map(([i,t,f])=>btn('clad',i,`<i style="background-image:url(a/sw_${f}.jpg)"></i>${t}`)).join('')}</div></fieldset>`+sw('frame','Frames, trim and base',FRAME)+ch('steps','Steps',{1:'One step',2:'Two steps'})+sw('deck','Step boards',DECK)+ch('roof','Roof',{dark:'Dark membrane',sedum:'Living sedum'})+`<div class="f">${ck('spots','Downlights over the doors')}</div>`],
['Glazing',()=>ch('lay','Position',LAY)+(S.lay=='full'?'':rg('gw','Width',2.2,6,.1))+ch('door','Doors',{slide:'Sliding',fold:'Bifold'})+`<div class="f"><b style="margin-bottom:2px">Extra windows</b>`+ck('wl','Left side')+ck('wr','Right side')+ck('wf','Small front window')+`${S.wf&&S.lay!='full'&&(CORNER()?S.w-S.gw:(S.w-S.gw)/2)<=.95||S.wf&&S.lay=='full'?'<span class="nt">There is not enough wall beside the doors for the front window. Reduce the glazing width to fit it.</span>':''}</div>`],
['Interior',()=>sw('wall','Walls',WALL)+sw('acc','Back wall colour',ACC)+sw('floor','Floor',FLOOR)+`<div class="f"><label for="q-use"><b>Furnish as</b></label><select id="q-use" data-u="use">${Object.entries(USE).map(([i,t])=>`<option value="${i}">${t}</option>`).join('')}</select><span class="nt">Furniture is only there to show the space.</span></div>`],
['Placement',()=>photo?rg('r','Turn the room',-180,180,1,'p')+rg('h','Eye level',.15,.7,.005,'p','Set the line where flat ground would meet the sky. It fixes the angle of the room.')+`<div class="f"><label for="q-eye"><b>Photo taken from</b></label><select id="q-eye" data-q="eye"><option value="1.6">Standing in the garden</option><option value="4.4">An upstairs window</option></select></div><div class="f"><label for="q-lens"><b>Camera setting</b></label><select id="q-lens" data-q="lens"><option value="69">Phone, normal (1x)</option><option value="106">Phone, wide (0.5x)</option><option value="39">Phone, zoomed (2x)</option></select></div>`+rg('k','Fine-tune size',70,140,1,'p')+rg('sun','Sun direction',-180,180,5,'p')+`<div class="f"><b>In front of the room</b><div class="row"><button class="b" id="brush" aria-pressed="false">Bring items forward</button><button class="b t" id="bundo">Undo stroke</button></div><span class="nt">Paint over a shrub, pot or fence to bring it back in front.</span></div><div><button class="b" id="again"><svg class="i"><use href="#i-img"/></svg>Change photo</button></div>`:`<p>Add a photo of your garden and move the room around in it. Its size follows the width and depth you chose.</p>`]];
const shown=()=>TABS.map((t,i)=>i).filter(i=>i<4||view=='photo');
function panel(keep){setBrush(false);const top=$('opts').scrollTop,f=document.activeElement?.id;$('tabs').innerHTML=shown().map(i=>`<button role="tab" id="t-${i}" aria-controls="opts" aria-selected="${i==tab}" tabindex="${i==tab?0:-1}">${TABS[i][0]}</button>`).join('');$('opts').innerHTML=TABS[tab][1]();$('opts').setAttribute('aria-labelledby','t-'+tab);$('opts').scrollTop=keep?top:0;for(const i of shown())$('t-'+i).onclick=()=>go(i);sync();if(f&&$(f)&&document.activeElement?.id!=f)$(f).focus({preventScroll:true})}
function go(i){tab=i;const v=i==3?'inside':i==4?'photo':view=='inside'?outer:view;if(v!=view)setView(v);panel()}
$('tabs').onkeydown=e=>{const s=shown(),d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=s[(s.indexOf(tab)+d+s.length)%s.length];go(n);$('t-'+n).focus()}};
function sync(){for(const b of document.querySelectorAll('[data-k]'))b.setAttribute('aria-pressed',String(S[b.dataset.k])==b.dataset.v);for(const c of document.querySelectorAll('[data-c]'))c.checked=S[c.dataset.c];if($('q-use'))$('q-use').value=S.use;
 if($('r-gw'))$('r-gw').max=Math.max(2.3,S.w-.8);for(const r of document.querySelectorAll('[data-s]')){r.value=S[r.dataset.s];$('o-'+r.dataset.s).textContent=m1(r.value)+' m'}
 for(const r of document.querySelectorAll('[data-p]')){const k=r.dataset.p;r.value=P[k];$('o-'+k).textContent=k=='h'?'':k=='k'?P.k+'%':Math.round(P[k])+'°'}for(const q of document.querySelectorAll('[data-q]')){q.value=P[q.dataset.q];if(q.selectedIndex<0)q.selectedIndex=0}
 for(const r of document.querySelectorAll('input[type=range]'))r.style.setProperty('--v',100*(r.value-r.min)/(r.max-r.min)+'%');
 if($('ar')){$('ar').textContent=m1(area())+' m²';$('arn').textContent=`Outside measurements, about ${m1(FH()+2.6)} m high. Width and depth adjust each other to stay between 12 and 30 m².${area()>25?' Any sheds you already have count towards the 30 m² planning limit.':''}`}
 $('dim').textContent=`${m1(S.w)} × ${m1(S.d)} m`;$('undo').disabled=!past.length;
 for(const v of['garden','inside','photo'])$('v-'+v).setAttribute('aria-pressed',view==v);$('eve').setAttribute('aria-label',night?'Show daytime':'Show evening');$('eve').querySelector('use').setAttribute('href',night?'#i-sun':'#i-moon');$('turn').hidden=view!='inside';$('zi').hidden=$('zo').hidden=view=='inside';$('acts').hidden=$('dim').hidden=view=='photo'&&!photo;
 $('sum').innerHTML=facts().map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}
const cladName=s=>CLAD[s.clad][0];
function facts(){const w=[S.wl&&'left side',S.wr&&'right side',S.wf&&'small front'].filter(Boolean).join(', ')||'None',t=w[0].toUpperCase()+w.slice(1);return[['Size',`${m1(S.w)} × ${m1(S.d)} m, ${m1(area())} m²`],['Height',`About ${m1(FH()+2.6)} m`],['Cladding',S.clad=='black'?'Black timber, vertical':'Red cedar, horizontal'],['Frames and trim',FRAME[S.frame][0]],['Glazing',`${LAY[S.lay]}, ${S.door=='slide'?'sliding':'bifold'}`],['Extra windows',t],['Steps',`${['','One','Two'][S.steps]}, ${DECK[S.deck][0].toLowerCase()}`],['Roof',S.roof=='sedum'?'Living sedum':'Dark membrane'],['Walls',WALL[S.wall][0]+(S.acc=='none'?'':`, ${ACC[S.acc][0].toLowerCase()} back wall`)],['Floor',FLOOR[S.floor][0]]]}
const clampA=k=>{const o=k=='w'?'d':'w',[lo,hi]=o=='d'?[3,5]:[3,8],r=x=>Math.round(x*10)/10;let v=S[o];if(S[k]*v>30+1e-6)v=Math.floor(300/S[k]+1e-6)/10;if(S[k]*v<12)v=Math.ceil(120/S[k]-1e-6)/10;S[o]=r(Math.max(lo,Math.min(hi,v)));S.gw=r(Math.max(2.2,Math.min(S.gw,S.w-.8)))};
const mark=()=>{past.push(JSON.stringify(S));if(past.length>60)past.shift()};
const change=()=>{S=norm(S);store();if(HAS)build();sync()};
$('opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k){if(String(S[k])==b.dataset.v)return;mark();const v=b.dataset.v;if(k=='lay'&&(v=='right')!=(S.lay=='right'))P.r=-P.r;S[k]=k=='steps'?+v:v;change();if(tab<3)panel(1)}
 else if(b.dataset.pre){mark();S=norm({...PRE[b.dataset.pre][1],man:S.man});cam.y=.62;change();panel(1)}
 else if(b.id=='again')$('file').click();else if(b.id=='brush')setBrush(!brush);else if(b.id=='bundo'){strokes.pop();paint()}});
let held=false;$('opts').addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.s){if(!held){mark();held=true}S[d.s]=+t.value;clampA(d.s);change()}else if(d.p){P[d.p]=+t.value;if(d.p=='h')hz();sync();dirty=true}});
$('opts').addEventListener('change',e=>{held=false;const d=e.target.dataset;if(d.c){mark();S[d.c]=e.target.checked;change();if(tab==2)panel(1)}if(d.u){mark();S.use=e.target.value;change()}if(d.q){P[d.q]=+e.target.value;hz();dirty=true}if(d.s=='gw')panel(1)});
function setView(v){view=v;if(v!='inside')outer=v;const ph=v=='photo';ov.hidden=!ph;$('drop').hidden=!ph||!!photo;gl.classList.toggle('ph',ph);if(!ph)setBrush(false);$('hz').hidden=true;$('hint').style.opacity=0;backdrop();sync();dirty=true}
$('v-garden').onclick=()=>{setView('garden');if(tab>2)tab=1;panel()};$('v-inside').onclick=()=>{setView('inside');tab=3;panel();if(!seen.in){seen.in=1;hint('Drag to look around')}};$('v-photo').onclick=()=>{setView('photo');tab=4;panel()};const seen={};
$('zi').onclick=()=>zoom(.86);$('zo').onclick=()=>zoom(1.16);$('turn').onclick=()=>{look={y:0,p:-.06,in:look.in?0:1};dirty=true};$('eve').onclick=()=>{night=!night;backdrop();paint();sync();dirty=true};
$('pick').onclick=()=>$('file').click();$('sample').onclick=sample;$('file').onchange=e=>{const f=e.target.files[0];e.target.value='';load(f)};
const st=$('stage');st.ondragover=e=>{e.preventDefault();$('drop').classList.add('over')};st.ondragleave=()=>$('drop').classList.remove('over');st.ondrop=e=>{e.preventDefault();$('drop').classList.remove('over');load(e.dataTransfer.files[0])};
const back=()=>{if(past.length){S=norm(JSON.parse(past.pop()));change();panel(1)}};$('undo').onclick=back;$('reset').onclick=()=>{mark();S={...DEF};change();panel();say('Back to the starting design.','Undo',back)};
/* ---------- save ---------- */
function shot(w){draw();const c=document.createElement('canvas'),a=stageW/stageH;c.width=w;c.height=Math.round(w/a);const g=c.getContext('2d');g.imageSmoothingQuality='high';const im=view=='photo'?(night?photoN:photo):view=='garden'?$('bg'):null;if(im){const W=im.naturalWidth||im.width,H=im.naturalHeight||im.height;try{g.drawImage(im,crop[0]*W,crop[1]*H,crop[2]*W,crop[3]*H,0,0,c.width,c.height)}catch(e){}}g.drawImage(R.domElement,0,0,c.width,c.height);if(view=='photo')g.drawImage(ov,0,0,c.width,c.height);return c}
let saved=[];try{saved=(JSON.parse(localStorage.getItem('gr-saved'))||[]).map(s=>({...s,S:norm(s.S)}))}catch(e){}
const keep=()=>{try{localStorage.setItem('gr-saved',JSON.stringify(saved));return true}catch(e){return false}};
function list(){$('none').hidden=saved.length>0;$('list').innerHTML=saved.map((s,i)=>`<div><button class="o" id="s-${i}"><img alt="" id="i-${i}">${cladName(s.S)}<span>${m1(s.S.w)} × ${m1(s.S.d)} m, ${LAY[s.S.lay].toLowerCase()}</span></button><button class="x" id="x-${i}" aria-label="Delete saved design ${i+1}">Delete</button></div>`).join('');saved.forEach((s,i)=>{$('i-'+i).src=s.t;$('s-'+i).onclick=()=>{mark();S=norm(s.S);cam.y=.62;setView('garden');tab=0;change();panel();scrollTo(0,0)};$('x-'+i).onclick=()=>{const [d]=saved.splice(i,1);keep();list();say('Design deleted.','Undo',()=>{saved.splice(i,0,d);keep();list()})}})}
$('save').onclick=()=>{if(!HAS)return;const had=view=='photo'&&!photo;if(had)setView('garden');const t=shot(480).toDataURL('image/jpeg',.78);dirty=true;saved.unshift({S:{...S},t});saved=saved.slice(0,12);const ok=keep();list();if(had)setView('photo');ok?say('Design saved on this device.','Get a free quote',()=>openQuote()):say('Saved for now, but this browser will not keep it after you close the page.')};
$('copy').onclick=async()=>{const t='Blue Mountain garden room design\n'+facts().map(f=>f.join(': ')).join('\n');try{await navigator.clipboard.writeText(t);say('Details copied.')}catch(e){say('Copying is blocked in this browser.')}};
/* ---------- one sheet: the garden, the inside from a top corner, and the floor plan ---------- */
const CUT=1.35;
/* draws the room at any size, away from the stage, and hands back a canvas */
function snap(v,w,h){const was=view,pr=R.getPixelRatio();view=v;R.setPixelRatio(1);R.setSize(w,h,false);stageW=w;stageH=h;
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingQuality='high';const cy=cam.y,cz=cam.zoom;let back=null;
 if(v=='garden'){cam.y=.62;cam.zoom=1.04;pose();back=snap.bg}
 else if(v=='photo'){pose();back=night?photoN:photo}
 else if(v=='inside'){pose();const m=G.mir?-1:1,x=G.X-G.t-.16,z=G.g-G.t-.34;ca.position.set(m*x,G.F+2.12,z);ca.near=.05;ca.fov=2*Math.atan(Math.tan(46*RAD)/ca.aspect)/RAD;ca.lookAt(-m*G.X*.3,G.F+.72,-G.Z*.62)}
 else{view='inside';pose();view=v;const e=.34*(S.steps-1)+.1,sd=G.cor?Math.max(e,.1):.1,px=(G.mir?1:-1)*(sd-.95)/2,pz=(e-.95)/2,s=1.06*Math.max(S.w+sd+.95,(S.d+e+.95)*w/h)/2,o=new T3.OrthographicCamera(-s,s,s*h/w,-s*h/w,.1,40);o.position.set(px,20,pz);o.up.set(0,0,-1);o.lookAt(px,0,pz);o.updateMatrixWorld();sc.background=new T3.Color('#fff');sun.intensity=0;blob.visible=shade.visible=glow.visible=false;const mv=man.visible;man.visible=false;R.toneMappingExposure=1.3;R.clippingPlanes=[new T3.Plane(new T3.Vector3(0,-1,0),G.F+CUT)];R.render(sc,o);R.clippingPlanes=[];man.visible=mv;g.drawImage(R.domElement,0,0);lines(g,o,w,h)}
 if(v!='plan'){ca.updateProjectionMatrix();ca.updateMatrixWorld();R.render(sc,ca);if(back){const W=back.naturalWidth||back.width,H=back.naturalHeight||back.height;g.drawImage(back,crop[0]*W,crop[1]*H,crop[2]*W,crop[3]*H,0,0,w,h)}g.drawImage(R.domElement,0,0,w,h);if(v=='photo')g.drawImage(ov,0,0,w,h)}
 if(v=='photo'&&w/h<1.6||v=='photo'&&w/h>1.6){/* keep the room in the middle of a 16:10 crop of their photo */
  const p=new T3.Vector3(P.x,1.3*P.k/100,P.z).project(ca),px=(p.x+1)/2*w,py=(1-p.y)/2*h,cw=Math.min(w,h*1.6),ch=cw/1.6;c.box=[Math.max(0,Math.min(w-cw,px-cw/2)),Math.max(0,Math.min(h-ch,py-ch*.55)),cw,ch]}
 view=was;cam.y=cy;cam.zoom=cz;ca.near=.05;R.setPixelRatio(pr);stageW=stageH=0;return c}
/* walls, glass and sizes drawn over the cut-away view */
function lines(g,o,w,h){const k=w/(o.right-o.left),m=G.mir?-1:1,X=x=>w/2+(m*x-o.position.x)*k,Y=z=>h/2+(z-o.position.z)*k,F=G.F,cut=F+CUT,ink='#14242f';
 const bar=(ax,a,b,u,v)=>{const p=ax=='x'?[X(a),Y(u),X(b),Y(v)]:[X(u),Y(a),X(v),Y(b)];g.fillRect(Math.min(p[0],p[2]),Math.min(p[1],p[3]),Math.abs(p[2]-p[0]),Math.abs(p[3]-p[1]))};
 g.fillStyle=ink;for(const [ax,a,b,u,v,y0,y1,q] of PLAN.w){if(y0>cut||y1<cut)continue;if(q&&q[2]<cut&&q[3]>cut){bar(ax,a,q[0],u,v);bar(ax,q[1],b,u,v)}else bar(ax,a,b,u,v)}
 for(const [ax,a,b,at] of PLAN.g){g.fillStyle='#fff';bar(ax,a,b,at-.07,at+.07);g.fillStyle='#8fc3e3';bar(ax,a,b,at-.03,at+.03);g.fillStyle=ink;bar(ax,a,b,at-.075,at-.055);bar(ax,a,b,at+.055,at+.075);bar(ax,a,a+.05,at-.075,at+.075);bar(ax,b-.05,b,at-.075,at+.075)}
 if(G.cor){g.fillStyle=ink;bar('x',G.a-.01,G.a+.15,G.g-.17,G.g)}
 g.strokeStyle='#dfe6ea';g.lineWidth=2;if(S.steps>1){const e=.34;g.beginPath();if(G.cor){g.moveTo(X(-G.X),Y(G.zs));g.lineTo(X(-G.X-e),Y(G.zs));g.lineTo(X(-G.X-e),Y(G.Z+e))}else{g.moveTo(X(G.a),Y(G.Z));g.lineTo(X(G.a),Y(G.Z+e))}g.lineTo(X(G.b),Y(G.Z+e));g.lineTo(X(G.b),Y(G.Z));g.stroke();g.beginPath();if(G.cor){g.moveTo(X(-G.X),Y(G.zs));g.lineTo(X(-G.X),Y(G.Z))}else g.moveTo(X(G.a),Y(G.Z));g.lineTo(X(G.b),Y(G.Z));g.stroke()}
 g.strokeStyle=ink;g.lineWidth=2;g.setLineDash([12,9]);g.strokeRect(Math.min(X(-G.X),X(G.X)),Y(-G.Z),S.w*k,S.d*k);g.setLineDash([]);
 const L=Math.min(X(-G.X),X(G.X)),r=Math.max(X(-G.X),X(G.X)),T=Y(-G.Z),B=Y(G.Z),yy=T-46,xx=G.mir?L-46:r+46;g.strokeStyle='#226a9f';g.fillStyle='#226a9f';g.lineWidth=2.5;g.beginPath();
 g.moveTo(L,yy);g.lineTo(r,yy);for(const x of[L,r]){g.moveTo(x,yy-13);g.lineTo(x,yy+13)}g.moveTo(xx,T);g.lineTo(xx,B);for(const y of[T,B]){g.moveTo(xx-13,y);g.lineTo(xx+13,y)}g.stroke();
 g.font='600 34px Barlow,Arial,sans-serif';g.textAlign='center';const tag=(t,x,y)=>{const n=g.measureText(t).width+24;g.fillStyle='#fff';g.fillRect(x-n/2,y-22,n,44);g.fillStyle='#226a9f';g.fillText(t,x,y+12)};tag(m1(S.w)+' m',(L+r)/2,yy);g.save();g.translate(xx,(T+B)/2);g.rotate(-Math.PI/2);tag(m1(S.d)+' m',0,0);g.restore()}
const img=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
async function sheet(mine=true,q0=.92){for(let i=0;i<150&&!(ready&&$('load').hidden);i++)await new Promise(r=>setTimeout(r,100));
 const own=mine&&!!photo,[bg,logo]=await Promise.all([img(night?'a/night.jpg':'a/day.jpg'),img(getComputedStyle(document.documentElement).getPropertyValue('--lg').trim().replace(/^url\(["']?|["']?\)$/g,'')),document.fonts.load('600 40px Barlow').catch(()=>{}),document.fonts.load('400 40px Barlow').catch(()=>{}),document.fonts.load('600 80px "Barlow Semi Condensed"').catch(()=>{})]);snap.bg=bg;
 const W=2000,M=80,IW=W-2*M,OH=1150,hw=900,hh=760,c=document.createElement('canvas');c.width=W;c.height=2640;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,W,c.height);
 const hd=(s,z)=>g.font=`600 ${z}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`,tx=(t,x,y,z=32,f='#14242f',b=400)=>{g.font=`${b} ${z}px Barlow,Arial,sans-serif`;g.fillStyle=f;g.fillText(t,x,y)};
 const t=document.createElement('canvas');t.width=logo.width;t.height=logo.height;const q=t.getContext('2d');q.drawImage(logo,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#226a9f';q.fillRect(0,0,t.width,t.height);const lw=230,lh=lw*t.height/t.width;g.drawImage(t,W-M-lw,56,lw,lh);
 const lb=t,lwh=document.createElement('canvas');lwh.width=t.width;lwh.height=t.height;{const q=lwh.getContext('2d');q.drawImage(t,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,t.width,t.height)}
 /* the logo in the corner of every picture */
 const mark=(x,y,w,h,z,on)=>{const a=z*t.height/t.width,p=z*.16;g.save();if(!on){g.shadowColor='rgba(6,16,24,.75)';g.shadowBlur=z*.09}for(let i=on?1:3;i--;)g.drawImage(on?lb:lwh,on?x+p:x+w-z-p,on?y+p:y+h-a-p,z,a);g.restore()};
 hd(0,92);g.fillStyle='#14242f';g.fillText('Your garden room',M,136);tx(`${m1(S.w)} × ${m1(S.d)} m, ${m1(area())} m², ${S.clad=='black'?'black timber':'red cedar'}`,M,194,42,'#4a5c68');
 let y=250;if(own){const k=Math.min(1,2400/photo.width),s=snap('photo',Math.round(photo.width*k),Math.round(photo.height*k)),b=s.box||[0,0,s.width,s.height];g.drawImage(s,...b,M,y,IW,OH)}else g.drawImage(snap('garden',IW,OH),M,y);
 mark(M,y,IW,OH,210);y+=OH+26;tx(own?'Outside, in your own garden':'Outside, in a garden',M,y+30,34,'#14242f',600);y+=84;
 g.drawImage(snap('inside',hw,hh),M,y);const px=W-M-hw;g.drawImage(snap('plan',hw,hh),px,y);g.strokeStyle='#d3dadf';g.lineWidth=2;g.strokeRect(px+1,y+1,hw-2,hh-2);mark(M,y,hw,hh,130);mark(px,y,hw,hh,110,1);
 y+=hh+26;tx('Inside, from a top corner',M,y+30,34,'#14242f',600);tx('Floor plan, outside sizes',px,y+30,34,'#14242f',600);
 y+=84;g.fillStyle='#0f212d';g.fillRect(0,y,W,c.height-y);const f=Object.fromEntries(facts());
 [[['Glazing',f.Glazing],['Extra windows',f['Extra windows']],['Steps',f.Steps]],[['Walls',f.Walls],['Floor',f.Floor],['Roof',f.Roof]]].forEach((l,i)=>l.forEach(([a,b],j)=>{const x=i?M+640:M;tx(a,x,y+76+j*54,30,'#a9bccb');tx(b,x+(i?110:225),y+76+j*54,30,'#fff',600)}));
 hd(0,58);g.fillStyle='#fff';g.textAlign='right';g.fillText('Get your free quote',W-M,y+80);tx('086 364 4077',W-M,y+136,50,'#45d0ff',600);tx('bluemountaingardenrooms.ie',W-M,y+182,34,'#fff',600);tx('Computer illustration',W-M,y+224,26,'#a9bccb');g.textAlign='left';
 draw();return new Promise(r=>c.toBlob(r,'image/jpeg',q0))}
/* makes the sheet, then offers it: WhatsApp needs a fresh tap, so making and sharing are two steps */
let made=null;const SH=$('shr'),shm=t=>{$('shr-m').textContent=t};
async function picture(b){const was=b.textContent;b.disabled=true;b.textContent='Making it…';await new Promise(r=>setTimeout(r,60));try{made=await sheet();const u=$('shr-i').src;if(u)URL.revokeObjectURL(u);$('shr-i').src=URL.createObjectURL(made);shm('');$('shr-n').hidden=true;$('shr-a').hidden=false;SH.showModal();$('shr-t').focus({preventScroll:true})}catch(e){console.error(e);say('The picture could not be made. Please try again.')}finally{b.disabled=false;b.textContent=was;dirty=true}}
$('shr-x').onclick=()=>SH.close();SH.addEventListener('click',e=>{if(e.target==SH)SH.close()});
$('shr-q').onclick=()=>{SH.close();if(!Q.open)openQuote()};
$('shr-s').onclick=async()=>{try{await saveFile(made);shm('Picture saved.')}catch(e){shm('The picture could not be saved. Press and hold it to save it instead.')}};
/* The message carries a link that opens this design, and WhatsApp shows that link's picture by itself (the pages in s/).
   Phones also hand over the full sheet. WhatsApp on iPhone can drop a picture that comes with words, so there it goes alone */
const link=()=>{const q=new URLSearchParams({d2:1});for(const k in DEF)if(k!='man'&&k!='dir'&&S[k]!==DEF[k])q.set(k,typeof S[k]=='boolean'?+S[k]:S[k]);return new URL('s/'+`${S.clad}-${S.lay}-${area()<14?'s':area()>22?'l':'m'}`+'/?'+q,location.href).href};
const words=()=>`This is the garden room I designed with Blue Mountain: ${m1(S.w)} × ${m1(S.d)} m, ${S.clad=='black'?'black timber':'red cedar'}.\n\nSee my design: ${link()}\n\nBlue Mountain website: ${new URL('../',location.href).href}`;
const png=b=>createImageBitmap(b).then(m=>{const c=document.createElement('canvas');c.width=m.width;c.height=m.height;c.getContext('2d').drawImage(m,0,0);return new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(),'image/png'))});
const TOUCH=matchMedia('(pointer:coarse)').matches,IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;
$('shr-w').onclick=async()=>{const f=new File([made],'my-garden-room.jpg',{type:'image/jpeg'}),pack=IOS?{files:[f]}:{files:[f],text:words()};
 if(TOUCH&&navigator.canShare?.(pack)){try{await navigator.share(pack);return}catch(e){if(e.name=='AbortError')return}}
 const u='https://wa.me/?text='+encodeURIComponent(words());$('shr-go').href=u;open(u,'_blank','noopener');shm('');$('shr-n').hidden=false;$('shr-a').hidden=true;$('shr-nt').focus({preventScroll:true})};
$('shr-c').onclick=async()=>{const b=$('shr-c');b.disabled=true;b.textContent='Copying…';try{await navigator.clipboard.write([new ClipboardItem({'image/png':png(made)})]);shm(TOUCH?'Copied. Press and hold the WhatsApp message box, then choose Paste.':`Copied. Click the WhatsApp message box and press ${/Mac/.test(navigator.platform)?'⌘ V':'Ctrl + V'}.`)}catch(e){try{await saveFile(made);shm('Picture saved. In WhatsApp, press + and choose it from your downloads.')}catch(e){shm('The picture could not be copied. Press and hold it to save it instead.')}}b.disabled=false;b.textContent='Copy the full sheet'};
$('shr-b').onclick=()=>{shm('');$('shr-n').hidden=true;$('shr-a').hidden=false;$('shr-w').focus()};
const saveFile=async b=>{const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='my-garden-room.jpg';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),20000)};
if(HAS){$('png').hidden=$('ask-pw').hidden=false;$('png').onclick=()=>picture($('png'));$('ask-p').onclick=()=>picture($('ask-p'))}
/* ---------- quote ---------- */
// Leads service address. Empty: the customer emails or copies the request.
const LEADS='https://script.google.com/macros/s/AKfycbzbC1Dnf4Q-5FY53rkGlccJVA149IUB5XdtcaTzGiVaajUP6NmH_eHazArKb1QV1IEp/exec';
const Q=$('ask'),part=n=>{$('ask-f').hidden=n!='f';$('ask-s').hidden=n!='s';$('ask-d').hidden=n!='d'},head=t=>{$('ask-t').textContent=t;Q.scrollTop=0;$('ask-t').focus({preventScroll:true})};
function openQuote(){$('ask-a').textContent=`${m1(S.w)} × ${m1(S.d)} m in ${S.clad=='black'?'black timber':'red cedar'}`;$('ask-b').textContent=`${LAY[S.lay]} glazing, ${S.steps==1?'one step':'two steps'}, ${FLOOR[S.floor][0].toLowerCase()} floor. The full design goes with your request.`;$('ask-ol').hidden=!LEADS||!photo||!HAS;$('ask-n').textContent=!LEADS||!HAS?'Your garden photo isn’t sent.':'Your pictures and floor plan go with your request.';part('f');if(!Q.open)Q.showModal();head('Get your design priced')}
document.addEventListener('click',e=>{if(e.target.closest('[data-quote]'))openQuote()});
$('ask-x').onclick=()=>Q.close();Q.addEventListener('click',e=>{if(e.target==Q)Q.close()});
$('ask-f').addEventListener('submit',async e=>{e.preventDefault();const v=i=>$(i).value.trim(),design=facts().map(f=>f.join(': ')).join('\n'),news=$('q-news').checked;
 const lead={source:'designer',name:v('q-name'),phone:v('q-phone'),email:v('q-email'),area:v('q-area'),size:`${m1(area())} m²`,timber:S.clad=='black'?'Black timber':'Red cedar',design,news,news_text:news?$('q-newst').textContent:'',company:v('q-x2')};
 if(LEADS){const b=$('ask-go');b.disabled=true;b.textContent='Adding your pictures…';await new Promise(r=>setTimeout(r,60));if(HAS)try{const f=await sheet($('ask-own').checked,.8);lead.picture=await new Promise((ok,no)=>{const q=new FileReader();q.onload=()=>ok(q.result);q.onerror=no;q.readAsDataURL(f)})}catch(e){console.error(e)}b.textContent='Sending…';try{const x=await fetch(LEADS,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify(lead),signal:AbortSignal.timeout(60000)});if(!x.ok||!(await x.json()).ok)throw 0;document.dispatchEvent(new CustomEvent('bm-sent',{detail:'quote'}));part('d');head('Thanks, we have your design');$('ask-f').reset();return}catch(e){}finally{b.disabled=false;b.textContent='Get my free quote'}}
 const t=["I'd like a free quote for this garden room.",'',`Name: ${lead.name}`,`Phone: ${lead.phone}`,`Email: ${lead.email}`,lead.area&&`Eircode: ${lead.area}`,`News and offers by email and text: ${news?'yes':'no'}`,'\nMy design:\n'+design].filter((x,i)=>x||i==1).join('\n');
 $('ask-m').textContent=t;$('ask-e').href=`mailto:bluemountaingardenrooms123@gmail.com?subject=${encodeURIComponent('Garden room design and quote')}&body=${encodeURIComponent(t)}`;part('s');head('Your request is ready. Send it to us now')});
$('ask-c').onclick=async()=>{try{await navigator.clipboard.writeText($('ask-m').textContent);$('ask-c').textContent='Copied'}catch(e){$('ask-c').textContent='Select the text above to copy'}};

/* ---------- plans ---------- */
const bx=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".04" fill="none" stroke="var(--soft)" stroke-width=".025"/>`;
const PL=[[4,3,'A desk for one',bx(1.2,.25,1.6,.7)+bx(1.75,1.1,.5,.5)],[4,4,'Desk and a sofa',bx(1.9,.25,1.6,.7)+bx(2.45,1.1,.5,.5)+bx(.25,1,.85,1.9)],[5,4,'Gym or studio',bx(.4,.4,.7,2)+bx(1.6,.4,.7,2)+bx(4,.3,.6,2.2)+bx(2.7,.7,.4,1.3)],[5,5,'Two uses in one room',bx(.3,.3,1.6,.7)+bx(.85,1.15,.5,.5)+bx(3.8,1.6,.85,2)+bx(2.6,2.1,.8,1)+bx(2.6,.3,1.9,.5)],[6,5,'Office, gym and sofa',bx(.3,.3,1.6,.7)+bx(.85,1.15,.5,.5)+bx(4.8,1.4,.85,2.1)+bx(3.6,1.9,.8,1.1)+bx(2.5,.35,.7,2)+bx(.3,3,.6,1.6)]];
$('plans').innerHTML=PL.map(([w,d,t,f],i)=>`<button id="pl-${i}"><svg viewBox="0 ${d-5} 6.1 5.1" aria-hidden="true"><rect x=".06" y=".06" width="${w-.12}" height="${d-.12}" fill="none" stroke="var(--ink)" stroke-width=".11"/>${f}<path d="M${w*.25} ${d-.06}H${w*.75}" stroke="var(--bg)" stroke-width=".13"/><path d="M${w*.25} ${d-.06}H${w*.75}" stroke="var(--ink)" stroke-width=".03"/></svg><b>${w*d} m²</b><span>${w} × ${d} m</span><span>${t}</span><u>Try this size</u></button>`).join('');
PL.forEach(([w,d],i)=>$('pl-'+i).onclick=()=>{mark();S.w=w;S.d=d;clampA('w');setView('garden');tab=0;change();panel();scrollTo(0,0)});
/* ---------- start ---------- */
const start=d=>{if(d&&d.S){S=norm(d.S);P={...P,...d.P};night=!!d.night;tab=Math.min(3,d.tab|0);['q-name','q-phone','q-email','q-area'].forEach((i,n)=>{if(d.q&&d.q[n])$(i).value=d.q[n]})}panel();list();setView(tab==3?'inside':'garden');if(HAS){try{init();build();const ro=new ResizeObserver(()=>dirty=true);ro.observe($('stage'));loop();hint('Drag to turn the room')}catch(e){console.error(e);say('The 3D picture could not start in this browser.')}}else{$('load').hidden=true;$('dim').textContent='';say('The 3D picture needs WebGL, which this browser has turned off.')}};
start();
if(shared){const w=setInterval(()=>{if($('load').hidden){clearInterval(w);say('This is a shared design. Change anything you like.')}},400)}
