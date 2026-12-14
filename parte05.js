
(function(){
(function(){const ce=console.error;console.error=function(){try{const m=[].join.call(arguments,' ');if(/WebGLProgram|Shader Error|VALIDATE_STATUS/i.test(m)&&typeof GFX!=='undefined'&&GFX.lvl!=='suave'&&!window.__gfxFall){window.__gfxFall=1;applyGfx('suave')}}catch(e){}return ce.apply(this,arguments)}})();
const TR={on:false},DG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','001','001','001'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111']};
const AR={on:false,end:false};let EN=[],AL=null,ALX=[];const TG=()=>TR.on?((TR.isl||TR.cs)?[]:DUM):(AR.on?EN:[]);const ANI=()=>TR.on?((TR.isl||TR.cs)?[]:DUM):(AR.on?(AL?EN.concat([AL],ALX):EN):[]);
const DZ=-12,HW=22,HL=20,HT=13,tr=new THREE.Group();tr.visible=false;world.add(tr);const isl=new THREE.Group();isl.visible=false;world.add(isl);window.__islGrp=isl;const ISLCOL=[],ISLS=1.35,AHX=HX,AHZ=HZ;isl.scale.setScalar(ISLS);const csG=new THREE.Group();csG.visible=false;world.add(csG);const CSCOL=[],CSH=15;
const tex=(c,rx,ry)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.magFilter=THREE.NearestFilter;return t};
const MT=(t,o)=>new THREE.MeshLambertMaterial(Object.assign({map:t,side:THREE.DoubleSide},o||{}));
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const TRCOL=[];
const fl=arena.children.find(m=>m.geometry&&m.geometry.parameters&&m.geometry.parameters.width===HX*2&&m.geometry.parameters.height===HZ*2);
const add=(geo,mat,x,y,z,rx,ry)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);tr.add(m);return m};
add(new THREE.PlaneGeometry(HW*2,HL*2),fl?fl.material:L(0x777a7c),0,0,0,-Math.PI/2).receiveShadow=true;
[[0,-HL,0,HW*2,11,1],[0,HL,Math.PI,HW*2,11,1],[-HW,0,Math.PI/2,HL*2,10,0],[HW,0,-Math.PI/2,HL*2,10,0]].forEach(([x,z,ry,w,rx,ax])=>{
const sx=Math.sin(ry),cz=Math.cos(ry);add(new THREE.PlaneGeometry(w,HT),wallM(rx),x,HT/2,z,0,ry);add(new THREE.PlaneGeometry(w,2.2),baseM(rx),x+sx*.06,1.1,z+cz*.06,0,ry);
add(new THREE.BoxGeometry(ax?w:.25,.3,ax?.25:w),railM,x+sx*.13,2.35,z+cz*.13);
for(let k=-w/2+2;k<=w/2-1;k+=8){const c=add(colG,colM,ax?x+k:x+sx*.25,HT/2,ax?z+cz*.25:z+k);if(!ax)c.rotation.y=Math.PI/2}});
const WG=new THREE.PlaneGeometry(3.6,1.6);
[-14,-7,7,14].forEach(x=>{add(WG,winM,x,10,-HL+.1);add(WG,winM,x,10,HL-.1,0,Math.PI)});
[-13,-4,4,13].forEach(z=>{add(WG,winM,-HW+.1,10,z,0,Math.PI/2);add(WG,winM,HW-.1,10,z,0,-Math.PI/2)});
add(new THREE.PlaneGeometry(HW*2,HL*2),L(0x3a3d40),0,HT+.02,0,Math.PI/2);
[-16,-8,0,8,16].forEach(z=>{add(bm,steel,0,HT-.5,z);add(bm,steel,0,HT-2.3,z);for(let x=-20;x<=20;x+=4){add(pm,steel,x,HT-1.4,z);add(dm,steel,x+2,HT-1.4,z).rotation.z=(x/4)%2?.75:-.75}});
[-12,0,12].forEach(x=>[-12,0,12].forEach(z=>{add(lampG,lampM,x,HT-2.9,z);add(new THREE.PlaneGeometry(11,11),dec(new THREE.MeshBasicMaterial({map:glow,transparent:true,opacity:.28,depthWrite:false,blending:THREE.AdditiveBlending}),4),x,.06,z,-Math.PI/2)}));
const NT=t=>{t.magFilter=THREE.NearestFilter;return t};
const GL={M:['10001','11011','10101','10001','10001']};
const glyph=ch=>GL[ch]||DG[ch];
const pxW=(s,u)=>[...s].reduce((a,ch)=>a+(glyph(ch)[0].length+1)*u,0)-u;
const pxT=(g,s,x,y,u,col)=>{g.fillStyle=col;let cx=x;for(const ch of s){const gl=glyph(ch);if(!gl)continue;gl.forEach((r,j)=>[...r].forEach((b,i)=>{if(b==='1')g.fillRect(cx+i*u,y+j*u,u,u)}));cx+=(gl[0].length+1)*u}};
const rnd=(a,b)=>a+Math.random()*(b-a);
const woodFloorT=NT(mkTex(64,64,(g,w,h)=>{const cs=['#b9783a','#c4843f','#ad6f33','#bd7c3b'];for(let j=0;j<4;j++)for(let i=-1;i<3;i++){const x=i*32+(j%2)*16,y=j*16;g.fillStyle=cs[(i+1+j*3)%4];g.fillRect(x,y,32,16);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,y,32,2);g.fillRect(x,y,2,16);for(let k=0;k<5;k++){g.fillStyle='rgba(0,0,0,.10)';g.fillRect(x+4+((k*7+j*3)%24),y+3+(k*3)%11,6,2)}}},44/4,27/4));
const concT=NT(mkTex(64,64,(g,w,h)=>{g.fillStyle='#8d8f8c';g.fillRect(0,0,w,h);for(let k=0;k<220;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';g.fillRect((Math.random()*62)|0,(Math.random()*62)|0,3,3)}g.fillStyle='#6c6f6c';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(3,3,w-3,1);g.fillRect(3,3,1,h-3)},44/4,13/4));
add(new THREE.PlaneGeometry(HW*2,HL+7),dec(L(0xffffff,{map:woodFloorT}),3),0,.015,(HL-7)/2,-Math.PI/2).receiveShadow=true;
add(new THREE.PlaneGeometry(HW*2,HL-7),dec(L(0xffffff,{map:concT}),3),0,.015,(-7-HL)/2,-Math.PI/2).receiveShadow=true;
const woodWallT=w=>NT(mkTex(64,64,(g,ww,h)=>{for(let x=0;x<ww;x+=8){g.fillStyle=(x/8)%2?'#b26b2c':'#c27a34';g.fillRect(x,0,8,h);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,0,1,h);g.fillStyle='rgba(255,220,160,.12)';g.fillRect(x+3,0,1,h)}for(let k=0;k<30;k++){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(((Math.random()*8)|0)*8+2,(Math.random()*60)|0,3,4)}},w/4,5.2/4));
const bandM=L(0x3b3f43),trimM=L(0x6a6d70);
[[0,-HL,0,HW*2],[0,HL,Math.PI,HW*2],[-HW,0,Math.PI/2,HL*2],[HW,0,-Math.PI/2,HL*2]].forEach(([x,z,ry,w])=>{const sx=Math.sin(ry),cz=Math.cos(ry);
add(new THREE.PlaneGeometry(w,5.2),L(0xffffff,{map:woodWallT(w),side:THREE.DoubleSide}),x+sx*.1,2.6,z+cz*.1,0,ry);
add(new THREE.PlaneGeometry(w,1.2),bandM,x+sx*.09,5.8,z+cz*.09,0,ry);
add(new THREE.BoxGeometry(Math.abs(sx)>.5?.3:w,.28,Math.abs(sx)>.5?w:.3),trimM,x+sx*.2,5.34,z+cz*.2)});
[[-HW+.2,-1,Math.PI/2],[HW-.2,-1,-Math.PI/2]].forEach(([x,z,ry])=>{const sx=Math.sin(ry);
add(new THREE.BoxGeometry(.18,4.1,2.5),L(0x4a4e52),x,2.05,z);add(new THREE.BoxGeometry(.2,3.8,2.1),L(0x868c91),x+sx*.04,1.9,z);
add(new THREE.BoxGeometry(.22,.9,.5),L(0xbfe4ef),x+sx*.06,2.9,z-.55);add(new THREE.BoxGeometry(.14,.4,1.1),new THREE.MeshBasicMaterial({color:0x2ecc71}),x+sx*.05,4.5,z)});
const stepMats=[L(0x9b9d9a),L(0x8f918e),L(0xa3a5a2),L(0x969896)];
for(let k=0;k<4;k++){const h=(k+1)*.45,zc=-HL+4.2-k*1.2;
add(new THREE.BoxGeometry(30,h,1.2),stepMats[k],0,h/2,zc).receiveShadow=true;
TRCOL.push({x0:-15,x1:15,z0:zc-.6,z1:zc+.6,t:()=>h})}
function signBoard(m,col,x,z){const c=cvs(64,64,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle=col;g.fillRect(3,3,w-6,h-6);g.fillStyle='#fff';g.fillRect(6,6,w-12,2);g.fillRect(6,h-8,w-12,2);g.fillRect(6,6,2,h-12);g.fillRect(w-8,6,2,h-12);
const u=3,tw=pxW(m,u);pxT(g,m,Math.round((w-tw)/2),Math.round((h-5*u)/2),u,'#fff')});
const t=NT(new THREE.CanvasTexture(c));add(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:t}),x+(x<0?.04:-.04),3.2,z,0,x<0?Math.PI/2:-Math.PI/2)}
function targetBoard(n,x){const c=cvs(64,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2f6fd0';g.fillRect(4,4,w-8,h-8);g.fillStyle='#1f4f9f';g.fillRect(4,4,w-8,3);g.fillRect(4,h-7,w-8,3);pxT(g,n,20,12,8,'#fff')});
const t=NT(new THREE.CanvasTexture(c));add(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:t}),x,4.7,-HL+.2)}
const milT=NT(mkTex(64,64,(g,w,h)=>{g.fillStyle='#5b6b3a';g.fillRect(0,0,w,h);for(let k=0;k<60;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.1)';g.fillRect((Math.random()*60)|0,(Math.random()*60)|0,4,3)}g.fillStyle='#3c4826';g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4);g.fillRect(0,0,4,h);g.fillRect(w-4,0,4,h);g.fillRect(14,0,5,h);g.fillRect(w-19,0,5,h);g.fillStyle='#d8d27a';g.fillRect(24,26,16,3);g.fillRect(24,32,10,3)}));
const milM=L(0xffffff,{map:milT});
const mc=(x,z,w,h,d,y)=>{add(new THREE.BoxGeometry(w,h,d),milM,x,y+h/2,z).castShadow=true;TRCOL.push({x0:x-w/2-.05,x1:x+w/2+.05,z0:z-d/2-.05,z1:z+d/2+.05,t:()=>y+h})};
const tireTop=NT(mkTex(32,32,(g,w,h)=>{g.fillStyle='#1c1c1e';g.fillRect(0,0,w,h);g.fillStyle='#2c2c30';g.fillRect(3,3,w-6,h-6);g.fillStyle='#111';g.fillRect(9,9,w-18,h-18);g.fillStyle='#26262a';g.fillRect(12,12,w-24,h-24)}));
const tireM=[L(0x1b1b1d),L(0x1b1b1d),L(0xffffff,{map:tireTop}),L(0x1b1b1d),L(0x1b1b1d),L(0x1b1b1d)];
const tireStack=(x,z)=>{for(let k=0;k<4;k++){const m=add(new THREE.BoxGeometry(1.1,.3,1.1),tireM,x,.15+k*.3,z);m.rotation.y=k*.17;m.castShadow=true}TRCOL.push({x0:x-.6,x1:x+.6,z0:z-.6,z1:z+.6,t:()=>1.2})};
function label(t,col,w,h,vt){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='bold 64px "Arial Black",Arial,sans-serif';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#000';const tex=new THREE.CanvasTexture(c);
if(vt){const B=88,G=12;let fs=64;g.font='bold '+fs+'px "Arial Black",Arial,sans-serif';let tw=g.measureText(t).width;while(B+G+tw>500&&fs>24){fs-=4;g.font='bold '+fs+'px "Arial Black",Arial,sans-serif';tw=g.measureText(t).width}
const x0=256-(B+G+tw)/2;g.textAlign='left';g.strokeText(t,x0+B+G,64);g.fillStyle=col;g.fillText(t,x0+B+G,64);
try{const im=new Image();im.onload=()=>{try{g.drawImage(im,x0,64-B/2,B,B);tex.needsUpdate=true}catch(e){}};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.__vbSvg(vt,B).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}catch(e){}}
else{g.textAlign='center';g.strokeText(t,256,64);g.fillStyle=col;g.fillText(t,256,64)}
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,fog:false}));s.scale.set(w,h,1);return s}
const PADS=[{x:15,z:5,c:0x3aa8ff,t:'GRANADA'},{x:-15,z:5,c:0xff8a1f,t:'MAPA RUBY FIRE'},{x:15,z:13,c:0x9d6bff,t:'BATTLE IN STYLE'}];
PADS.forEach(p=>{add(new THREE.CircleGeometry(1.4,24),new THREE.MeshBasicMaterial({color:p.c,transparent:true,opacity:.6}),p.x,.05,p.z,-Math.PI/2);
add(new THREE.CylinderGeometry(1.3,1.3,4.5,20,1,true),new THREE.MeshBasicMaterial({color:p.c,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}),p.x,2.25,p.z);
const l=label(p.t,'#fff',4.4,1.1);l.position.set(p.x,5,p.z);tr.add(l);p.cd=0});
/* treino: mesa com caixa de armas */
const ARM={x:4,z:-4.3};
(function(){
const M=c=>new THREE.MeshLambertMaterial({color:c}),wood=M(0x8a5a2b),dark=M(0x4a2e16),green=M(0x4f6134),band=M(0x2a2d22),gun=M(0x1d1e22),gold=M(0xffc107);
const bx=(w,h,d,m,x,y,z,rz)=>{const o=add(new THREE.BoxGeometry(w,h,d),m,ARM.x+x,y,ARM.z+z);if(rz)o.rotation.z=rz;o.castShadow=true;return o};
bx(2.4,.14,1.2,wood,0,.93,0);
[[-1.08,-.48],[1.08,-.48],[-1.08,.48],[1.08,.48]].forEach(p=>bx(.14,.86,.14,dark,p[0],.43,p[1]));
bx(2.16,.1,.08,dark,0,.3,-.48);bx(2.16,.1,.08,dark,0,.3,.48);
/* caixa aberta */
bx(1.4,.08,.74,band,0,1.04,0);
bx(1.4,.42,.07,green,0,1.25,.335);bx(1.4,.42,.07,green,0,1.25,-.335);
bx(.07,.42,.6,green,-.665,1.25,0);bx(.07,.42,.6,green,.665,1.25,0);
[-.45,.45].forEach(x=>bx(.1,.44,.76,band,x,1.25,0));
bx(.2,.1,.02,gold,0,1.3,.38);
/* armas aparecendo */
bx(.11,.75,.09,gun,-.28,1.46,-.08,.45);bx(.22,.1,.09,gun,-.38,1.62,-.08,.45);
bx(.11,.8,.09,gun,.12,1.48,.06,-.3);bx(.08,.3,.08,wood,.24,1.3,.06,-.3);
bx(.3,.1,.09,gun,.42,1.5,-.1,.15);bx(.1,.22,.09,gun,.34,1.38,-.1,.15);
const l=label('CAIXA DE ARMAS','#ffc107',2.6,.65);l.position.set(ARM.x,2.35,ARM.z);tr.add(l);
TRCOL.push({x0:ARM.x-1.25,x1:ARM.x+1.25,z0:ARM.z-.65,z1:ARM.z+.65,t:()=>1.45});
const st=document.createElement('style');st.textContent=`
#armB,#armP{position:fixed;left:50%;transform:translateX(-50%);z-index:9000;font-family:MFPix,Silkscreen,"Arial Black",sans-serif;color:#fff;display:none;touch-action:manipulation;user-select:none}
#armB{top:22%;background:#ffc107;color:#000;border:0;border-bottom:4px solid #a86f00;padding:10px 18px;font-size:14px;font-family:inherit}
#armP{top:8%;background:rgba(16,14,24,.95);border:2px solid #ffc107;padding:10px;width:min(440px,86vw);box-sizing:border-box}
#armP h3{margin:0 0 8px;font-size:14px;text-align:center}
#armP .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#armP button{background:#2b2836;color:#fff;border:1px solid #6b6878;padding:6px;font:inherit;font-size:13px;display:flex;align-items:center;justify-content:center;gap:8px}
#armP img{width:64px;height:28px;object-fit:contain}
#armP .x{width:100%;margin-top:8px;justify-content:center}`;document.head.appendChild(st);
const b=document.createElement('button');b.id='armB';b.type='button';b.textContent='PEGAR ARMA';
const p=document.createElement('div');p.id='armP';
document.body.appendChild(b);document.body.appendChild(p);
[b,p].forEach(e=>['pointerdown','touchstart','mousedown','contextmenu'].forEach(n=>e.addEventListener(n,v=>v.stopPropagation())));
let open=false,near=false;
const paint=()=>{b.style.display=near&&!open?'block':'none';p.style.display=near&&open?'block':'none'};
const show=()=>{open=true;p.innerHTML='<h3>ESCOLHA UMA ARMA</h3><div class="g">'+Object.keys(GUNS).map(id=>'<button type="button" data-g="'+id+'">'+(WICON[id]||'')+'<span>'+GUNS[id].name.toUpperCase()+'</span></button>').join('')+'</div><button type="button" class="x">FECHAR</button>';paint()};
b.addEventListener('click',show);
p.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const id=t.getAttribute('data-g');if(id){try{__wpn.pick(id);say('VOCÊ PEGOU A '+GUNS[id].name.toUpperCase())}catch(x){console.warn('caixa de armas',x)}}open=false;paint()});
addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&near){if(open){open=false;paint()}else show()}});
setInterval(()=>{near=window.__gst==='game'&&TR.on&&!TR.isl&&!TR.cs&&Math.hypot(player.position.x-ARM.x,player.position.z-ARM.z)<2.8;if(!near)open=false;paint()},150);
})();
const big=add(new THREE.PlaneGeometry(9,2.25),new THREE.MeshBasicMaterial({map:label('BATTLE IN STYLE','#eee',1,1).material.map,transparent:true,depthWrite:false}),HW-.25,6.5,13,0,-Math.PI/2);big.rotation.z=.12;
const wd=L(0x7a5a34),wt=L(0x3a2a1a);
const counter=(x0,x1)=>{const w=x1-x0,cx=(x0+x1)/2;add(new THREE.BoxGeometry(w,1.1,.9),L(0xffffff,{map:woodWallT(w/1.6*4*1.0)}),cx,.55,-7).castShadow=true;add(new THREE.BoxGeometry(w,.16,1.1),L(0x2b2e32),cx,1.18,-7);add(new THREE.BoxGeometry(w,.08,1.12),L(0x6a6d70),cx,1.28,-7);TRCOL.push({x0,x1,z0:-7.5,z1:-6.5,t:()=>1.26})};
counter(-HW,-2.5);counter(2.5,HW);
[-9,-3,3,9].forEach((x,i)=>targetBoard(String(4-i),x));
[[-8.5,'10M'],[-12,'20M'],[-14.5,'30M'],[-16.6,'40M'],[-18.6,'50M']].forEach(([z,m],i)=>{[[-HW+.25,'#d32f2f'],[HW-.25,'#1e66d0']].forEach(([x,c])=>signBoard(m,c,x,z));
if(i<3)add(new THREE.PlaneGeometry(HW*2,.18),new THREE.MeshBasicMaterial({color:0xe8e8e8}),0,.03,z,-Math.PI/2)});
mc(-14,-10,3.4,1.1,1.5,0);mc(-14.3,-10,2.6,.9,1.3,1.1);mc(15.5,-10,3.4,1.1,1.5,0);mc(16.5,-10,1.5,1.5,1.5,1.1);mc(-17.5,-13.5,1.8,1.8,1.8,0);mc(17.5,-13.5,1.8,1.8,1.8,0);mc(-6,-14.2,3.2,1,1.4,0);
tireStack(-11,-9.2);tireStack(-9.8,-9.9);tireStack(11,-13);tireStack(12.3,-13.7);tireStack(7,-14.6);
function mkD(x,shirt,test,zz){const DZ=zz===undefined?-12:zz;const g=new THREE.Group(),mats=[];const bx=(w,h,d,c,px,py,pz)=>{const m=new THREE.MeshLambertMaterial({color:c});mats.push(m);const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(px,py,pz);b.castShadow=true;g.add(b);return b};
bx(.25,.75,.25,0x1c1d20,-.13,.375,0);bx(.25,.75,.25,0x1c1d20,.13,.375,0);bx(.27,.14,.36,0x2a1d14,-.13,.07,.05);bx(.27,.14,.36,0x2a1d14,.13,.07,.05);
bx(.5,.75,.25,0x24272b,0,1.125,0);bx(.54,.62,.3,0x0f0f10,0,1.17,0);bx(.52,.1,.3,0x6b5a3a,0,.78,0);bx(.13,.13,.02,0xf2b705,-.14,1.3,.16);
bx(.25,.7,.25,shirt,-.38,1.15,0);bx(.25,.7,.25,shirt,.38,1.15,0);bx(.25,.14,.25,0xd9a77e,-.38,.76,0);bx(.25,.14,.25,0xd9a77e,.38,.76,0);
const rf=bx(.12,.16,.95,0x2b2b2e,.1,1.0,.3);rf.rotation.y=-.2;bx(.1,.22,.12,0x4a3320,.02,.9,.34);
bx(.5,.5,.5,0xd9a77e,0,1.75,0);bx(.52,.14,.52,0x4a3220,0,2.04,0);bx(.52,.3,.1,0x4a3220,0,1.95,-.22);bx(.08,.08,.02,0x222222,-.12,1.78,.26);bx(.08,.08,.02,0x222222,.12,1.78,.26);
g.position.set(x,0,DZ);tr.add(g);
const bar=new THREE.Group(),bg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.14),new THREE.MeshBasicMaterial({color:0x000000,fog:false})),fgG=new THREE.PlaneGeometry(1,.1);fgG.translate(.5,0,0);const fg=new THREE.Mesh(fgG,new THREE.MeshBasicMaterial({color:0x35e05a,fog:false}));fg.position.set(-.5,0,.01);bar.add(bg,fg);bar.position.set(0,2.45,0);g.add(bar);
if(test){bar.visible=false;const l=label('TESTE DE DANO','#ffe600',2.6,.65);l.position.set(0,2.6,0);g.add(l)}
return{g,x,z:DZ,test,hp:200,max:200,dead:false,t:0,fl:0,mats,bar,fg}}
const DUM=[];
DUM.push(mkD(0,0xc0392b,true));
let PLS=1;function measure(){try{player.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(P.cabeca||player),h=b.max.y-player.position.y;if(h>.8&&h<4)PLS=Math.max(.6,Math.min(1.6,h/2.11))}catch(e){}}
function reset(){measure();DUM.forEach(d=>{d.s=PLS;d.g.scale.setScalar(PLS);d.hp=d.max;d.dead=false;d.g.rotation.x=0;d.g.position.y=0;d.fg.scale.x=1;d.bar.visible=!d.test})}
const nums=[];
function dmgNum(n,pt,head,col){const u=6,s=String(n),cw=s.length*4*u+u*2,ch=5*u+u*2;
const c=cvs(cw,ch,g=>{const pass=(col,ox,oy)=>{g.fillStyle=col;let x=0;for(const k of s){DG[k].forEach((r,j)=>[...r].forEach((b,i)=>{if(b==='1')g.fillRect((x+i)*u+u+ox,j*u+u+oy,u,u)}));x+=4}};
[[-3,-3],[3,-3],[-3,3],[3,3],[0,-3],[0,3],[-3,0],[3,0]].forEach(o=>pass('#000',o[0],o[1]));pass(head?'#ff2a2a':(col||'#ffe600'),0,0)});
const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;
const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,fog:false}));const h=head?.85:.6;sp.scale.set(h*cw/ch,h,1);sp.renderOrder=10;
sp.position.copy(pt).add(new THREE.Vector3((Math.random()-.5)*.8,.3+Math.random()*.4,0));scene.add(sp);nums.push({sp,t:0})}
const CHEST_Y=.82,HEAD_Y=1.76,CONE=.31,RAY=new THREE.Ray(),BBX=new THREE.Box3(),HP=new THREE.Vector3(),TV=new THREE.Vector3(),CD=new THREE.Vector3();
const hitBox=(D,head,pad)=>{const s=D.s||1,y0=D.y0||0;
if(head){BBX.min.set(D.x-.34*s-pad,y0+1.46*s-pad,D.z-.34*s-pad);BBX.max.set(D.x+.34*s+pad,y0+2.14*s+pad,D.z+.34*s+pad)}
else{BBX.min.set(D.x-.62*s-pad,y0-pad,D.z-.34*s-pad);BBX.max.set(D.x+.62*s+pad,y0+1.5*s+pad,D.z+.34*s+pad)}
return RAY.intersectBox(BBX,HP)};
const hm=document.createElement('div');hm.style.cssText='display:none;position:fixed;z-index:3;left:50%;top:50%;width:46px;height:46px;transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 0 2px #000)';
hm.innerHTML='<svg viewBox="0 0 11 11" width="46" height="46" shape-rendering="crispEdges"><path d="M0 0h2v2H0zM9 0h2v2H9zM2 2h2v2H2zM7 2h2v2H7zM2 7h2v2H2zM7 7h2v2H7zM0 9h2v2H0zM9 9h2v2H9z"/></svg>';document.body.appendChild(hm);
let hmT=0;
const hit=()=>{};
const hmTick=dt=>{if(hmT<=0)return;hmT-=dt;if(hmT<=0){hm.style.display='none';return}const k=hmT/.22;hm.style.opacity=k.toFixed(2);hm.style.transform='translate(-50%,-50%) scale('+(1+.35*k).toFixed(2)+')'};
const xhE=document.getElementById('xh'),xhG=xhE.querySelector('g');let xhOn=false;
const setXh=()=>{};
const LP1=new THREE.Vector3(),LP2=new THREE.Vector3();
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
let hLock=null,hCd=0,aY=null,aP=null,ups=0,uys=0;
function assist(dt){
let ur=0,vr=0;if(aY!==null){ur=wrapA(yaw-aY)/dt;vr=(pitch-aP)/dt}
const k=Math.min(1,dt*14);uys+=(ur-uys)*k;ups+=(vr-ups)*k;hCd=Math.max(0,hCd-dt);
if(!firing){hLock=null;aY=yaw;aP=pitch;setXh(false);return}
cam.getWorldDirection(CD);RAY.set(cam.position,CD);
const hc=Math.atan2(CD.x,CD.z),pc=Math.asin(Math.max(-1,Math.min(1,-CD.y)));let best=null;
TG().forEach(D=>{if(D.dead)return;
{const sc=D.s||1,y0=D.y0||0;LP1.set(D.x,CHEST_Y*sc+y0,D.z);LP2.set(D.x,HEAD_Y*sc+y0,D.z);if(!los(cam.position,LP1)&&!los(cam.position,LP2))return}
TV.set(D.x,CHEST_Y*(D.s||1)+(D.y0||0),D.z).sub(cam.position);const h=Math.hypot(TV.x,TV.z),ey=wrapA(Math.atan2(TV.x,TV.z)-hc),ep=Math.atan2(-TV.y,h)-pc,e=Math.hypot(ey,ep);
if(e<CONE&&(!best||e<best.e)){TV.set(D.x,HEAD_Y*(D.s||1)+(D.y0||0),D.z).sub(cam.position);best={D,e,ey,ep,eph:Math.atan2(-TV.y,h)-pc}}});
if(!best)hLock=null;
else{
if(hLock&&(hLock!==best.D||hLock.dead))hLock=null;
if(hLock){const he=Math.hypot(best.ey,best.eph);
if(ups>.5||ups<-1.6||Math.abs(uys)>1.5||he>.16){hLock=null;hCd=.35}}
let ty=best.ey,tp=best.ep,K,fx=1/(1+Math.abs(uys)*2.5),fy=1;
if(hLock){
if(aY!==null){pitch=aP+(pitch-aP)*.15;yaw=aY+wrapA(yaw-aY)*.3}
TV.set(best.D.x,HEAD_Y*(best.D.s||1)+(best.D.y0||0),best.D.z).sub(cam.position);
ty=best.ey;tp=best.eph;K=11;fx=1}
else{const w=Math.max(0,Math.min(1,(CONE-best.e)/(CONE*.7)));K=16*w;fy=1.25}
yaw+=ty*(1-Math.exp(-dt*K*fx));pitch+=tp*(1-Math.exp(-dt*K*fy));
pitch=Math.max(PMIN,Math.min(PMAX,pitch))}
setXh(!!hLock);aY=yaw;aP=pitch}
const _fs=fireShot;
fireShot=function(){if(AR.on&&(BAR.on||window.__spec||window.__rdEnd))return;const a=AMMO;_fs();if(!(TR.on||AR.on)||AMMO>=a)return;window.GA&&GA.ev('shot',AR.on);
const o=cam.position.clone(),d=new THREE.Vector3();cam.getWorldDirection(d);RAY.set(o,d);let best=null;const EP=o.clone().addScaledVector(d,40);
TG().forEach(D=>{if(D.dead)return;const dd=Math.hypot(o.x-D.x,o.z-D.z),pd=.03+Math.min(.3,dd*.008);
let head=true,p=hitBox(D,true,pd);if(!p||!los(o,p)){head=false;p=hitBox(D,false,pd)}
if(!p||!los(o,p))return;const t=o.distanceTo(p);if(!best||t<best.t)best={D,head,t,p:p.clone()}});
let wh=null;for(const w of WALLS){const t=rayWall(o,d,w);if(t>=0&&(!wh||t<wh.t))wh={w,t}}
{const ct=colHit(o,d,40);if(ct!==null&&(!wh||ct<wh.t)&&(!best||ct<best.t)){const pt=o.clone().addScaledVector(d,ct),bl0=bullets[bullets.length-1];
if(bl0){const dir=pt.clone().sub(bl0.m.position),L=dir.length();if(L>.01){dir.normalize();bl0.v.copy(dir).multiplyScalar(70);bl0.m.lookAt(bl0.m.position.clone().add(dir));bl0.life=L/70}}
netShot(pt);try{lv4Hit(pt)}catch(e){}holeAt(o.clone().addScaledVector(d,ct-.05));return}}
if(wh&&(!best||wh.t<best.t)){const pt=o.clone().addScaledVector(d,wh.t),bl0=bullets[bullets.length-1];
if(bl0){const dir=pt.clone().sub(bl0.m.position),L=dir.length();if(L>.01){dir.normalize();bl0.v.copy(dir).multiplyScalar(70);bl0.m.lookAt(bl0.m.position.clone().add(dir));bl0.life=L/70}}
netShot(pt);try{lv4Hit(pt)}catch(e){}damageWall(wh.w,WALLDMG[EQ]||15,pt);return}
if(!best){const et=TR.on?40:envT(o,d,40);if(et<40){const pt=o.clone().addScaledVector(d,et),bl0=bullets[bullets.length-1];if(bl0){const dir=pt.clone().sub(bl0.m.position),L=dir.length();if(L>.01){dir.normalize();bl0.v.copy(dir).multiplyScalar(70);bl0.m.lookAt(bl0.m.position.clone().add(dir));bl0.life=L/70}}netShot(pt);try{lv4Hit(pt)}catch(e){}holeAt(pt)}else netShot(EP);return}
netShot(best.p);
const bl=bullets[bullets.length-1];if(bl){const dir=best.p.clone().sub(bl.m.position),L=dir.length();dir.normalize();bl.v.copy(dir).multiplyScalar(70);bl.m.lookAt(bl.m.position.clone().add(dir));bl.life=L/70}
const D=best.D,G=GUNS[EQ]||GUNS.ump,dmg=Math.round((best.head?(wskKill()||G.head):(wskDmg()||G.body))*(isSG(EQ)?Math.max(.2,Math.min(1,1-(best.t-9)/18)):1));dmgNum(dmg,best.p,best.head);hit(best.head);try{lv4Hit(best.p)}catch(e){}try{if(!D.dead&&D.hp>0&&D.hp-dmg<=0&&performance.now()-(D.__kf||-9e9)>1500){D.__kf=performance.now();kfShow(PERFIL.nome,best.head,(D.nm||D.name||D.n||(D.g&&D.g.userData&&D.g.userData.nick)||(D.lab&&D.lab.userData&&D.lab.userData.nm)||'JOGADOR'),true,false)}}catch(e){}try{if(!D.dead&&D.hp>0&&D.hp-dmg<=0)lv5Kill(new THREE.Vector3(D.x,D.y0||0,D.z))}catch(e){}D.fl=.12;window.GA&&GA.ev('hit',dmg,best.head,!!D.arena,!D.test&&!D.dead&&D.hp-dmg<=0);
if(!D.test){if(D.remote&&D.arena&&D.hp>0&&D.hp-dmg<=0)window.__killTs=window.__srvNow();if(D.arena&&!D.dead&&window.MST){if(D.remote&&D.hp<=0){}else{MST.d+=(D.remote?Math.min(dmg,D.hp):dmg);D.__pT=performance.now();if(D.hp-dmg<=0){D.__kc=1;MST.k++;if(D.__aT&&performance.now()-D.__aT<3500){MST.ak++;MST.akb=(MST.akb||0)+1;try{ST.al.k++}catch(e){}}}}}D.hp=Math.max(0,D.hp-dmg);D.fg.scale.x=D.hp/D.max;if(D.hp<=0&&!D.remote){if(!D.dead&&D.st)D.st.d++;D.dead=true;D.t=0;D.bar.visible=false;if(D.arena)checkEnd()}}};
function punchOk(){try{return(TR.on||AR.on)&&EQ==='fist'&&window.__gst==='game'&&!window.__spec&&!window.__drone&&!window.__rdEnd&&!window.__glooHand&&!window.__WATCH&&!BAR.on&&!(AR.on&&(AR.end||PHP<=0))}catch(e){return false}}
function punchSnd(){const c=RL.ctx;if(!c||c.state!=='running')return;const n=(c.sampleRate*.09)|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const g=c.createGain();g.gain.value=.5;s.connect(f);f.connect(g);g.connect(c.destination);s.start()}
function doPunch(){
const kn=KNF.on();punchT=kn?KNF.dur:PUNCH.dur;punchSide^=1;try{punchSnd()}catch(e){}
if(kn){setTimeout(()=>{try{if(punchOk())doPunchHit()}catch(e){console.warn('faca',e)}},130);return}
doPunchHit()}
function doPunchHit(){
const d=new THREE.Vector3();cam.getWorldDirection(d);d.y=0;if(d.lengthSq()<1e-6)return;d.normalize();
const px=player.position.x,py=player.position.y,pz=player.position.z;let best=null;
TG().forEach(D=>{if(D.dead)return;const dx=D.x-px,dz=D.z-pz,dist=Math.hypot(dx,dz);if(dist<.001||dist>PUNCH.reach)return;
if((dx*d.x+dz*d.z)/dist<PUNCH.cos)return;if(Math.abs((D.y0||0)-py)>1.4)return;
const sc=D.s||1,tp=new THREE.Vector3(D.x,CHEST_Y*sc+(D.y0||0),D.z);
if(!los(new THREE.Vector3(px,py+CHEST_Y,pz),tp))return;
if(!best||dist<best.t)best={D,t:dist,p:tp}});
let wh=null;const o=new THREE.Vector3(px,py+1,pz);
for(const w of WALLS){const t=rayWall(o,d,w);if(t>=0&&t<=PUNCH.reach&&(!wh||t<wh.t))wh={w,t}}
if(wh&&(!best||wh.t<best.t)){damageWall(wh.w,WALLDMG.fist||8,o.clone().addScaledVector(d,wh.t));hit(false);return}
if(!best)return;
const D=best.D,dmg=PUNCH.dmg;dmgNum(dmg,best.p,false);hit(false);try{if(!D.dead&&D.hp>0&&D.hp-dmg<=0&&performance.now()-(D.__kf||-9e9)>1500){D.__kf=performance.now();kfShow(PERFIL.nome,false,(D.nm||D.name||D.n||'JOGADOR'),true,false)}}catch(e){}D.fl=.12;window.GA&&GA.ev('hit',dmg,false,!!D.arena,!D.test&&!D.dead&&D.hp-dmg<=0);
if(!D.test){if(D.remote&&D.arena&&D.hp>0&&D.hp-dmg<=0)window.__killTs=window.__srvNow();if(D.arena&&!D.dead&&window.MST){if(D.remote&&D.hp<=0){}else{MST.d+=(D.remote?Math.min(dmg,D.hp):dmg);D.__pT=performance.now();if(D.hp-dmg<=0){D.__kc=1;MST.k++;if(D.__aT&&performance.now()-D.__aT<3500){MST.ak++;MST.akb=(MST.akb||0)+1;try{ST.al.k++}catch(e){}}}}}D.hp=Math.max(0,D.hp-dmg);D.fg.scale.x=D.hp/D.max;if(D.hp<=0&&!D.remote){if(!D.dead&&D.st)D.st.d++;D.dead=true;D.t=0;D.bar.visible=false;if(D.arena)checkEnd()}}}
(function punchTick(){requestAnimationFrame(punchTick);const n=performance.now(),dt=Math.min(.05,Math.max(0,(n-(punchTick.l||n))/1000));punchTick.l=n;
if(punchT>0)punchT=Math.max(0,punchT-dt);{const on=KNF.on();if(on&&!KNF.was){KNF.kd=1.05;punchT=0}KNF.was=on;if(KNF.kd>0)KNF.kd=Math.max(0,KNF.kd-dt*1.6)}
if(!(fireHeld||K.Space)||n<punchNext||!punchOk()||(KNF.kd>.4&&KNF.on()))return;
punchNext=n+PUNCH.cd*1000;try{doPunch()}catch(e){console.warn('soco',e)}})();
const tx=document.createElement('button');tx.setAttribute('aria-label','Sair do treino');
tx.style.cssText='display:none;position:fixed;z-index:4;left:calc(14px + env(safe-area-inset-left,0px));top:calc(14px + env(safe-area-inset-top,0px));width:58px;height:58px;border-radius:50%;border:3px solid rgba(255,255,255,.55);background:rgba(20,20,24,.6);padding:0;align-items:center;justify-content:center';
tx.id='trx';tx.innerHTML='';
tx.addEventListener('pointerdown',e=>e.stopPropagation());tx.addEventListener('click',()=>setState('lobby'));document.body.appendChild(tx);
const T=document.getElementById('toast');let tm;const say=m=>{T.textContent=m;T.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>{T.classList.remove('on');T.textContent='EM BREVE'},1400)};
(function(){try{
const T=THREE,M=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{})),B=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const box=(w,h,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||isl).add(o);return o};
const col=(x,z,hx,hz,h)=>{const k=ISLS;ISLCOL.push({x0:(x-hx)*k,x1:(x+hx)*k,z0:(z-hz)*k,z1:(z+hz)*k,t:()=>h*k})};
const cvT=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.encoding=T.sRGBEncoding;if(rx)t.repeat.set(rx,ry||rx);return t};
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const flat=(w,h,r,m,y)=>{const o=new T.Mesh(new T.ShapeGeometry(rr(w,h,r),12),m);o.rotation.x=-Math.PI/2;o.position.y=y;isl.add(o);return o};
const R_=(a,b)=>a+Math.random()*(b-a);
const grain=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,'+R_(0,a)+')':'rgba(255,255,255,'+R_(0,a)+')';g.fillRect(R_(0,w)|0,R_(0,h)|0,1+(R_(0,2)|0),1+(R_(0,2)|0))}};
const wrapD=(w,h,x,y,f)=>{for(const dx of[-w,0,w])for(const dy of[-h,0,h])f(x+dx,y+dy)};
const woodT=cvT(128,128,(g,w,h)=>{g.fillStyle='#e9e2da';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const y=R_(0,h),p=R_(0,6);g.strokeStyle='rgba(70,40,15,'+R_(.12,.45)+')';g.lineWidth=R_(.6,2.2);g.beginPath();for(let x=0;x<=w;x+=8){const yy=y+Math.sin(x/w*6.283*2+p)*2.5;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
for(let i=0;i<5;i++){const x=R_(12,116),y=R_(12,116);for(let r=7;r>1;r-=2){g.strokeStyle='rgba(60,30,10,.5)';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,r*1.6,r*.7,0,0,6.283);g.stroke()}}
g.fillStyle='rgba(40,22,8,.7)';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(3,3,w-3,2);g.fillStyle='#4a4038';[[10,14],[10,114],[118,14],[118,114]].forEach(([x,y])=>g.fillRect(x-2,y-2,5,5));grain(g,w,h,500,.14)});
const rockT=cvT(128,128,(g,w,h)=>{g.fillStyle='#d4d4d4';g.fillRect(0,0,w,h);for(let i=0;i<45;i++){const x=R_(0,w),y=R_(0,h),r=R_(8,26),c=Math.random()<.5?'rgba(40,40,50,.22)':'rgba(255,255,255,.28)';wrapD(w,h,x,y,(a,b)=>{g.fillStyle=c;g.beginPath();for(let k=0;k<6;k++){const an=k*1.047,rr_=r*(.6+((k*37+i*13)%10)/18);g.lineTo(a+Math.cos(an)*rr_,b+Math.sin(an)*rr_)}g.fill()})}
g.strokeStyle='rgba(25,25,30,.6)';g.lineWidth=1.6;for(let i=0;i<9;i++){let x=R_(10,118),y=R_(10,118);g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=R_(-16,16);y+=R_(-8,18);g.lineTo(x,y)}g.stroke()}grain(g,w,h,1400,.3)});
const trunkT=cvT(64,64,(g,w,h)=>{g.fillStyle='#d9ccbd';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){for(let x=-8;x<w;x+=16){g.fillStyle='rgba(60,35,15,.55)';g.beginPath();g.moveTo(x,y);g.lineTo(x+8,y+9);g.lineTo(x+16,y);g.lineTo(x+16,y+4);g.lineTo(x+8,y+14);g.lineTo(x,y+4);g.fill()}g.fillStyle='rgba(255,240,215,.35)';g.fillRect(0,y+14,w,2)}grain(g,w,h,350,.22)});
const leafT=cvT(128,64,(g,w,h)=>{g.fillStyle='#dcead8';g.fillRect(0,0,w,h);g.lineWidth=3;for(let x=-20;x<w;x+=9){g.strokeStyle='rgba(10,55,20,.5)';g.beginPath();g.moveTo(x,h/2);g.lineTo(x+20,0);g.moveTo(x,h/2);g.lineTo(x+20,h);g.stroke()}g.fillStyle='rgba(245,255,200,.85)';g.fillRect(0,h/2-2,w,4);grain(g,w,h,350,.18)});
const strawT=cvT(128,128,(g,w,h)=>{g.fillStyle='#c9a457';g.fillRect(0,0,w,h);for(let r=0;r<4;r++){const y=r*32;for(let i=0;i<170;i++){const x=R_(0,w);g.strokeStyle=['#f0d58c','#a47c34','#dcb766','#7d5a22'][i%4];g.lineWidth=R_(.8,2);g.beginPath();g.moveTo(x,y);g.lineTo(x+R_(-5,5),y+R_(20,34));g.stroke()}g.fillStyle='rgba(50,30,5,.45)';g.fillRect(0,y,w,4)}},4,2);
const metalT=cvT(64,64,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#ffffff');r.addColorStop(.5,'#d5d9e0');r.addColorStop(1,'#f2f4f7');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);for(const x of[10,32,54])for(const y of[10,54]){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x,y,3,0,6.283);g.fill();g.fillStyle='#fff';g.fillRect(x-1,y-2,2,2)}grain(g,w,h,180,.16)});
const slatT=cvT(64,64,(g,w,h)=>{g.fillStyle='#ececec';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle='rgba(0,0,0,.32)';g.fillRect(x,0,2,h);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x+2,0,2,h)}grain(g,w,h,260,.16)});
const clothT=cvT(64,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,0,8,h)}grain(g,w,h,300,.14)});
const winT=cvT(64,32,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#d6f2ff');r.addColorStop(1,'#7fc4ee');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='#5a3414';for(let x=0;x<=w;x+=16)g.fillRect(x-1,0,3,h);g.fillRect(0,0,w,2);g.fillRect(0,h-2,w,2);g.fillRect(0,h/2-1,w,2)});
const WIN=B(0xffffff,{map:winT});
const seaTex=(base,l1,l2,n,rx)=>cvT(128,128,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const x=R_(0,w),y=R_(0,h),l=R_(8,30),c=i%3?l1:l2,lw=R_(1,2.4);wrapD(w,h,x,y,(a,b)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(a-l/2,b);g.quadraticCurveTo(a,b-R_(3,5),a+l/2,b);g.stroke()})}},rx);
const wt=seaTex('#1b94d2','#3db8ea','#a6e4fa',110,60);
const water=new T.Mesh(new T.PlaneGeometry(800,800),M(0xffffff,{map:wt,transparent:true,opacity:.84}));water.rotation.x=-Math.PI/2;water.position.y=-.45;isl.add(water);
const sh1=seaTex('#23bcd2','#4fd6e2','#c2f6f6',90,.09),sh2=seaTex('#66dcd8','#8fece6','#e4fffb',90,.12),foamT=cvT(128,128,(g,w,h)=>{g.fillStyle='#dff1fa';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const x=R_(0,w),y=R_(0,h),r=R_(2,7);wrapD(w,h,x,y,(a,b)=>{g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.4;g.beginPath();g.arc(a,b,r,0,6.283);g.stroke()})}},.2);
flat(110,56,17,M(0xffffff,{map:sh1}),-.38);flat(104,50,14,M(0xffffff,{map:sh2}),-.30);flat(100.6,46.6,12,M(0xffffff,{map:foamT}),-.22);
const sandBase=(bg,dk,lt,rx,extra)=>cvT(256,256,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){const p=R_(0,6);for(const[c,off,lw]of[[dk,0,3],[lt,3,2]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();for(let x=0;x<=w;x+=8){const yy=y+off+Math.sin(x/w*6.283*2+p)*4+Math.sin(x/w*6.283*5+p*2)*1.5;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}}grain(g,w,h,5000,.16);if(extra){for(let i=0;i<16;i++){const x=R_(8,248),y=R_(8,248),a=R_(0,6.283),r=R_(3,6);g.fillStyle=['#fff3e4','#f2b9a4','#e9d6f2'][i%3];g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,a+2.4);g.fill()}for(let i=0;i<30;i++){g.fillStyle='#9b8b74';g.beginPath();g.ellipse(R_(4,252),R_(4,252),R_(1.5,3),R_(1,2.2),R_(0,3),0,6.283);g.fill()}}},rx);
flat(98.4,44.4,10.4,M(0xffffff,{map:sandBase('#cdb078','rgba(120,90,50,.35)','rgba(255,236,195,.45)',.2)}),-.12);
const sandT=sandBase('#f0d9a4','rgba(170,130,75,.32)','rgba(255,250,225,.7)',.16,true);
const sand=new T.Mesh(new T.ExtrudeGeometry(rr(96,42,9),{depth:.6,bevelEnabled:false,curveSegments:10}),M(0xffffff,{map:sandT}));sand.rotation.x=-Math.PI/2;sand.position.y=-.58;isl.add(sand);
[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{
col(sx*29,sz*18.5,2,2.6,9);col(sx*27.6,sz*19.5,1.7,1.2,9);col(sx*26,sz*18.8,1.5,.8,9);
const rk=M(0x8f96a6,{map:rockT}),rk2=M(0x6c7282,{map:rockT});box(3.2,2.2,2.6,rk,sx*28.4,1.1,sz*17.8);box(2.2,1.6,2.2,rk2,sx*26.6,.8,sz*19);box(1.8,1.2,1.6,rk,sx*29.6,.6,sz*15.6);box(1.5,.9,1.5,rk2,sx*25,.45,sz*19.9)});
const trA=M(0xa8743f,{map:trunkT}),trB=M(0x8a5c30,{map:trunkT}),lf=[M(0x2f9a52,{map:leafT}),M(0x45b356,{map:leafT}),M(0x1f7f4c,{map:leafT})],coc=M(0x6a4322,{map:rockT});
function palm(x,z,h,ry,nc){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;isl.add(g);const n=6,sh=h/n;let px=0;
for(let k=0;k<n;k++){const w=.62-k*.045;box(w,sh+.02,w,k%2?trA:trB,px,k*sh+sh/2,0,g);px+=.14}
px-=.14;const top=new T.Group();top.position.set(px,h,0);g.add(top);
for(let i=0;i<8;i++){const f=new T.Group();f.rotation.y=i*Math.PI/4+(ry||0)*.3;top.add(f);const a=box(2.4,.13,.8,lf[i%3],1.2,0,0,f);a.rotation.z=-.32;const b=box(1.3,.11,.6,lf[(i+1)%3],2.75,-.55,0,f);b.rotation.z=-.95}
for(let i=0;i<(nc||3);i++)box(.34,.34,.34,coc,.25*Math.cos(i*2.1),-.3,.25*Math.sin(i*2.1),top);
col(x+px*Math.cos(ry||0),z-px*Math.sin(ry||0),.4,.4,9)}
[[-12,12,6.2,0],[13,13,5.6,2],[-18,2,6.6,1],[19.4,-3,6,3],[-19,-14,7,.5],[8.5,-16.5,6.2,4],[-6.5,-18,5.8,2.2],[15.5,-12,6.4,1.4],[-16,14.5,5.2,5],[2.6,17.8,5.4,.8],[-9,6,5.6,2.6],[20,8,6,0],[-3,-6,5,3.6],
[-26,6,6,1],[27,-8,6.4,2],[-25,-8,5.8,3],[26,12,6,.5],[-27,-2,6.2,4],[25,2,5.6,1.5],[-23,-15,6.2,2.5],[24,-15,5.8,.7],[-38,11,6.4,.8],[39,-11,6.2,2.2],[-41,-13,5.8,3.6],[37,15,6,1.2],[-34,-20,6,2]].forEach(a=>palm(...a));
const pk=[M(0xb07c4a,{map:woodT}),M(0x96653a,{map:woodT}),M(0xbd8c58,{map:woodT})];for(let k=0;k<26;k++)box(3.2,.04,.6,pk[k%3],0,.035,12-k*.65);
const HZW=-12.5,HY=11.2,R=9,NC=12;
const MT=c=>M(c,{map:metalT});const steel=MT(0xf1f5f8),red=MT(0xe23d4b),yel=MT(0xffcf33),blu=MT(0x2f7fe0);
const wh=new T.Group();wh.position.set(0,HY,HZW);isl.add(wh);
[-.95,.95].forEach(z=>{const rim=new T.Mesh(new T.TorusGeometry(R,.24,6,48),steel);rim.position.z=z;wh.add(rim);const rim2=new T.Mesh(new T.TorusGeometry(R*.55,.14,6,32),red);rim2.position.z=z;wh.add(rim2);
for(let i=0;i<NC;i++){const a=i*2*Math.PI/NC;const sp=box(R,.16,.16,i%2?yel:red,Math.cos(a)*R/2,Math.sin(a)*R/2,z,wh);sp.rotation.z=a}});
for(let i=0;i<NC;i++){const a=i*2*Math.PI/NC;box(.16,.16,1.9,steel,Math.cos(a)*R,Math.sin(a)*R,0,wh)}
const hub=new T.Mesh(new T.CylinderGeometry(1.1,1.1,2.8,12),yel);hub.rotation.x=Math.PI/2;wh.add(hub);
const hub2=new T.Mesh(new T.CylinderGeometry(.55,.55,3.4,10),red);hub2.rotation.x=Math.PI/2;wh.add(hub2);
const bulbs=[];for(let i=0;i<48;i++){const a=i*2*Math.PI/48,c=[0xff4d4d,0xffe14d,0x4dd2ff,0x6bff6b,0xff7bf0][i%5];[-1.2,1.2].forEach(z=>{const b=box(.28,.28,.28,B(c),Math.cos(a)*(R+.35),Math.sin(a)*(R+.35),z,wh);bulbs.push({b,i,c})})}
const cabC=[0xe23d4b,0xffcf33,0x2f7fe0,0x3bb84c,0xff7bd0,0xff8a1f],cabs=[];
for(let i=0;i<NC;i++){const g=new T.Group();isl.add(g);const c=cabC[i%6];
const cm_=M(c,{map:slatT});box(1.7,1.15,1.7,cm_,0,-1.35,0,g);box(1.9,.18,1.9,steel,0,-.7,0,g);box(1.5,.55,1.74,WIN,0,-1.2,0,g);box(1.7,.3,1.7,cm_,0,-.55,0,g);box(.1,.7,.1,steel,-.7,-.3,0,g);box(.1,.7,.1,steel,.7,-.3,0,g);cabs.push(g)}
[-1.7,1.7].forEach(z=>[-1,1].forEach(s=>{const L=Math.hypot(6.6,HY),leg=box(.5,L,.5,steel,s*3.3,HY/2,HZW+z);leg.rotation.z=s*Math.atan(6.6/HY);}));
[-1.7,1.7].forEach(z=>{box(13.4,.4,.4,red,0,.8,HZW+z);box(8,.35,.35,red,0,4.6,HZW+z)});box(.4,.4,3.4,red,0,HY,HZW-0);
[-1.7,1.7].forEach(z=>[-6.6,6.6].forEach(x=>{box(1.4,.4,1.4,M(0x7d8494,{map:rockT}),x,.2,HZW+z);col(x,HZW+z,.8,.8,9)}));
box(7,.09,5,M(0xa5744a,{map:woodT}),0,.06,HZW+.2);for(let k=-3;k<=3;k++)box(.1,.9,.1,red,k*.95,.5,HZW+3.1);box(6.2,.1,.1,yel,0,.95,HZW+3.1);
box(2.4,2.6,2.2,M(0xd9c39a,{map:slatT}),8.2,1.3,-6.4);box(3,.3,2.8,red,8.2,2.75,-6.4);box(2,.9,.1,WIN,8.2,1.7,-5.28);col(8.2,-6.4,1.3,1.2,9);
box(5.4,1.1,1.1,M(0x85542c,{map:slatT}),-14,.55,-2.8);box(5.6,.16,1.3,M(0xc9975c,{map:woodT}),-14,1.18,-2.8);col(-14,-2.8,2.8,.7,9);
[[-16.4,-4.6],[-11.6,-4.6],[-16.4,-.8],[-11.6,-.8]].forEach(([x,z])=>box(.22,2.8,.22,M(0x7a4f2a,{map:trunkT}),x,1.4,z));
const roof=new T.Mesh(new T.ConeGeometry(4.2,1.9,4),M(0xffffff,{map:strawT,side:T.DoubleSide}));roof.rotation.y=Math.PI/4;roof.position.set(-14,3.7,-2.7);isl.add(roof);
for(let k=0;k<4;k++){const sx=-15.6+k*1.05,st=new T.Mesh(new T.CylinderGeometry(.3,.3,.7,8),M([0xe23d4b,0xffcf33][k%2],{map:woodT}));st.position.set(sx,.4,-1.4);isl.add(st)}
const umbT=cvT(256,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#f3ead8':'#7b3fb5';g.fillRect(i*32,0,32,h);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(i*32,0,2,h)}g.fillStyle='#ffc94a';g.fillRect(0,40,w,6);g.fillRect(0,52,w,3);grain(g,w,h,600,.14)});
function umb(x,z,c){box(.1,2.5,.1,M(0xeeeeee),x,1.25,z);const u=new T.Mesh(new T.ConeGeometry(1.8,.8,8),M(0xffffff,{map:umbT,side:T.DoubleSide}));u.position.set(x,2.65,z);isl.add(u);
box(.9,.14,2,M(c,{map:clothT}),x+1.5,.2,z+.2);box(.9,.5,.14,M(c,{map:clothT}),x+1.5,.45,z-.8).rotation.x=-.5;box(.9,.14,2,M(c,{map:clothT}),x-1.5,.2,z+.2);box(.9,.5,.14,M(c,{map:clothT}),x-1.5,.45,z-.8).rotation.x=-.5;col(x,z,.2,.2,9)}
umb(-6,-9,0x2f7fe0);umb(6.5,-3,0xff7bd0);umb(-8,9.5,0xffcf33);umb(7.5,9,0x3bb84c);umb(-1,3.5,0xe23d4b);
const netT=cvT(16,4,g=>{g.clearRect(0,0,16,4);g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<16;i+=2)g.fillRect(i,0,1,4);for(let j=0;j<4;j+=2)g.fillRect(0,j,16,1)});
netT.magFilter=T.NearestFilter;
const net=new T.Mesh(new T.PlaneGeometry(12,1.1),new T.MeshBasicMaterial({map:netT,transparent:true,side:T.DoubleSide}));net.rotation.y=Math.PI/2;net.position.set(12.5,2.1,0);isl.add(net);
[-6,6].forEach(z=>{box(.2,2.8,.2,M(0xe8e8e8),12.5,1.4,z);col(12.5,z,.25,.25,9)});
[[8.5,0,.12,12],[16.5,0,.12,12],[12.5,-6,8,.12],[12.5,6,8,.12]].forEach(([x,z,w,d])=>box(w,.03,d,B(0xffffff),x,.045,z));
const ball=new T.Mesh(new T.SphereGeometry(.34,10,8),M(0xffffff));ball.position.set(10.3,.36,1.6);isl.add(ball);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box(.26,3,.26,M(0xe8e8e8),15+a*1.1,1.5,13+b*1.1);col(15+a*1.1,13+b*1.1,.3,.3,9)});
box(3,.2,3,M(0xd9374a,{map:woodT}),15,3.05,13);box(2.6,1.7,2.6,M(0xe6d6b8,{map:slatT}),15,3.9,13);box(3.2,.25,3.2,M(0xd9374a,{map:slatT}),15,4.9,13);box(1.2,.9,.1,WIN,15,4,14.32);box(.1,2,.1,M(0xe8e8e8),15,5.9,13);box(.9,.5,.06,M(0xffcf33),15.5,6.4,13);
for(let k=0;k<5;k++)box(.9,.1,.1,M(0xcfcfcf),15,.5+k*.55,14.8);
const sgT=cvT(256,64,(g,w,h)=>{g.fillStyle='#241845';g.fillRect(0,0,w,h);g.strokeStyle='#ff5fc8';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);g.shadowColor='#ffb020';g.shadowBlur=9;g.fillStyle='#ffe875';g.font='bold 30px MFPix,Arial Black,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ILHA DOS GADOS',w/2,h/2+2)});
const sg=new T.Mesh(new T.PlaneGeometry(5,1.25),new T.MeshBasicMaterial({map:sgT,side:T.DoubleSide}));sg.position.set(-5.2,2.6,10);isl.add(sg);box(.25,2.8,.25,M(0x5c3516),-7.6,1.4,9.95);box(.25,2.8,.25,M(0x5c3516),-2.8,1.4,9.95);col(-7.6,10,.3,.3,9);col(-2.8,10,.3,.3,9);
for(let k=0;k<16;k++)box(3,.14,.7,pk[k%3],-9,.15,15.5+k*.72);for(let k=0;k<5;k++){box(.3,1.6,.3,M(0x6b4220,{map:trunkT}),-10.4,-.45,16.5+k*2.6);box(.3,1.6,.3,M(0x6b4220,{map:trunkT}),-7.6,-.45,16.5+k*2.6)}
function boat(x,z,c,ry){const g=new T.Group();g.position.set(x,-.3,z);g.rotation.y=ry;isl.add(g);box(3.4,.8,1.3,M(c,{map:slatT}),0,.3,0,g);box(1.2,.7,1,M(0xd8d4c8,{map:woodT}),-.3,1,0,g);box(.5,.3,1.04,WIN,-.3,1.05,0,g);box(.15,2.8,.15,M(0xeeeeee),.9,1.9,0,g);box(.05,2,1.3,M(0xffffff),.78,2.1,.1,g);return g}
const boats=[boat(-13,28,0xe23d4b,.4),boat(22,30,0x2f7fe0,2.6),boat(-30,6,0xffcf33,1.2),boat(34,-8,0x3bb84c,5)];
[[-4,26],[5,28],[27,12],[-26,-18],[26,-22],[-8,-30]].forEach(([x,z],i)=>{const b=new T.Mesh(new T.CylinderGeometry(.5,.5,.9,8),M(i%2?0xe23d4b:0xffffff));b.position.set(x,-.1,z);isl.add(b)});
function islet(x,z,s){box(14*s,2,10*s,M(0xb39a70,{map:rockT}),x,-.2,z);box(9*s,2.4,7*s,M(0x7a8092,{map:rockT}),x+1,.9,z-1);box(6*s,3.3,5*s,M(0x5f6576,{map:rockT}),x+1,1.8,z-1);palm(x-3*s,z+2,6,.7);palm(x+2*s,z+2.5,5,2.2)}
islet(-62,-52,1.4);islet(70,-40,1.2);islet(14,-86,1.6);
const sunM=new T.Mesh(new T.BoxGeometry(9,9,.5),new T.MeshBasicMaterial({color:0xfff2a0,fog:false}));sunM.position.set(30,50,-70);sunM.lookAt(0,10,0);isl.add(sunM);
const cm=new T.MeshBasicMaterial({color:0xffffff,fog:false});
for(let i=0;i<14;i++){const a=i*.9,d=60+(i%4)*10,cx=Math.cos(a)*d,cz=Math.sin(a)*d-20,cy=38+(i%3)*5;[[0,0,0,10,3,5],[4,1.5,1,6,3,4],[-4,1,-1,6,2.4,4]].forEach(([x,y,z,w,h,e])=>box(w,h,e,cm,cx+x,cy+y,cz+z))}
const skyG=new T.SphereGeometry(200,24,16),skyP=skyG.attributes.position,skyC=new Float32Array(skyP.count*3),cT=new T.Color(0x2c86e6),cM=new T.Color(0x6fc0f5),cH=new T.Color(0x9edcf5),cc=new T.Color();
for(let i=0;i<skyP.count;i++){const h=Math.max(0,skyP.getY(i)/200);if(h<.35)cc.copy(cH).lerp(cM,h/.35);else cc.copy(cM).lerp(cT,Math.min(1,(h-.35)/.55));skyC[i*3]=cc.r;skyC[i*3+1]=cc.g;skyC[i*3+2]=cc.b}
skyG.setAttribute('color',new T.BufferAttribute(skyC,3));
const dome=new T.Mesh(skyG,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));dome.renderOrder=-10;dome.frustumCulled=false;dome.visible=false;scene.add(dome);
const FAR0=cam.far;
let last=performance.now(),tt=0;
(function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000||0,.05);last=now;const vis=isl.visible&&world.visible,far=(vis||window.__ref)?260:FAR0;if(cam.far!==far){cam.far=far;cam.updateProjectionMatrix()}dome.visible=vis;if(!vis)return;dome.position.copy(cam.position);tt+=dt;
wh.rotation.z-=dt*.14;
cabs.forEach((g,i)=>{const a=i*2*Math.PI/NC+wh.rotation.z;g.position.set(Math.cos(a)*R,HY+Math.sin(a)*R,HZW);g.rotation.z=Math.sin(tt*.9+i)*.04});
bulbs.forEach(o=>{o.b.visible=((o.i+Math.floor(tt*3))%3)!==0});
wt.offset.x+=dt*.012;wt.offset.y+=dt*.008;sh1.offset.x-=dt*.01;sh2.offset.y+=dt*.014;foamT.offset.x+=dt*.02;
boats.forEach((b,i)=>{b.position.y=-.3+Math.sin(tt*1.2+i*2)*.08;b.rotation.z=Math.sin(tt+i)*.04})})(last);
}catch(e){console.error('ilha do rolê',e)}})();
// ===== ILHA DOS GADOS · MULTIPLAYER: quem entra na ilha aparece para os outros (salas de até 8, só social: sem dano) =====
// Usa m/ilha<N>/s/<ID> (mesmo caminho de partida, que o servidor já guarda só na memória). Nenhuma mudança na API.
const IGM={on:false,gen:0,room:null,peers:{},mine:null,sref:null,lastKey:'',lastT:0,raf:0,last:0,pill:null,sendT:0,odT:0},IG_ROOMS=8,IG_MAX=8,IG_MS=125;
function igMe(){try{const v=window.AFX&&AFX.AFS&&AFX.AFS.me;return v?String(v):null}catch(e){return null}}
function igSoc(){try{return window.MPF&&MPF.soc&&MPF.soc()}catch(e){return null}}
function igSk(){try{let v=window.GAB&&GAB.EQ&&GAB.EQ[0];v=(v==null?99:v);return GAB.code(v,GAB.partsOf())}catch(e){return 99}}
function igPill(n){let p=IGM.pill;
 if(n==null){if(p)p.style.display='none';return}
 if(!p){p=IGM.pill=document.createElement('div');p.style.cssText='position:fixed;z-index:3;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);background:rgba(10,16,30,.62);border:2px solid rgba(255,255,255,.4);color:#fff;font:800 14px system-ui,sans-serif;letter-spacing:.5px;padding:6px 14px;border-radius:20px;pointer-events:none;text-shadow:0 1px 2px #000;white-space:nowrap';document.body.appendChild(p)}
 p.style.display='block';p.textContent='ILHA DOS GADOS · '+n+(n===1?' JOGADOR':' JOGADORES')}
function igDrop(id){const P=IGM.peers[id];if(!P)return;try{scene.remove(P.F.g);(P.F.mats||[]).forEach(m=>{try{m.dispose()}catch(e){}})}catch(e){}delete IGM.peers[id]}
function igSkin(P,sk){const F=P.F,code=(sk==null?99:sk);if(!F||!window.NETX||P.sk===code)return;P.sk=code;
 try{const t=NETX.skinTex(code);if(t){F.mats.forEach(m=>{if(m.map&&(m.map===window.SKIN_DEFTEX||m.map===F.skt)){m.map=t;if(m.color)m.color.set(0xffffff);m.needsUpdate=true}});F.skt=t}}catch(e){}}
function igAdd(id,d){
 const nm=String((window.__bfRN?__bfRN(id,d.n):d.n)||'JOGADOR').slice(0,16);
 const F=mkOpp(nm,0xffffff,'#fff'),P=IGM.peers[id]={net:{},F:F,seen:performance.now(),ts:-1,sk:undefined};
 F.remote=1;F.first=true;F.pid=id;F.net=P.net;F.lab.visible=true;F.bar.visible=false;
 F.g.position.set(+d.x||0,+d.y||0,+d.z||0);
 try{netWeapon(F,'fist',true)}catch(e){}
 F.fist=true;F.wg='fist';F.wgS='fist';if(F.gun)F.gun.visible=false;if(F.bG)F.bG.visible=false;if(F.gunM)F.gunM.visible=false;
 scene.add(F.g);return P}
function igSnap(val){
 const me=igMe(),now=performance.now(),v=val||{};
 Object.keys(v).forEach(id=>{
  if(id===me)return;const d=v[id];if(!d||typeof d!=='object'||typeof d.x!=='number'||typeof d.z!=='number')return;
  let P=IGM.peers[id];
  if(!P){if(Object.keys(IGM.peers).length>=IG_MAX-1)return;P=igAdd(id,d)}
  if(d.ts!==P.ts){P.ts=d.ts;P.seen=now}
  const r=P.net;for(const k in d)r[k]=d[k];r.t=now;
  try{window.NETX_PUSHSNAP&&NETX_PUSHSNAP(r,d,now)}catch(e){}
  igSkin(P,d.sk)});
 Object.keys(IGM.peers).forEach(id=>{if(!(id in v))igDrop(id)});
 igPill(Object.keys(IGM.peers).length+1)}
function igSend(now){
 if(!IGM.mine||now-IGM.sendT<IG_MS)return;IGM.sendT=now;
 const q=v=>Math.round(v*100)/100,st={x:q(player.position.x),y:q(player.position.y),z:q(player.position.z),r:q(player.rotation.y),a:punchT>0?1:0,j:onG?0:1,rd:0},key=JSON.stringify(st);
 if(key===IGM.lastKey&&now-IGM.lastT<2000)return;
 IGM.lastKey=key;IGM.lastT=now;
 st.ts=Math.round(now);st.k=(window.__nk=(window.__nk||0)+1);st.sk=igSk();st.n=(window.NETX&&NETX.name)?NETX.name():'Jogador';
 try{st.t=firebase.database.ServerValue.TIMESTAMP}catch(e){}
 try{IGM.mine.set(st).catch(()=>{})}catch(e){}
 if(now-IGM.odT>10000){IGM.odT=now;try{IGM.mine.onDisconnect().remove()}catch(e){}}}   // re-arma a limpeza: o app pode ter reconectado
function igFrame(now){
 IGM.raf=requestAnimationFrame(igFrame);
 const dt=Math.min((now-IGM.last)/1000||0,.05);IGM.last=now;
 if(!IGM.on||!TR.on||!TR.isl)return;
 for(const id in IGM.peers){
  const P=IGM.peers[id],F=P.F,r=P.net,g=F.g;
  if(now-P.seen>10000){g.visible=false;F.lab.visible=false;continue}    // parou de mandar dados (saiu sem avisar)
  g.visible=true;F.lab.visible=true;
  const I=netInterp(r,now);
  if(I){if(F.first||Math.hypot(I.x-g.position.x,I.z-g.position.z)>6){g.position.set(I.x,I.y,I.z);F.first=false}
   else{const ks=1-Math.exp(-dt*35);g.position.x+=(I.x-g.position.x)*ks;g.position.z+=(I.z-g.position.z)*ks;g.position.y+=(I.y-g.position.y)*ks}}
  else if(typeof r.x==='number'){const k=1-Math.exp(-dt*22);if(F.first||Math.hypot(r.x-g.position.x,r.z-g.position.z)>6){g.position.set(r.x,r.y||0,r.z);F.first=false}
   else{g.position.x+=(r.x-g.position.x)*k;g.position.z+=(r.z-g.position.z)*k;g.position.y+=((r.y||0)-g.position.y)*(1-Math.exp(-dt*18))}}
  F.x=g.position.x;F.z=g.position.z;
  const pa=!!r.a;if(pa&&!F.pa0){F.punS=performance.now();F.punSd=(F.punSd|0)^1}F.pa0=pa;
  try{animF(F,dt,false,I?I.r:(typeof r.r==='number'?r.r:null))}catch(e){}}
 igSend(now)}
function igJoin(S,k,me,gen){
 if(gen!==IGM.gen||!IGM.on)return;
 const root=S.child('m/ilha'+k);IGM.room=k;IGM.mine=root.child('s/'+me);IGM.sref=root.child('s');IGM.sendT=0;IGM.lastKey='';IGM.odT=0;
 try{IGM.mine.onDisconnect().remove()}catch(e){}
 IGM.sref.on('value',s=>{if(gen===IGM.gen)igSnap(s.val())},e=>console.warn('Ilha dos Gados: sem permissão na rede',e&&e.message));
 igPill(1)}
function igStart(){
 if(IGM.on)return;const me=igMe(),S=igSoc();
 if(!me||!S){igPill(null);return}                       // sem conta/rede: a ilha continua funcionando, só que sozinho
 IGM.on=true;const gen=++IGM.gen;IGM.last=performance.now();if(!IGM.raf)IGM.raf=requestAnimationFrame(igFrame);
 (function pick(k){
  if(gen!==IGM.gen||!IGM.on)return;
  if(k>IG_ROOMS){try{say('ILHAS CHEIAS · VOCÊ ESTÁ SOZINHO')}catch(e){}return}
  S.child('m/ilha'+k+'/s').once('value').then(s=>{
   if(gen!==IGM.gen||!IGM.on)return;
   const v=s.val()||{},now=window.__srvNow?window.__srvNow():0;
   const n=Object.keys(v).filter(x=>{if(x===me)return false;const d=v[x];return !(d&&typeof d.t==='number'&&now&&now-d.t>20000)}).length;   // ignora fantasmas (sem sinal há 20 s)
   if(n>=IG_MAX-1)return pick(k+1);
   igJoin(S,k,me,gen)}).catch(()=>{})})(1)}
function igStop(){
 if(!IGM.on&&!IGM.mine)return;IGM.on=false;IGM.gen++;
 try{IGM.sref&&IGM.sref.off()}catch(e){}
 try{if(IGM.mine){IGM.mine.onDisconnect().cancel();IGM.mine.remove()}}catch(e){}
 Object.keys(IGM.peers).forEach(igDrop);IGM.peers={};IGM.mine=IGM.sref=null;IGM.room=null;
 if(IGM.raf){cancelAnimationFrame(IGM.raf);IGM.raf=0}igPill(null)}
window.__igStop=igStop;
(function(){try{
const T=THREE,S=csG,H=CSH;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const TX=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.NearestFilter;return t};
const LM=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const floorT=TX(cv(32,32,(g,w,h)=>{g.fillStyle='#c8b98f';g.fillRect(0,0,w,h);for(let k=0;k<70;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.10)':'rgba(0,0,0,.09)';g.fillRect((Math.random()*30)|0,(Math.random()*30)|0,2,2)}g.fillStyle='rgba(90,75,45,.55)';g.fillRect(0,0,w,1);g.fillRect(0,0,1,h)}));
floorT.repeat.set(H,H);
const wallT=TX(cv(48,32,(g,w,h)=>{g.fillStyle='#d6c394';g.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=-1;i<3;i++){const x=i*24+(j%2)*12,y=j*8;g.fillStyle=['#d9c797','#cfbb8a','#dccb9d','#d2bf8f'][(i+1+j)%4];g.fillRect(x+1,y+1,22,6)}g.fillStyle='rgba(70,55,30,.5)';for(let j=0;j<4;j++)g.fillRect(0,j*8,w,1)}));
const crateT=TX(cv(32,32,(g,w,h)=>{g.fillStyle='#a8763a';g.fillRect(0,0,w,h);g.fillStyle='#7a5226';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3);g.fillRect(0,0,3,h);g.fillRect(w-3,0,3,h);for(let k=0;k<w;k++){g.fillRect(k,k,1,1);g.fillRect(w-1-k,k,1,1)}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(8,6,2,20)}));
const blockT=TX(cv(32,32,(g,w,h)=>{g.fillStyle='#8c9298';g.fillRect(0,0,w,h);for(let k=0;k<40;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.1)';g.fillRect((Math.random()*30)|0,(Math.random()*30)|0,3,2)}g.fillStyle='#5f656b';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h)}));
const wallM=LM(0xffffff,{map:wallT}),crateM=LM(0xffffff,{map:crateT}),blockM=LM(0xffffff,{map:blockT});
const bx=(w,h,d,mat,x,y,z,tw,th)=>{const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,sc=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*sc[f][0]/tw,uv.getY(i)*sc[f][1]/th)}uv.needsUpdate=true;
const m=new T.Mesh(g,mat);m.position.set(x,y,z);S.add(m);return m};
const cb=(x,z,w,d,h)=>CSCOL.push({x0:x-w/2-.05,x1:x+w/2+.05,z0:z-d/2-.05,z1:z+d/2+.05,t:()=>h});
const wl=(x0,x1,z0,z1,h,mat)=>{const w=x1-x0,d=z1-z0;bx(w,h,d,mat||wallM,(x0+x1)/2,h/2,(z0+z1)/2,3,2);cb((x0+x1)/2,(z0+z1)/2,w,d,h)};
const cr=(x,z,s,h)=>{bx(s,h,s,crateM,x,h/2,z,1.4,1.4);cb(x,z,s,s,h)};
const fl=new T.Mesh(new T.PlaneGeometry(H*2,H*2),LM(0xffffff,{map:floorT}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
bx(H*2+1.6,5,.8,wallM,0,2.5,-H-.4,3,2);bx(H*2+1.6,5,.8,wallM,0,2.5,H+.4,3,2);bx(.8,5,H*2,wallM,-H-.4,2.5,0,3,2);bx(.8,5,H*2,wallM,H+.4,2.5,0,3,2);
const tint=(z,c)=>{const m=new T.Mesh(new T.PlaneGeometry(H*2,8.6),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.14,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));m.rotation.x=-Math.PI/2;m.position.set(0,.015,z);S.add(m)};
tint(10.7,0xff8a1f);tint(-10.7,0x3aa8ff);
[[-H,-10],[-4,-1],[1,4],[10,H]].forEach(([a,b])=>{wl(a,b,5.6,6.4,4);wl(a,b,-6.4,-5.6,4)});
wl(-1.5,1.5,-1.5,1.5,3.5,blockM);
[-1,1].forEach(s=>{cr(s*12.2,-2.2,1.4,1.4);cr(s*6.5,2.4,1.2,1.2);cr(s*12.4,2.6,1.2,1.2);cr(s*9,-3.6,1.6,1.6)});
[[-9,10],[9,10],[0,9],[-9,-10],[9,-10],[0,-9]].forEach(([x,z])=>cr(x,z,1.6,1.4));
const mark=(x,z,w,d,draw,rot)=>{const c=cv(128,128,draw),t=new T.CanvasTexture(c);const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.rotation.z=rot||0;m.position.set(x,.03,z);S.add(m)};
const site=(x,ch)=>mark(x,0,6,6,(g,w,h)=>{g.fillStyle='rgba(255,193,7,.16)';g.fillRect(0,0,w,h);g.strokeStyle='#ffc107';g.lineWidth=8;g.setLineDash([22,12]);g.strokeRect(6,6,w-12,h-12);g.setLineDash([]);g.fillStyle='rgba(255,193,7,.9)';g.font='bold 84px "Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,w/2,h/2+4)});
site(-9,'A');site(9,'B');
const pad=(x,z,c)=>{const m=new T.Mesh(new T.CircleGeometry(.85,20),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.7,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(x,.035,z);S.add(m)};
[-4.5,-1.5,1.5,4.5].forEach(x=>{pad(x,12.5,0xff8a1f);pad(x,-12.5,0x3aa8ff)});
const tag=(z,t,col,rot)=>mark(0,z,6,3,(g,w,h)=>{g.fillStyle=col;g.font='bold 70px "Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2)},rot);
tag(14.3,'T','#ff8a1f',0);tag(-14.3,'CT','#3aa8ff',Math.PI);
try{if(window.__BNT){const bm=new T.MeshBasicMaterial({map:window.__BNT,side:T.DoubleSide}),bm2=new T.MeshBasicMaterial({map:window.__BNT2||window.__BNT,side:T.DoubleSide}),bm3=new T.MeshBasicMaterial({map:window.__BNT3||window.__BNT,side:T.DoubleSide}),bg=new T.PlaneGeometry(4.2,3.7);
[[-9,-3,3,9].map(x=>[x,2.5,-H+.06,0]),[-9,-3,3,9].map(x=>[x,2.5,H-.06,Math.PI]),[-9,-3,3,9].map(z=>[-H+.06,2.5,z,Math.PI/2]),[-9,-3,3,9].map(z=>[H-.06,2.5,z,-Math.PI/2])].forEach(L=>L.forEach((a,i)=>{const m=new T.Mesh(bg,[bm,bm3,bm2][i%3]);m.position.set(a[0],a[1],a[2]);m.rotation.y=a[3];S.add(m)}))}}catch(e){console.error('banner cs',e)}
}catch(e){console.error('mapa cs 4x4',e)}})();
const REFCOL=[],refG=new THREE.Group();refG.visible=false;world.add(refG);
(function(){try{
/* ===== PORTO RANKED (substitui a Refinaria no CS RANQUEADO) · 62 x 62 m ===== */
const T=THREE;
const PTO=window.__PTO={H:31,bx:18,bz:21,ox:-18,oz:-21,bg:0xcfe6f5,fogN:95,fogF:250,
 yh:Math.atan2(36,42),yg:Math.atan2(-36,-42),
 zb:[{pts:[[-24,-27],[-12,-27],[-12,-15],[-24,-15]],keep:false,side:-1,c:'r'},
     {pts:[[12,15],[24,15],[24,27],[12,27]],keep:true,side:1,c:'r'}]};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(7);
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const mc={};
const mat=(c,m)=>{const k=c+':'+(m?m.uuid:'');return mc[k]||(mc[k]=new T.MeshLambertMaterial({color:c,map:m||null}))};
const S=new T.Group();   /* tudo que e estatico entra aqui e depois e fundido por material */
function box(w,h,d,m,x,y,z,p){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||S).add(o);return o}
function cyl(r,h,m,x,y,z,p,seg=10){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,seg),m);o.position.set(x,y,z);(p||S).add(o);return o}

/* ---- colisao (mesmo formato do resto do jogo) ---- */
const hit=(x0,x1,z0,z1,h,y0)=>{const o={x0:x0,x1:x1,z0:z0,z1:z1,t:()=>h};if(y0)o.y0=y0;REFCOL.push(o)};
/* retangulo local girado: vira varias caixas alinhadas aos eixos, para nao criar "parede invisivel" */
function obb(cx,cz,rot,lx0,lx1,lz0,lz1,h,y0,seg){
 const c=Math.cos(rot),s=Math.sin(rot),W=lx1-lx0,D=lz1-lz0,alongX=W>=D,L=alongX?W:D,axis=Math.abs(Math.sin(2*rot))<1e-3,n=axis?1:Math.max(1,Math.ceil(L/(seg||3)));
 for(let i=0;i<n;i++){
  const a0=alongX?lx0+W*i/n:lx0,a1=alongX?lx0+W*(i+1)/n:lx1,b0=alongX?lz0:lz0+D*i/n,b1=alongX?lz1:lz0+D*(i+1)/n;
  let xm=1e9,xM=-1e9,zm=1e9,zM=-1e9;
  [[a0,b0],[a1,b0],[a0,b1],[a1,b1]].forEach(q=>{const wx=cx+q[0]*c+q[1]*s,wz=cz-q[0]*s+q[1]*c;if(wx<xm)xm=wx;if(wx>xM)xM=wx;if(wz<zm)zm=wz;if(wz>zM)zM=wz});
  hit(xm,xM,zm,zM,h,y0)}}
function sq(x,z,rot,a,h){const e=a/2*(1+.55*((Math.abs(Math.cos(rot))+Math.abs(Math.sin(rot)))-1));hit(x-e,x+e,z-e,z+e,h)}

/* ---- texturas (mesma ordem de sorteio do mapa original => mesmo layout) ---- */
const sandT=tex(256,256,(g,w,h)=>{g.fillStyle='#e2c590';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=R()<.5?'#c9a870':'#f0dba9';g.fillRect(R()*w,R()*h,2,2)}},14,14);
const asphT=tex(64,704,(g,w,h)=>{g.fillStyle='#4b4e54';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=R()<.5?'#3b3e43':'#62666d';g.fillRect(R()*w,R()*h,2,2)}g.fillStyle='#e9e9e9';for(let i=0;i<11;i++)g.fillRect(w/2-2,i*64+16,4,32);g.fillStyle='#d8d8d8';g.fillRect(3,0,3,h);g.fillRect(w-6,0,3,h)});
const ctrT=tex(128,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=6){g.fillStyle='#b9b9b9';g.fillRect(x,0,2,h);g.fillStyle='#e6e6e6';g.fillRect(x+2,0,1,h)}for(let i=0;i<120;i++){g.fillStyle='rgba(90,60,30,.25)';g.fillRect(R()*w,R()*h,3,2)}g.fillStyle='#8a8a8a';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3)});
const wallT=tex(256,64,(g,w,h)=>{g.fillStyle='#b9b4aa';g.fillRect(0,0,w,h);g.strokeStyle='#8f8a80';g.lineWidth=2;for(let x=0;x<=w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let i=0;i<300;i++){g.fillStyle=R()<.5?'#a8a398':'#c8c3b8';g.fillRect(R()*w,R()*h,3,2)}},22,1);
const winT=tex(128,128,(g,w,h)=>{g.fillStyle='#d6dae0';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle='#3a6a9e';g.fillRect(x*32+6,y*32+8,20,16);g.fillStyle='#8fb7e2';g.fillRect(x*32+6,y*32+8,20,5)}});
const crateT=tex(64,64,(g,w,h)=>{g.fillStyle='#c79a5e';g.fillRect(0,0,w,h);g.strokeStyle='#8a6330';g.lineWidth=5;g.strokeRect(2,2,w-4,h-4);g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke()});

/* ---- chao, muros, estrada ---- */
const ground=new T.Mesh(new T.PlaneGeometry(62,62),mat(0xffffff,sandT));ground.rotation.x=-Math.PI/2;S.add(ground);
const wm=mat(0xffffff,wallT);
[[0,-31.5,63,1],[0,31.5,63,1],[-31.5,0,1,63],[31.5,0,1,63]].forEach(([x,z,w,d])=>{const m=wm.clone();m.map=wallT.clone();m.map.needsUpdate=true;m.map.repeat.set(Math.max(w,d)/4,1);box(w,4,d,m,x,2,z);box(w+(w>d?0:.4),.3,d+(d>w?0:.4),mat(0x8f8a80),x,4.1,z)});
const road=new T.Mesh(new T.PlaneGeometry(8,62),mat(0xffffff,asphT));road.rotation.x=-Math.PI/2;road.position.y=.03;S.add(road);
for(let i=-3;i<=3;i++)box(.9,.04,3,mat(0xf2f2f2),i*1.1,.06,-6);

/* ---- ocupacao (mesma logica do mapa original) ---- */
const placed=[],spawns={blue:new T.Vector3(PTO.bx,0,PTO.bz),orange:new T.Vector3(PTO.ox,0,PTO.oz)};
function free(x,z,r){if(Math.abs(x)<7+r||Math.abs(x)>28||Math.abs(z)>28)return false;for(const s of Object.values(spawns))if(Math.hypot(x-s.x,z-s.z)<7+r)return false;for(const p of placed)if(Math.hypot(x-p[0],z-p[1])<p[2]+r)return false;return true}
function spot(r){for(let i=0;i<60;i++){const x=(R()-.5)*56,z=(R()-.5)*56;if(free(x,z,r)){placed.push([x,z,r]);return[x,z]}}return null}

/* containers */
const pal=[0xc0392b,0x2f6fb0,0xd9822b,0x2e8b57,0x2f6fb0,0xd9822b];
const cmat={};const cm=c=>cmat[c]||(cmat[c]=mat(c,ctrT));
for(let i=0;i<14;i++){const p=spot(6);if(!p)continue;const rot=(R()<.5?0:Math.PI/2)+(R()-.5)*.35;
 const g=new T.Group();g.position.set(p[0],0,p[1]);g.rotation.y=rot;S.add(g);
 box(12,2.6,2.4,cm(pal[i%pal.length]),0,1.3,0,g);let hh=2.6;
 if(R()<.35){box(12,2.6,2.4,cm(pal[(i+2)%pal.length]),0,3.9,0,g);hh=5.2}
 obb(p[0],p[1],rot,-6,6,-1.2,1.2,hh,0,3)}

/* caixotes */
for(let i=0;i<6;i++){const p=spot(2.5);if(!p)continue;const cm2=mat(0xffffff,crateT);
 const b1=box(1.5,1.5,1.5,cm2,p[0],.75,p[1]);b1.rotation.y=R()*3;sq(p[0],p[1],b1.rotation.y,1.5,1.5);
 if(R()<.6){const b2=box(1.3,1.3,1.3,cm2,p[0]+1.5,.65,p[1]+.4);b2.rotation.y=R()*3;sq(p[0]+1.5,p[1]+.4,b2.rotation.y,1.3,1.3)}
 if(R()<.4){const b3=box(1.2,1.2,1.2,cm2,p[0]+.6,2.1,p[1]);b3.rotation.y=R()*3;sq(p[0]+.6,p[1],b3.rotation.y,1.2,2.7)}}

/* barris */
for(let i=0;i<3;i++){const p=spot(1.5);if(!p)continue;cyl(.45,1,mat(0xd23b2f),p[0],.5,p[1]);cyl(.45,1,mat(0x2f6fd0),p[0]+1,.5,p[1]+.3);
 hit(p[0]-.4,p[0]+.4,p[1]-.4,p[1]+.4,1);hit(p[0]+1-.4,p[0]+1+.4,p[1]+.3-.4,p[1]+.3+.4,1)}

/* arvores voxel */
for(let i=0;i<4;i++){const p=spot(3.5);if(!p)continue;const g=new T.Group();g.position.set(p[0],0,p[1]);S.add(g);
 box(.6,3,.6,mat(0x6b4a2b),0,1.5,0,g);hit(p[0]-.3,p[0]+.3,p[1]-.3,p[1]+.3,3);
 [[0,4,0,2.6,0x4caf3a],[.8,4.9,.4,2,0x62d048],[-.7,3.8,-.5,2,0x3f9a30]].forEach(([x,y,z,s,c])=>{box(s,s*.9,s,mat(c),x,y,z,g);
  hit(p[0]+x-s/2,p[0]+x+s/2,p[1]+z-s/2,p[1]+z+s/2,y+s*.45,y-s*.45)})}

/* postes */
function lamp(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;S.add(g);cyl(.12,7,mat(0x8d9299),0,3.5,0,g,6);box(.2,.2,1.6,mat(0x8d9299),0,7,.7,g);box(.5,.15,.8,mat(0xf4f1d8),0,6.9,1.4,g);hit(x-.15,x+.15,z-.15,z+.15,7)}
[[-8,-21,1],[8,-9,-1],[8,15,-1],[-8,8,1],[-8,-6,1],[8,26,-1],[-8,24,1]].forEach(a=>lamp(...a));
placed.push([0,0,0]);

/* barreiras jersey */
[[-5.2,-13],[5.2,-17],[5.2,6],[-5.2,18],[5.2,22],[-5.2,-24]].forEach(([x,z])=>{box(.7,.9,2.6,mat(0xf0f0f0),x,.45,z);hit(x-.35,x+.35,z-1.3,z+1.3,.9)});

/* pocas (so visual; precisam sortear igual ao original) */
for(let i=0;i<6;i++){const p=spot(2);if(!p)continue;const m=new T.Mesh(new T.CircleGeometry(1.8,16),new T.MeshBasicMaterial({color:0x8ea3b6,transparent:true,opacity:.5}));m.rotation.x=-Math.PI/2;m.position.set(p[0],.04,p[1]);m.scale.set(1.3,1,.8);refG.add(m)}

/* empilhadeiras */
function fork(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;S.add(g);const y=mat(0xf2c022),d=mat(0x222428);
 box(1.6,.9,2.2,y,0,.9,0,g);box(1.6,.7,.7,d,0,.8,-1,g);
 [[-.7,-.4],[.7,-.4],[-.7,.8],[.7,.8]].forEach(([a,b])=>box(.1,1.2,.1,d,a,1.9,b,g));
 box(1.6,.1,1.5,y,0,2.5,.2,g);box(1.4,2.4,.15,d,0,1.4,1.3,g);
 box(.15,.1,1.5,mat(0x9aa0a6),-.45,.3,2,g);box(.15,.1,1.5,mat(0x9aa0a6),.45,.3,2,g);
 [[-.85,.7],[.85,.7],[-.85,-.7],[.85,-.7]].forEach(([a,b])=>{const w=cyl(.4,.3,d,a,.4,b,g);w.rotation.z=Math.PI/2});
 obb(x,z,rot,-.85,.85,-1.4,1.4,2.6,0,1.4)}
[[-10,-8,.6],[10,10,2.2],[-14,14,1],[14,-18,-1]].forEach(a=>fork(...a));

/* caminhoes */
function truck(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;S.add(g);const w=mat(0xf3f3f3),d=mat(0x222428);
 box(2.4,.6,10.6,d,0,.9,0,g);box(2.8,3,8,w,0,2.6,-2.3,g);box(2.82,.5,6,mat(0x2f6fb0),0,2.8,-2.3,g);
 box(2.8,2.6,2.6,w,0,2.1,3.8,g);box(2.4,.9,.1,mat(0x2a3a4d),0,2.7,5.15,g);
 [[3.8],[-.5],[-3],[-5]].forEach(([zz])=>[-1.3,1.3].forEach(xx=>{const c=cyl(.6,.45,d,xx,.6,zz,g,12);c.rotation.z=Math.PI/2}));
 obb(x,z,rot,-1.4,1.4,-6.3,5.3,4.1,0,2)}
truck(2,13,Math.PI);truck(-2,-10,0);

/* spawns (disco + feixe) */
function spawn(p,c){const m=new T.Mesh(new T.CircleGeometry(3,28),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.55}));m.rotation.x=-Math.PI/2;m.position.set(p.x,.07,p.z);refG.add(m);
 const b=new T.Mesh(new T.CylinderGeometry(2.8,2.8,9,20,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false}));b.position.set(p.x,4.5,p.z);refG.add(b)}
spawn(spawns.blue,0x35c8ff);spawn(spawns.orange,0xff9a2e);

/* predios ao redor */
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rad=48+R()*10,w=14+R()*8,h=12+R()*10,d=14+R()*8;
 const t=winT.clone();t.needsUpdate=true;t.repeat.set(w/12,h/10);
 const bl=box(w,h,d,mat(0xffffff,t),Math.cos(a)*rad,h/2,Math.sin(a)*rad);bl.rotation.y=-a;
 if(R()<.4)box(4,1.4,4,mat(0xb5b9bf),Math.cos(a)*rad,h+.7,Math.sin(a)*rad)}

/* ---- funde tudo por material (poucas chamadas de desenho) ---- */
S.updateMatrixWorld(true);
const B=new Map();
S.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
 let b=B.get(o.material);if(!b){b={P:[],N:[],U:[]};B.set(o.material,b)}
 const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array;
 for(let i=0;i<p.length;i++){b.P.push(p[i]);b.N.push(n[i])}for(let i=0;i<u.length;i++)b.U.push(u[i]);g.dispose()});
B.forEach((b,m)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(b.P,3));G.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));G.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));G.computeBoundingSphere();const M=new T.Mesh(G,m);M.matrixAutoUpdate=false;refG.add(M)});

/* ---- banners das temporadas nos muros (igual ao que a Refinaria tinha) ---- */
try{if(window.__BNT){const bm=new T.MeshBasicMaterial({map:window.__BNT,side:T.DoubleSide}),bm2=new T.MeshBasicMaterial({map:window.__BNT2||window.__BNT,side:T.DoubleSide}),bm3=new T.MeshBasicMaterial({map:window.__BNT3||window.__BNT,side:T.DoubleSide}),bg=new T.PlaneGeometry(4.2,3.6),PS=[-28,-21,-14,-7,0,7,14,21,28],E=30.94;
 [PS.map(x=>[x,2.1,-E,0]),PS.map(x=>[x,2.1,E,Math.PI]),PS.map(z=>[-E,2.1,z,Math.PI/2]),PS.map(z=>[E,2.1,z,-Math.PI/2])].forEach(L=>L.forEach((a,i)=>{const m=new T.Mesh(bg,[bm,bm3,bm2][i%3]);m.position.set(a[0],a[1],a[2]);m.rotation.y=a[3];refG.add(m)}))}}catch(e){console.error('banner porto',e)}
}catch(e){console.error('mapa porto',e)}})();
let refSaved=null;
function refGeo(on){
if(on){if(!window.__ref){window.__ref=true;refSaved=COL.splice(0);COL.push(...REFCOL);refG.add(barG)}arena.visible=false;tr.visible=false;isl.visible=false;csG.visible=false;refG.visible=true;HX=window.__PTO.H;HZ=window.__PTO.H;
try{scene.background=new THREE.Color(window.__PTO.bg);if(!window.__photo)scene.fog=new THREE.Fog(window.__PTO.bg,window.__PTO.fogN,window.__PTO.fogF)}catch(e){}}
else if(window.__ref){window.__ref=false;refG.visible=false;arena.visible=true;arena.add(barG);HX=AHX;HZ=AHZ;if(refSaved){COL.splice(0);COL.push(...refSaved);refSaved=null}}}
let saved=null;
let csSaved=null;
(function(){const st=document.createElement('style');st.textContent='body.incs #chb,body.incs #chbar{display:none!important}';document.head.appendChild(st)})();
function csGeo(on){
if(on){if(!window.__csm){window.__csm=true;csSaved=COL.splice(0);COL.push(...CSCOL);HX=CSH;HZ=CSH;csG.add(barG)}arena.visible=false;tr.visible=false;isl.visible=false;csG.visible=true;
try{scene.background=new THREE.Color(0xa9cfe8);if(!window.__photo)scene.fog=new THREE.Fog(0xa9cfe8,45,120)}catch(e){}}
else if(!on&&window.__csm){window.__csm=false;csG.visible=false;arena.visible=true;arena.add(barG);HX=AHX;HZ=AHZ;if(csSaved){COL.splice(0);COL.push(...csSaved);csSaved=null}}
document.body.classList.toggle('incs',!!window.__csm)}
window.trSet=function(s,map){const csm=s==='game'&&map==='cs';csGeo(csm);const rf=s==='game'&&map==='ref';refGeo(rf);if(s==='game'&&(map==='arena'||csm||rf))startMatch();else stopMatch();const on=s==='game'&&(map==='treino'||map==='ilha');
if(on&&!TR.on){TR.isl=map==='ilha';TR.cs=map==='cs';saved=COL.splice(0);COL.push(...(TR.isl?ISLCOL:TR.cs?CSCOL:TRCOL));arena.visible=false;tr.visible=!TR.isl&&!TR.cs;isl.visible=TR.isl;csG.visible=TR.cs;barStart(false);window.__ilhaOn=!!TR.isl;HX=TR.isl?ILHA_LIM:TR.cs?CSH:AHX;HZ=TR.isl?ILHA_LIM:TR.cs?CSH:AHZ;player.position.set(0,0,TR.isl?13*ISLS:TR.cs?12.5:-2);reset();if(TR.isl)player.position.set(0,0,13*ISLS);if(TR.cs)player.position.set(0,0,12.5);nums.splice(0).forEach(n=>scene.remove(n.sp));try{if(TR.isl){__wpn.strip();__wpn.equip('fist')}else{const lg=window.__lobW&&__lobW.get(),m1=lg==='m1014'||isTZ(lg);__wpn.strip();__wpn.sync(m1?['ump','xm8',lg]:['ump','deagle','xm8']);__wpn.equip(m1?lg:'ump')}}catch(e){console.warn('armas do treino',e)}}
else if(!on&&TR.on){try{__wpn.strip()}catch(e){}arena.visible=true;tr.visible=false;isl.visible=false;csG.visible=false;TR.isl=false;TR.cs=false;window.__ilhaOn=false;SWIM=false;HX=AHX;HZ=AHZ;if(saved){COL.splice(0);COL.push(...saved);saved=null}}
document.body.classList.toggle('inisl',on&&!!TR.isl);try{if(on&&TR.isl)igStart();else igStop()}catch(e){console.warn('ilha dos gados',e)}
if(on&&TR.isl){try{__wpn.strip()}catch(e){}wpEl.style.display='block'}
TR.on=on;if(!on){hLock=null;aY=null;setXh(false);hm.style.display='none';hmT=0}tx.style.display=on?'flex':'none'};
window.__luX={TG:()=>TG(),los:(a,b)=>los(a,b),ar:()=>AR,tr:()=>TR,wrapA:a=>wrapA(a)};
let last=performance.now();
(function tick(now){requestAnimationFrame(tick);const dt=Math.min((now-last)/1000||0,.05);last=now;if(window.__photo||(!TR.on&&!AR.on))return;if(AR.on){EN.forEach(e=>fTick(e,dt,false));if(AL)fTick(AL,dt,true);ALX.forEach(a=>fTick(a,dt,true))}assist(dt);hmTick(dt);wallTick(dt);
ANI().forEach(D=>{D.fl=Math.max(0,D.fl-dt);D.mats.forEach(m=>{if(m&&m.emissive)m.emissive.setHex(D.fl>0?0x771111:0)});
if(D.dead){D.t+=dt;const k=Math.min(1,D.t*4);D.g.rotation.x=-k*Math.PI/2;D.g.position.y=.12*k;if(D.arena){if(D.t>.7&&!D.chest){D.chest=mkChest(D.g.position.x,D.g.position.z);D.chest.rotation.y=D.g.rotation.y;D.g.visible=false}if(D.chest)chestPop(D.chest,D.t-.7)}if(D.t>3&&!D.arena)reset1(D)}else D.bar.quaternion.copy(cam.quaternion)});
if(AR.on&&!window.__WATCH){if(PHP<=0){window.__pdt=(window.__pdt||0)+dt;window.__pdk=Math.min(1,window.__pdt*4);if(window.__pdt>.7&&!window.__pch){window.__pch=true;window.__pchest=mkChest(player.position.x,player.position.z);window.__pchest.rotation.y=player.rotation.y}if(window.__pchest)chestPop(window.__pchest,window.__pdt-.7)}else if(window.__pdt){window.__pdt=0;window.__pdk=0;window.__pch=false}}
for(let i=nums.length-1;i>=0;i--){const n=nums[i];n.t+=dt;n.sp.position.y+=dt*.9;n.sp.material.opacity=Math.min(1,(.9-n.t)/.35);if(n.t>.9){scene.remove(n.sp);nums.splice(i,1)}}
if(TR.on&&!TR.isl&&!TR.cs)PADS.forEach(p=>{p.cd-=dt;if(p.cd<=0&&Math.hypot(player.position.x-p.x,player.position.z-p.z)<1.4){p.cd=2;if(p.c===0xff8a1f&&window.__ecAlpha)window.__ecAlpha.enter();else say('EM BREVE')}})
})(last);
const scB=document.getElementById('scope'),scO=document.getElementById('scopeov');
function setScope(on){on=!!on;if(on&&(!canScope(EQ)||RL.on||AMMO<=0))return;if(scoped===on)return;scoped=on;document.body.classList.toggle('scoped',on);scB.classList.toggle('on',on);scO.classList.remove('red');try{document.body.classList.toggle('ads',on&&!!(window.__ads&&window.__ads()))}catch(e){}if(!on)player.visible=true}
scB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(typeof hOpen!=='undefined'&&hOpen)return;setScope(!scoped)});
scB.addEventListener('contextmenu',e=>e.preventDefault());
const _ssc=setState;setState=function(s){_ssc(s);s=state;scB.style.display=s==='game'?'flex':'none';if(s!=='game')setScope(false)};
scB.style.display=state==='game'?'flex':'none';
(function gunTick(){requestAnimationFrame(gunTick);document.body.classList.toggle('nogun',!canScope(EQ));if(scoped&&(!canScope(EQ)||RL.on||AMMO<=0))setScope(false)})();
const SCR=new THREE.Ray(),SCD=new THREE.Vector3(),SCP=new THREE.Vector3(),SCB=new THREE.Box3();
(function scTick(){requestAnimationFrame(scTick);if(!scoped)return;
let on=false;
if(TR.on||AR.on){cam.getWorldDirection(SCD);RAY.set(cam.position,SCD);
const o=cam.position;let bt=Infinity;
TG().forEach(D=>{if(D.dead)return;const dd=Math.hypot(o.x-D.x,o.z-D.z),pd=.03+Math.min(.3,dd*.008);
let p=hitBox(D,true,pd);if(!p||!los(o,p))p=hitBox(D,false,pd);
if(!p||!los(o,p))return;const t=o.distanceTo(p);if(t<bt)bt=t});
if(bt<Infinity){let wt=Infinity;for(const w of WALLS){const t=rayWall(o,SCD,w);if(t>=0&&t<wt)wt=t}on=bt<=wt}}
scO.classList.toggle('red',on)})();
const inCol=(x,y,z)=>{for(const c of COL)if(x>=c.x0&&x<=c.x1&&z>=c.z0&&z<=c.z1&&y>=(c.y0||0)&&c.t(x,z)>y)return true;return false};
function colClip(o,d,max){let lead=inCol(o.x,o.y,o.z);const n=Math.ceil(max/.1);for(let i=1;i<=n;i++){const t=i*.1,x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(lead){if(inCol(x,y,z))continue;lead=false}if(inCol(x,y,z))return t}return null}
function envT(o,d,max){let t=max;if(d.x>1e-6)t=Math.min(t,(HX-o.x)/d.x);else if(d.x<-1e-6)t=Math.min(t,(-HX-o.x)/d.x);if(d.z>1e-6)t=Math.min(t,(HZ-o.z)/d.z);else if(d.z<-1e-6)t=Math.min(t,(-HZ-o.z)/d.z);if(d.y<-1e-6)t=Math.min(t,-o.y/d.y);else if(d.y>1e-6)t=Math.min(t,(HH-o.y)/d.y);return t>0?t:max}
const HOLES=[],holeGeo=new THREE.CircleGeometry(.075,12),holeMat=new THREE.MeshBasicMaterial({map:mkTex(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(0,0,0,.95)');r.addColorStop(.35,'rgba(15,12,10,.85)');r.addColorStop(.7,'rgba(40,34,28,.35)');r.addColorStop(1,'rgba(40,34,28,0)');g.fillStyle=r;g.fillRect(0,0,w,h)}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
function colHit(o,d,max){if(!inCol(o.x,o.y,o.z))return colClip(o,d,max);const n=Math.ceil(max/.05);for(let i=1;i<=n;i++){const t=i*.05;if(!inCol(o.x+d.x*t,o.y+d.y*t,o.z+d.z*t))return Math.max(.06,t)}return null}
function holeClear(){while(HOLES.length)scene.remove(HOLES.pop())}
function holeAt(p){let B=null;const T=.22,cand=(dd,nx,ny,nz,px,py,pz)=>{if(dd<T&&(!B||dd<B.d))B={d:dd,n:[nx,ny,nz],p:[px,py,pz]}};
if(!TR.on&&(!window.__ref||p.y<3)){const sx=p.x<0?-1:1,sz=p.z<0?-1:1;cand(Math.abs(HX-Math.abs(p.x)),-sx,0,0,sx*HX,p.y,p.z);cand(Math.abs(HZ-Math.abs(p.z)),0,0,-sz,p.x,p.y,sz*HZ);cand(Math.abs(HH-p.y),0,-1,0,p.x,HH,p.z)}
cand(Math.abs(p.y),0,1,0,p.x,0,p.z);
for(const c of COL){const lo=c.y0||0,tp=c.t(Math.max(c.x0,Math.min(c.x1,p.x)),Math.max(c.z0,Math.min(c.z1,p.z)));if(p.y<lo-T||p.y>tp+T)continue;
const inX=p.x>=c.x0-T&&p.x<=c.x1+T,inZ=p.z>=c.z0-T&&p.z<=c.z1+T;if(!inX||!inZ)continue;
const iy=Math.max(lo,Math.min(tp,p.y));
cand(Math.abs(p.x-c.x0),-1,0,0,c.x0,iy,Math.max(c.z0,Math.min(c.z1,p.z)));cand(Math.abs(p.x-c.x1),1,0,0,c.x1,iy,Math.max(c.z0,Math.min(c.z1,p.z)));
cand(Math.abs(p.z-c.z0),0,0,-1,Math.max(c.x0,Math.min(c.x1,p.x)),iy,c.z0);cand(Math.abs(p.z-c.z1),0,0,1,Math.max(c.x0,Math.min(c.x1,p.x)),iy,c.z1);
if(p.x>=c.x0&&p.x<=c.x1&&p.z>=c.z0&&p.z<=c.z1)cand(Math.abs(p.y-tp),0,1,0,p.x,tp,p.z)}
if(!B)return;const m=new THREE.Mesh(holeGeo,holeMat),n=new THREE.Vector3(...B.n);m.position.set(B.p[0],B.p[1],B.p[2]).addScaledVector(n,.015);m.lookAt(m.position.clone().add(n));m.rotateZ(Math.random()*6.28);m.renderOrder=3;scene.add(m);HOLES.push(m);
if(HOLES.length>60)scene.remove(HOLES.shift());setTimeout(()=>{const i=HOLES.indexOf(m);if(i>=0){HOLES.splice(i,1);scene.remove(m)}},25000)}
window.__shotFx=function(o,dir,L){const wc=wallClip(o,dir,L);if(wc){L=wc.t;if(!wc.w)holeAt(o.clone().addScaledVector(dir,wc.t-.05))}return L};
const inWallPt=(x,y,z)=>{for(const w of WALLS)for(const q of w.boxes){if(x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1&&y>=(q.y0||0)-.05&&y<=q.h)return true}return false};
const iceBlk=(a,b)=>{if(!WALLS.length)return false;const L=a.distanceTo(b),n=Math.ceil(L/.08);for(let i=1;i<n;i++){const k=i/n;if(L*k<.15)continue;if(inWallPt(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,a.z+(b.z-a.z)*k))return true}return false};
const los=(a,b)=>{if(iceBlk(a,b))return false;{const dv=b.clone().sub(a),Lq=dv.length();if(Lq>.01){dv.normalize();for(const w of WALLS){const t=rayWall(a,dv,w);if(t>=0&&t<Lq)return false}}}const n=Math.ceil(a.distanceTo(b)/.1);let lead=inCol(a.x,a.y,a.z);for(let i=1;i<n;i++){const k=i/n,x=a.x+(b.x-a.x)*k,y=a.y+(b.y-a.y)*k,z=a.z+(b.z-a.z)*k;if(lead){if(inCol(x,y,z))continue;lead=false}if(inCol(x,y,z))return false}return true};
const mkDom=(css,html)=>{const d=document.createElement('div');d.style.cssText=css;if(html)d.innerHTML=html;document.body.appendChild(d);return d};
const BLK="font-family:'Arial Black',Arial,sans-serif;font-weight:900;text-transform:uppercase;text-shadow:3px 3px 0 #000,-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000;";
const mOv=mkDom("display:none;position:fixed;left:0;right:0;top:20%;z-index:5;text-align:center;pointer-events:none;color:#fff;line-height:1.3;"+BLK+"font-size:clamp(16px,4.6vw,38px)");
const hpBox=mkDom("display:none;position:fixed;z-index:2;left:42.6%;width:16.9%;top:94.9%;height:clamp(6px,1.4vh,12px);transform:translateY(-50%);pointer-events:none;border-radius:0;background:rgba(0,0,0,.3);box-shadow:0 0 0 1px rgba(0,0,0,.45);box-sizing:border-box","<div class='t' style='position:absolute;right:100%;margin-right:.7vw;top:50%;transform:translateY(-50%);white-space:nowrap;line-height:1;color:#fff;border-radius:0;font:400 clamp(10px,2.1vh,18px)/1 MFPix,Silkscreen,\"Arial Narrow\",sans-serif;text-transform:uppercase;font-synthesis:none;-webkit-font-smoothing:none;text-shadow:1px 1px 0 #000,-1px 1px 0 #000,1px -1px 0 #000,-1px -1px 0 #000'>HP 200/200</div><i class='f' style='display:block;position:absolute;left:0;top:0;bottom:0;width:100%;border-radius:0;background:#fff'></i>");
const SBC='--s:min(6.6vh,3.1vw);position:fixed;z-index:4;left:50%;top:calc(6px + env(safe-area-inset-top,0px));transform:translateX(-50%);display:none;align-items:flex-start;pointer-events:none;color:#fff;font-family:MFPix,Silkscreen,"Arial Black",Impact,sans-serif;text-transform:uppercase;line-height:1';
const rdBox=mkDom(SBC,`<style>#rdb{position:fixed!important;left:50%!important;top:max(4px,env(safe-area-inset-top))!important;right:auto!important;transform:translateX(-50%)!important}#rdb .m{display:flex;gap:calc(var(--s)*.07);padding:calc(var(--s)*.1) 0}#rdb .m i{display:block;width:calc(var(--s)*.3);height:calc(var(--s)*.3);border:calc(var(--s)*.04) solid #000;background:#1e90ff}#rdb .m.o i{background:#ff7a1a}#rdb .m i.d{background:#55555e;border-color:#2a2a32}
#rdb .b{width:var(--s);height:var(--s);display:flex;align-items:center;justify-content:center;font-size:calc(var(--s)*.72);text-shadow:calc(var(--s)*.04) calc(var(--s)*.04) 0 #000;background:#1e90ff;border:calc(var(--s)*.05) solid #0b2a4a;border-bottom-width:calc(var(--s)*.1)}#rdb .b.o{background:#ff7a1a;border-color:#6a2d06}
#rdb .c{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:calc(var(--s)*2.1);height:var(--s);padding:0 calc(var(--s)*.12);background:rgba(10,10,18,.82);border:calc(var(--s)*.05) solid rgba(92,90,106,.95);border-bottom-width:calc(var(--s)*.1);margin:0 calc(var(--s)*.06)}
#rdb .t{display:none;color:#ff2b1c;font-size:calc(var(--s)*.4);text-shadow:calc(var(--s)*.035) calc(var(--s)*.035) 0 #000;margin-bottom:calc(var(--s)*.08)}#rdb .ob{font-size:calc(var(--s)*.27);text-shadow:calc(var(--s)*.025) calc(var(--s)*.025) 0 #000;white-space:nowrap}#rdb .ob b{font-weight:400;color:#ffc107}</style><div class="m" id="sbL"></div><div class="b" id="sbA">0</div><div class="c" id="sbM"><div class="ob">OBJETIVO: <b id="sbO">5</b></div></div><div class="b o" id="sbB">0</div><div class="m o" id="sbR"></div>`);
rdBox.id='rdb';
barCd.style.cssText="display:none;text-align:center;pointer-events:none;font-size:calc(var(--s)*.4);color:#ff2b1c;text-shadow:calc(var(--s)*.035) calc(var(--s)*.035) 0 #000;line-height:1;margin-bottom:calc(var(--s)*.08)";
rdBox.querySelector('#sbM').insertBefore(barCd,rdBox.querySelector('#sbM').firstChild);
const hpT=hpBox.querySelector('.t'),hpF=hpBox.querySelector('.f');
const hurtEl=mkDom("position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 45%,rgba(255,30,30,.55) 100%)");
let PHP=200,mTm=[];
const later=(f,ms)=>{const w=()=>{if(window.__photo)mTm.push(setTimeout(w,150));else f()};mTm.push(setTimeout(w,ms))};
const NAMES=['Pedro_BR','LucasFF','Gui7','NinjaPixel','Mari_Gamer','KillerBlock','Davi_XP','Thiago.ff'];
function paintHP(){hpF.style.width=(PHP/200*100)+'%';hpT.textContent='HP '+PHP+'/200'}
let medN=2,medT0=0,medBar=null,medProp=null,medEq=null;
const MED_MS=4000;
function medOk(){return window.__gst==='game'&&(window.NLMAP==='cs'||window.NLMAP==='ref'||window.NLMAP==='arena')&&AR.on&&!window.__spec&&!window.__WATCH&&PHP>0&&medN>0}
function medPaint(){const b=document.getElementById('med');if(!b)return;b.querySelector('b').textContent=medN;document.body.classList.toggle('medon',medOk())}
function medUi(f){if(!medBar){medBar=document.createElement('div');medBar.style.cssText='position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:60;width:220px;height:26px;border:3px solid #fff;background:rgba(0,0,0,.65);display:none;pointer-events:none';medBar.innerHTML='<i style="position:absolute;left:0;top:0;bottom:0;background:#2fbf5b"></i><span style="position:absolute;left:0;right:0;top:3px;text-align:center;color:#fff;font:700 14px system-ui,sans-serif;text-shadow:0 0 3px #000"></span>';document.body.appendChild(medBar)}
medBar.style.display=f==null?'none':'block';if(f!=null){medBar.firstChild.style.width=(f*100)+'%';medBar.lastChild.textContent='USANDO KIT... '+Math.ceil((1-f)*MED_MS/1000)+'s'}}
function medKit(){if(medProp)return medProp;const g=new THREE.Group(),m=c=>new THREE.MeshBasicMaterial({color:c}),B=(w,h,d,c,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m(c));o.position.set(x,y,z);g.add(o)};
B(.34,.24,.14,0xf2f2f2,0,0,0);B(.18,.06,.16,0xe5342b,0,0,0);B(.06,.18,.16,0xe5342b,0,0,0);g.position.set(0,.95,.45);g.visible=false;player.add(g);return medProp=g}
function medStop(){if(!medT0)return;medT0=0;medUi(null);if(medProp)medProp.visible=false;try{glooGunBack()}catch(e){}try{window.__netSend&&window.__netSend({k:'md',on:0})}catch(e){}}
function medReset(){medStop();medN=2;medPaint()}
function medUse(){if(medT0||!medOk()||AR.end||BAR.on||firing||window.__glooHand)return;if(PHP>=200){say('VIDA CHEIA');return}
medT0=performance.now();medEq=EQ;try{medKit().visible=true}catch(e){}medUi(0);try{window.__netSend&&window.__netSend({k:'md',on:1})}catch(e){}}
function medStep(){if(!medT0)return;
if(!medOk()||AR.end||BAR.on||firing||window.__glooHand||EQ!==medEq){medStop();return}
const f=(performance.now()-medT0)/MED_MS;if(f<1){medUi(f);return}
PHP=Math.min(200,PHP+50);medN--;paintHP();medStop();medPaint()}
window.__medArms=function(P,tt){if(!medT0||!P.braco_direito||!P.braco_esquerdo)return false;gunG.visible=false;const w=Math.sin(tt*11)*.18;
P.braco_direito.rotation.x=-1.15+w;P.braco_esquerdo.rotation.x=-1.15-w;P.braco_direito.rotation.z=.28;P.braco_esquerdo.rotation.z=-.28;return true};
setInterval(()=>{try{medStep()}catch(e){}},50);
/* ===== MODERADORES: coloque aqui os IDs (o ID aparece no perfil), ex.: ['12345678','87654321'] ===== */
const STAFF_IDS=['91849940','11277407','53302608','93238239','63533339'];
const STAFF_IMG=new Image();STAFF_IMG.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAACJoElEQVR42uz9Z5Rc13XmD//2uffWrRy6OucGGmgAjZwIMIIBzCIlipKonKxgy7IlW/bYo5E9TmPLlm0lS7KsYEUqkAqkGMScA0CAyLEROudUueree877ocmZeSfSFrVGf8/0WtXVq9fq6qpz9tl7n2c/+9kW/wa/5KXnuAVrMryu4HGipv/L7wFCQItLT8IlFbGwV2W42YZK1CJkQyVi4SQdSbcnZMtvbpfBhjCrZws8HrZQEYWVDtG4o1k+1hZTG/3AjLTHZHNrTNambRq3NstvbG6S93u+DEUUdkqoszTlCgS/amtl/yq9mZAFWoNvfrHXMYAFxB2afSg3RthYyHPgv37ZGjBZ5VzaIo0FeY9BS+HWAhZfMiKlxDhxR9pvWQ/5PVyrwIk6pLTBizrS3BhjW9g22WxM1i9U5dRkXj9XF6E/bFM/MMcPCjUzrGt4lsGtCVXMr95h+ZUyAC/gVVmjkEBrlH6lcJQSe3maW/Mlc34+YMEHFKABHygHLMQtmifzPO9YxEOWJG1jokpwQhZJz6ewUIV3X6VSD5802ypiZpVgdya5dls71+0Z5Z6pRbOXeUM8oGMhycn5qjk+V+HoTI1Zbf7L//tV/LL+LYaATIhk3KXD15RDlqQuW6a+GGhTiUM6qgjFHZJRi1DCJmlbhHxDGcAYAhFU2KHeUoRCFql4iPaw5pY37FbUNchtp06ac50prrl8ufz6i+M88siweU9Dmc0tHhcXwozUwuTmyxyfqTKtXwpH5ld4rf5NGkBDlB4BZQmhss9kqcp4XVTW+iJFBCn5TFgWYQNBzZADjBJsA9o3FJXCSbnSGw/R0ZrgMs8X3R4xbbvXGzb0qyvsRdadmWX80fPmvZEQDU01tgcB1fkkx2uG3GSJozXzq7/5/+YM4OUkL2JhR22a/IBiWKgPNJVcTc7MlsyhuEOHBr8aMK813n998pXgAMZShDJhWdOVkusao7I1ZJFSFtkVUUNLl7B8q/DEU6ZwdpEfh2ySvqac8znjRSmUKowXfKZ98/+NNfuVygFsBZaCqv+vT/4AJspMzFaYcJc2FxGI2CYtBsurUUiE6RJQSmHbIhkBq+SbCQTSDitdWzJGCIoeYxub5N3psGF4SjiTg1WLhoZVNrs3mJanR2nPe2ZQO+LVoibnajK2RSRi41ZqVP+fB/iXnmBZegSvQsakX8r0vZeeS5pKUVMu+ExnarTVbBZdm7qYQ1ugqWioaYPnaQoVn5mix1gtkIX6sLmwIyP15+cZykQl1WgbwgmhJMJTe82xhUBOIeBDyRLcAKohIZn3lnIA/p8B/AtOsFnafHmVQ8LLz/WQbA6zzoQJbIswQFtCdsUd2qs+84GmbJZsxziKWDwk7RFb6pWStT1Z0ivqYbEAMW3oWmMxNW4uOz5ofuqGJVPxmPX1UjIpCpUWmutturRhsgba/D8DePXe8L9mMRMCDRE2eg55DX46LH3L0vLaHR3yB7duVtetb+KDni8t4zmeDNkkww7ZxqhsTYbo3twpay7phZ8dNpyYEnYuF6rThh0XK3RZ3nJ80Nxf9BnBwliKsC0SwUKLg2qOys6EQ6ZYY8j/Vxhu1Fk6FOb/FgNwLEiERVX9//4zCxBTSyge/MtgtXSIrBuRlOeTtxRuucaU71FuS3Pt9i7cNS2wq4f1O3rkdxbzdOoAb10DH7ppvVy8tl144Ag8PchnTk1ze9Tlup6MMHrOcPP1Ql1Cbh4apziT40XbIuxp8p1JuTYkkqhqM5+Jyqo41Jc8Ttd4ZR4uaUN7UjY3pWQTVRaKmpL832AAIRvSYenMV1kMAe5LsK0LhAGxwShwBCyzZATmf3crAFKKDrGwAkPVaIK17favv/0i61O2rd0zRaEhLpwaN1zUr7j1ClnVHjbXX99PdllW+NE+ODzOQ5WA2dEij0wuSOny9Wq7KRgSWWH9JmFXt7mwJSm/MTnHYsqhd0OL+mjVl/mpgtmbDstKXyjVPOYKAXn5X7xXC2iM0tCelCuSMdVjlPiumPR8mXP6/wYD8DXkqyzWQzIVojUUJuqECNsWIXH+8zpprUAJuC8F7f/V4sTBTjv0tWfVFbWAXFTR9PZd8c8NLQhfedRb/fgp84f7h2Uo7siNX3rYfCrTaF1482+4OOM+e45bvDhmhqoB8w0x2TKc5+fFCqPb+qw3dSQgCEO4USgcN/TUwcXdsrNQlMseO2d+UwlOU0Jt70yZaxBMbpGzc5qx/9n7dBUsz8ilmZhadVG/83drl9nvPj6ovxmJ0eBXmS74FF5tL6B+FeN8GAi7ZGthcp6mEARUxcZS4DgWcUvhWqBQYByIWdiR/9GCWv8Z9/ftEJFKwEyuas5WRea//mDuvd95vLRWHKx0lJWnZ/TtCCRipuuvvu6/+5Hve7gZxdoOww1r6UyE6ApZkuxIytVRh+ZqTZNMGKyixrJhoQrfeMgwMAI7lwuJMF2jefNoSEyqIyWboiFpTmi647K00bb8l1PvCNRHSLanZHM4ZmWtsnbf8tbe5dsv7UR5gWPZjpuM0PPLuFaqX0UwJ2oR8UOUvQqFnavCn7xuW/THQY1qyJGka5OJ2NKgFI4l2AqUtvEjFpHkf/OBqi/dKFLQulhm4Oy8/rE24ucrZnC2KodiYWm1RNxcjbN+QMkPTOCIxOcVxz/zbf/L0+OCY0NDUlCCk3JN06YWPtYelSs7miBeB1IGiprAhkqAGVgQ9g3BjSvlj+qjbAyg+pPj5g1nZrijHGOqIca6+jBd9S7N2RDJBpd0U4yeRIguyzJuoKVa57J23c416MDFsYgrEcdSuP+mgCCRpWvff3dqAdsiqjWe65A5O+H9yFEmHg3TbDBBxKHREtygTFUbPD+gbAyBtvEci3jWwzYG/RKsW4pAo4AqGSYswQ0CE4hgVQMWclVzruwzawl2Kiq98RBWsWbGoo40ny+Yu/ec5f0dMbjngME3lEMh6IvC1jZev26bIn84oOYDGUUkBaVqMNFo0XJiSj8dD0lHyJZU0TOjIqiKZ2ZrmlwV5o1Ga41nCa5SOAFUtYeHCEJgSVTUoQf38OM7J59UEccJtF8tl5k2v4Tagv1/8s7/Pzr9YbCNRUAAWDhz+eCoJbiORdwYdDosK8MOWa3xyj7TVZgPNFWt8bTgiYuqD8vGQtUMBwFVDwoeFBQ4nkfBGLSAqgRmFsBS2ALWyjp52/Ep7hvMcU/SpWeywPN7h0zQtkGs+ZIetS2JtCcM114kRHstKGh0yZDsFgJtc+5YDSci8daE5qGTvFAKM5F06Dk9z/cCqBRhzNeU/ICyNngGtNEElsGNKGkUharVyInWViUis7//F0MfrDrWvBOWOIWAmRJH/814gGhYaIjJqsFZfeK/tmizdLXzI5qoryjZikjMoc03lAxopXDqovSvbjDvfdrjd5wq8XlNJdBURaFYKr06pcBM5DzOOTZxownEoAJD9WWjcy3iL+WOiKCSIZYtT3Hr6Xlze8gmlXRZ5iBxjXjZpFiNMdriNlxyiUXd9YraswHleajWIL0xwqM/9jkzBqubSThKWNnAW0/M8s8nZs0/K8GpwWJNk9MGTwxKGzwRLAO6LSWXY2CyaJ53FPGoTXO5ytRcTY5GLNNIPmBkiocLv6TK4v+RW8BLcbpS9qgJ4AqEBTKKbNbQLwapOeTiNh2ORUyMqPoI69MuKy5f7/7Ze9+wLDo7mrvOUsb1fAq+oRQYqi8ZUWDAX93qvCdfNucNogND5aWKn0IwtkUkGWIZgk66sqy3Tr3hxtVyc4NjdhlDRhtqvXXypp0ryazphsHzhg2dsPHmEJOPBMyc0hRKEGlRWA1JTt+dZ+1qoacO7jlG8MwIHzs1a75V8pkMDOUgoBIYqtpQwyzto6UIpV36kiF6hnLcV/WZT4Wlty6q1k6X2F+umSnRRg3N8+A8Swjj/yeBoP/RtSXQUPaoASQdqI+wMqLIRBwaoh7NFcWsuKhqjYWqZj5kSSISVo1bWs2//9h7e5Jt7/pDOmaftE+fLbWMFeTxmi+LvqakDTUB5Shi11+Y/sn50erPKr6ZNZrAVkQswRVQIZtkJiJ9cYeOnoy66eaV5ncuXgNX7xDaY9JdKpv1EUzi0gttmpsMasyw6Rqb2QHN0ecD3LQiKoa6jVGIOPQuq/DwUeGP7ubDTw6aD08UeVqDbwy+Nks1BmOWPBFgRLAswY040ljzWZwtc1IEHXGkseIxWwtYDNvUGdA+FEMQeOaXAydbv4zTrV6Bq3rZMMJqacNsm2goJKkCDFsR3JcWC1sRsS2ilhDWSG1qNLe1s7qH7/50lufOmj+bKXGgUGEIMMbgG4PWhtqeY+U/9rUpKsGJOtKkRKy6iPR3p60bA22qriWZLa3q45f3cPO2VsOaDeDckKGj0yCDPtPzsPW6NHXhCo0rFYFSnHzcx4otpePZpCG6sxF7bT3f+tIcn/pBcMNEhWdEsDCYasC8XjIAXxt8owkMaBGUa5FxbBKVGjONMbaWfIaNQVuKcNSW5kpgZuIhaQ+JJLIRWRu2qbOEWsEn/yubA4SAuE0kYtMoshTntOBXqsws6iWa338b7wGKATqmCYySoCGiNpdsPbFQNadsIerYxKs+85UasyEhVaww+sRR/1O6NPaxp4f5y+kK+6Ihae5pCN98aLj8GWOW4rox6FCIpBKciENDW8RcjoZU2u7d2BH78CPHFj/oQ6kzYTa9fpPByQi6VbBaVjDwnYMcGxYa62zqem10QxprPmDmm4u4rtDQApl6hQQaa0U/Q08W+PGP/S9bMeUma3pZYKS6WDUD5r/F9ZfCD5bgpsLSG1Om9cZLG26fWSienzxUei5kSTJkkaxpFss+U9mwWZcK01vwZDjiSGOgTXWxylhJ/wriAGGgxWVVLEKbCuEoB8d1ycTDtDek2NIVpj/20qbLy4+XVkYZcDWZim9mBxf1vZmQWd2dlBtjIWkVUB1puXp7q/xpd0ZuHF3gsbAl2cEFdbBSZbZWI1f1me/rSb7dsSRuIMCAGJQFriXiRjSNv//Gxs/89ftaP0PJZ9+53KcSUdUV8Uzj7its6i+xCYVAuyHMmGbxRJVS0bD5whjRLtDtfQRzRTLtit7lUN8I4XpNaLkDUWHh5AGKwpglxvUCCn5ACQNKUJbCFkHZSiKWwnUtMvUx2Rh1aK6Lylrja45NBv+Uq3JusWLOTRTM/omiedbXlDxNIRuT9YUaI2JQkRCNLTE2W79qHkCArEOXcdGWWfqQSi3dxQECQ9WNk+lxuXYyx3PThoWXXUFUQdah1xfKAla5ZqYWKpzc0iYfHz2vH4va0lytMV8KMbG5g9/e0c6H5kvkr1sriccHZMNX9po25Rvnmw9Ndlk2rg7wlIBlLZ2y3jp5EzXDyGSZasUm4krjjM8B29OR973F+dSOt8ZYeDBPbcLQsD2FVu00pvZy04UuPbcm0MEC4k+huhVWCEIzmvwRgy4YwpdFoXCKdLmEOKLKFTOdq3G27Jvpl+llLzGdkyFMKuySDTTVQJtqvsZgviaDMy/MHihrpiwbl2BprSzBtQTXVhJtiMlm19LpXI1zPRl1s9E6CFvsLwav3o3A/kU23gBxAcclDpB0pSdsm3pbqYhliVvzg1zFZ9bTFHChs45rw7O8UDMstqa5LB6mfazEE8UaY4GmogSn6DO2usmsrfnyVwcnzaejIWluinNBuWzydohEZ1oS21bCTFWw9hhXgRMJSYPWxs8k1GoHE4/ZpnVjs/ndhEP3iVn55+8+kv9tAWWHiaZDauXH3yrv3ropwD+Wx8wJiW7BxBTSsZ22N92LNK/HtOcxOgq2Bc1ptDuPhVAsGPILQtdIFSc+RjOwvIlbDx/n87Yi6ijigaESsWhMhOha3+r81rUbs2+5/amJT4wVeSLQUq35ZtEzpuC4Kt6alEulEKhclXNVn/mQRTJsU58K05sJszodpk+X8JNhlo0u8Kiv//9D6P9xD+DaJFHgKOJxh45Le61/aI4GMjZJbaRmPTxRCJ5ZqHIq0FSNi+6N8sZ0nJVWWsJ7Rs0fVXxmleAkXZZFbBotJa7R0FHHRYcm+OzKLG+9erna3l0foGOKf37IHPnyo2ZtQ3TpxGiN5yjiyhYn65p1jVHZtqlZ3t+dMcyUoKXO/u2xXDA3PG8eTDim6zevZUe9FiaOQuM2Q7Q7wO4Dei8HPoi5+DIMT0H1x6DPQbmGiaYx8wvga0oahuYgO6LJJAynh+DG1ax5bkgunK9wPBEyXVGH5oRDFwZso6MjMxVqPrmUK72tcS6dqciB41Pma6OefnSxKgNtcS5Ph6VveNE8kI3K+tV18p5UWPcGAdWEQ1d7i7oyacyyhUVOVXl1aea/cEiJ2URch3TIJpmwVdc1/dY17//0G1m3PGFlxoZWjOfFLfgyHBip2hAJUpQTSekcmOZ7RkQrsKKONEUcaYw6NHmafNlXdp0ra2u+KWxplht3rtJsfnOC6UHDAweCh45Myp1zJbFOzZvv1DQ5X1NyLIk1xdged+h0bWkeXmR8YNo82pRgzY2brMiqlF67exXt4aqhkDd07DbY29tRveug511I6INAJ5jzUPgLzMJJzEIFFqqoch69z0OU4AgsnIN4I8Rcw1PPGppScNlyuS1fMuvDtmRDliRLvozbFhGjjT4wXPm8L5QiljROFM0znlBcKHHC13ieZjFX42x/Vt7fmpBL+xt5/67lsjNfpW6qwN7NberWljQrTp0295+u8N2KEJhflWugDSQc6kIOKUuJGw2rpiAfrOlL1VKd7/oKvWtDFPbt6RxYtE5XfTOPQMynZXev+miuQnWiwDNBQEWbJRzcUhKOhaQ14dC9pYW1u5bJpmu2Gzq3W3ztTs237/Hu0o6qTRfN/nNz5seeJh+2qY84NPZk1E3JkPS0J7kiEZbmkCJz+frYmmIpoCvk078aGntdEr0xul7Xj33Bn6ATvw3RCOjjwFOIdEHlk3D8ScStB18whwvo4wF6FIgJsT5FZMIQsiEUA6sAiYyiMQqOlu6zCwzNlHhRg9cUkws2tbsfq/kmF3bIegH5UzN8a6bAEcvCcS1SIZtUzWfx5jXqzpVZ2ZSJSl3cgWNTvNCdYefqRvjaPvPBSoXpwRpPqyXKGdr8z4kl8ss2AAdoDdOTCtEcckipl7gZYoxlHEsXz85sac79jOyll5EOzvHYE/ND874cA8QPKIUcVru2SZdrTFYDmddIrS5Cf8pleVOMC1ZkzZt2rxS2bzOk39jAyAnF179SemSiJk93Jbh+JM+DVS0LSrADQ7UaMFeumclCzQyvaZL39dahhhYY7q1TqUt6PPpvaSGyu5twSwir0UbWXIzRPhLcj+S/BME4LBwEV0NQRWaOIQ31mKkawQtl5oeF2UkIRQT3ihZCOoc1J1jLbRqWG9IpmzsfCLjntHw3gGoQmGo8JO0NYTbdeFFL7+JieUW+EAwuVDmZ9ziv1BJWkAjR5QeULu2Vf3j/DtYPTkNjQhiaM8xXZLQjJW1n5oQnzpvfdGIkWly2tCTYXOfSNVnm5H+76fLL9gACWAKNEdobE7Ld0xQ8TT5kkUAwAVS0Nv58YE2fOZHrnXz8MffomRLHJvQjCxVOAYQd6oby3D8xy7P1GTaERbLVgIXuDK9ZVc87O5Pmgl0rFMu6ILUzCr39JAtjbOo2Pas77StKJZ1dnGeuVmUxHpaOrgTXb26Rf5eJyaqYTVtjTLYlY0qN55nqjXrZbe/qxF5ZR/GhAU59f5aoKmNXDsL840jTAkall8DjyRw4BUhdiSROYKI2zCxiFT2qOWGhoEiHNaF4DLW9Has6A20W1ros4/flefq4MFrihVzFnE250tsQY4tS2M8fX3wm8ILqFf2x13hGtZ+cCr4R+FQdh5gI0t8gH/zMrfymrWF0YYnD8NR57hrO8WCxJrg22fG8edLXlJSN0xhnW0iRWFbh8inN4/+ZESX/xStnFHFjlgqVr5oBvJz1Z0MkO5NcayHhDa3qt2sBuVKNCW3wBFSAVCqenp3z1OGD4+qJ/ef9H8xVOFILyBkIkjFZhoBUsRJxOiOKhkxE+rrTctNYjifaU6y9eSMkWsEom/KZOQrPFpCcYWrGcOlmxWtfl9rSnLRuWS21m991hdq5ppG2mMO6xpi6YHWLUlXPsDJmsrtvSxLtA//Zc+hZH8sR0ptSmHIZWb0cib0PUW8GJw/WLKY0jqTeCqFdYI1gcoNIysb1IOIZJKooncoT6WuCzcuRqIZ4An1+lmDMYtajw1ImnI6oFemwrGiMmtVDeXmkLiz9va1uw/4x/eBMLjhw1YbYt6dz/j6jRf/ebvn+pSvg2VPwwjBzzw6aH5ya49sLVU7NlszBFVl5c8VnNl9jMKRIWIZQU0p2JOJ0LRQ4NmcYt5dYT0QFtzvFrraE7IrZ1FU1Z6v6VQ4B5YDqVIlDAqW0y4qqZn6+zAmRJQRYa2pBQKXmm1yxxkjeZ8jXlABjC+GixWg1zFwoTsqqEUq7sgJtcCwTPzLJP1y3Vt60/XLFD++HmfEAU/a482FYxIAWjhwxuF6Na9/dxJbXraQlOcr+ZxVnxoSaNqxuVkSqsHOrpv62LoLyIqItZNIjvbseE59DVl2F1P8j+BeA3Q/WleBYSCyPqD7gzaC/D7VZGK4iymCnwLiKwnlDODWDChQmtQUT20Sky6Uxfx4zYaLaWMtaQrr54uVElC1M5igZhT49Xj21f8T/pFHoSEjV5wrB2Zakufhd27jOr8DxcRicZex8jrsWa5z2NHmDBJYQ6kpxPQaW1cnrjkzzRaMlqE+pDZEQDb0L7N7k8usdDexOhljWVsfliFBDFqMWjXNVzptXOwfQQMlnVoIlxOol1E58TdlRxAIj1WKNMc+nKAqxFVHspUqdgLI9wrpIzfMprMiq2yIhaTwzzx0mEP2Om9SNjc3C574R7JOwar3osgQPPFQxZ8fV1PZOE+/bbDM5JkTPL5C4diO6dyvd4cOsiBlWdMGKLk1vvyF7y6WYjncgsRn07CSqRWG6DdLyTiTxcYx+CpwvIos/wlq4A1K3gXUdBNOItILsQYUKmKkZ9KjBWhvCTij0oI/d4mI1LWBePI5YLqbto0TW1tOTPEhPxmfrDou1a4TCpGF4jrqKz0wqonrPLJofFmuMjswEDyGwPCuvv2wZm8fmIF+FlU2qbnweWahwEjC2JdGqx/z6Jt7VnFDbGxOqLV9lfrHKQHdaXrOuUa6rOcZa6OSEiYjvCUXfUKwGzNW5sqbgMawNMyWfirzatwAN+B4jUZtmpXDaErKrI6V2TxbMcwsVTliCawthZeFUQszWhEU88KuUvBpF31CyLSL9Wd5dDcifW+Anxpjgys28trvPptGVVmskYM1NCdautWRLczXeeX2a9isiLN+dIbq6A2IJyPwTTt9mMtsKNG2D6Jb1ODveDg2fwsw+gN5zB2pVD2rNFiT+IbAuBvkUauZbqLMnKB89xeT3TpPgB6iWNITfhdEOhjKoHBIeRBlgUWNChnDCYHemoP8SJJZDps9C9SFM42ux1vw5dRdfRGTteSiPUT5nsfesWZyvcSLh0lmqyUSuylnHIRaySCZD0rOlSy5ORS3mC9CSht5G6XXgdcuy6pZ4SDpci0w6zNodXVhblhuOjaAKNYYSIbq3d0n7mBBEoLHtBLtSBZbbBSKSQpqTsnO6xL6ERddMhRP61TYAASoGHfFwXEXaColbH5UNMYfWiE19LWBBlmomtbiSjkhAfaXGbKCp+FA2L1fKLNH1CdnoCLHRRR6rc9XbLlwOHZc59L0+iWreRGrnp6m7KE+49TTBWA5DGT0+gcSnkeTNYLWjz/0N+tgspllB8tNgSjD9ViQCtHwIsT8EUw9hRj6GKlaZ/NYUU89XObZfc3DAZvJAjdbC04R6DqJj/ShuBnowsSqSPoep+XBCo7oFVvdhon+CxGfQ1jBEQYIjoIfQkz9DJzZgx6Lsu3OIoxNq1FUmvbJBltnCyukS+20hUheVNUHNVNZ3qusu6IZaVYjXCRdfaDFzXluTRXRbUtbs6FGb45axbrpaUTFw717zWFEzOrzAg1t71BsyYlIP7+UvzpX46Qaf90Z82qbj7Bsp8pCNRBOudI6WePJ/Bh5Yv2idP2GTaIVLFoXTkwXznOuQDgmpis9MscZoyWPCDyhjMJbCNRB4AfnALJEkhhf5+UyRgxe0yScWamZgetoM1kWsjUFOiNQbQtkcWq5E27+L0UmkrgPiTZDNIMn1YL0WzAGk/HXwPUjkkfgtYNogPo80fRSx12GOfgT93J3YLV08/4+T/PDeMtMlIZuI8PjJ2txIRYXLE7akhgdI9T6HSTci5iqQyyHWgthPIbMFzKTBOOOorMYEjeCfQJwexOpALA+hDmqnUXnDkfvGmSqY+G27Mq2trsd8xaSmijKwok7dtq1dPnL5Crlu3UrouNAmY/tkGg3u1hjmTI1SWULJ8BJ7qi2lCYWFf7zX5Idy3JerydmaJtcZM29zbeH8MMdmPQ53ws2FNENnQvzQ9ylVNQsVn9n5Gic8/SpdA//r+6YARVgc93iuUOW08QikhrUQcKLoM2aJuCGLpKfJlwOmfU0p5dJb8ZkNDJWX8f+az4IgoYs6+V2UJGandd3efUEtftqzOtcpJHYQibwXcYoYR0HodajY7yOh2xAVB9UDqYuhqR7it6Ksa4A0yHXAaTj8JoI95wjtXMvRn87xgx/MB919UdW1egXVcB29TZVIbq4mL4wFx1TBblieXMReXcNICGET6PUQDZDMScjEkca1mMRt4NyKxDZAeBuEsogVh+gazFwVlXuIyojF9HhgK4HmVEAqZpico8lS4ralaW7NCG0NkNxRR3hTCHtlA7p9C03hATowLM8YRmcgHhXueR72jPFJ25ZoYKhaEO5KqdeOayY7C1y9xedtJ1r4yaTNcwFUVAi7VGXcCyjkqgx55pcEBdtLLF4KGsqahX6PtxUtxoyDX/PIZSKyOmLTiMHURemP27SnI7KyEshMzJWWujBrbUVksWYGGsNy+aXL6OxpgFhYWa1JTcu6NNK1AvwAc/J9sPAAkikBazD+HTD+cZj9OSIRCK8H+0bQWQTBWIPIxJsJnprFubSH4T0Be+4cYfXObjVlknzz/pFPvfji2KETOWv6so3xFd0pu6GUq9AUCkhtaMAkrkNMPWJFES7FJLYiDb2oUCNW7hhq+p9Qk/egJn4EZ+5Bjz+NzN0Pah0qYREdG2Fh0qKa99i+WxGLKEaGTP2xWe7cP8o/Hx7RR/YfM2Yl5a7opI9atwuV+id0hyG5dpiYU6WuEnB6XFESUIZ2o0VnorI66ZoeW0jNaHMgPceK6bScadsRvmR4yn/YaHw/oKSDpUR7tsKo/kWLQa5Ad4KLq5r5XJmzxqBti0g2zfpGxbZTk3wnBxMGAhsivqZsKVxfm9KuHvmyq8jMVDgwOMc9njaFLU3y72tGcmvrzQePTPIlBFyLzLIGYfkyRSlviMTBtARI+HLM0e+ijxcJyoITehA6Nfhn8A+9SPk5iLX/FLsPzLot6Lq/RLESKX4cPTaNuiBCeWAK75CiYdtqvvrg/J2PvTjxgVSM3k3N8nsD58o/+PdnvL99xxXtD73x6nYSzgB6ch80dmH0PvB/hLidWPP3ERw8SPnEHIuTL3Uy1SBfBKrCitWC6rEw7r3odW8htv44F09UsFOK1FUb8W5/EWXALCG52hMpTPtm/7ExdUm38vDPncBuqENC1+IvfA/SNi0XBURP+7iiuHa1LB+eM8tnikv+99gkP3G7yEz2s2dRmYHIdNDoQsZXlHRtCZdZqHHS/0WqgS8DQDbQkuFisVAEoATHMxR8KHkWhWUNvC4oUJ3RHCAGbo1MxTBTqDHsB5R2LVfdg7P6snUNXDaal5mheXP/Ba3qg9duD5E+6H+wlNdcs9XCaMPMvGHZxQ6mKwGdO5GZEpWjT1I8pkh2WxinivGmwN6J1XUa61yFU4eE7HlD6vQ+Ihe/Berqqd1/ApMAd1Wc/LkOfjYlfOZHZ9ZP5aqHY2GyCzVOPjPK78VC0pYM+T3ffvD8dYNjjZ/96Hv7V2Q6l+PJCFL4U1TxKfQ5xcTjNc4cgemSxXRVUATkiwajobfVEIoqsmVDatMCZnQAWX8xWfcx6Lsaf+Q8Jq9pTCka5s1mx5Z4yTMTYZ9sa8YQXw1+ZzPG/B3Ck4gyVPcU0XUWW9Yr9AFDPCSsqQfVZHjinFAXNf22S3TG4oCaxjk5431ztsYhL5BCLGRaJ0o8M1Nl4RcCgl6O9z0xdkajNAc+VVGIUeh0XPoSYdVZKDHihckXEgwFNhXt4WlNLerQvKtTvhQL0fbssPlZW4L+i1cL9VGJLpZpL5VNccdGJ7qlV5id0YzPG87NgMpr2nst7M0xxL0aM/Ag3vFRlC2ErxDsZf8ey34blnUYtXiG4EyJM2cCTo1oDhwB71CJ0MQM0YuSOBdu4fADbfzuZye++9PHz77DSBB4RuZrAUULQjVDruoxF7apr0+qDVPzhT3zx2av7qvrJd3XBIkInD/M2a8WeXQvnJmH0aLBcTTxRJiWthhr1zTQ1mZz5EQZytCyJYKx5pHomzGrdmCGHqN0z0mqBZuCMgyMUogIDc1hLrz+Kuviay43mB4H6cpinv8ReCcxnSEsr4Z3XhNtUvR1AWVNW68iBBwYNFQCitFAmuqKsjocSH0JGV8ocyrpSs/gHPcOlTglvwgU/J9JHxb0N/O+qsd8fwPv39Ehbz84yne2rY/80Qfe07Lp7vsXf+CIxHQJ31TQKExIkVyWkVuu7JXrnhvmu+N581RPvbpxYtawul3wPCINUaJTEz4nzy8xJmtaCICOrLBshYFEEpENmMEfY0U1kR0xZNU25h/KMfC1b7FwsMzkbAdBuoXmzgZSjQlS2TCITarOJrJ+J4983uHLn3niaT9YLEXCqr4lysUrM7wlFZHlcxU5ojU1S+FqqIUUCceRmCemlFk4sarw7JMkMlcQWTaJmlkkFY/T3JGmpauOusYsViRLNbB44kiZaqjM5oaAxSK0pHzs5QYzDdK6Caa+A5OKcBgyDsQ907B9u91y65tUctuOAJN2MW2NePcPIYtF1KoWiLWCWcBtMEjKYbES0NKncBtD/OxBn9N5ziwUOeWLlLSFV6wwahkTCtmkpmfYd7zEo68aIaTOZqXl4OoK3k2bZcOqdnhkgP4jJytfmP3q5MWRKI3lqpnSghcIVcVSeMhEZFVrEsKWyUYUDZs7oDUOjguXroEH9xna0sLwjNCYhMYUjM9qlrU4SNqDrusxp/ag6j3MllaCxRLWmQm+8MnneOGw99VY9Hir8dHxuNUejsfq69LRtlR9iqamRnCjfOnXDvKjZydvqUaYj9qquS1qLp8pmgN5j0HHlrinTSHQVG1FVMDKVc05z0ghZtM6kne4/9jckc5n/3DttW/ejk7v5ODsOY6czU9Ozc6+MDVf2StBoCIWjZMFnn9xlI1bb1O/HcnD3IChob4KkQdg/npY8RpC8Qdg2CY9WOaGN2SQTA08QxBvx8yUCO4ew2oOUFf1Q3w5sngA0QF33SU89nBt7u1bqCtvNnzzR1VOjvO0pQmbKLowb4Zn/KWwa1z07CiHxos8FVNLxJG8/gUMwLzkArIh1mvBdyHT1gaJrCEiNFQws8fPVb/mG0qBpmpAB4ZqEFA1EOyfMH+1WDK3Xr1avXOxIK9NxA3rtyn8GszMCFk3YMVyi60rffwK4Cha6mxa1nuweTUEfRC7G9O1HDNQZeHHC4yla9x9SL97wVMngwpVxyJOIUCZnNMczu1crEwMlKpMRC2aC4qRglLDuQU9iNHMRuVwT0puLhumj0ybH8QdIiJLXUNa42HBXMkc7a/nA+dnvMUjC+oLZ4s0v/D3ezo0eCGb1HSZfTNVDoiF1ZFUu8VCqZCxz0+Yu0dq6rfXN2sOnoILbIPbrQk1/QDW/TtoHQF3AGdZAzrThT90EJVKoyYtJFfButFFtW5E6xjBxJOEZnN879Pwd98P3nH5WvlKEMDfftksDszz/fowG3Mxzso0qv48G2OatqE09892cGjc46kxGOkPsTtvGMxXl8KA+UWSwLBNlqUQNDU0AZYvzJbN4YhFAwi2JupYJl6pMKvB8wNKGvyaNrlzefnp/afxr+7mvSs7NbLdwRoypEsBOzcq2pp9wjdtBL9AMDiMinsEy9uh/s9h/j7obsZM5Rj7xgipjMVDhwKGZ4MHwlHJFqpmmKUmU40IU2X2dqbUtRta+OjeMf0nMyUOaK21AaIhyUYs09AQk82n5s13LPkvJMywRVYEVfWZ70pzfTYq6x88Z94iopUFLrbCMxTyZTMooDxjClFojlim0UDg2MRbYlx8cAD6NwnliuHIsGFD2MaZfRYpepjwR6Hun0CSML0HO5IkeH6G/COTJN5Rj3Rci8lPYWQfoakqB78H330g+FJbq1y+vk1Cf/WI/m4+YLAuSf9shMPVKeb7zvD2FDT5QNEwuro9+t7ibHns/JjZP1TjweIr4A++ohzAFUwmyuqaITcyJebUIKnpCvsXKpzqr5P3Rywazi3wk4rPrNb4ybD0eAEF1yKTDMuyVQ3qXcvjQWrnrzdi+pbh75tAWYqGSxzUinr8WA3KBVjbjOl+GxL5BBJswLiHEH8Q78FjTB8SoisVX7hbf3dkyjxsW0RKPpO1gKKGqq+XHotVc3KyYPaUa0zVAoo1DXGbdG9a3rg8LW84PMPnR/IcCtuoJfYt0ZAioQ219U3yW+/YKJ84Ps0BT0sh48qqisfMSM48XPHNLAYTsaUxE5ZVYUfqa4HJuY5k0i59maisPjxqvr9rg7q4NGM4MS/EAkOmQeOsTGFCH1k6b3puqYYR6ULK09idPmrDr4NqAPsh9Fg3p74wzOy8zb5xfSoiNJRK0nFwxvy9DvC8CPmSzTg1zGyEw+MOe0cdHvN8CuN5/8mxefPEnMdEzbwy4ugrygFmyxxqq3C565CZLph9U3n2Wkrc9jhXhh2yByfN3xd9GQu0qYRt6v2AUtSR5myMdfVRNvY5QecN7++GDX+GPvdFmDWo/jA6G0AqikznwMwDzYh+M5gLlrqH1Ub07OeRPHQtF47l4fRAcHtjkm0LFU4ZQxC2SPuGckUvNX/6Gr/sM6BYUhAJDGxtlk9c0mZ+52tH2XY2xwsxa+kaGwvRFrbIpiOy8ro+vhnUwBFDwqErV5OzhaoZebkzybEknnRZFnNo7Unz2vkKx0dyPJyEnlX1vPaZYfMXQ/Pcv3/I/Lu1zYoTxw0Dk4buaSFiDoKxEd6DURkwPwGGUJsuQ1m7MXo1pvQxrHgPM4+O8sh+zRnMXFOUCzZ3sPznA/xwrsTRuqj0q1lji2CVhaka5IIIVR3Di9Zonhgxz5yHw8IrZw6/osaQKvghs1S9KnqMFXyGx/LmiZkSB4Zz8qBjEd/eyp/URVhrIHBtMpkoq2PQtj1rvfM1H+4m87oLCcr3w6FnUGsjWC02Ji+Y0iSS1tC3G4l8Fqz1GHse45wAaw5p7MUsc4j0Ko6dsagPsbEzLdeWA6ZEsGIObb6mWntJZdx/CWUxLP0cs1GXL+d3np7kc2dzvBBRSzI0L3cvrW+S3/r4NfJN7YNtw09Py10PnOG2xbIZsJVEshFZnwrTm3RZtiwjtzTF2LFYYyATNqu70nL9uhZ550KVyZpmsSfFzUfOGBPPQH3YEKCo5gx4s4h1O9h5xL4FeB2YeUzpaYyvwH8QFl5EtMP0+DyzPpya8L+zb9T8p1wF2lLm8kKFYQFLC35ZM+UFUtA18aiBLuEVNaNWCNfwL6ONvyIPoBQkotI1WjCPlX2mbCHqBRSmimZvzTO5K1fYX1doEmHpOjypP1+pmdnGCFuvvdh65+t/LUr2gjLB2XuR6QVoFyTjYKYWYUUGE92AOBch9m6kehgpfxFmzkFhBLwCJpRFWrOY5gW6H/bZ2MLHHhoxb7OFaNUwrwSn9t/EOkuWNj9sw6p6ede3DnPDqRnujVlLmw/gBZSTIYkXq4yNThm66oTnz5sX9w6ZP0mGZZljEXct0s0JdkZD0mwL0ZhjWl2bTDpKqD6usIW+jjp4/oxq2tJsPt5VZ1Inps3pvGuv2NkZMDATEGkJUXt0BHHfg9P3aXTbtUj0vaBux9h3LNUqpAChLIgh3bNkvfEQHRWX2fF5Kidn+GbIIlXxzIwWvLAt2YxjVifCdJ2Zlzt8bUqepmCHiYZqS8KYr2pfQMQiKRaWNngYyHucDwzViCWNK7O81RXN3jE+F7JNsjXMZd1d8pr3vsVp27AZcEtUfpLDTgrqggswDetg4QVo3IDEb8DCxsw+hzn+TgpHB5kahsI8FBbB88GRAluvqWMk28vDR45yfFG+agtREaMQ0OCp/wqwUku/o6+O3T0ZufmZYfN7CzXKYQU1vaTN87KhlH0zdWaRO766X/a+biPfv+lCtWm6qH9jrmKOuI5k0mHpu6CT17fVwXzRkI0YWuKQdCEaFTJtQmE+oKcbwrZKjY0KM/NmxcnhFK+90aGpNIkarzH7IqiEhb3/IPGWgzgXfRFW/xli/RaYAkY/h6QOEHhxWvoVN1wgTD7OulQdvbYj4XzNDMYcWjXiO7bE65Xe+KE31L07V9B8+ocLD1SUzGrf+GKj0orslGb2lXYOvSIDCLtk/YBSvsJgfVw21on0Dy3o+40xQTYm65rTwg7HfNgrG3p6LG57VxzOFQlmFIMHDf60Re9NGurWgv41JPO7KDT+wD+S3/tN1MwCh5+Bk7M2JxcJKtVgxrVM5uK1sVBDTzP/8KDNTx46+9GJsnk2QKpJl56XCCfRxpjatljRAzWfqvPS5toKupJyw4Fx87clj3LCRumlruGlnsSXnr2AwkKFkyXPTPzsBd77xsvUVz94o7z3sz8yfxdxaWxNcmk0BCHbcN0WoX2NjdTbiBh04KF6O6jz65BsF5x+CvnxDLddAoOD08wPNZNeuxIruUB9coax4x6qCFEjGCeBFD4P5Tsg/UYkdDOGvwX9fUzdHta/xuIdVb18/yA8O2QeaQibzdNF2W8giDt07Orm3Vd98M3c/fc/JR1e6CvVmDCGQAuebROh9iqHAEeI56rmXF+dvD0bZX3RN6MTeZ5VIs7QAve7tn6zK4R29ysu+UCc4bsKODEh26YoDtVo6BSoE6AVJInMfY7Sw19l6K4qqg6iTSFOLgQcn/crE4s8c/mG6BVtXWkOTbv82dcm3jEwXPyB7RIJWaTKnpnK1zgfsWkEcJSJX7tS3fnzAf2GkkfZEsiGpbcxJlvb4lxuMFpA1QJy2mPWLDVuYgmupXBDFqmwRTadZOXPHvQJxQVPSaHOpj8VocUPDF0JaFsu0Oqg28NIeyeoq9DqBqAfY+7AcDcNyxUtqyKsiscpPTXBwc9PMRbLsu6yVfS81kcaopiOJpjbj/+TM9RmTmM3PUlow9/Cig8iofcgbXUQ/STbdJWzn4OODFcMLsjPI7ZpCNkqlRG9asP6DKbrMuLBN4k4NEgNy2i0Uf9Z/v4V9w5ar6QOEBKClEtvX728ww1JZirPnmUZeV08RGeuxtnFGmeWx83WGz4Qp3DS4/TzNVa/Po72DNl0QHKXYPqvB+fvgK+gn/0bqkcCklc107jLJTdQpLSgaWpK2Js3dvYMlGJ85p6ZW+54avq22bx3SEJivIByYKhYQsiYJRWQsC3ZqSJ7JwrmaS+g4FhYriJuKXHbk1y1uZnftZVEl6XllrIvk4tVTiNgC7atiIRt6lyLdNShSXyRdW1yw3TecG6Oezoz6rq6GOm1TcLGfrAdQzCjsVIlaNgA6lOI6UdMDPQIyn0W1ZBDr70aC4/Be6YZmIOZmSJzp2YxcxYNq16P1bwTZZ8gmJ7CnwBlLOxUDok8gxl7EIm9BZOMojoj9FizxEoejiW9q5usN9UC3Dpl+ndf1VtXf8GVnPrBt9k7JPvnqxyvBSxiMKUKE2WDL6+GB3jZgmZqzLYFTO8ZN3+UDtOHgQCpbutU753MB6PLErS94+0hXFd44ZEyvSsEo2zstTZmnYvp2Azm7YiJADayZgXxLVlUbY6pb5zB91O0benk3oMBP7xj9A2HRxbucIGQI8oLjPY88zKgWQ3ZJKuaeTTEHTrsEJH5Msd9jR+yiERCNKbC9NZ8ct89atYaQ9AS42KFOJmIrFysmAElOCFbkrEQbZbCbYuaXTu6+XfpjOLZweAnCZeuctVMLZakA4OlbEGFbax6H9q6wPkEmDqQEkII5HWQDUPdtxAJo8fuoy5raMor5mqwaDSHToxT+9xfouqaaL30Uup3NBFbfxxj5VHaMPHtKqHqCeo+dITADoOapeoleOJgkWen+UxbMthV50p/wtAZUQWCx7/MsQFD3leDfqBLCIjGUgaHf4GkjPVKdfiLNY41R9gpllgRh/pYSLWu62DZTWtIXrjOkH1NnLP3VjhzLmDdBsFtt6AvC/EViFoBpoyo9aCnMKluZPFR5m8/R7UspDau4a8/O3T6Gw8PrS2WKyPRkMRKAYVasIRGO2ppmJS9dH+3a0tcAytsk9WGmq2IhBSxVESW10Wkvz/LB07M8fWKz3QmzOqRPI/kPDmTjbAuG5G1SomTCbMq7tCxqcH83keutW/LZoSf7NX35apyNunKMt9QSoSkqzkltrcA8ajB3eliOr6OsBaRBYR6DAoRH+gDLoHad8E7SbjgoGcN82U4P22YzCtOzCiOnM2b+WePybJUB5GLdyNqD8WH8xy+t0bTGofIhbvQ47djWRbVIYtT++cZKqnjMyVebIlxSWe9hIOFBR67f4Anx7hzsmyeK3lMiCxFtvnqK9cjfsU5gAB5H0ZzPNrfbD5gWbiX9nJVXAz92wx6ZyOeG8fOnSMdVZRRpNIaf2wC1bEKIw2g5zDmKGgwZgA1tMj4cWFwRtO6OMKilx9IxpdwhnzNDJqXBSUEkiHaCzVGbCFS8cm9HOBCliQFk674zNoO0XTIrNzcIn8wkuNh1zaZa5fJncdnzNfGhaeMNnqhwsm2hFzemGZbT4qbe+pYs6nX4sXzmq8/q99UCBhOh+nztBQyYbPKUYRfHDEEDRarYj40/QdEJ0A/C9brMMyAURgzjzEDiKQQ568wMQ9Z9QDNs4qWReG0DZMFc76mWWxMWRuCsIEuBdUfIhNVpo8oTFyT7utdwkAKoxBtpnh2guUNwnMzpjnjyurr+0mdnTN843m5a6rM3pLPRKFmhrXBc20yPpSUxdI0rF9Ga1gQMNsUZ2tVMz9VoNDZYK9KWgHRDQ246VbiI8MU80JhzhBP2kSyBr1wGon5EFoLunWJc28eRKpV1OAsA3M2LwwGJLOxFY8eKX8IW6guxXvUS3Kv2uDZFtGXYF/Ukr6f41iSiIWkJepIU9ymfXO7/GFXlNV1EXPBli712n2jfMVSEk6GZFnEplEpsfMe50PKJJUS+8SMufuh0/LDwyPmZ8moLEuFpde2JaqN8eIhaW9IyKqgoti1KaD9A+9ARzYj3mlw3wXyc4z5FlAAcxbk58CDiD2ERN+PxuBGj1A+B+emDZ6RBAKFkh5raMrU77jNwZw+iQzDoSeE1m5N/RVXouNTiDuJPjmP95wHtjA5Z1a86ULa6xPw+DHMi1P8zUKVk9XAzGMwSnC0Tc2GaMlnvBwsqa+96gagLGhMsTbsUD9X4ujBCfPwvnMSPPGTBTV0eKYO19AZh8ePwsCLNVqjilizizGjiDqHRFYDVyK8iAnPE1kcYXJEuO+Ad9+2VaEV+8/Vfp6rmjMRm4xjgSVoWwhHbBodJTFfU7AEFXelNR6SToWxs3FZ3xhj67om+c3rl0vXmtVw/VUxHnuuxlBOHgg71HmByedqnJkvc8zT5F8ScLz9/CJ3Vz3mKsbMKJFQa5zL2pNcFbalruqbuZRjrXrTlsDa8IevJ4hchMwehuxHMP7nofjHkH8GwmHEPg6VJ2H8NBIcQtsnUXV/hXizFA8cZHjaZjxnpuer5lgxx+jVN2dX9TZMUtnrsTBqmJ6AdVdEUFvfh1YlxHGhUCTcLCTTPts7DCvXWZw5A3ce5guDi+YeX1OyLMKuQ0YsRBWxLQt3oczJiiF41Q1AXoJWnSJ+Q4JNuBASUjmPs+N5njp01L/n2Rf1sbMzamtfs1gnJw2RhYA29BLefGQGIs9D3Tao5DBDP+L4j3w8HwysqFQ0xlUtw9P6QduSaCYiq2KOtGajav3mVvkD1yJd88m5tmQSDt2X9cgX1zfJbzWG2Lo8wxW7+1T8wt2G5b92EePPT3HyuEcmwbaEQ9dCjVO5Gme1xrcENxGWzkKVIQ2+rYgIWF5AwbYlGhbqWhJc1Jm2N1/R7Vvbf38jJn4hZmgYVnwY9N9ghj6HPjiLEMJKajj6OIwVYM7H+AVougxrIs/Rz/8Tdz1X48iMOTZT4uCix0A2Yq1/+3ujLYW9cyyOgipD52ZD7Irt6NQfISyH6knEr6JVjWi3JrLFZfKUx99+37y4Z8L8setI2rGIW0LoJXVUCUNdqsryqSovlHnlHsD+lzYDnPM5cPEYn55uYV/ZZjrwqHiaQmBRLSoZfepM8BFbyReu6YaeHsXRF3waJhWuWLgjMyTe81UC60qs2SLxpM2PnvGYrTHa2+C3XdYbuu6pI15y0TMDM2UGlYBrG7s3q964s0P+MmbRuqyeWzrrpW18hsW3XkQqnZaUXdM0bQkI3finBCpOW/tT3LIRTs+rxIkpnZgsyMpyhClbTLRQY3g0Zx6NOjSzpNitQpYkM2GzOu3IynTU9C3LSvjSTp9V723DpC5Gn5xFLrweoz+JjP4UpmqEQgoycRbuPI4zVyW8PASRMtJzIdbMGg7+9ce5e0+BfdPy9ULFDGsRr1YxuV2Xhj8cK+d4ap+hucGid5XGuaqJoOl3EGlA196LdfA+Fp+Ap5+AxjU2akWcf/h88Nx953idkiXhqYgtjQajL+lWnxWDOj6qv3Z0jn+cY0lS3ryaHuDlF0yDvRbevDXgd4qLTE+n2C8+VmCoaE2t6rNgKyJNMdlxwyaJppuEO5+FmQVhRbsiWDREuouYttdjTT5PbWyB508YJorygm1Mz0VrHF4Y1Gen8mavpZaEEUOKaKlqJs7Nm7s2NMlH4g7t7RmRuRwU5o192TUO2TfXoVa/GRP+D4i3B6cvTUPdeVoqNRxtYSvd7wgrA00lQCqWEheQqE2TJYQSLl2tCbl0eb28YWOb1F3Wq1n57mZouobgeBXr4nVQ/DYydi/BTBUZ8pkegfNPFDn5TIVUxibeFqDXd2NzAyf+0+e4Z+8C+2et73qeyRc9xiZLPKdreL/2hvCb0tMVBkYMhYqhZb0ifOHFGPkDUN+G8W9gzVsceErz4Flj9pzSg9/9ceVvhkrcn47IiorHjGcoKAsnYtO4rEFee27O/KS0wMREhWfL/8L5xNYrbguH+FXN8s2mFNsnEuybz3DCg4I2eEYviTN6AfmYQ4toUbkqq/r7FE8fMCglbFopJPoNpjuGpD4C6iSh/DGsaZtomJ5iDdrrIBq2rz0yHNxuFL4Ck4nI6ohDY9FjpBrIQsZl1bJ6krfutuw19YZIF8iGKyH0DsSsA9UL04cwPctwGsbpjBRIacVMztQFWpK+oWgropaSkG1JNBuT9U0J2bE8zesvXa6ily3TdNyaxG+4Gu+ojbO7HWPdiZ07jhmp4dgWk0fh9u96nB3VRMKKvq6A8O42rNSbefaPvsXP90xytmgdNH6glRL7/CJ3V33mljdZr//AlXLBoT01xguCrWH5RiHUuhyT2I2MfJTaT89RGQk4MGA4NM4BoyQoiAyN5OXh2bI5XPIYjzhSn47ISu3hDRXN/WoKxykQT6dY6TpQ9RnzzKsQAl7e/AhweYSv5OvNYM2TxQBVpRbgBMR9KGmDr8AJKZLREM1nZ82Ptq1xXutWNI5lSMUUoYhGbYliOm5DglWYpo/hXHyICxfPkn1BOGFp2uMB0Q1h7n6hdnlOcy7tstKA9rQUmuPstDDhyQLP5XPy+lhNk7rMgR0rIdiCqEuWMnKVgMzvIGf/GtP3Zizr6wRP51AoXItMY9RsmxeOGxftWEvCVh1JrtrVJ1ywMiB5bZpq/FK8w4bYtUXM4jeQ4TLz+6t4Z6t4ccX3HhUWAljTYLG+WRPeFEZSu9nz8Tu447GxxfHAfsoygdsQU1sOTOq/jYVoczTx67a5H475AaNz4AewerkhVh8Q5JuRhmcwRw9y+oAwXNAoH1Y3sOmuU/z+mQXuKHtmOjBUfI2/UDanHCEeD9ERdWiuZJmxYoQrNrNNyA5HmfjxHI+9ajlAk9Bv2ghqVVkMVU0q5QS9eUsGK5gZBY5YWIGmgiKStGVZX7d5x/XrDD953NDXpuhKGWqe4FYNJpjHMI6wA9PyEUKX/T7Lq2WWr1aEuzXZeAuJb57vCnSt2p2W1wzmuCdh0dUal8taU7KjLQmXrtAkt4QxFyxD7JsQ+6MYOQ36/qWBQrFLkeW/i7z45+jeG+i7+S5y3y3i2FbbbMm0VRNy+cvVwIhF4641wtY2TWx7lFpiO5VjCRJXLaAHH0VGNdMPVhifgBUXONz9UMDh8/rJvnZ1Sb0F7Rcr3Itu5uF//zRf/emZe5yEFZ/J+weMkaAWmEVt8DpTcm1Pk7n5psvjhFrmWbtcEUtplr2rmyCXhsUwSj9AkDcUjcNs2eOC5XDXCZ4ezvEgCI5FPPCpZMOs6k7La/I1Bm1FNAFdKmGcQoTh6hTzxjJaK/EV5hUpib2iWsCKKNfGmqTNqZjYB29r/a0P/MZlq07uOd0/XZZ9MYcWBY4BXa7J9PWr+eM/eLNKHDyseWxAhi5cQaourNFViGsNyYNI9nKovAj5v8UcmqQ8Yhg6ocl2upw7GhBMFi7GlvqRvHlYa6nVhVmbidK3uV3qbtgA7TeEUBctg9qbkPjvgvVjMF/F6P0odQDRT0OoCal/LfrAPuz+NK1N46SnaiRiFn2tSlKukTAmvmW5kuVxTXh1GKv7AsoDHaSvK2CO341SFv5YgFOETBMcGhR+8pQ+mEmzui8h7vaLNXW3XMPDf3GOv/nWsU/mQ9bgdD7Yl3FZdUWv+u3JnBk0grYNkRWNsm1mokzXamizIVYP7qYQxjVU9g7hrLkAu7aH4smAXNGQblXc86K5v6YlVwtMDoPpa5B39NVb7/BqphgP0SaCFKtmpMGSzVubrI+kwqzJ1TirfWozFU6+agaQgrrmJBfaIYmELNYeOzLD2bHinkTEdIVsUlWfBTFYH75UfXb3miXG7/ERASG1sdPQnBFCSmHXBagV6yF0HXriD2B4AHMoYGwSymXDRMXmS98rHMnWSePZWfPURFGeiTimoTEu29Y2y8adHYbuXRbqwhWY4J2Qehuo/wjlr0BhBKlVIDeKWDmQPeiwQjW+Cb3nBKo/Q33nFKmJCo1pIR02LG9TtEY0idUukf5tFMe6yby2hjl5PxiN6V1GKJijPA6f/aFh4JzGhCSUdSR97SWartsu5ad/N8fHv3jwDfmQGsyX9eBChRPJsCxLx+TC83Pm3omSPB11aG6Oy/Y79/FRo+TanTsVKIvK0Tze8AJuvIjS25H+BLHSCRrKFnVZYf9JGnI1zgWaqhJCN6+Q77cm6c95MjdW5ImaLzkRYxV9RsseCz1prmnPWNfOFsyh6TJP1cz/HhK2/rd8MYFYQGxZjFsKEYbPD9aenZstLHpKCkZLEDbUb2yR171+g7o0HoL79hsWC0KgNY0JobtBaOxV2D0G2egg3Z+F4kGk8hD6YJnBAeHIKUOqTfj0I8HP7z9iXl/0xQvZkizWzFg2Jmt76+SWq5bDhl0Gs6seE/5tJPoWqP0mDH8XRquIKMxsDk4vYuZKmEoRrP0QOYvquhX9fB6Wx4g1T2FPV8gut0i6mvi6CNbyreQmltFwQx6O/gwzVkNHw9jJBCN3z/CnXzHnnx8xn7x0tVxVrkjkqvWaDR/YxB1f0PzHL+67oeCq4XJVTy9UOIVgFqsM7B81n5wpcyBm0fLmLfLJg+M8cmDW/N3pUzx7xbXhWxt2WlRGwD+qiXZHEHcI2n4Tp+0kYX+GSCBk03ZqbkpvzcbV+qxj1nWk6GurE/YN6XvP5eSneY/BSsBMZ4JrV9fLe07Ocfv5WXN3JiJ9ukZtrsap4NXoDFoe4spERrqKnowlwtLZEJZNK+Nm+9Y2Vuzuk9b2ODx9Dn58mC8vVJnY3sPKDSsszo0YelsU6U0Kc0kGaf5L8HeA+Us4OsXzP6rwgz1gh2AK4WsPm8uwMIUqw4mwdGYisnpDll+7dg1svkph7e5D6v4crDeD/yH02TuRMw4MehgvwD9XwTsJalJj5gKsSgVTPQnpAdSK1+A9U0B3hAitLCDhIlZ3lEpqPeWxfupvmEY/eze5RzxKpyDZqlgYKvJXf1qd2TMnn0hFWL6j09rR26C5/B39fPtrFn/yj/suq7hqpubphaLPmDbUNHheQMFA4GuKgFRrUv/8iPkPNc1ixWNmaiS4/PqLVKPjKSaGAvJzHomVhaU296YrkMjDmKmAzi4He94Pd6al9d2vsftCvuGR0zJa0Wq24usZbcRbU8evXdOnPuT5Rs4t8HNfS7EWsFgz5CoeQyW9NMT6X5UEaoGkgWSGZTWHxZQxvTsa5E23XqnouCKJmskx8ZzmhfNCwjXsWsb7G+OCDcwvGC7uhfplAWaFjcQ+hJgPYeSjyNAA+7+T55lTQr5khupWS+ffP6bfVx+VjekoKzMRVrdGzWXrW1Xf7u3Qe4WNXqEw2asReRsEPwF9HFUMYcZ9qrMaxitE20NM5A3lcUNqwZDMG5QfxRQOQvsnsHd/FP++MMHaBNaW0/inm9GDK8ncMAH77iE4LCzMC7ZjGHrRZ/x8lZzNWcGolXXWWy/ZFtC0ppdv/MDlz7+6f5vvqjKBpugxZgyBrYi+LIluCa5rk1EKp1Bj2AjaGLTjEn/qkP7I0z8NHlqLzw8eg86s5o0dGrvwNXT6M1Dfj7Tvp7S/SndWaGwFFRFm5g2Wwa2PmY2Di9xbH2Xjb11hfWhVi+axoxZFw28eHgs+LyIqZJOSV0D6tf538f86+Fpnq1yTSknv1b1y6TuvFeovCRGs7GD2mVme26sJBK5cI+zsAycwzMxDMgLrLnMI7+5Gt38MkT8A8yTK+wy5H4/x0NNwbIFju/qt3oOLwv37zBujEZqbYrJjbQO/8Z7dUr9tFTS0Wkye0UQmAhyOoFMOuLsw/iOoqXPUBoTh06DCwoQVQWzwy5rj56C6aIiWPCIZGyVFVOYk1vob8fcWMRMhdH4Z0d0affqHBPsNuZElttDPT8BnfhJ8/cSksLWLrW2W3PS6K3V05a+t51tfj/Jn/7R/m4kq7WBiRY8xAXEUMW3wfENpialEvDUhlzVG2LapRf1u0qVnrsTRxhhbsy7rZvL0bVpnx4PZgHRWUV208MbzJJMVzPIbIPcQ1rhieBgWFgwHjwacnhEuXG1FGyKm4cQEh67vU393w1rDyVG496g5UqiZIQO+F1DwAgqTZZ6r6P91XcD6X411A1hRJ9emGmV5Y5SVm5YJh85BiwqIWtMUjgnjeYi4SwR82xJ6VivWXm3RcV0a1rWhmzaBXoHoZox8DnXuMCfuynF4UuiuoyHdovinR/UtibB0xhzaPCMFY8Sfz0vf6CQ88ZzGW4AgpwjOVEmVH0Sa6zGJt4FzL2qmgKUtVL3im9+q8PC+YGZ1v4om6hSxhEXzFpfZQY/zex2CEzlc+zmcC3ci1Q3Y26vohe9CGcysoVqCO/cJ395jPjofyLGqx/yylLr0gzdplr1lHT/8Yow//9Leq2phydkQzdXMuaYoFzRE2TJdZn9tqSNKO4pwyCbVmZJr/tPN6vdXNULKtXo7krw7FWZDf5t1Q1Og493L4ILLwtSHDC8OeAwMW3SqM4TXXIGJTSFjExTHFF7VsHdSODPHsQ09dkM2Amub2SXa4FjC2CKMLeAFylSrAfM1n8WCx8hokX2++Vd4gJdjf4tNa1Od7Dhf4O6wouXZ0+bFYpkVbWElw9MOEyVNTIRVjYZIo5BTQqUm5M9pamfKRMqLSOgwpFciygX1CMGeE0wcC1ioQG+LTbytleHjxWxjTG9Nx2RlzJXWsmb64Dn9FVFqbX+PlT44qjk/a1CBojpikVh4GLfexbS9A0k9jTNRZPywoaQU56cZV0rqVl8a4scPBRw5rimPaR5+1mf/IY11rExX3UHYEcGM3405vICqT+A0KF58usZn7jUfVSGcjqRcfUGT9f5rtwV0vnM1d34tyV99/rk3l1wZ177xCj7DVZ851ya9UOXkfJVJEbCVqLBFXV2ENZ1Jua4+zMqwLQxMGiIu9LWq5I2bXS6+po66TTsJXZ3CKY0ig4rBGWAxoHN5AdN3K+I/RmxWKNWEkXFwAxpSDZpdm+HIOeHOA+arV25Um4OSYCBZ1Kiyx6SvKM3mODRa/gXaw8MCq9O8ZdqXfa4iPVs2hyMODd1pWf+tF/iHbz7o//HZ8zirM6w9PAHfe1pOP7ZPHzl2WjccOUvIrUB7TKN6UtDwJiT3OKI01twA5pxP2ReSyrC1H3bf3L5MzaoVhZliK2JMNKD5fbc6H9jeI+kHDujJmk8lGZXofBmOTRjKkzYNs3uJZlLo3tuw7EeZ3eczPisolzpXCfc/4FV+ftT81gtn9B2uJa8NLGGiIiedkFWfmquRMUcJRsuEAsNzd5S4/Ss1KnnB8+jprVNvvKpb1txwUcCKX1/LXV9L89efe/Z9i66cLlfMdMln4qUp5OGix2iuxhQvjYN1LUmlwtKbDNMTUiQLZWk9PYUuBhLYlg5tbIJVu7oJ3/I5rO4/xDfPotxDNDia5qihbXOc2twoocYd0KSwS4M4CwGNnYYrbrXZsF7xyM81n3rYfDTkSvKWq6zt/R0BpaJwZITRwKJqzeOemuPbOVj4FxvAy3+QDdPgOmQWq5wWUI0x2bKuUd5/Ypq79k+aT9ohom/cqP765Czcvt+829Pk0wm1cqrM3vGS2duQUBu72yC2rQlJXwJP/S35eweopTMk01UaA5/GJlD1FRJXaNbd0MbyWMjtj9Vab32/aetqsfjqd/zKU8Pmo/OeHC/XRJ+YNA8UAimOFUxkbtqOpycOkKy6WBe/iWziaQonfI6MCKOLZnK2qg7btok4DvGKR74xYfW6FvW5qmFgAjrEIjQHU7PC9x+AR86aP5wv47zzMrXl+q2i1m/SZN+yhZ9+Ican/uGZ356z5WixbMYqAbPVgJws9SA4NU1ZZGn+b9SmIR6iM+xQnwhJZ9SheVWTuiQeUeGQ1qGtPSEueO8GnCs/gJYbMCaPUMbEfWRVluTyLCeeqLD4Yo6m7T1I2yUE5j7C/S3U39xCbXSB2z8X8P195oe+JWUBKZXUzsveGmNkX41j07LoGQpmgeBAkS948gvgAK0xWWcgqHjM1EdlQ0+K125opn2+jDo+w1e3t6v/uDxN35dfMDu0UKuLWGsuWWbf1JpkTTphbyzOB1z4htVEKuNoR5DlvwZTexn+6TjFwKbl8hTuJoW9JUOQWo0+s5f6SIG2m3qIxet54R+mGS0Zu6aUN50z++ojbBwr8MR4UZ5YrJqByaIpnJm0V3pnjktiwSF+426akwepnwooaxW3bbrWNKpNMwUzM17gqVMz5qe+pjZT4vB0mfNR36z0KvA395knzy9wXzhEnaOIv2ad1dt1RYCz+zLu+vswf/+FJ39/SsneYpWRasC8F5D3DcaAsZaaZXwRiDk0ZyOyrjkuF7bF5fKmqNmxtsV6bWPCsDinuXhHI5e+rRO3b5EgbBDOgfcZsKso552Y03kmvvoEZnaeFW+9CGvjf8DoU0h2IybSxcK3D/Ctzxc5tcBiXVKtmczx/OCcued1O9W7G314YX/A+QLDE6d4etDj3jGfo/9qJDBuQUdCrih5TDq2xJdn5NbeDDeemDYHt3SpNccnzdPX9fKJnAcvjvOPtiWRubI5sn84+GF3vfXWpjqLJweCr0YWFzenxmpE1THoS+JuuIK6nijB2fPIQgFn21ZMw68jpgWxThNk+zAdfUhdC3VNwvTJCgfOVB7zhEJLWl3UmZVrj46bLxVrjM5XODFdMvuGirYJhk73JqccGm69npaWI2RmPdpTFvMFw/C8GUaEwEhlLG+eqATMRGxpiLqsi4UND5/m21rw1tTLr920yl69YqVP5Jpd3PU3mr//0uN/OGWpPYWyGa4GzNc0uWCp9XBJOR2skEXCtUmnXOlNR1ixpl7et61Vrs1E6bZrGtd2uf6mNrZssAjmz0G9QWWikL8L3ADxVhLc931q9/+E2GqXpvf/R6T/1zH6GTAXgNOC/8yfU3hynkJV0L4JDy1wOJs06z98jfpYVBtu/7lnxFEyssix53P8h5Mlntb/mnLwy+4iaZFckea2nMfZWkDOVkTXNsm1c0Umky7Nl6yw37ixCxarcHyMR8sB09rglTXTQc2YE6P+U4s+A+NzJhifk5WNRtGcPkLQCCobJn7h9dgNDVB+FkmuQZw/hvg1qJTBHHuC0iOPUxudY01Phng8vv2FM6VHD06aTyuNDWLGijwWaKpeQD5X1uemfbtSHR1cJwM12t74JupWniaTL1CdVdgOyzIuW+oibK/4MlPxmTaGwHKkaUu/qj99Hn9Th3r7uy6zQqtX+6Rfs427vmDzmX988hPjop4qlPVQJVjSNdRmiW5pK5QsTSK1QxapeEjaQhaJxqjZuqVdXr+iERIWXHhdF9e+I0Z2cZLpI3OEYwbVFUAyjLi7YKwe/fNvIvkhnOtfi33lb6GdQah+DxPuQ1lRJPdlnOQ8iW5NZzM01cHqJt2ytV3q9w3AF58wv7Hoy5mpogwPzPGDis/MYo3pX4gSZoTqsgQ3VjSz2uC1xuXSBpftvmDKWlStakKvuUhINQnDp8yKSFw1zBbMwWhImmOutBhLdMUzs0VPRgsei0lb+jMzhni4grRY6PmnkPZbkcY/xugamCmQMlL4AvqhA5x6VHH8uM/oYJ6+tRYPHfb3TyzqZyfLPJuNyLq2uOxarHEm5bK8La0uXygGp/La8hfGx3vl+CLtN76R0LJRstPzxDyLlqxBDO5MiWpVy0JTRC5YWc/2KzcJnSF6rtkstG8KCF99Id/7tPC3//j0ByeUeqZY0aO1gAVPk9dLzRZKCZYtRBxFVAmOAicbYV1jjG1daXV9Z5qWQhVCxnDR9WHmhqbJjfukmhXuJge6e5HoezDFgzD6M1TPBagr/goa2zALfwnVM5C8CnvqIeT5/0ThrlOcf7LM4qiHVdLMTQlHz8Hte3jo0TPm4zVYjLqq+cy8uSMkJjVVZG9R/8/FoV9REugtjXQLJSLSmXDoSkdkZWNa+hdLMha2yS5vFGt+JmDn9Q6VsjTriWBLPKnalcYpl5hcmzK/sa6J2zqzcnUyyqpiBVWbh/ZqgfCKDNSvRqa+jnHbkdDvgH4ecr+H5cUZfWKcu583PDspx2ZzqqHmV3j4uP6cF5CvBizEQtLak5Kby76Zqo+rjd0pXrO20dySDNF7cMb66pmhKZEDoy0rr3kn4c1zNJgJ6rBYWDDkPekuVZm+bJXceMMW4dwZw7atQuwCjX3xDfzgzz3+7qvPvHvaUvsKZT1U8pioacrmJbUcWxE2oB2LmGuRDttkV9fLey5oU3++sl6uWSybsbJHbGiegdEF8qlqsW76iObRA4ZQFVo2KVTvpRhPQOWR9i9A/W2w+AXM+N9DpAmSNyN7v8/8Tw5w6gnF4JTFmaGAkfOG4RG457DJD8xyYrps9okSy1ISHi/ylMEElRKz01VO+b8II+hly6kFnG9w2WKEIBAqaBO+tFc2uMpYi2VoC0PIwAXvjGJyio6q17t5GZdcdaF17RvfEElceWOIK6+yufK6kNrQb7Oyz8aJgIotoJZdCaEm0C8gTjti3Yr4B/GeuI8HfmR4Zpwnpwq8kIrRp0PK3TtgPh91pTnqSNNCxZyaq5ijW1rkDxfKnDw6Zf6xUGN+S7fa7numbaho3Xd+bL6Ye/ZYz+or34W7XWPPnCfpWYRtqLdYc/UVUMoLUc/Qco2Ns/ONfOf3Z/ns1598Xz6kBotVPbZYZczTmOAlrQFLQdim3rXJOEpilkhoa6v8hyt6rQ8NzOinZsucLnqMHZvmn3I1cyZf5XwkrC5syQojc9CREto7AqQrClIF+88RdmLMHYj+PkIEE89iH3yKc98a5fanbe49pV/cO2JO7Z3g4SOz8mLIls2Og3tq2typENu1SM/XOB61TFO1yNzJCk/+Szb/f3kLqGmCuQrPiwepEL3RLM2TZeOvbFDZNV3Cik5F+7IAa1sry296A2s3CWvjUzQ32owm4zR2xyifqvDjr1d44hmPwVHDsnaImQAWDiOZEPr8YQgdh8h1WEwy99ADPLtfMeUxni+bwZa0XLTosfDiIH+tbHFSLr3FGmPZiKw9M8+d5xbMTxFwbUlXKpJujNE3vGgeG62ox4ZmiiOLTx3cvnLTm4ntsoiZMzTVFL2dQstqi2gpoOVGC3vrrfzzR8b4+288ccuCo05FRbfM1zhe8amEFDhLfQkoAUcRqY/JxvoIGy9o4y/WNalrbj8cvOnYLF8ZK/DETFkOVHxmNVLzDeVYSDbtWKGSumBY1yukthp01w6o2YhzC0YKUPtPmCfP4r+QJzQ3yexTeR4/qnhySP/85VkLg/PmnmTI9GRirN/eBq0Z2Z5NyFYDiWrA3OQMzw1XlzZfXi0DMEDNwJzPqFdmZCW8LRKnYbRs8jMVElOewkpZ+NLIA/98lj3PDzNdNdz5kyp/98XS+154KN/VHtbNlA3HRkzw9HHzjdK02bSmTVF4roap5Am1RjHF80j9LlT1CFNPPc/EiCHkSnuxZAr9nar3yKTcO7lgnnNs4r6W8oWd6q8nCubp4RwPKIXlG8qJkHQWaoycmTN31Udkw0TBPJML1LmB2fKzQ48+f/W6de9QiStWYkX2E01pdMrG7ndwNr6Nb35kkH/47pPvmLOsI7bW0akyexZqS9NNbbV0t0+60u4IkYRLV8aV1Vct54s3rVWtX9yjf+PELN/wNLmX5yfZSiIiWBFHGspVpjYvkwvWN0K2D6zNLkRcWBhBnPUQGkPOfobSowUGjy3VIo6dU5yagZkio3Ux6d/VI8urNdOf9zkXIMHJOSbny0afWeTBkUXzcC7H2eMF7qryr5smar0SdfBFzdzRHF+uTTLeZXHDnMX540N6z0PPmKcf+snMwJPPz/5w34HKzx58zv/+kTn5th0hfGpOvr1v0AzferG67MLVlkqH2XRmHBqiEFJCebhKakcK2joQ+81oM0h08CkiBaGsISxmWUuTcGLCHF8sy0BdhDUNEdmUiEiXJYR8LaWaz2JgqPqakq0kmq8yGAtJy1yFI7mKOVPWamq86D05+OgTF63uvjlet2s3XmIA1d2B0/oBvvGbz/LlHzz9G1PK2uN7QdE3lGcqjL0U71ECtiWRpig7lmfk9Zua5GNvWse7tBK++rz509ML5vZqQE6Wqn+hsEVW1FKSiEDNI7euU924dYUhtMxGD/kYySMmAN2MxD30nrsYe9EiVzWUtDCX1+wf58zQIvd3xMzum9cZGauQvuMQryn7TObKnJ0o8rQqYI/N8MSBAj/U/OtHyb5iWnggMKY5XJ7nVLaJ9RWYLtVkfKqi9vpKShWYriLzVc/M5SsMWopQscrYs0fN0OuusC5d2wHdTYJfM7SusUg0aOwVSWj6COgbwYnhJH9MqlgklDeEjJBssDg+aGbjDm1rm9SvzxTNi3tHzH8se0w5ivjKenmL0QS5KmfrIrLG0xTCltQVPIaXNIpNKUCq41Xz5LnHH163tnlnQ/0Ff4AyG/nxR7/HP9351CdGjfWY7wXlsE192We6qinYCoyBuE3Dpib5GIA2+PVx2dCUpOHnp8zXnx/lExGHem2o2UI46tBkKVxbEXlJVsc2mqA+wa1XXCxMnjNMPqdJdSrEqUKlDdWYxBx6hKmTht4NwlwRPv2Q+dLBafn7thSXf/w6WRtuVfx0P2fwYbrIPiPoECQnpnj2nM99YVmShDG/7MGR8tK3BTi5IsLNBYvhxZycqXrMVzwzW/GZrfnkAk3FDyilw7IiE1VrAt+Uc1Nm9+CoYTYHjU1C204Hd3c/NLwHMe8GSSCmA5Ndi92dIx3N05EpkK3XeGN07V4nG09PUT09L9+NutISaKkGwZJWQCbMKmOJX6yasdX18t6+Jt4+MMsPABPopaYVbcSfCdTBs889vqYnXte47wf38YXbH/5UKWRPhkVnfUMxYlM/W+HQy1zKbISe9Q18uOqzMFvhUMgmOTJvHo4ouSIckuzpWW4XwbKE0FJiSGxpXL00KMG2lURiIWmNR9Wqq3ZIeugFw8lJobXJEG2x0PMxpLsJff5JGjbFGZwL+My39b7Boty7o42/eOs2Ltk3DJ96iC+dGuXb/U3qA+cXzN1GEVhV3AMV7mi32dhXx9tzVV6s/As0Af7VBiDAOsWtySzLSjUZL1fMlJal+rMB7fnk0xHp68rIdSOL5uFclbM9aW6aK3F+76h8L2LLLm9esyKqcbMeOjMDKrzUNm6+g+S+iKmC6urAvXQHke4NbN5whvKox/NHmUqEVHcYU9fXwNtuXisfSYXYPV/gZMLQvaFdfvvGzXLxI8fN12crHFJCyNMvTSYJqGKMqYiafuSBp198/siZZ/JKnc+Vg7PzFY4tVDnl2qSbIrI96pDtTHBlY1y2Dud58PQ833MsYjWP3OpG3nNtv2x85DRfrxlZjIRUQ8KVzpAlSQDXkYyljJt26Us4dCZtevpsc+WmCy1c3xCUIBE1RLsEf87GWr4GaRgE0tz+NzO8MKG+kY2wbms7ux4+zb47DvKOMzPmh3FX2o1B+5pS0WfUDohma3S2Ncsu5WDP5ThWgAKvZhL435WHBVbBpZvr+XejLo92xdUN2/pTHzk1WrkTEXy9JEpQ8ZmdLXFYBFUXlv66iPQXPUZnqxys1UyxOSUb4wFkjIeVGIKUvTTS5dz7Kd11AG/vGarPnyJcVyCopcgfHscNfNZ36tTKJt11/QWsv3IFDQkgmxA299qbLtvpbL3hAlN373NwYNx82raILI1dW2ouRTBxh/ayx2RVWfOLngzky/q8NvgGgkyIvrAt9Wub+KCyxJ7M89xsiYMFj2HHIh5oqhta5SN/8V77LfkCvHjGHBKFpJTpbY2aS6q+WQgCKmGLbEPU2tRd5964c1n8LbvWJbdce30nzVf3Ew6GsRcEW2uia2yCqQBr1RtQsSkWfvQi544bcnrpf4Ut+qpC0Q6byKkZvh9xyMZtaZ+vcKwWsGgEHY6S1Y54cz5H49AeDQjlDNPmlzY93EDJYWIqI3slZ6y3vnflJYePTKE1nm0TrfnkBCw/oMxST3+PrylNldlrgdsQkS3ddfKakXlTHEkS6x7zSXsO2l4FtQG8F8YxEw5nFzQnTsOK8bOsuaxMdHkP0QsbaEyvoC9yGUQrsPAj2qbOYM1NIHMlZs9XOHHKprneIjVY6i34MhxzaHXExD1NwbUlbQy64puZkBWkVmXlXUaLnizy3HSZ/dXAzEfENN53mtflPXKJEMmQRdJAYAsRPHj7lfLec+c0X7jPfG5Nm7wv7qrw9rVZioUQ01X7LXbIJRpSZFxD2DG0ZqC1ySfaXWH2scPkBjQtKy2MCcCyscM1jJ/GlEvYnk9bveLShNlUrbCpHMB9B82fTFXYKy8dKt9QKtQYNqArillLiVupmFmxUH6EUsyldZlHpFhhbK7GWPWX0RxasBjOVxlc1qRet2FbHd/9yeDTjk1ctLGU4PiKkmuTCSmSZZ/pmCut2hhvfZP6rRWN0plyl7T7lrcaEiscaMig7NdgCrPYfo0jeYcfP6cZy5mnD0yyY93wmLVt9Ri9O2z8q3KQuBwz8SO8Fx5m8kiR4QGP86OGmSJMV8Sk4iLrOtVvzizqA+M5nqo5slgLTC7u0FHymYg60lyomuGRRR7O18zgZIHnappcJszqiSLPeJpCxqXZtSVd9sy0rymHLFLxMB0zUxBOG0YqPOwNm8KfvKP1D3e8JgUjC+QG85w8McOZuRpH52qkXfBa4MBe6O+ChTIcPiNcfZHHshsVurURMzOH8ioYkyLcrti2Vjh+1nB8VvH9ffrDw3keCDRV1yLpKOJhm6xrkwFBG+NVfTO/tPYoMVhG0G6IjOMQT1ZZNlLgqeIruB38iwxAfCzPM4XRBR790G88Mz1S4CE7TLToMepVKDgWcdcmU/QYi9g0lD0zHRfTcdXmRGd/u+LJF3L0tcLqGzqhXUN2M7AJ8T7LzCQ89Jyh6DHZFJf/X3tvGibndd13/s59t9qrq/cNja2BJnYQJAFuEimSEhmRJqk1lizFdiw9kRw7yUT2ZByPsid+4kWKJrZsa2LJsmRKlERJJENSJLiIBEkQEABiaazdaKD3vbu61rfe5d58aCDxyM7zaGjSFjNzPtSH+vDWW/ece+6599z//39jTwbLU4JtaXRBoVyFPvSzBK/6HH0Jzi3AaB0uV+SpSmjGg9iUZAa1ex3/9J69hbsadfeux16d/ZPmgmxbrJmT83WOKnASDi31yMwt1jmZcGhtT8gNniWFiZJ+riXFTj9kIdCmpFdPxGNtJEQZ9p/goX94m3z0E7v196sk2b2zQvm1cWYnoGsLrN0G6XEYaIOwvur0fAK6d1vokzE7+w3d62ykI4HV0QeeAX8GCjksMdTKcLkoPHJKf265Zs4mbdrrEXOWwit4sqUzzc1LNU4v+uZkyqEzhoZnS0EpHGWJExvl+0G8CKCSxu6JuGnY56B+s2oAANciyjr0VQLGFxty0nJwVQUnv8LGijAuCtWTkdtzCdlQDWXKViTyCemn2rhteaFBWhn6ew3Jygq4JdiwA8vein/8z3jyT4aoJhzWtEtm1yZL7d5ice2NFp0/0wvXvheJwFTnwEnQ3Cw05w0pB5K2bPJ948WGRtqV7kqdibwXrb/zxgHapbSn7oe9pxf4kyim3pWVW4OYUtHnQj4hG7uz8s6UTacOTbixVT7YiFhqxBQ9Wwq1iJkrpY94thQQYWRWq3dtsvofeCBPplDENzbTg5BrNrR+vJW263ro2uTRPpCkd7PLptubSG9pIZtM0Lo2TdjaS2U+z/Jz03B+HO/G61C1CRZ/cIEnjghPnDPfnq1yqBIyYQxRxmWNq8jfuV6+krRpX2nIUDVioi0pe5K2tKVd6SkkrYFmK97W6emb17are0s1RmpGzbi2yft1RhpX+hh/rQxwNYWEBh0KFVckV4/MPBY0r9DpxGTcLLm6Zq4cMNqUkAFbTGpXF//bu7bKjVsGLLr6HFrXN+N2dROGGtXbi8gWNClsO0suq1la8qmV4MwUjLiw5gTsHRmlZd8C3NyHbLkbt/0Inj5PuASLKXjnzgS3bNXbn3gt3O6LBAslc7xeDjkxeAJj2VTrZun6bvlsuW5Gzy2ZP52u8nLWlXX5BP19aXPPtjbu2LczxxMHS9WpMi9tKMj7RpbN967+6djQWO1sMnV6lj+esb27mzZUCTMKayiif4sheUOGOLcX2vqgdRB16TLuZZ/66RKVpxdYKkWUVkCCWQrNkGmF1HVdkN+FTD5PpQQXF6ElLTunK+blIGZFlFh9ee7J2KxZV5DmQ+P6qa6curUUMJLzWJ9P0V/w1JYdmahrw64cW++5gW9/+RWOjjX+g6Mkoy0J047pXgmZeNNqgCiGRsByxjNrKjHj1QYV7RG6dfLGQ7ua/GTZvJC0aX9wqzx80yZwErA0p4kqAU55kdZQ41zXSdy8F0wGOIq17ze574s3Q/EocVDGL84T1qs4roXX1oTq7MNkH0DxLnThOHrXn5NVr7MuO8LE4AwLFYv7rhUGx4w7n1J7VRTjOhBVfT7yTpqLDeEL+/nOXM38qCkhA44tmVZH737fnsQd9/76zbgD69C/+Ui68cPKHxwYi3810tQci4w2hJYSL+PRG2vjr22Xe9+1vkE4IrDNIXlDjLRnoHcjptEE1s1gDUDnq2DNkmwv4W0NacFDWjuxm69BCmsg2YxR6zD1b6MvnKEpr9jZYzg0Ji2Wwku5dNrKpG7ukd/ob4ZLRUOtwUzCMS2RpubYklmbNHfc0x9x/Sc+hHfnbzD3+D/i6PHGAddVuTBcBaYohfOmcgTpVcIGk3SkzY9lSUJU1meddgjqDvOWFndzq/zc5jY+arQkTYR16pLh1XO89tIpfcheibaGYxVy0zMkeRnig5jhryPmBXTXHkx6mPjSCRJdMck1Fm6Lgqygsy0obxNGJcDagsp34GxqIX/jR1hzbS9DP3iFTKvDptZVWHVXHjY0a275xAaq0xV+/zH9/GjZPGk7kopCU+1Jcfsn7kp96sF/kMdqm6f8g1foFMOaLpUrNcztM0vmYNlnNOHSkrbpynjSG2san7pTfb4QGJZmhbwJce7pwuT2wVge6f73iHUH4t6IpG+A9jxWbwrVa7D7+7FaN2AqU8SV5zFyEnP5G8ixpzn3WMCRi+BakEmQyiTk3QXHbN3ewqc/fZ/lpSPN0BwUIzV1aYXvO4pM1lF9791q7Xj3v/sM9vWfofj4b/Ct33mWwar19IpvhhqxKYoxqlRlpGb+Gsigv2opWPSZsTDHsCAbsdbTFCqGcUvjbWzmgwmblsll88Jt/fy8soXYgssVHq/4jI/UrA+cOaW5vSp0XAhYt3OZtG0Tls7g7f41zIZWOD9N/YfgbndQlZDIAXffS8QLX8XKNEH3XuJoCHP+HCbbirX9n3DHp97LwT98koG/k6QtVye2IX9nBqurwtRcGodiJp+if7FoTt24yfmtf3CXfd26bMTlJ2aolGB0UlGsN0gl4Vf2qY7btzhPPfQjvn3qYvj7KZdOKzbeAzfYD/fnDCeGNds6NXbOYHSW6NA8av0DKKsH0d/F+M8hi0+hZqaIyw3sgSyVsx5zzy+QC6FlnyLwDPExQ7konJ5QDC8aKj7MVXi9yTOb798ie2/9gEOLijl9CrqbhFemzNn5qjnWkZZ9OUtv6N2YYuL1I8x/6T/x2sGQg8vq+WJdX1hVZTW+HVHw9Spt7E9S3/2/sqSCVpf+bIO1SnBqaWba03J9a5LdRZ8L92+RL5R9w0MnzXWeJYUIU7OVpN7bz6P5BOnZEmO3blB9WVtzy02KiYswMxtz7fWQ6Uvw2LdX2Y6vWwd9uyzOXRbC2ZBM2pBrg9b3d6LPraCH6qibs9j7PsvsH/wOjaUiffd6xC15lKMofnWcONPCD18OOHyx5u+7KZHY0xrxo5MhKxVNqITiEtyx1SAKEglhecVg20JXj82pJcUzR81QXkz/L73XkstnG7SmDJt2C+kHm2iMthNeCkh//BG0/hpm+v9GDVYILkNlDAp7XUoNh//6pSpLRrG+3Wbvxpjs+macXS0Es1NUx6rUqgY/VtQakMlC3yYh6Qpjz4ecH4exCnzugLkrNFSaPNm8tol7M8r0JjXtkUVtPrKOLTX06aUap+uRmRMbZcroSwHH9Ju5BPz3WsBAAsTTFMoul1yHvALbVpLa2sYnHUtanrjA3y0k5RpL4RZ9zndm1U22ImFjOiqhjFuO6s4kFZUlTalhePY8RleV9KQMTw5qLsyztG+LJJ86oPn+q2bs9LziwpRKBLOwae8anEKMma+D3cB0LZHd8/Oow88Tt2Rw3TrB4QXKY4JEDXZ9bIDbblR2X3mZF1+LubgE8zWoN4T3vwP2fKiN3ltcmmOf8gL4sVAtazY2aT70vmzL7e9bKzI2jxdpNv9MEu8uG233UfrWEJn7f3FV23j+j5FDhsoZzcw5QSeEZJ/FH/9fdV6bVS8uBWZlsmhs23JS2z+5Fdtp4KaXyCQNBQfabrHpvtWjVcfUBiOmjmtOjcJADzxyiqHXp/jtjozstRWpmQqvzPpyaD62ji405Phy3ZwrBYz42iwYQTsBmUmf134SxtA3rB3sQCguEisatZAZW5HsyckdGNAaNbxsHl6o8bqlxNveJp8qJBgYWTbf3dgiH+jK0fPISf2xg5Pm8fGiKly3Rtb1tIicvGy4bodwcULT2Wwn1/R4fPHp8OFRnydnK+bgom+G2/Jct6OrytSBMslOD/eud2JGj0JzL07PNdQfO4zV6mI3ApK9ikTGoLKLuJ0NpDtFp+vT5UJ7Trhxt41JWTzzX33Cik3TOpsmTzDlmFoD0jnIRnXc9UW8QkT7rWnY4CLKYfqhJbzuLlJ33kl85N8TndTMHw4YnYFTk4atO4UXXtZ8/4j5Ul2YX2lwsckyA/fdn8i1LI4x9/wcwxciGsYmuzMDaU142Ofic5rBIZiuwc718OpF+MoRc28uwXol2DHilwMzGmhWgoiSH7FQi8xMI2bZNeR0lWDC51D9rSCKvGp5C1VIcY1tk2pELMUxvgiWa0ku67Iu0FIaXTFP1CPmM670Jl3ay6GMBjGljQV53+Y2YWjRDM2VOTxZMi9cWhRvy3prx7ZezdrdKWLH5fQRn5mViLMLvDhd4YAIEscEWU/eWZ4IrVcGDVk/pjNfwjRimD+C2vEAVlyExRnsPRnIa6weD8SCQh5r4B1kb9pBR9MkzSZmejhkdDRmy/Ye9HxM8VSJVA6a+z1a2xRZT2Plwep3UTevI6aBulRm5bxL9XiJzl/+ZfTIQ8jJeYZfNew/DycmYE2Hwgf+bL95sajlghhUq8fum66RHQOFkN/+Gjx6Wh0+fIrJ7z8TPzs+GO7evcPCXIo4csygbXjnLmFkSfGbT5gHNYQFjy2zVQ42JWVTI2Ip1JSNoKOYWhCzIgZlqugxzfGAt4gqFiChoDfLLZGmGsaUDURXcPGBQuzOrLqpGphJA1EtZsYSvCWfwYWSOdGIWZ6tc+j8AucqDSY2tLoPbm81n1aCMzql6+++Xlrbt3t0X5Nj6HiVp8/w1RAprzS4WAuZ6W+RDyvEOTzJU7FFOhfT3GX5JFDoyRjJXMS68dOo2ZcxzS3Iul7imRorB+owXMUuXkS39UB5iGAmoOPmPez61G/Qce/P0X1PF63b1tKYq+KPzZEpxKR3taD25JDOPCa5AVWZRDtZio8t0fF378ZqK2IOvszI6w6DE5rBKROs7cDqX2vxZ8/oy4sRJ+Yq5vDNG9R/TNvSXUgb62sH5fAzF81HVxrmYmua3ZfqfH98zLy+s1NuX7d+lX66q1d49pzw2e+bjzRiU+zOym31WOa1JhCwKiFjjkVGQGEgadMeGapTEYOheYvawVetySFXSMrAUp1BP2LBgF6d/eQcW7LLdXO2Hpl5AzqqUiMtEGFu2Vn4XAyNi7PRt6fKvLRU53Rna+rGY5Phbw0v6m9VtIxPTsoNmwpB1lqosKHVZnwq3j1ZkVcEsdYV1L2Rkdp0yRwwEPWl5Z5921PKsy3saoiTUUhfDen4OHTugMkfYHWuRx25wOIpw/x8jMzFpNaEsO1fkLrxk3ibbyFKT6Pnv4A+9D1sJyb1rn2kb7gRyEFpDlXwoONmMFuRQiuN5y+SyOdJ3H0f5vCXKZ61OXo6YmjBcO3WhHXP+7J86c9r/nBJHrYwbjmQMWMkvjivH5kuyeLpWfOlWKiXAy5nPdYWbK7ZvUl+9Wc/rKjNwouD8IVneP57x8z/7jrkRLDmahyerXKoEVMMNEVLcE1MrAQbC7QmiDWNWshixFscAAmFci3y4ZUMoCFSYKVd6REx1kKN464t+aDCSqHBNTokrNvMu66VK5aj8zVfz1gKNzY0Ls4G361HZiY21GsB02fnzZdLy+qDGzxyj7wS09qkuDDPa6Ghsq1dPrVQMceLoTnfkpAdnXnZtVKLcRvQ0RqTutVgBn4GkTIkbkXKF6k++RpnBm1Gz4W0bfLo+MgvYW17GGMXMKXfRQ9+Dqm9BBOLxEci5p6bo3T0BDlrCvv67bDr5yFx3xWueg11g106hPvuT6MnHsFaKLJwVnNhTgh9eOftLo3I5ptPNv58WXOm7MvoSmCGw5hyIqGaZ0rmYKApFhtcMBBnHfo+ttf6xx98QHjyIPzOV6NHnjplfr85IVtvXa/+mavomSiyPzY0UhadV/oTujcndzUnZTsiVALGbCERGerLIUu81QGgIHItUvkE/eWAUW0wgEYQY4gdm7QXUpio8+w8HHNi0m5EfqIU7m8YveQ5FGoh0wZiZYl1lRWeVaydOzZvntq+Tv3Sy2PmqdOT5jnHkcxKgyG0MTs65RdUTKo1wa4m1zRtKhh2DWha3t2M2fvr4N4H5jhEM1i56yn/8CiVcpIdn7ibzo/9MtL6zzFMwfSDyCuHYVTDMsi4ZmYSXjwnDE8K9eEy2fFBEs6PMD2bEO/nEW5EVAbW3otxZqH2PMFJzdjQ6q7C1zA3HfLciz4LIYOVUMaXGgzWQ2YTjrQEMaVag+nWBLtma7ymNUF/s3xYY659/IB+7fnX9B9mPHo3tssHWnJmZ81Qna6al12XfMZjjVHoriS3ri/I/VFkqqUGFysh45GhnrRpLwVcrMY/OSDkjXEFX/FWJWTcsylkXNaUGozGBl0LmXEtcoWkbCkH5nJ5dd6wAsfsGPo0u2OD77ssCquafcYYHRsaRohjjZ/3pL+QYMvBc3pyZoVXF1c4tS5jfub6NvlswWPdvdfZtHequ2bGItb0W/Rc341s+Vl0xx0YPYTUfxdz4iBSCYnXb6Lln/wyLStjUBwhHP53qHWj0DgJr1ykftGhEsakVIS2hLPDhtEShKxC3lKOsCU1j8r8S8w18yh+D7EeBFXB6FdRK+BPhVych0uLVMdL7C9fklEEKqEZr4VmxhZJZROybqpkXgxiSjmPDZ0Zbhpa5htGiOdrHGtMmmWxsZoLss1LmsKiMSeDMVaWKuZ0oFjxNYs6JGxKsDnZJO0Dzfy9A6P8atKl3dcs2lDXEK6EFHkDdwPtN3IGYAx6tsqhhE1L1qNXG6JY40ea+opvhj2bQjZClfQqkFIDDWHZBMQNKF6B0ltG0FfgVk5biuvyHv1ph+6ROfPddocbPnyn+rd7dsPaLmjtTRI5Lm5vgvV9G8G7Fi2/iNYjyNQ/RF0YQlWAfIJ42aAXhgiP/AfKQyEpBckBiHNfwxkuMzsojAxFlALDujWKgR02yVRIGBhMA3rWKzp3peDONciWazCSxkT/GWNlYeG/IEeOURmCoq/I5QzxhG4s1DlejZhMudJZDhhdqjMYaVO/4hRtDDrrsHZ7p7r/wIT+R0pwarGZsT2SeaE/IaYlruN3XuJmP2RxP/xc5crYAWxr8O4d7fxKewarO8dttiPJ6rSZrAXMjAS8FOg3tp1/QyeBGWtVeElrIqWw8x79tiI1X+PYFWkXO2HTamLiUFOxLVKaVf4cMVgCCgERrJRNZ2dWbopjGh1J9s3XzbH3X8vXP3mvYFyL0kKMHUGuSSi0G0yHQ5hRqDV9qO4HMRd+G47D7HGbmZmYzvVC53qBEpwbjFksK/p6hZaCIbPbpnI84vBxzcWisLZDcXZCk88KnoFt64WWGwu0X5fDWRNB0UOPldGLM0izDW0FzKl5yj8STg7DeFWYKRsWq5hiQy5cWDRfF22s9S3ywHLA2fmqObZY5WQ9Zr4RsXz/ZtnfmmLT7x8xiazL2nSK7oxhTWmBSymLzoSmpWQYaYZtRbhwVnhSX5nV6y127+7mM/km6Z8umpcny7wwWeaFpegn1wd6UzIAQCUGV4hcgJhoxWc44dBqWyQjqEcxUQOWsx5rXUO+FjETxlSurPaRrUimHXqSNm0dadk3X+dYT5p3vXe7/NM9G4WBXuHp1wx/8kL02UhT78jKvu3t5kN37IANXRGFnEa9T2GqD6MmFbOn4OnXY84tmmDHLO72CUN3l5DJCKExTM0Z/Dp0BBFPHTUsVoVQw2wRhha4XBzX59+zXe7ecreDMxCjm6s09i8y/WLEpWnY2AK9d4C+tIgsWjTKMSkX+iyDrYQIxM0wsHGN/NtN7VAswswc1+o29dGZmpmuRkwpsK/tYtPXT5hfM4YYATskVaxwYQgOEUOPsPaGFv4lHuwI+BW1gHMCHgVYiRienOGFcd88052W22JtGsX4r+f8NxwAXEENXT1qdGMikVUZV8+mKeVIpxKcrGvWlhpcCiMqV28lqCspP+1Kd3OCbXNVc2RPj/wfv7BX7i01DF89YAYlVurEjPn8fINjDcNy4JiV2gIz516UDTd26ns/+pEkLU1VgufG8XyLhq+xBHry4tYQZquQXNC0tgrZvDA3Z1haEQ6OwIlpFkaLPOFa5G/ewIN9zazrCGTd+64X4rMNdDXESjuMPRtzYEiRdmDnOxRmwxrwfUw0S+cdXRTcPL6usU+WiKarTE5CzhXKIeSyCiswnBnSzC5J1+HLOjdelv3fPM13Lq/weCHBFsvCm6vyo9mI+atcbi3Cjo4t7j5JW9bwWP1bTT6bqawSdi0aKosBX07MQ1gxlcsNntMG/tYC4C8WhdEVCVcDMYaECFZHhn1LFU77EYuuRS40VIxBXzkqDnOu2bDiM7y9W33643vk3mfPaf+xM+bdSrBFaesKMncl7UlPrGloI6FysBMeJDotGF0iPi3UEob2jcL7uwzBinBu0pBOK+ZKQiUwbL1GGNipmJ/WTJfAEwoINCKWnzmr//MdG/jV+68XZqcNHe1C0jFE4w0W50FFhj3bFYmqofzsBE2/2Adr3sPgUxMcfWGWM5dWAl+ixfffIF3XpISvPhFzYJQ/SKZ0+7X98qGNzfDyZSafGeJnl3wzaCtSCZuWpE37fI2j83+hcDMIZW1G2zozW7dsTXP61PicpSRxtay7ulb7Bo7X+B5vkllvxkNEVu8JmAhtIApiVpbrnG3ELIUxZdcmZwmuNoRKsC2F25RUm3e385mBFrn3oRPmN49Pmd+raCaqIVPVkKlQU7EUidaE7K4FZnpDu3qw5HOpxzPX3/IOhZQijryoGZqA/vXC0jLMTEMkivFpTS0UsilBgOMjkF+n2Ldbka4ZpbXsrgfo3pzcubUdb2s7NG2wSbVo7O2d2Ls3kldL9DVDLi3EAk235rjwkuKHXxjk0cenF148U/ujCwvx14emzEMnhmWqKSc3X7dB6GlRe8/Pc25wnG8cGzUvDS/xLV/LwlWiDaWwq3UmZ0PmfrwQUw7l2K/H585VBq2kcUeWeaQYMifyxpE/fyMBYK582Kt/RkSwrqi4aw2BrUi4qwpfPcgqbKozIzc1JRg4O2cemqrwwwWfE/WA2VBTiQw1ESxXyO/d7P7rYk1fGJ7TDycd2jMWe7dvxcuugeFXNSNLis4sTE4ZTk4I29YKG3tW4dxnpgznpuE7h81jz71mLqdT0n/rgOCEBj+S7t6s8fZsViQToAxMDBvOHvQ5+MMqL58KGBnRDOwSWu5L89LX6zzyp8scGI+/PV3mQNFwwdeymPWkrxwx+uhJ/c8vL9OxoV223buZrZ7ijpEiL4VaKrWIGW0IY40fGxoWuLWY4o8X7nVNtFLhyGzRvDa9woHpGpffKse/qQFw9baQBjwH17ZIRpq6McQiKK0JHUXatSXnhywkbFq2tvCJY9Pmt2ZqvNKaYrclJJKOtF8BPsSuIltIsGWlboZKPhc9h6aMJ2s8kaa1WdW77oNttLcq0vM+4zMQiKKQEtoyhkKzQgLNyctgeRalBva8z9GXB83+yMg7bh0QtG+oBILShiCEpDFcnIOnjsfBiycbf2ZVdP+7N+P13+Jw4tEG33w0ml3x1MUd6907HrjvmpsmxxZT40X2FwNzYcnnNCLm0qL5/v7z5j+W6ty0tUOtzbvcNjhnvlL0OW8MuiUl2zUSiUIlFG41pvzj41iPCSoxlWpE/a12/psaAFeDIDbErmA7lmQiTS0y6GhVxiwOAoppl+6MS2/Wk76ZKq+u+Awv+ZyphkxagqshMIY4ZdOR9WTtTNkcFIUkLdpdi1wiIc2L0/qaZt+m77030LGhhFvxOT0ChyfhhQsyefmyyd18Z4ZNAw6vHQpYCNT4eIn9FS3jR0bMI115ef/1fXBhGi4vw3wJwhhsRzgxzbitJPmBHWy85T6LySl46JsxY7F6cb5sjq3UWSkH0j8zVz08XTYvlwJG/IjFhEtrrPFdh+xEiWdPz/JKd9bcfW2X+nva4LqWyjUilmuBmTGCTti0rATMmP8JBE/4mzHrzX6gBnxN4GvqDb26WwjN6nc1g29B3VIk0o70RIb6ss+Z1fv3BAZ0Q7PkKNJNHpuKAReUJY42hLddk/3Dnhy3z5TjVxYbcmrwhB+feXKk58yRgG8cNK8/fsb8n6+Nmc+eXTBfPj3Hk3FVf8zVmm8e1n80Xtb7K6GMr9TNkBaCkXlmb1ontxbrcHSSE9MVZieKpDvSeJvaTNN9u6V37/0Os06G7361QUsWij7W8Rl+7/KSfvz1s5XPxw6N5Trn6hGzV/mDahHztZBiyqY540jvC5f5RGtGbulv5kNNjhlwHckHEaVqyEQ9Zq4a4/O3bNZb9eD/WfpSiiBt0waCrUjGGj/QlESw4lV8ockn6EchkaaurrxjV866pZDQW8aWzQ8qIRMzDXn13DyPBhGdJ6b152aqHFxFAhNWNVMXpvRzI+PGGa+ap69d6/36+HK8f9nnnAhSDhhrsvn7RsO5efPKdE0OWODd0MW6v3O7oDZZPPwq/Pbv1v5osUppexfrD4zxjZFl8z3bIhEoWak2zEQ9ZM4YIiU4oaaiwVgCq4Wv5IyIPj5tPnd6li8u+QxOlHjOj1lIe/Qs+JwPDX/rZv9N/2A9ggWfU7ExjTBedZgSnFjjK4XjWRRsRaocMOp65HRMJAY1OFP/YrlVjaY8OhdqHF+qm0EFzuCyfLEYcCE2q1DwSFO3FcnmtNp2uWIeX/I5PTwTPlzyzUgjZtlWkgxjU5koM9uXoaMUyKVml20f3sNt79gLXzss/Jf98a8tLpuTHQX27W3nU64FcWwarkUu1jSi2NS0EDqKzBUMoTYQa72qFWApPK2Jgsis5DzWJi3aqlWmfGFBKyLbSDIyPwXe/xtcav6SpWxICpnYrN4mMobYtcg3J9jWiFluaJaNQivBEVnFv2lNmPbojmLqkaamNaE2hFcJHK72FZLWKmqmFJiRlYYZzjisCWJKgWbFVqSMJn5wi/phX8bsigzctE64dqPh4bPC5x/XO8XBSrrSpsQ4a9LynhvXyT9+csh88sKC+fOkQ7uAWkUi0d2aYndCaF0KZHDFN8ONiKIleGl39T3rkcyVQzPViFcbIDmHNi2ECw2K5v/LAQCrZIqWYBuDFkG5NvlayKKlUakEnToitEI8O0HKcvG0Igw1FQXO1TVGzGrwaL3aKxez2mdoTsr2tCPd42X9TCVgwlGrweZZFJo8Bn79FnXAQjO0BK1JKOSFf/UDs0VbRJGmZgxaqVUiyCsKYCVbkULAmFVxxpRD53u3Oo/9wu251kdfWuLQFF9YqHK8FpoZg8SVshkfDTn34zI8hrduX/9TUwP8xJ1FjQ4MRoMuR6uFYwNMLaJc09RKUPIjFlVI7MbkLENCaRwV4UiE0hZhGFGJNX4QU1KC7SpysZEGYFIWnQgm5Uhn0qbdVeQ+sEVe3dyKeumyDB2d4Lfu3KLe853T8pULi+brV9M5sipPHxsakaGmbJwr5xux5eDZQtJSuI2A5bAR3TZV1EPLvpzxI7MYRBRrITOVkIkfB2b8tDj+pyIDvIHLKNhXBrEd1qYUnTWPmazD2rRLd6AplRqMhJqKEnHA0JJgZ8qhsx4x5yrJ37+Fr9y3Bb5zHBZqnN/bx8DFFcUXD8WJjMuabIK1K3WGI0PNgLYsPEvjeQEFK8azDalaEzNiUHFEI+XR6QkFyxZvqWZOG0N8hUBalRuMLoc0fprH1Ho7BYBhVRhXAwWLDiuNe3W22kpStpCywHVtyRnQSZu2viZ1T2uS3aJRn3yH/Ke/f6swN7/ajss4pvX4tJx59Kx+j6VwPZum1rzateKbIWXhODFpL6AgDaxFzcklmNBQycT0ppuk55YB9XuTi+Z5yyVhNLErZK90PI0JiJdC5vRP+Zj+1AeAo/7q1Jly8dKudPkRC2FM5QqD+BkNYV/OutsS41YCxh1FxhVyH9/Lr+1ZK/ybxxg8PCHjLSm6n78sX9l/0Xw057HBscmEUF4qmdNJaFMN7FrATFUzMQ+zPhABVailwE2mpF0rCZcqZpAQiiXOleqMVCLGlxtMlmIWw7fBpLJ/2l8w+isqJgtwLDJBbErx6hqrbGu1QKsGTBbr+rznUIgNjaLPha4Mt+7qED7/tHn9O+fZm3FYc2pebquGTLal2VNIsWWyxgvpGt2NmGVXk5+CF4urPv9L6+W8ZjhRNC3DVfOtJLRNl3l5iSu9ef2XpXf+/wzwJlvCAs8mKSCxwbcNieakbFVKbD9ioT3F9XlX+l1bcgLWnm7+mSO4Xx+Uj5cDRgWsJZ9BDaEtpKIKtWSVtqmYF6cMl1fg0lp4lwu6RegVodSA2FyZMQFQiZg0EZXZBufKqx3x/8cR7tuluLLfjgGAAR0RaYfIivGsEG+xYU7hgGuR8xxVUJZxVISzmhmEcmBoTZjd1QaTsaHhCBkDcVClFMXU5uDIVShtGjxJoVqysqMWmJnmKttKAcdi/kdKCIBFvUrN9lctUeZtMpTW2zUAHA22IlmNmFgwzPmwUtSseIIYQa/Jy3uWqmYw1uK3Z7hhe5e01BrmmjCiMlPl4JVWdeRqcmOao/W/sEdPgDgemd0D9mcWyuZEUGdlRf9lCjbh7W9vywDQgA+Ba9B1qAfmf3zvKEJHJJ2wafYsmvyQxfa0XN+aovvVMfnT6SovK4VjDFFkqCOY+pXe/H+nwgGdF9omFvSzUUCtHHC5Zgj4X9Cst/XbCw1XUI1VEScAXMEkLVoWa5xMWNKcdKW1KcHmYl2c0RJPzNU4HGrKtiUJYySODDX9F4JIrgSSxKy0x1w3FvBy6X9R5wP8N9WmGbpcYxDNAAAAAElFTkSuQmCC";
const isStaff=id=>!!id&&STAFF_IDS.includes(String(id));
const staffHue=()=>(performance.now()/12)%360;
function staffDraw(L){const c=L.c,g=c.getContext('2d'),t=L.nm+' [STAFF]';let fs=60,tw;g.clearRect(0,0,c.width,c.height);
do{g.font='bold '+fs+'px "Arial Black",Arial,sans-serif';tw=g.measureText(t).width;fs-=3}while(tw+110>504&&fs>20);
const x=256-(tw+110)/2;if(!(window.__semSelo||{})[window.mfIdByName?mfIdByName(L.nm):'']&&STAFF_IMG.complete&&STAFF_IMG.naturalWidth)g.drawImage(STAFF_IMG,x,12,104,104);
g.textAlign='left';g.textBaseline='middle';g.lineWidth=10;g.strokeStyle='#000';g.strokeText(t,x+110,66);g.fillStyle='hsl('+staffHue()+',100%,60%)';g.fillText(t,x+110,66);L.tex.needsUpdate=true}
function staffLab(F){const c=document.createElement('canvas');c.width=512;c.height=128;const tex=new THREE.CanvasTexture(c),s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,fog:false}));
s.scale.set(3.8,.95,1);s.userData.staff={c,tex,nm:String(F.nm)};const old=F.lab;s.position.copy(old.position);s.visible=old.visible;F.g.remove(old);F.g.add(s);F.lab=s}
setInterval(()=>{try{[...EN,AL,...ALX].forEach(F=>{if(!F||!F.lab||!F.g||F.bot!=null||!isStaff(F.pid))return;if(!F.lab.userData.staff)staffLab(F);staffDraw(F.lab.userData.staff)})}catch(e){}
},90);

/* ===== STAFF v2: selo no lugar do verificado, nome sem piscar e sempre dentro do espaço ===== */
window.__isStaffId=isStaff;window.__staffSrc=STAFF_IMG.src;
(function(){const st=document.createElement('style');st.textContent='.staffrb{color:#ff3b3b!important;animation:staffHue 3s linear infinite}@keyframes staffHue{to{filter:hue-rotate(360deg)}}';document.head.appendChild(st);
const cv=document.createElement('canvas').getContext('2d');
function fitFs(fam,nome,tag,max,W){let fs=max;for(;fs>14;fs-=2){cv.font=fs+'px '+fam;let w=cv.measureText(nome).width;if(tag){cv.font=(fs*.55)+'px '+fam;w+=cv.measureText('STAFF').width+10}if(w*1.06<=W)break}return fs}
function mk(nome,tag){const f=document.createDocumentFragment(),a=document.createElement('span');a.className='staffrb';a.textContent=nome;f.append(a);if(tag){const t=document.createElement('span');t.className='staffrb';t.style.cssText='font-size:.55em;margin-left:10px';t.textContent='STAFF';f.append(t)}return f}
window.__nlNm=function(el,nome){if(!el)return;nome=String(nome);let me='';try{me=String(window.__staffMe())}catch(e){}const sf=isStaff(me),key=(sf?'S|':'N|')+nome;if(el.__nk===key)return;el.__nk=key;
const fam=getComputedStyle(el).fontFamily,fs=fitFs(fam,nome,sf,40,232);
el.style.maxWidth='232px';el.style.overflow='hidden';el.style.whiteSpace='nowrap';el.style.padding='0 4px 8px 0';el.style.boxSizing='content-box';el.style.fontSize=fs+'px';el.style.top=(14+(40-fs)/2)+'px';
el.textContent='';if(sf)el.append(mk(nome,true));else el.textContent=nome};
window.__pfNm=function(d){const sf=isStaff(d.id),nome=String(d.n),fam=(getComputedStyle(document.body).fontFamily),fs=fitFs(fam,nome,sf,46,470);
const esc=String(nome).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
return '<div class="a tx" style="left:210px;top:'+(44+(46-fs)/2)+'px;width:480px;height:52px;overflow:hidden;white-space:nowrap;font-size:'+fs+'px">'+(sf?'<span class="staffrb">'+esc+'</span><span class="staffrb" style="font-size:.55em;margin-left:12px">STAFF</span>':esc)+'</div>'};
try{document.fonts&&document.fonts.ready.then(()=>{const e=document.getElementById('nlNm');if(e)e.__nk=''})}catch(e){}
setTimeout(()=>{try{window.__verRefresh&&__verRefresh()}catch(e){}},300);
})();
// garantia do carrinho no Porto durante a contagem de compra
setInterval(()=>{try{document.body.classList.toggle('refshop',window.__gst==='game'&&window.NLMAP==='ref'&&!window.__WATCH&&BAR.on&&BAR.t>0&&PHP>0)}catch(e){}},150);
{const b=document.getElementById('med');if(b)b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!document.body.classList.contains('hedit'))medUse()})}
setInterval(()=>{try{medPaint()}catch(e){}},150);
function hurtPlayer(n,src){if(!AR.on||AR.end||PHP<=0)return;PHP=Math.max(0,PHP-n);window.GA&&GA.ev('hurt',n);if(PHP>0)glooAutoHit(src);paintHP();hurtEl.style.opacity=1;setTimeout(()=>{hurtEl.style.opacity=0},130);
if(PHP<=0){window.__spec=true;window.__kcU=performance.now()+3500;try{WeaponShopUI.died()}catch(e){}if(window.MST)MST.dd=(MST.dd||0)+1;specI=0;checkEnd();}}
function oppPush(x,z){x=Math.max(-HX+.6,Math.min(HX-.6,x));z=Math.max(-HZ+.6,Math.min(HZ-.6,z));
for(let it=0;it<2;it++)for(const b of COL){const cx=Math.max(b.x0,Math.min(b.x1,x)),cz=Math.max(b.z0,Math.min(b.z1,z)),dx=x-cx,dz=z-cz,d2=dx*dx+dz*dz;
if(d2>=PR*PR||b.t(cx,cz)<=STEP||b.y0>1.8)continue;
if(d2>1e-8){const d=Math.sqrt(d2),k=(PR-d)/d;x+=dx*k;z+=dz*k}
else{const l=x-b.x0,r=b.x1-x,f=z-b.z0,k=b.z1-z,m=Math.min(l,r,f,k);if(m===l)x=b.x0-PR;else if(m===r)x=b.x1+PR;else if(m===f)z=b.z0-PR;else z=b.z1+PR}}
return[x,z]}
function mkOpp(name,tint,lc){
const body=(window.EMO&&EMO.clone?EMO.clone():player.clone(true));body.visible=true;body.position.set(0,0,0);body.rotation.set(0,0,0);body.scale.set(1,1,1);
const src=[],dst=[];player.traverse(n=>src.push(n));body.traverse(n=>dst.push(n));const fnd=o=>o?dst[src.indexOf(o)]:null;
try{const _gx=gunX?fnd(gunX):null;if(_gx&&_gx.parent)_gx.parent.remove(_gx)}catch(e){}
const gG=fnd(gunG),bT=fnd(backTilt),gM=gunM?fnd(gunM):null;
{const fx=[];body.traverse(n=>{if(n.name==='fistfx')fx.push(n)});fx.forEach(n=>n.parent&&n.parent.remove(n))}
const bG=backG?fnd(backG):null;if(bT)bT.visible=false;
if(gG&&gM){gG.add(gM);gG.visible=true}
const own=new Set();if(gG)gG.traverse(n=>own.add(n));
const mats=[];body.traverse(n=>{if(n.isMesh){const keep=own.has(n);const t=m=>{m=m.clone();if(window.SKIN_MAT&&m.map&&m.map===SKIN_MAT.map)m.map=SKIN_DEFTEX;if(m.color&&!keep)m.color.set(tint||0xa8d4ff);mats.push(m);return m};n.material=Array.isArray(n.material)?n.material.map(t):t(n.material)}});
const g=new THREE.Group();g.add(body);
const mf=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));mf.visible=false;g.add(mf);
const H=2.11*PLS;
const lab=label(name,lc||'#fff',3.2,.8);lab.position.set(0,H+.55,0);lab.visible=false;g.add(lab);
const bar=new THREE.Group(),bg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.14),new THREE.MeshBasicMaterial({color:0x000000,fog:false})),fgG=new THREE.PlaneGeometry(1,.1);fgG.translate(.5,0,0);const fg=new THREE.Mesh(fgG,new THREE.MeshBasicMaterial({color:0x35e05a,fog:false}));fg.position.set(-.5,0,.01);bar.add(bg,fg);bar.position.set(0,H+.2,0);
return{nm:name,g,body,x:0,z:0,y0:0,s:PLS,hp:200,max:200,dead:false,t:0,fl:0,mats,bar,fg,lab,arena:true,test:false,
legR:fnd(P.perna_direita),legL:fnd(P.perna_esquerda),armR:fnd(P.braco_direito),armL:fnd(P.braco_esquerdo),head:fnd(P.cabeca),gun:gG,gunM:gM,bT:bT,bG:bG,mf,mft:0,
vy:0,mt:0,sd:1,cd:1.2,wt:0,
ph:Math.random()*6,amp:0,aim:0,run:0,rec:0,face:0,lx:0,lz:0,sqX:0,sqV:0,vx:0,vz:0,ax:null,az:null,acc:0,seen:0,onG:true}}
function botWeap(F){if(F.remote||!F.gun)return;const w=(typeof isGun==='function'&&isGun(EQ))?(EQ==='xm8'||EQ==='m1014'||isTZ(EQ)?'ump':EQ):'ump';
if(F.wgS!==w||(gunD&&!F.gd)){netWeapon(F,w,false);F.am=null}}
function animF(F,dt,aiming,faceT){botWeap(F);
if(window.EMO&&F.body&&(F.bot!=null||!F.remote)&&EMO.is(F.body)){try{EMO.off(F.body);F.emo=null;emoFFix(F)}catch(e){}}
const g=F.g,x=g.position.x,z=g.position.z;
if(F.ax===null){F.ax=x;F.az=z}
const k0=1-Math.exp(-dt*12);
F.vx+=(((x-F.ax)/Math.max(dt,1e-3))-F.vx)*k0;F.vz+=(((z-F.az)/Math.max(dt,1e-3))-F.vz)*k0;F.ax=x;F.az=z;
const SPD=5,sp=Math.hypot(F.vx,F.vz),spr=Math.min(1.3,sp/SPD);
let ft=faceT;if(ft===null||ft===undefined){ft=sp>.4?Math.atan2(F.vx,F.vz):null}
if(ft!==null){let df=ft-F.face;df=Math.atan2(Math.sin(df),Math.cos(df));F.face+=df*(1-Math.exp(-dt*(F.fastFace?45:(aiming?18:12))))}
const fX=Math.sin(F.face),fZ=Math.cos(F.face),vf=(F.vx*fX+F.vz*fZ)/SPD,vs=(F.vx*fZ-F.vz*fX)/SPD;
F.ph+=dt*window.__cad(spr)*((aiming&&vf<-.1)?-1:1);
F.amp+=(Math.min(1,spr)-F.amp)*(1-Math.exp(-dt*10));
const _GK=window.__gait(F.ph,F.amp,spr),s=_GK.arm,tt=clock.elapsedTime;
F.aim+=((aiming?1:0)-F.aim)*Math.min(1,dt*14);F.rec=Math.max(0,F.rec-dt*9);
F.run+=((!aiming&&sp>2.2?1:0)-F.run)*Math.min(1,dt*10);
if(F.legR)F.legR.rotation.x=_GK.lr;if(F.legL)F.legL.rotation.x=_GK.ll;
if(F.head){F.head.rotation.x=_GK.hx;F.head.rotation.y=_GK.hy;F.head.rotation.z=_GK.hz}
const H=POSE.hold,A=POSE.aim,R=POSE.run,wb=Math.sin(F.ph*2)*.03*F.amp,br=Math.sin(tt*1.6)*.012+wb,rk=F.run,k=F.aim,rc=F.rec,mix=(h,r)=>lerp(h,r,rk);
if(F.armR&&F.armL){
F.armR.rotation.z=lerp(mix(H.r[0],R.r[0]),A.r[0],k);F.armR.rotation.x=lerp(mix(H.r[1],R.r[1]),A.r[1],k)+br-rc*.06;
F.armL.rotation.z=lerp(mix(H.l[0],R.l[0]),A.l[0],k);F.armL.rotation.x=lerp(mix(H.l[1],R.l[1]-s*.85),A.l[1],k)+br-rc*.06;
if(F.fist){F.armR.rotation.z=0;F.armL.rotation.z=0;F.armR.rotation.x=s*.75+br;F.armL.rotation.x=-s*.75+br}
if(F.fist&&F.punS){const u=(performance.now()-F.punS)/300;if(u>=0&&u<1){const pp=Math.sin(u*Math.PI),A1=F.punSd?F.armL:F.armR,B1=F.punSd?F.armR:F.armL;A1.rotation.x=-1.55*pp+A1.rotation.x*(1-pp);B1.rotation.x+=.5*pp}}}
if(F.gun){
F.gun.position.set(lerp(mix(H.g[0],R.g[0]),A.g[0],k),lerp(mix(H.g[1],R.g[1]),A.g[1],k)+br*.5+rc*.025,lerp(mix(H.g[2],R.g[2]),A.g[2],k));
F.gun.rotation.x=lerp(mix(H.p,R.p),A.p,k)+br*.2-rc*.06}
const bob=_GK.bob,kl=1-Math.exp(-dt*9);
F.lx+=((vf>0?vf*.075+_GK.lean*Math.min(1,vf*1.5):vf*.04)-F.lx)*kl;F.lz+=(-vs*.06-F.lz)*kl;
F.body.rotation.order='YXZ';F.body.rotation.set(F.lx+Math.sin(2*F.ph)*.012*F.amp,F.face+_GK.twist*(1-F.aim*.8),F.lz+_GK.roll);
F.body.position.y=bob;
F.mft-=dt;F.mf.visible=F.mft>0;if(F.mf.visible){F.mf.lookAt(cam.position);F.mf.rotateZ(Math.random()*6.28);F.mf.scale.setScalar(.7+Math.random()*.5)}}
const FA=()=>AL?EN.concat([AL],ALX):EN;
const freeAt=(F,x,z)=>{const p=oppPush(x,z);if(Math.abs(p[0]-x)>.02||Math.abs(p[1]-z)>.02)return false;
if(Math.hypot(player.position.x-x,player.position.z-z)<.85)return false;
for(const o of FA())if(o!==F&&!o.dead&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<.85)return false;return true};
let NAV=null;const NCs=.5,NRd=.62;let NWd=Math.round(HX*2/NCs),NHt=Math.round(HZ*2/NCs);
function navBlocked(x,z){if(x<-HX+.9||x>HX-.9||z<-HZ+.9||z>HZ-.9)return true;
for(const b of COL){const cx=Math.max(b.x0,Math.min(b.x1,x)),cz=Math.max(b.z0,Math.min(b.z1,z));
if((x-cx)*(x-cx)+(z-cz)*(z-cz)<NRd*NRd&&b.t(cx,cz)>STEP&&!(b.y0>1.8))return true}return false}
function navEnsure(){if(NAV&&NAV.n===COL.length&&NAV.c0===COL[0]&&NAV.v===COLV&&NAV.hx===HX&&NAV.hz===HZ)return;
NWd=Math.round(HX*2/NCs);NHt=Math.round(HZ*2/NCs);NAV={n:COL.length,c0:COL[0],v:COLV,hx:HX,hz:HZ,g:new Uint8Array(NWd*NHt)};
for(let j=0;j<NHt;j++)for(let i=0;i<NWd;i++)NAV.g[j*NWd+i]=navBlocked(-HX+(i+.5)*NCs,-HZ+(j+.5)*NCs)?1:0}
const nIdx=(x,z)=>[Math.max(0,Math.min(NWd-1,Math.floor((x+HX)/NCs))),Math.max(0,Math.min(NHt-1,Math.floor((z+HZ)/NCs)))];
function navFree(x,z){navEnsure();const q=nIdx(x,z);return!NAV.g[q[1]*NWd+q[0]]}
function navLine(x0,z0,x1,z1){navEnsure();const Ln=Math.hypot(x1-x0,z1-z0),n=Math.ceil(Ln/.2);
for(let k=1;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;if(Math.hypot(x-x0,z-z0)<.5)continue;if(!navFree(x,z))return false}return true}
function navPath(sx,sz,gx,gz){navEnsure();const G=NAV.g;
const nf=(i,j)=>i>=0&&j>=0&&i<NWd&&j<NHt&&!G[j*NWd+i];
const snap=(x,z)=>{const q=nIdx(x,z),i=q[0],j=q[1];if(nf(i,j))return q;
for(let r=1;r<14;r++){let best=null,bd=1e9;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r||!nf(i+a,j+b))continue;const d=a*a+b*b;if(d<bd){bd=d;best=[i+a,j+b]}}if(best)return best}return q};
const a0=snap(sx,sz),a1=snap(gx,gz),si=a0[0],sj=a0[1],ti=a1[0],tj=a1[1],N=NWd*NHt;
const gS=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),cl=new Uint8Array(N),hp=[];
const push=(f,k)=>{hp.push([f,k]);let c=hp.length-1;while(c>0){const p=(c-1)>>1;if(hp[p][0]<=hp[c][0])break;const t=hp[p];hp[p]=hp[c];hp[c]=t;c=p}};
const pop=()=>{const top=hp[0],last=hp.pop();if(hp.length){hp[0]=last;let c=0;for(;;){const l=2*c+1,r=l+1;let m=c;if(l<hp.length&&hp[l][0]<hp[m][0])m=l;if(r<hp.length&&hp[r][0]<hp[m][0])m=r;if(m===c)break;const t=hp[m];hp[m]=hp[c];hp[c]=t;c=m}}return top};
const h=(i,j)=>{const dx=Math.abs(i-ti),dz=Math.abs(j-tj);return dx+dz-.5858*Math.min(dx,dz)};
const s=sj*NWd+si,t=tj*NWd+ti;gS[s]=0;push(h(si,sj),s);let found=false;
while(hp.length){const k=pop()[1];if(cl[k])continue;cl[k]=1;if(k===t){found=true;break}
const ci=k%NWd,cj=(k/NWd)|0;
for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ni=ci+di,nj=cj+dj;if(!nf(ni,nj))continue;
if(di&&dj&&(!nf(ci+di,cj)||!nf(ci,cj+dj)))continue;
const nk=nj*NWd+ni,ng=gS[k]+(di&&dj?1.4142:1);if(ng<gS[nk]){gS[nk]=ng;from[nk]=k;push(ng+h(ni,nj),nk)}}}
if(!found)return null;
const pts=[];for(let k=t;k!==-1&&k!==s;k=from[k])pts.push([-HX+(k%NWd+.5)*NCs,-HZ+(((k/NWd)|0)+.5)*NCs]);pts.reverse();
const out=[];let ax=sx,az=sz,i=0;
while(i<pts.length){let j=i;while(j+1<pts.length&&navLine(ax,az,pts[j+1][0],pts[j+1][1]))j++;out.push(pts[j]);ax=pts[j][0];az=pts[j][1];i=j+1}
return out}
function navGoal(F,gx,gz,dt){const x=F.g.position.x,z=F.g.position.z;navEnsure();
if(navLine(x,z,gx,gz)){F.path=null;return[gx,gz]}
F.pt=(F.pt||0)-dt;
if(!F.path||F.pt<=0||!F.pg||Math.hypot(F.pg[0]-gx,F.pg[1]-gz)>1.2){F.path=navPath(x,z,gx,gz);F.pi=0;F.pg=[gx,gz];F.pt=.4+Math.random()*.2}
const P=F.path;if(!P||!P.length)return[gx,gz];
while(F.pi<P.length-1&&(Math.hypot(P[F.pi][0]-x,P[F.pi][1]-z)<.6||navLine(x,z,P[F.pi+1][0],P[F.pi+1][1])))F.pi++;
return P[Math.min(F.pi,P.length-1)]}
function pickSpot(F,bx,bz,angs,len){const x=F.g.position.x,z=F.g.position.z;
for(const a of angs){const c=Math.cos(a),n=Math.sin(a),dx=bx*c-bz*n,dz=bx*n+bz*c,px=x+dx*len,pz=z+dz*len;
if(navFree(px,pz)&&navLine(x,z,px,pz))return[px,pz]}return null}
function roam(F,dt){const x=F.g.position.x,z=F.g.position.z;F.rt=(F.rt||0)-dt;
if(!F.rg||F.rt<=0||Math.hypot(F.rg[0]-x,F.rg[1]-z)<.8){F.rt=1.4+Math.random()*1.4;F.rg=null;
for(let k=0;k<10&&!F.rg;k++){const a=Math.random()*6.283,r=3+Math.random()*4,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
if(navFree(px,pz)&&(navLine(x,z,px,pz)||navPath(x,z,px,pz)))F.rg=[px,pz]}}
return F.rg}
function steer(F,gx,gz,dt,sp){
const g=F.g,x=g.position.x,z=g.position.z,dx=gx-x,dz=gz-z;
if(F.px===undefined){F.px=x;F.pz=z;F.sk=0;F.side=Math.random()<.5?-1:1;F.un=0}
if(Math.hypot(dx,dz)<.15){F.sk=0;F.px=x;F.pz=z;return false}
F.sk+=dt;
if(F.sk>.5){const mv=Math.hypot(x-F.px,z-F.pz);F.px=x;F.pz=z;F.sk=0;
if(mv<.45&&!(F.un>0)){F.un=.9;F.side=-F.side;F.ua=(1.2+Math.random())*F.side}}
let a=Math.atan2(dz,dx);
if(F.un>0){F.un-=dt;a+=F.ua}
else{let ok=false;const sd=F.side;
for(const m of[0,.4,.8,1.2,1.6,2.1,2.7]){
for(const sg of(m?[sd,-sd]:[1])){const aa=a+sg*m,cx=Math.cos(aa),cz=Math.sin(aa);
if(freeAt(F,x+cx*.7,z+cz*.7)&&freeAt(F,x+cx*1.5,z+cz*1.5)){if(m>0)F.side=sg;a=aa;ok=true;break}}
if(ok)break}
if(!ok){F.side=-F.side;a+=Math.PI*.8*F.side}}
const p=oppPush(x+Math.cos(a)*sp*dt,z+Math.sin(a)*sp*dt);
g.position.x=p[0];g.position.z=p[1];F.x=p[0];F.z=p[1];return true}
function hurtFighter(D,n){if(D.dead||D.remote)return;D.hp=Math.max(0,D.hp-n);D.fg.scale.x=D.hp/D.max;D.fl=.12;if(D.hp<=0){if(D.st)D.st.d++;D.dead=true;D.t=0;D.bar.visible=false;checkEnd()}}
const botG=()=>EQ==='m1014'||isTZ(EQ)?GUNS.ump:GUNS[EQ]||GUNS.ump,botCd=()=>{const G=botG();return Math.max(.35,G.rate*(G.body>40?1.2:4))+Math.random()*.2};
function shoot(F,T,ally){
F.g.updateMatrixWorld(true);
const chest=new THREE.Vector3(F.g.position.x,F.g.position.y+1.2*F.s,F.g.position.z),
t=T===0?new THREE.Vector3(player.position.x,player.position.y+1.2,player.position.z):new THREE.Vector3(T.g.position.x,T.g.position.y+1.2*T.s,T.g.position.z);
if(!los(chest,t))return false;
if(F.face!=null){let da=Math.atan2(t.x-F.g.position.x,t.z-F.g.position.z)-F.face;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.45)return false}
let o=chest.clone();if(F.wg==='deagle'&&F.gd&&F.gd.parent){try{o=F.gd.localToWorld(new THREE.Vector3(window.DGM[0],window.DGM[1],0))}catch(e){o=chest.clone()}}else if(F.gunM){try{o=F.gunM.localToWorld(new THREE.Vector3(window.UMM[0],window.UMM[1],0))}catch(e){o=chest.clone()}}
if(!los(chest,o))o=chest.clone();
const dir=t.clone().sub(o),L=dir.length();if(L<.3)return false;dir.normalize();
const base=ally?.88:(DUOM?.78:.85),acc=Math.max(.4,base-Math.max(0,L-10)*.008),blk=wallClip(o,dir,L),hitIt=!iceBlk(o,t)&&!(blk&&blk.t<L-.3)&&Math.random()<acc;
if(!hitIt){dir.x+=(Math.random()-.5)*.14;dir.y+=(Math.random()-.5)*.08;dir.z+=(Math.random()-.5)*.14;dir.normalize()}
const b=new THREE.Mesh(bGeo,bMat);b.position.copy(o);b.lookAt(o.clone().add(dir));scene.add(b);const wc=hitIt?null:wallClip(o,dir,42);bullets.push({m:b,v:dir.clone().multiplyScalar(70),life:hitIt?L/70:(wc?wc.t/70:.6)});if(wc&&wc.w)damageWall(wc.w,WALLDMG.ump,null);else if(wc)holeAt(o.clone().addScaledVector(dir,wc.t-.05));
if(window.NETM&&window.NETM.mode==='duo'&&window.NETM.lead){const bi=EN.indexOf(F);if(bi>=0)netShot2(bi,o.clone().addScaledVector(dir,hitIt?L:(wc?wc.t:42)))}
else if(window.NETM&&window.NETM.mode==='quad'&&F.slot!=null&&!F.remote)netShot2(F.slot,o.clone().addScaledVector(dir,hitIt?L:(wc?wc.t:42)));
F.rec=1;F.mft=.05;try{F.mf.position.copy(F.g.worldToLocal(o.clone()))}catch(e){}
if(hitIt){const G0=botG(),dm=Math.random()<(L<10?.04:.015)?G0.head:G0.body;if(T===0){const b0=PHP;hurtPlayer(dm,F);try{if(b0>0&&PHP<=0)kfShow(F.nm,dm===G0.head,PERFIL.nome,false,true)}catch(e){}if(F.st&&b0>0){F.st.dm+=dm;if(b0-dm<=0){F.st.k++;killer=F.nm}}}else{const dd=dm+(ally?1:0);if(ally&&window.MST&&!T.dead){MST.ad+=dd;T.__aT=performance.now();if(T.hp-dd<=0){MST.ak++;if(T.__pT&&performance.now()-T.__pT<3500&&!T.__kc){T.__kc=1;MST.k++}}}const b1=T.hp,dead0=T.dead;hurtFighter(T,dd);try{if(!dead0&&T.dead&&performance.now()-(T.__kf||-9e9)>1500){T.__kf=performance.now();kfShow(F.nm,dm===G0.head,T.nm||'JOGADOR',false,false)}}catch(e){}if(T.remote&&T.pid&&window.NETX)NETX.hit(T.pid,dd,F.nm);if(F.st&&!dead0){F.st.dm+=dd;if(b1-dd<=0)F.st.k++}}}
return true}
function npcSnd(F,kind,W){try{const S=window.__snd;if(!S)return;const EQW=W||F.wg||S.eq();const c=S.RL.ctx;if(!c||c.state!=='running')return;if(kind==='s'&&!(EQW==='deagle'&&S.DG.buf))return;
const dx=F.g.position.x-player.position.x,dz=F.g.position.z-player.position.z,d=Math.hypot(dx,dz);
const v=d<=4?1:Math.pow(Math.max(0,1-(d-4)/38),2);if(v<.01)return;
const dg=EQW==='deagle'&&S.DG.buf&&S.DG.rbuf,buf=kind==='r'?(dg?S.DG.rbuf:S.RL.buf):(dg?S.DG.buf:S.SH.buf);if(!buf)return;
const t=c.currentTime,s=c.createBufferSource(),g=c.createGain(),base=kind==='r'?1:(dg?S.DG.gain:S.SH.gain);s.buffer=buf;g.gain.setValueAtTime(base*v,t);
if(c.createStereoPanner){const pn=c.createStereoPanner(),y=S.yaw();pn.pan.value=Math.max(-.85,Math.min(.85,(dx*Math.cos(y)-dz*Math.sin(y))/(d||1)*.85));s.connect(g);g.connect(pn);pn.connect(c.destination)}else{s.connect(g);g.connect(c.destination)}
if(kind==='r')s.start(t);
else if(!dg)return;
else if(dg){g.gain.setValueAtTime(base*v,t+.3);g.gain.linearRampToValueAtTime(0,t+.88);s.start(t,0,.9)}
else{const L=S.SH.A;g.gain.setValueAtTime(base*v,t+L-.1);g.gain.linearRampToValueAtTime(0,t+L);s.start(t,0,L)}}catch(e){}}
const NB=new Set();
function npcMix(F){const dx=F.g.position.x-player.position.x,dz=F.g.position.z-player.position.z,d=Math.hypot(dx,dz),y=window.__snd.yaw();
return{v:d<=4?1:Math.pow(Math.max(0,1-(d-4)/38),2),pan:Math.max(-.85,Math.min(.85,(dx*Math.cos(y)-dz*Math.sin(y))/(d||1)*.85))}}
function npcFire(F,W){try{F.fireT=performance.now();if(F.bs)return;const S=window.__snd;if(!S||(W||F.wg||S.eq())==='deagle')return;const c=S.RL.ctx;if(!c||c.state!=='running'||!S.SH.buf)return;
const m=npcMix(F),g=c.createGain(),pn=c.createStereoPanner?c.createStereoPanner():null,s=c.createBufferSource();g.gain.value=S.SH.gain*m.v;
s.buffer=S.SH.buf;s.loop=true;s.loopStart=S.SH.A;s.loopEnd=S.SH.B;s.connect(g);if(pn){pn.pan.value=m.pan;g.connect(pn);pn.connect(c.destination)}else g.connect(c.destination);s.start();
F.bs={s,g,pn};NB.add(F)}catch(e){}}
function npcStop(F){try{const b=F.bs;F.bs=null;NB.delete(F);if(!b)return;const S=window.__snd,c=S.RL.ctx,t=c.currentTime,m=npcMix(F);
b.g.gain.cancelScheduledValues(t);b.g.gain.setValueAtTime(b.g.gain.value,t);b.g.gain.linearRampToValueAtTime(0,t+.012);b.s.stop(t+.02);
if(F.dead)return;const g2=c.createGain(),s2=c.createBufferSource();g2.gain.value=S.SH.gain*m.v;s2.buffer=S.SH.buf;s2.connect(g2);
if(c.createStereoPanner){const p2=c.createStereoPanner();p2.pan.value=m.pan;g2.connect(p2);p2.connect(c.destination)}else g2.connect(c.destination);s2.start(t,S.SH.B,S.SH.tail)}catch(e){}}
setInterval(()=>{const n=performance.now();NB.forEach(F=>{try{if(!F.bs||F.dead||n-F.fireT>150||window.__photo){npcStop(F);return}
const m=npcMix(F),c=window.__snd.RL.ctx;F.bs.g.gain.setTargetAtTime(window.__snd.SH.gain*m.v,c.currentTime,.03);if(F.bs.pn)F.bs.pn.pan.value=m.pan}catch(e){NB.delete(F)}})},50);
window.__hurtMe=function(n,from,ts){const b0=PHP;hurtPlayer(n,from?[...EN].find(f=>f&&f.nm===from):null);if(b0>0&&PHP<=0)window.__deadTs=ts||window.__srvNow();if(b0>0&&PHP<=0&&from){try{killer=String(from);kfShow(String(from),n>=(GUNS.ump?GUNS.ump.head:55),PERFIL.nome,false,true)}catch(e){}}};
const NET_DELAY=50;
function netInterp(r,now){
const b=r.buf;if(!b||!b.length||r.off==null)return null;
const rt=now-r.off-NET_DELAY;let n=b.length;
while(n>2&&b[1].ts<=rt-300){b.shift();n--}
if(rt<=b[0].ts)return b[0];
const Lt=b[n-1];
if(rt>=Lt.ts){const Pv=n>1?b[n-2]:null,d0=Pv?Lt.ts-Pv.ts:0;
if(Pv&&d0>0&&d0<200&&!Lt.tp&&Pv.rd===Lt.rd){const k=Math.min(rt-Lt.ts,120)/d0;return{x:Lt.x+(Lt.x-Pv.x)*k,y:Lt.y,z:Lt.z+(Lt.z-Pv.z)*k,r:Lt.r,j:Lt.j,tp:0}}
return Lt}
for(let i=n-1;i>0;i--){if(b[i-1].ts<=rt){const A=b[i-1],B=b[i];if(B.tp)return A;
const u=(rt-A.ts)/Math.max(1,B.ts-A.ts);let da=B.r-A.r;da=Math.atan2(Math.sin(da),Math.cos(da));
return{x:A.x+(B.x-A.x)*u,y:A.y+(B.y-A.y)*u,z:A.z+(B.z-A.z)*u,r:A.r+da*u,j:u<.5?A.j:B.j,tp:0}}}
return b[0]}
function netReload(F,now){
const S=window.__snd;if(!F.rl||!S||!F.gun||!F.armL||!F.armR)return;
const dg=F.rl.g==='deagle'&&S.DG&&S.DG.rbuf,map=dg?S.DG.map:null,dur=dg?S.DG.rdur:S.RL.ref,ref=S.RL.ref,ur=(now-F.rl.t0)/1000;
if(F.dead||F.fist||ur>=dur){F.rl=null;F.gun.rotation.z=0;return}
let u=ur;if(map){for(let i=1;i<map.length;i++){if(ur<=map[i][0]||i===map.length-1){const a=map[i-1],c=map[i];u=a[1]+(ur-a[0])/(c[0]-a[0])*(c[1]-a[1]);break}}}
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},bump=(a,b,c,d,x)=>ss(a,b,x)*(1-ss(c,d,x)),kick=(t0,w)=>{const x=u-t0;return x<0?0:Math.exp(-x/w)*Math.min(1,x/.008)};
const env=ss(0,.08,u)*(1-ss(ref-.16,ref,u)),mag=bump(.035,.15,.2,.318,u),pull=bump(.5,.74,.76,.775,u);
const k1=kick(.322,.10),k2=kick(.772,.09),k3=kick(.922,.06)+kick(.981,.05)+kick(1.023,.05);
F.gun.rotation.x+=-.22*env-.06*mag+.05*k1-.04*k2-.03*k3;F.gun.rotation.z=.3*mag;
F.gun.position.y+=.05*env-.025*k1;F.gun.position.z+=-.03*k2-.015*k3;
F.armL.rotation.x+=.75*mag+.3*pull+.06*k1-.05*k3;F.armR.rotation.x+=-.08*env-.04*k1-.04*k2-.03*k3}
function netRemote(F,dt){netRemote0(F,dt);if(F.emo)emoFTick(F);
else if(window.EMO&&F.body&&F.remote&&F.bot==null&&EMO.is(F.body)){try{EMO.off(F.body)}catch(e){}emoFFix(F)}}
function emoFStart(F,id){if(!F||!F.body||F.dead||F.absent||!window.EMO||!F.remote||F.bot!=null)return;
if(F.emo)EMO.off(F.body);F.emo=null;if(!EMO.on(F.body,id))return;F.emo={id:id,t0:performance.now(),x:F.g.position.x,z:F.g.position.z,ep:window.__rdEp||0}}
function emoFFix(F){try{if(!F||!F.gun)return;if(F.wg!=null)netWeapon(F,F.wg,false);else F.gun.visible=true;if(F.bT)F.bT.visible=true}catch(e){}}
function emoFStop(F){if(F&&F.emo){try{EMO.off(F.body)}catch(e){}F.emo=null;emoFFix(F)}}
if(window.EMO)EMO.onrestore=function(o){try{const F=[AL,...ALX,...EN].find(f=>f&&f.body===o);if(F)emoFFix(F);else{const g=o.getObjectByName('emo_gun');if(g)g.visible=(typeof isGun==='function')?!!isGun(EQ):true}}catch(e){}};
function emoFTick(F){const e=F.emo;if(!e)return;
if((e.ep||0)!==(window.__rdEp||0)||F.dead||performance.now()-e.t0>60000||Math.hypot(F.g.position.x-e.x,F.g.position.z-e.z)>.35||Math.hypot(F.vx||0,F.vz||0)>.8||F.g.position.y>.15){emoFStop(F);return}
EMO.step(F.body)}
function specDmgShow(F,d){try{if(!(d>0))return;if(!((AR.on&&PHP<=0)||window.__WATCH))return;const cur=specCur();if(!cur||cur===F||cur.dead)return;
if(!window.__WATCH){const ct=(cur===AL||cur.ally||ALX.indexOf(cur)>=0)?0:1,ft=(F===AL||F.ally||ALX.indexOf(F)>=0)?0:1;if(ct===ft)return}
dmgNum(Math.round(d),new THREE.Vector3(F.g.position.x,F.g.position.y+1.7,F.g.position.z),false)}catch(e){}}
function netAbsent(F,r,now){
if(r.left||r.gone)return true;
if(now-(r.t||F.t0)>12000)return true;
const M=window.NETM;
if(M&&M.mode==='quad'&&F.bot!=null&&M.hostSlot){
const hs=M.hostSlot[F.bot],hr=hs!=null?M.roster[hs]:null,h=hr&&hr.id?M.rh[hr.id]:null;
if(h&&(h.left||h.gone||(h.t!=null&&now-h.t>12000)))return true}
return false}
function netForfeit(){
if(window.__WATCH||!AR.on||AR.end||!EN.length)return;
if(EN.every(e=>e.absent)){SC[0]=Math.max(SC[0],ROUNDS-1);paintRd();checkEnd()}}
function netRemote0(F,dt){
const r=F.net||{},g=F.g,now=performance.now();
if(F.bot==null&&r.sw!=null&&r.sl!=null)F.scr={rd:r.rd,sw:r.sw,sl:r.sl,t:now};
if(!F.t0)F.t0=now;
if(netAbsent(F,r,now)){
r.gone=true;
if(!F.absent){F.absent=true;F.hp=0;F.dead=true;F.t=0;F.bar.visible=false;F.fg.scale.x=0;try{emoFStop(F)}catch(e){}if(F.ally||EN.some(e=>!e.absent))checkEnd()}
F.lab.visible=false;if(!F.arena)g.visible=false;
if(!F.ally)netForfeit();
return}
if(!F.ally){if(F.sent==null)F.sent=F.hp;if(F.hp<F.sent){if(F.bot!=null)window.NETX&&NETX.ev({k:'bh',i:F.bot,d:F.sent-F.hp,rd:RD});else window.NETX&&NETX.hit(F.pid,F.sent-F.hp,(window.NETX&&NETX.name&&NETX.name())||'');F.sent=F.hp}}
if(F.absent){F.absent=false;g.visible=true}
if(F.dead){F.lab.visible=false;return}
if(r.x==null){animF(F,dt,false,null);return}
if(window.NETX&&F.bot==null&&F.skv!==(r.sk==null?99:r.sk)){F.skv=(r.sk==null?99:r.sk);try{const t=NETX.skinTex(F.skv);if(t){F.mats.forEach(m=>{if(m.map&&(m.map===window.SKIN_DEFTEX||m.map===F.skt)){m.map=t;if(m.color)m.color.set(0xffffff);m.needsUpdate=true}});F.skt=t}}catch(e){}}
if(r.rd===RD&&r.h!=null&&(r.h<F.hp||(r.h<=0&&!F.dead))){specDmgShow(F,F.hp-r.h);if(!F.ally&&window.MST){F.__aT=performance.now();if(r.h<=0&&F.__pT&&performance.now()-F.__pT<3500&&!F.__kc){F.__kc=1;MST.k++}}F.hp=Math.min(F.hp,r.h);F.sent=F.hp;F.fg.scale.x=F.hp/F.max;F.fl=.12;if(F.hp<=0){if(F.st)F.st.d++;F.dead=true;F.t=0;F.bar.visible=false;checkEnd();return}}
if(F.ally&&window.MST&&r.mk!=null){MST.ak=r.mk+(MST.akb||0);MST.ad=r.md||0}
const pl=F.bot==null;
if(pl&&F.first&&r.buf)r.buf=r.buf.filter(e=>e.rd===RD);
const I=pl?netInterp(r,now):null;
if(I){
if(F.first||Math.hypot(I.x-g.position.x,I.z-g.position.z)>6){g.position.set(I.x,I.y,I.z);F.first=false}
else{const ks=1-Math.exp(-dt*35);g.position.x+=(I.x-g.position.x)*ks;g.position.z+=(I.z-g.position.z)*ks;g.position.y+=(I.y-g.position.y)*ks}}
else{
const k=1-Math.exp(-dt*22),dx=r.x-g.position.x,dz=r.z-g.position.z;
if(F.first||Math.hypot(dx,dz)>6){g.position.set(r.x,r.y||0,r.z);F.first=false}
else{g.position.x+=dx*k;g.position.z+=dz*k;g.position.y+=((r.y||0)-g.position.y)*(1-Math.exp(-dt*18))}}
F.x=g.position.x;F.z=g.position.z;F.y0=Math.max(0,Math.min(HH,g.position.y));
if(pl){let gw=r.g||'ump';if((F.wr!==gw)&&now-(F.wgE||0)>400){netWeapon(F,gw,true)}}
if(pl&&F.rl&&r.rl===0&&now-F.rl.t0>350)F.rl=null;
if(pl){const pa=F.wg==='fist'&&!!r.a;if(pa&&!F.pa0){F.punS=performance.now();F.punSd=(F.punSd|0)^1}F.pa0=pa}
const aim=(pl?(r.a!=null?!!r.a:!!r.f)||now<(F.aimT||0):!!r.f)&&!(BAR.on&&!window.__WATCH)&&F.wg!=='fist'&&!F.rl;
animF(F,dt,aim,I?I.r:(typeof r.r==='number'?r.r:null));
if(!pl){if(aim){F.mft=Math.max(F.mft,.04);F.rec=1;npcFire(F)}return}
if(F.rl)netReload(F,now);else if(F.gun&&F.gun.rotation.z)F.gun.rotation.z=0;
const eq=F.eqT?Math.min(1,(now-F.eqT)/240):1;
if(eq<1&&F.gun){const k=(1-eq)*(1-eq);F.gun.position.y-=k*.3;F.gun.rotation.x+=k*.7;if(F.armR){F.armR.rotation.x+=k*.5;F.armL.rotation.x+=k*.5}}
if(F.armR&&F.armL){if(F.medT&&now<F.medT&&!F.dead){const w=Math.sin(now*.011)*.18;F.armR.rotation.x=-1.15+w;F.armL.rotation.x=-1.15-w;F.armR.rotation.z=.28;F.armL.rotation.z=-.28;if(F.gun){F.gun.visible=false;F.medHid=1}}else if(F.medHid){F.medHid=0;if(F.gun)F.gun.visible=true}}
const air=I?(!!I.j||I.y>.08):(!!r.j||(r.y||0)>.08);if(air)F.ffT=now+400;F.fastFace=air||now<(F.ffT||0);if(F.wasAir===undefined)F.wasAir=air;
if(!air&&F.wasAir)F.sqX=Math.max(F.sqX,.09);else if(air&&!F.wasAir)F.sqX=-.05;F.wasAir=air;
F.sqV+=(-F.sqX*170-F.sqV*13)*dt;F.sqX+=F.sqV*dt;F.body.scale.set(1+F.sqX*.5,1-F.sqX,1+F.sqX*.5)}
function wallClip(o,d,max){let best=null;for(const w of WALLS){const t=rayWall(o,d,w);if(t>=0&&t<max&&(!best||t<best.t))best={w,t}}let ct=colClip(o,d,best?best.t:max);if(!TR.on){const et=envT(o,d,best?best.t:max);if(et<(ct===null?(best?best.t:max):ct))ct=et}if(ct!==null&&(!best||ct<best.t)&&ct<max)best={w:null,t:ct};return best}
function netTracer(F,P){try{F.g.updateMatrixWorld(true);
let o=new THREE.Vector3(F.g.position.x,F.g.position.y+1.2*F.s,F.g.position.z);
if(F.wg==='deagle'&&F.gd&&F.gd.parent){try{o=F.gd.localToWorld(new THREE.Vector3(window.DGM[0],window.DGM[1],0))}catch(e){}}
else if(F.gunM){try{o=F.gunM.localToWorld(new THREE.Vector3(window.UMM[0],window.UMM[1],0))}catch(e){}}
try{F.mf.position.copy(F.g.worldToLocal(o.clone()))}catch(e){}
const dir=P.clone().sub(o);let L=dir.length();if(L<.2)return;dir.normalize();const wc=wallClip(o,dir,L);if(wc)L=wc.t;
const b=new THREE.Mesh(bGeo,bMat);b.position.copy(o);b.lookAt(o.clone().add(dir));scene.add(b);bullets.push({m:b,v:dir.clone().multiplyScalar(70),life:Math.min(.7,L/70)})}catch(e){}}
function netWeapon(F,g,fresh){const tzId=g;queueMicrotask(()=>{if(!F.remote||F.wr!==tzId||!TZ.obj[tzId]||!F.gun)return;if(F.tz&&F.tz.parent)F.tz.parent.remove(F.tz);F.tz=TZ.obj[tzId].clone();F.tz.visible=true;F.tz.position.set(0,0,0);F.gun.add(F.tz);if(F.gunM)F.gunM.visible=false});if(!F.gun)return;if(F.remote&&F.bot==null)try{window.__fistOn&&__fistOn([F.armR,F.armL],F.own)}catch(e){console.warn('punhos',e)}if(F.gunM)umpLook(F.gunM,!!(F.remote&&F.bot==null&&String(F.own||'').indexOf('.NT')>=0));const real=g;F.wr=g;if(F.tz){if(F.tz.parent)F.tz.parent.remove(F.tz);F.tz=null}if(g==='xm8'||g==='m1014'||isTZ(g))g='ump';const prev=F.wg;F.wg=g;F.wgS=g;F.fist=(g==='fist');F.gun.visible=(g!=='fist');if(F.gunM){const onB=g!=='ump'&&!!F.bG;(onB?F.bG:F.gun).add(F.gunM);F.gunM.visible=(g==='ump'||onB)}if(F.bT)F.bT.visible=true;
if(gunD){
if(!F.gd){const old=[];F.body.traverse(n=>{if(n.isMesh&&n.geometry===gunD.geometry)old.push(n)});old.forEach(n=>{if(n.parent)n.parent.remove(n)});F.gd=gunD.clone(true)}
if(g==='deagle'){F.gun.add(F.gd);if(HANDQ)F.gd.quaternion.copy(HANDQ);F.gd.position.set(window.DGP[0],window.DGP[1],window.DGP[2])}
else if(F.legR){F.legR.add(F.gd);F.gd.quaternion.copy(HOLQ);F.gd.position.set(-.19,-.3,-.02)}
F.gd.visible=(F.remote&&F.bot==null)?(g==='deagle'||String(F.own||'').indexOf('deagle')>=0):true}
if(F.gunM&&F.remote&&F.bot==null)F.gunM.visible=(g==='ump'||String(F.own||'').indexOf('ump')>=0);
if(prev!==undefined&&prev!==g){F.rl=null;if(fresh)F.eqT=performance.now()}}
window.__netSend=function(o){if(!window.NETM||!window.NETX)return;o.rd=RD;NETX.ev(o)};
function netShot2(bi,p){if(!window.NETM||!window.NETX)return;window.__netSend({k:'s',bi:bi,x:Math.round(p.x*100)/100,y:Math.round(p.y*100)/100,z:Math.round(p.z*100)/100})}
function netShot(p){if(!window.NETM||!window.NETX||!AR.on)return;window.__lf=performance.now();window.__netSend({k:'s',x:Math.round(p.x*100)/100,y:Math.round(p.y*100)/100,z:Math.round(p.z*100)/100,g:EQ})}
window.__hurtBot=function(i,d){const D=(window.NETM&&window.NETM.mode==='quad')?[AL,...ALX,...EN].find(f=>f&&f.slot===i&&!f.remote):EN[i];if(!D||D.dead||D.remote)return;D.hp=Math.max(0,D.hp-d);D.fg.scale.x=D.hp/D.max;D.fl=.12;if(D.hp<=0){if(D.st)D.st.d++;D.dead=true;D.t=0;D.bar.visible=false;checkEnd()}};
window.__netEv=function(e,n,from){n=n||0;if(!e)return;
if(e.rd!=null&&e.rd>RD&&n<12){setTimeout(()=>window.__netEv(e,n+1,from),250);return}
if(e.rd!=null&&e.rd<RD)return;
if(e.q!=null){const SQ=window.__seenQ||(window.__seenQ=new Set());if(SQ.has(e.q))return;SQ.add(e.q);if(SQ.size>300)SQ.delete(SQ.values().next().value)}
try{
const QM=(window.NETM&&(NETM.mode==='quad'||NETM.mode==='watch'))?NETM:null,snd=()=>QM?(QM.byId&&QM.byId[from]):((window.NETM&&NETM.mode==='solo')?EN[0]:AL);
if((e.k==='s'&&e.bi==null)||e.k==='r'||e.k==='e'){const F0=snd();if(F0&&F0.emo)emoFStop(F0)}
if(e.k==='md'){const F=snd();if(F&&F.remote&&F.bot==null)F.medT=e.on?performance.now()+4000:0}
if(e.k==='say'){const F=snd();if(F&&F.remote&&F.bot==null&&window.__sayShow)window.__sayShow(F,e.id)}
if(e.k==='em'){const F=snd();if(F&&F.remote&&F.bot==null){const id=String(e.id||'');if(id&&id!=='-'&&id.length<=20)emoFStart(F,id);else emoFStop(F)}}
else if(e.k==='s'){const F=e.bi!=null?(QM?[AL,...ALX,...EN].find(f=>f&&f.bot===e.bi):EN[e.bi]):snd();if(!F||F.dead||!F.remote)return;const dgl=e.g==='deagle';F.mft=.05;F.rec=dgl?2:1;if(e.bi==null){F.aimT=performance.now()+(dgl?560:260);if(F.rl)F.rl=null}if(e.bi==null&&dgl)npcSnd(F,'s','deagle');else{npcFire(F,e.g);if(e.bi==null)F.fireT=performance.now()+100}netTracer(F,new THREE.Vector3(e.x,e.y,e.z))}
else if(e.k==='r'){const F=snd();if(F&&F.remote&&!F.dead){npcSnd(F,'r',e.g);if(F.bot==null)F.rl={t0:performance.now(),g:e.g||F.wg||'ump'}}}
else if(e.k==='e'){const F=snd();if(F&&F.remote&&F.bot==null){const ow=String(e.id||'').slice(0,40);if(F.wg!==e.g||F.wgS!==e.g||F.own!==ow){F.own=ow;netWeapon(F,e.g,true);F.wgE=performance.now()}}}
else if(e.k==='w'){if(!WALLS.some(w=>w.nid===e.id)){const G=glooGeoGet(),ax=Math.abs(Math.cos(e.t))>.5;mkGlooWall(e.x,e.z,e.t,ax?G.hw:G.hd,ax?G.hd:G.hw,e.id,false,(typeof e.y==='number'&&isFinite(e.y))?Math.max(0,Math.min(HH,e.y)):0,typeof e.s==='string'?e.s:null)}}
else if(e.k==='wd'){const w=WALLS.find(w=>w.nid===e.id);if(w)damageWall(w,e.d,null,true)}
else if(e.k==='bh'){window.__hurtBot(e.i,+e.d||0)}
}catch(err){console.warn('netEv',err)}};
let _nM=null,_nS='',_nT=0,_nbS='',_nbT=0;
setInterval(()=>{if(!window.NETM||!AR.on||!window.NETX)return;if(_nM!==window.NETM){_nM=window.NETM;_nS='';_nbS='';_nT=_nbT=0}
const q=v=>Math.round(v*100)/100,now=performance.now(),live=!BAR.on&&PHP>0&&!window.__spec;
const st={x:q(player.position.x),y:q(player.position.y),z:q(player.position.z),r:q(player.rotation.y),h:PHP,
f:(now-(window.__lf||0)<(EQ==='deagle'?560:260)&&live)?1:0,a:(firing&&live)?1:0,j:onG?0:1,rl:RL.on?1:0,
rd:RD,g:EQ,mk:(window.MST&&MST.k)||0,md:Math.round((window.MST&&MST.d)||0),mdd:(window.MST&&MST.dd)||0,sw:SC[0],sl:SC[1]};
const key=JSON.stringify(st);
if(key!==_nS||now-_nT>=2000){_nS=key;_nT=now;st.ts=Math.round(now);st.k=(window.__nk=(window.__nk||0)+1);NETX.send(st)}
if(window.NETM.mode==='duo'&&window.NETM.lead&&NETX.bots){const o={rd:RD};EN.slice(0,2).forEach((F,i)=>{o[i]={x:q(F.g.position.x),y:q(F.g.position.y),z:q(F.g.position.z),r:q(F.face||0),h:F.hp,f:(now-(F.fireT||0)<220&&!F.dead)?1:0,rd:RD,sk:F.st?F.st.k:0,sd:F.st?F.st.d:0,sm:F.st?Math.round(F.st.dm):0}});
const kb=JSON.stringify(o);if(kb!==_nbS||now-_nbT>=2000){_nbS=kb;_nbT=now;o.k=(window.__nk=(window.__nk||0)+1);NETX.bots(o)}}
else if(window.NETM.mode==='quad'&&NETX.bot){[AL,...ALX,...EN].forEach(F=>{if(!F||F.slot==null||F.remote||window.NETM.hosted.indexOf(F.slot)<0)return;
const o={x:q(F.g.position.x),y:q(F.g.position.y),z:q(F.g.position.z),r:q(F.face||0),h:F.hp,f:(now-(F.fireT||0)<220&&!F.dead)?1:0,rd:RD,sk:F.st?F.st.k:0,sd:F.st?F.st.d:0,sm:F.st?Math.round(F.st.dm):0},kb=JSON.stringify(o);
if(kb!==F._nb||now-(F._nbT||0)>=2000){F._nb=kb;F._nbT=now;o.k=(window.__nk=(window.__nk||0)+1);NETX.bot(F.slot,o)}})}},66);
function safeBotSpawn(x,z){try{const q0=oppPush(x,z);if(navFree(q0[0],q0[1]))return q0;
for(let r=.8;r<=5;r+=.8)for(let a=0;a<12;a++){const q=oppPush(x+Math.cos(a*.5236)*r,z+Math.sin(a*.5236)*r*.5);if(Math.abs(q[1]-z)<3&&navFree(q[0],q[1]))return q}
return q0}catch(e){return oppPush(x,z)}}
function fTick(F,dt,ally){
if(F.remote){netRemote(F,dt);return}
if(F.dead){F.lab.visible=false;return}
const g=F.g;F.x=g.position.x;F.z=g.position.z;
if(F.y0>0){F.vy-=26*dt;g.position.y=Math.max(0,g.position.y+F.vy*dt);F.y0=g.position.y;animF(F,dt,false,null);return}
if(BAR.on&&!window.__WATCH){animF(F,dt,false,null);return}
if(AR.end&&(ally||!AR.lose)){animF(F,dt,false,null);return}
let T=null,td=1e9,tx=0,tz=0;
const cand=ally?EN.filter(e=>!e.dead):[...(PHP>0?[0]:[]),...(AL&&!AL.dead?[AL]:[]),...ALX.filter(a=>!a.dead)];
for(const c of cand){const cx=c===0?player.position.x:c.g.position.x,cz=c===0?player.position.z:c.g.position.z,d=Math.hypot(cx-g.position.x,cz-g.position.z);if(d<td){td=d;T=c;tx=cx;tz=cz}}
F.lt=(F.lt||0)-dt;
if(T!==null&&F.lt<=0){F.lt=.25;const ty=T===0?player.position.y+1.2:T.g.position.y+1.2*T.s;F.los=los(new THREE.Vector3(g.position.x,g.position.y+1.2*F.s,g.position.z),new THREE.Vector3(tx,ty,tz))}
let goal=null;const sp=4.6;
const pdx=player.position.x-g.position.x,pdz=player.position.z-g.position.z,pd=Math.hypot(pdx,pdz);
if(ally&&PHP>0&&(T===null||pd>9)){if(pd>4)goal=[player.position.x,player.position.z]}
else if(T!==null){
const d=td||1,nx=(tx-g.position.x)/d,nz=(tz-g.position.z)/d;
F.mt-=dt;if(F.mt<=0){F.mt=.4+Math.random()*.9;F.sd=Math.random()<.5?-1:1}
if(!F.los||d>13)goal=[tx,tz];
else if(d<6)goal=pickSpot(F,-nx,-nz,[0,.6*F.sd,-.6*F.sd,1.2*F.sd,-1.2*F.sd],4)||pickSpot(F,-nz*F.sd,nx*F.sd,[0,Math.PI,.7*F.sd,-.7*F.sd],2.2)||roam(F,dt);
else goal=pickSpot(F,-nz*F.sd,nx*F.sd,[0,Math.PI],3)||pickSpot(F,-nz*F.sd,nx*F.sd,[0,Math.PI,.7*F.sd,-.7*F.sd,2.4*F.sd],1.6)||roam(F,dt)}
const wp=goal?navGoal(F,goal[0],goal[1],dt):null;
if(wp)steer(F,wp[0],wp[1],dt,sp);
F.x=g.position.x;F.z=g.position.z;
const RNG=30,aiming=T!==null&&!!F.los&&td<RNG&&!AR.end;
let faceT=null;
if(aiming)faceT=Math.atan2(tx-g.position.x,tz-g.position.z);
else if(T!==null&&!wp)faceT=Math.atan2(tx-g.position.x,tz-g.position.z);
else if(ally&&T===null)faceT=Math.atan2(pdx,pdz);
animF(F,dt,aiming,faceT);
F.cd-=dt;if(F.rl>0)F.rl-=dt;else{const hold=aiming&&F.aim>.8;if(hold&&F.los)npcFire(F);if(hold&&F.cd<=0){F.cd=botCd();if(shoot(F,T,ally)!==false){npcSnd(F,'s');F.am=(F.am==null?botG().mag:F.am)-1;if(F.am<=0){F.am=botG().mag;F.rl=1.2;F.cd=1.2;npcSnd(F,'r')}}}}}
var CHESTS=[];
function mkChest(x,z){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');
for(let i=0;i<16;i++)for(let j=0;j<16;j++){const n=Math.random();g.fillStyle='hsl(352,'+(38+n*14)+'%,'+(20+n*10)+'%)';g.fillRect(i,j,1,1)}
g.fillStyle='rgba(0,0,0,.3)';[0,5,10,15].forEach(i=>g.fillRect(i,0,1,16));
const tx=new THREE.CanvasTexture(c);tx.magFilter=THREE.NearestFilter;tx.minFilter=THREE.NearestFilter;
const wood=new THREE.MeshLambertMaterial({map:tx}),dark=new THREE.MeshLambertMaterial({color:0x2a0e11}),metal=new THREE.MeshLambertMaterial({color:0x8d939a}),gold=new THREE.MeshLambertMaterial({color:0xffc107}),em=new THREE.MeshLambertMaterial({color:0xc9ccd1});
const G=new THREE.Group(),bx=(w,h,d,m,px,py,pz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(px,py,pz);o.castShadow=true;G.add(o);return o};
bx(1,.38,.64,wood,0,.19,0);bx(1.02,.16,.66,wood,0,.46,0);bx(.94,.08,.58,wood,0,.58,0);
[-.36,.36].forEach(sx=>bx(.1,.64,.68,dark,sx,.32,0));
[-.5,.5].forEach(sx=>[-.32,.32].forEach(sz=>bx(.1,.1,.1,metal,sx,.05,sz)));
bx(.32,.03,.32,em,0,.63,0);bx(.12,.035,.12,dark,0,.635,0);bx(.1,.14,.04,gold,0,.38,.33);
G.position.set(x,0,z);G.scale.setScalar(.01);scene.add(G);CHESTS.push(G);return G}
function chestPop(c,t){const q=Math.max(0,Math.min(1,t/.35));c.scale.setScalar(Math.max(.01,q<1?(1+Math.sin(q*Math.PI)*.35)*q:1))}
function clearChests(){CHESTS.forEach(c=>scene.remove(c));CHESTS=[];window.__pch=!!window.__WATCH;window.__pdk=0;window.__pdt=0;window.__pchest=null;try{player.visible=!window.__WATCH;if(window.__WATCH)blob.visible=false}catch(e){}}
function stopMatch(){if(window.__WATCH){window.__WATCH=0;window.__pch=false;window.__watchPin=null;window.NLROOM=null;PHP=200;try{WCH.off()}catch(e){}}window.NETSTOP&&NETSTOP();clearChests();clearWalls();mTm.forEach(clearTimeout);mTm=[];EN.forEach(e=>scene.remove(e.g));EN=[];if(AL){scene.remove(AL.g);AL=null}ALX.forEach(a=>scene.remove(a.g));ALX=[];AR.on=false;AR.end=false;AR.lose=false;window.__spec=false;window.__rdEnd=false;rdBox.style.display='none';mOv.style.display='none';hpBox.style.display='none';hurtEl.style.opacity=0;if(window.rdBan)rdBan.style.display='none';if(window.mfBy)mfBy.innerHTML=''}
let ROUNDS=5;let RD=1,SC=[0,0],ENN=[],ALN='',DUOM=false,SQM=false,ALXN=[];
const nST=()=>({k:0,d:0,dm:0});let ST={en:[nST(),nST(),nST(),nST()],al:nST(),ax:[nST(),nST()]};
function paintRd(){if(window.__WATCH&&window.WCH){WCH.paint();return}rdBox.style.display='flex';const n=SQM?4:DUOM?2:1,mk=c=>{let h='';for(let i=0;i<n;i++)h+='<i'+(i>=n-c?' class="d"':'')+'></i>';return h};
const q=id=>rdBox.querySelector('#'+id);q('sbA').textContent=SC[0];q('sbB').textContent=SC[1];q('sbO').textContent=ROUNDS;
q('sbL').innerHTML=mk((PHP<=0?1:0)+((n>1&&AL&&AL.dead)?1:0)+ALX.filter(a=>a&&a.dead).length);q('sbR').innerHTML=mk(EN.slice(0,n).filter(e=>e&&e.dead).length)}
function scSync(){try{
if(window.__WATCH||!AR.on||AR.end||!window.NETM||!EN.length)return;
const need=RD-1,now=performance.now(),votes={};let best=null,bc=0;
[AL,...ALX,...EN].forEach(f=>{const r=f&&f.scr;if(!r||f.bot!=null||f.absent||r.rd!==RD||now-r.t>6000||r.sw+r.sl!==need)return;
const a=f.ally?r.sw:r.sl,b=f.ally?r.sl:r.sw,k=a+'-'+b;votes[k]=(votes[k]||0)+1});
const mine=SC[0]+'-'+SC[1],mv=(SC[0]+SC[1]===need)?1:0;
for(const k in votes)if(votes[k]>bc){bc=votes[k];best=k}
if(!best||best===mine)return;
if(mv&&bc<=1)return;
const p=best.split('-');SC[0]=+p[0];SC[1]=+p[1];paintRd()}catch(e){}}
setInterval(scSync,400);
function checkEnd(){paintRd();if(window.__WATCH||AR.end||!AR.on)return;
const ed=EN.length&&EN.every(e=>e.dead),md=PHP<=0&&(!AL||AL.dead)&&ALX.every(a=>a.dead);
if(ed&&md){const M=window.NETM;let w=!(M&&(M.role==='guest'||(M.mode==='quad'&&M.flip)));
const a=window.__killTs,b=window.__deadTs;if(M&&a&&b&&Math.abs(a-b)<3000)w=a<b;window.__killTs=window.__deadTs=0;endMatch(w)}
else if(ed){window.__killTs=window.__deadTs=0;endMatch(true)}
else if(md){
const pend=window.__killTs&&EN.some(e=>e&&e.remote&&!e.ally&&!e.dead&&e.hp<=0)&&(window.__srvNow()-window.__killTs<900);
if(pend&&window.__deadTs&&window.__killTs<=window.__deadTs){window.__killTs=window.__deadTs=0;endMatch(true);return}
if(pend){clearTimeout(window.__ceT);window.__ceT=setTimeout(checkEnd,120);return}
window.__killTs=window.__deadTs=0;endMatch(false)}}
function qEnemy(Q,E,i,p,SIDE,NG){const sl=Q.enemySlots[i],r=Q.roster[sl];E.slot=sl;
const PT=window.__ref&&window.__PTO?window.__PTO:null,q=oppPush(NG?(PT?PT.bx:0)+SIDE*2.5+(i?.8:-.8):p[0],NG?(PT?PT.bz:14):p[1]);
if(r&&r.id){E.remote=1;E.pid=r.id;E.net=Q.rh[r.id];E.y0=0;E.first=true;Q.byId[r.id]=E;E.g.position.set(q[0],0,q[1])}
else if(Q.hosted.indexOf(sl)>=0){E.hosted=1;const hq=safeBotSpawn(q[0],q[1]);E.x=hq[0];E.z=hq[1];E.y0=0;E.g.position.set(hq[0],0,hq[1])}
else{E.remote=1;E.bot=sl;E.net=Q.rbot[sl];E.y0=0;E.first=true;E.g.position.set(q[0],0,q[1])}}
function qAlly(Q,A,NG){const sl=Q.allySlot,r=Q.roster[sl];A.slot=sl;
if(r&&r.id){A.remote=1;A.ally=1;A.pid=r.id;A.net=Q.rh[r.id];A.first=true;Q.byId[r.id]=A}
else{A.hosted=1;const x=player.position.x+((Q.slot&1)?-1.2:1.2),z=player.position.z+(NG?-1:1);A.g.position.set(x,0,z);A.x=x;A.z=z}}
const teamCol=t=>t===1?'#ff4a4a':'#4aa8ff';
function vtOf(F){try{if(F.bot!=null&&F.bot!==undefined&&F.pid==null)return 0;const id=String(F.pid||(window.mfIdByName?mfIdByName(F.nm):'')||'');if(id&&!(window.__semSelo||{})[id]&&window.afVer&&afVer(id))return window.__verTier(id)||3}catch(e){}return 0}
function setTeam(F,t){if(!F||!F.lab)return;const col=teamCol(t),vt=vtOf(F);if(F.tm===t&&F.labC===col&&F.labV===vt)return;F.tm=t;F.labC=col;F.labV=vt;const old=F.lab,vis=old.visible,lab=label(String(F.nm),col,vt?3.8:3.2,.8,vt);lab.position.copy(old.position);lab.visible=vis;F.g.remove(old);F.g.add(lab);F.lab=lab}
function roomTeams(){const M=window.NETM;let my=0;if(M){if(M.mode==='quad')my=(M.slot|0)>>1;else if(M.team!=null)my=M.team|0}
[AL,...ALX,...EN].forEach(F=>{if(!F)return;const t=(F.slot!=null)?(F.slot>>1):((F===AL||ALX.indexOf(F)>=0)?my:1-my);setTeam(F,t)})}
window.__relabelVer=function(){try{roomTeams()}catch(e){}};
function beginRound(first){window.__autoShop=first&&!window.__WATCH?1:0;
try{if(first||PHP<=0){window.__wpn.strip();window.__ice.set(0)}}catch(e){}try{WeaponShopUI.round(RD,first)}catch(e){}clearChests();clearWalls();glooReset();medReset();
window.__rdEp=(window.__rdEp||0)+1;try{if(window.EMO&&EMO.cur)EMO.cancel()}catch(e){}
try{[...EN,AL,...ALX].forEach(f=>{if(f&&f.emo)emoFStop(f)})}catch(e){}
EN.forEach(e=>scene.remove(e.g));EN=[];if(AL){scene.remove(AL.g);AL=null}ALX.forEach(a=>scene.remove(a.g));ALX=[];
AR.on=false;AR.end=false;AR.lose=false;window.__spec=false;window.__rdEnd=false;PHP=200;paintHP();hurtEl.style.opacity=0;
const SIDE=(RD%2===1)?1:-1;const Q=(window.NETM&&window.NETM.mode==='quad')?window.NETM:null;if(Q)Q.byId={};const NG=!!((window.NETM&&window.NETM.mode==='solo'&&window.NETM.role==='guest')||(Q&&Q.flip)),ND=Q?((Q.slot&1)?.8:-.8):((window.NETM&&window.NETM.mode==='duo')?(window.NETM.lead?-.8:.8):0),PT=window.__ref&&window.__PTO?window.__PTO:null,GP=NG?oppPush((PT?PT.ox:0)-SIDE*2.5+(Q?ND:0),PT?PT.oz:-17):null;try{player.position.set(NG?GP[0]:(PT?PT.bx:0)+SIDE*2.5+ND,0,NG?GP[1]:(PT?PT.bz:(window.__csm?12.5:14)));yaw=NG?(PT?PT.yg:Math.PI):(PT?PT.yh:0);pitch=0;VX=VZ=0;JH=0;JV=0;camInit=false;jx=jy=0}catch(e){}
if(window.__drone&&window.__dr){yaw=window.__dr.yaw;pitch=window.__dr.pitch}
measure();
const n=SQM?4:DUOM?2:1;
for(let i=0;i<n;i++){const E=mkOpp(ENN[i]);const xs=(PT?PT.ox:0)-SIDE*2.5+(n===1?(Math.random()-.5)*1:(n===4?(i-1.5)*1.7:(i?1:-1)));
const p=oppPush(xs,PT?PT.oz:(window.__csm?-12.5:-17)),sp0=safeBotSpawn(p[0],p[1]);E.x=sp0[0];E.z=sp0[1];E.y0=0;E.g.position.set(sp0[0],0,sp0[1]);E.face=Math.atan2(player.position.x-sp0[0],player.position.z-sp0[1]);E.g.rotation.y=E.face;scene.add(E.g);E.st=ST.en[i];EN.push(E);if(Q){qEnemy(Q,E,i,p,SIDE,NG)}
else if(i===0&&window.NETM&&window.NETM.mode==='solo'){E.remote=1;E.pid=window.NETM.opp.id;E.net=window.NETM.ropp;E.y0=0;E.first=true;E.g.position.set(NG?(PT?PT.bx:0)+SIDE*2.5:p[0],0,NG?(PT?PT.bz:14):p[1])}
else if(window.NETM&&window.NETM.mode==='duo'&&!window.NETM.lead&&!window.NETM.rbot[i].gone){E.remote=1;E.bot=i;E.net=window.NETM.rbot[i];E.y0=0;E.first=true;E.g.position.set(p[0],0,p[1])}}
if(DUOM){AL=mkOpp(ALN,0xffffff,'#fff');AL.st=ST.al;AL.bar.visible=false;AL.y0=0;AL.g.position.set((PT?PT.bx:0)+SIDE*.5,0,PT?PT.bz+1:15);AL.x=(PT?PT.bx:0)+SIDE*.5;AL.z=PT?PT.bz+1:15;scene.add(AL.g);if(Q){qAlly(Q,AL,NG)}else if(window.NETM&&window.NETM.mode==='duo'){AL.remote=1;AL.ally=1;AL.pid=window.NETM.ally.id;AL.net=window.NETM.rally;AL.first=true}}
if(SQM){for(let j=0;j<2;j++){const A2=mkOpp(String(ALXN[j]||('Bot'+(j+6))),0xffffff,'#fff');A2.st=ST.ax[j];A2.bar.visible=false;A2.y0=0;const sp2=safeBotSpawn((PT?PT.bx:0)+SIDE*.5+(j?-1.7:1.7),PT?PT.bz+1.6:15.6);A2.x=sp2[0];A2.z=sp2[1];A2.g.position.set(sp2[0],0,sp2[1]);scene.add(A2.g);ALX.push(A2)}}
try{[...EN,AL,...ALX].forEach(f=>{if(f&&f.remote&&f.bot==null)netWeapon(f,'fist')})}catch(e){}
if(window.NLROOM)try{roomTeams()}catch(e){}
barStart(true,SIDE);BAR.t=10;
try{const z=BAR.list.find(b=>b.keep);if(z){let x=player.position.x,q=player.position.z,ok=true;for(const e of z.ed)if((x-e.ax)*e.nx+(q-e.az)*e.nz<PR+.1){ok=false;break}if(!ok){player.position.x=z.cx+Math.max(-2.5,Math.min(2.5,x-z.cx));player.position.z=z.cz}}}catch(e){}
try{window.__wpn.net()}catch(e){}
AR.on=true;window.GA&&GA.ev('start');hpBox.style.display='flex';paintRd();
mOv.style.display='none';rdBanShow(RD)}
const WSt={counted:{},over:0,late:0,seen:0},wesc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const WCH=window.WCH={el:null,key:'',
mk(){if(this.el)return;const d=document.createElement('div');d.id='wch';d.style.cssText='display:none;position:fixed;inset:0;z-index:5;pointer-events:none;font-family:MFPix,Silkscreen,"Arial Black",sans-serif;text-transform:uppercase;color:#fff';
d.innerHTML='<style>#wch .wt{position:absolute;left:50%;top:6px;transform:translateX(-50%);display:flex;gap:12px;align-items:center;padding:4px 14px;background:rgba(10,10,18,.82);border:3px solid #000;font-size:clamp(11px,2.2vw,18px);text-shadow:2px 2px 0 #000;white-space:nowrap}#wch .wl{position:absolute;left:8px;top:48px;display:flex;flex-direction:column;gap:4px;max-width:36vw}#wch .wq{pointer-events:auto;display:flex;align-items:center;gap:8px;padding:3px 8px;background:rgba(10,10,18,.8);border-left:5px solid;font-size:clamp(10px,1.9vw,15px);text-shadow:2px 2px 0 #000;cursor:pointer;overflow:hidden;white-space:nowrap}#wch .wq.dd{opacity:.45;text-decoration:line-through}#wch .wq.sel{background:rgba(255,193,7,.35)}#wch .wq i{display:block;width:34px;height:5px;background:#222;flex:none}#wch .wq i b{display:block;height:100%;background:#35e05a}#wch .wx{position:absolute;right:8px;top:6px;pointer-events:auto;border:3px solid #000;background:#c0392b;color:#fff;font:inherit;font-size:clamp(11px,2.2vw,16px);padding:6px 10px;cursor:pointer}</style><div class="wt"></div><div class="wl"></div><button class="wx">SAIR</button>';
['pointerdown','pointerup','pointermove','touchstart'].forEach(n=>d.addEventListener(n,e=>{if(e.target.closest('.wq,.wx'))e.stopPropagation()}));
d.addEventListener('click',e=>{if(e.target.closest('.wx')){watchExit();return}const q=e.target.closest('.wq');if(!q)return;const f=EN[+q.dataset.i];if(f&&!f.dead){window.__watchPin=f;WCH.key='';WCH.paint()}});
document.body.appendChild(d);this.el=d},
paint(){this.mk();this.el.style.display=window.__WATCH?'block':'none';try{rdBox.style.display='none'}catch(e){}
const cur=window.__WATCH?specCur():null,key=[RD,SC[0],SC[1],WSt.over,WSt.late,cur&&cur.slot].concat(EN.map(f=>f.dead?'d':Math.ceil(f.hp/20))).join(',');if(key===this.key)return;this.key=key;
this.el.querySelector('.wt').innerHTML='<span style="color:'+teamCol(0)+'">AZUL '+SC[0]+'</span><span>'+(WSt.over?'FIM DE JOGO':'RODADA '+RD+' / '+ROUNDS)+(WSt.late?' · PLACAR PARCIAL':'')+'</span><span style="color:'+teamCol(1)+'">'+SC[1]+' VERMELHO</span>';
this.el.querySelector('.wl').innerHTML=EN.map((f,i)=>'<div class="wq'+(f.dead?' dd':'')+(cur===f?' sel':'')+'" data-i="'+i+'" style="border-color:'+teamCol(f.tm)+'"><span style="color:'+teamCol(f.tm)+'">'+wesc(f.nm)+'</span><i><b style="width:'+Math.max(0,f.hp/f.max*100)+'%"></b></i></div>').join('')},
off(){if(this.el)this.el.style.display='none';this.key=''}};
function watchExit(msg){if(!window.__WATCH)return;if(msg)try{say(msg)}catch(e){}try{setState('lobby')}catch(e){}}
function watchRound(rd){const M=window.NETM;if(!M||M.mode!=='watch')return;
const kf=f=>f?(f.pid||('b'+f.bot)):null,pinK=kf(window.__watchPin),curK=kf(specCur());
clearChests();clearWalls();glooReset();
EN.forEach(e=>scene.remove(e.g));EN=[];if(AL){scene.remove(AL.g);AL=null}ALX.forEach(a=>scene.remove(a.g));ALX=[];
RD=rd;M.byId={};const defs=[];
M.roster.forEach((r,s)=>{if(r&&r.id)defs.push({s:s,id:r.id,n:r.n});else if(M.bots==='quad')defs.push({s:s,bot:s,n:'Bot'+(s+1)})});
if(M.bots==='duo')for(let i=0;i<2;i++)defs.push({s:M.botTeam*2+i,bot:i,n:'Bot'+(i+1)});
defs.sort((a,b)=>a.s-b.s);
defs.forEach(d=>{const tm=d.s>>1,E=mkOpp(String(d.n||'JOGADOR'),0xa8d4ff,teamCol(tm));
E.remote=1;E.slot=d.s;E.y0=0;E.first=true;E.st=nST();
if(d.id){E.pid=d.id;E.net=M.rh[d.id];M.byId[d.id]=E}else{E.bot=d.bot;E.net=M.rbot[d.bot]||(M.rbot[d.bot]={})}
const PT=window.__ref&&window.__PTO?window.__PTO:null,sx=(PT?(tm?PT.ox:PT.bx):0)+((d.s&1)?1:-1)*1.2,sz=PT?(tm?PT.oz:PT.bz):(tm?-14:14);E.g.position.set(sx,0,sz);E.x=sx;E.z=sz;scene.add(E.g);EN.push(E);setTeam(E,tm)});
window.__watchPin=pinK?(EN.find(f=>kf(f)===pinK)||null):null;
if(curK){const i=EN.findIndex(f=>kf(f)===curK);if(i>=0)specI=i}
AR.on=true;AR.end=false;AR.lose=false;WCH.key='';paintRd();try{barStart(true,0);BAR.t=10}catch(e){}}
function watchTick(){const M=window.NETM;if(!window.__WATCH||!M||M.mode!=='watch'||!AR.on)return;
let obs=0,tmax=0;
for(const id in M.rh){const r=M.rh[id];if(typeof r.rd==='number'&&r.rd>obs)obs=r.rd;if(r.t>tmax)tmax=r.t}
for(const k in M.rbot){const r=M.rbot[k];if(typeof r.rd==='number'&&r.rd>obs)obs=r.rd}
if(obs>0&&!WSt.seen){WSt.seen=1;if(obs>1)WSt.late=1}
const mx=Math.max(RD,obs);
if(!WSt.over&&!WSt.counted[RD]&&EN.length){
let sy=null;EN.forEach(f=>{const r=f.scr;if(sy||!r||f.bot!=null||f.absent||r.rd!==RD||performance.now()-r.t>6000||r.sw+r.sl!==RD-1)return;sy={a:f.tm?r.sl:r.sw,b:f.tm?r.sw:r.sl}});
if(sy&&(SC[0]!==sy.a||SC[1]!==sy.b)){SC[0]=sy.a;SC[1]=sy.b;WSt.late=0;WCH.key=''}}
if(!WSt.over&&!WSt.counted[RD]&&EN.length){const al=[0,0],tt=[0,0];EN.forEach(f=>{tt[f.tm]++;if(!f.dead)al[f.tm]++});
for(let t=0;t<2;t++)if(tt[t]>0&&al[t]===0&&al[1-t]>0){WSt.counted[RD]=1;SC[1-t]++;
if(SC[1-t]>=ROUNDS){WSt.over=1;try{say((t?'AZUL':'VERMELHO')+' VENCEU A PARTIDA')}catch(e){}setTimeout(()=>watchExit(),9000)}
break}}
if(mx>RD&&!WSt.over){watchRound(mx);try{say('RODADA '+RD)}catch(e){}}
if(!WSt.over&&performance.now()-WSt.t0>12000&&tmax&&performance.now()-tmax>15000)watchExit('PARTIDA ENCERRADA');
WCH.paint()}
setInterval(watchTick,250);
function watchStart(){const M=window.NETM;
window.__WATCH=1;WSt.counted={};WSt.over=0;WSt.late=0;WSt.seen=0;WSt.t0=performance.now();PHP=0;window.__spec=true;window.__rdEnd=false;window.__pch=true;window.__watchPin=null;specI=0;
ROUNDS=M.rounds||5;SC=[0,0];RD=1;DUOM=true;ENN=[];ALN='';
try{player.position.set(0,0,-HZ+1);yaw=0;pitch=.45;VX=VZ=0;camInit=false}catch(e){}
hpBox.style.display='none';AR.end=false;AR.lose=false;WCH.mk();WCH.key='';
later(()=>{if(!window.__WATCH)return;watchRound(1);try{say('ASSISTINDO A SALA')}catch(e){}},700)}
function startMatch(){stopMatch();try{window.NLTEAM&&NLTEAM.emoReset&&NLTEAM.emoReset()}catch(e){}window.NETBEGIN&&NETBEGIN();if(window.NETM&&window.NETM.mode==='watch'){watchStart();return}PHP=200;paintHP();RD=1;SC=[0,0];window.MST={k:0,d:0,ak:0,ad:0,dd:0};ST={en:[nST(),nST(),nST(),nST()],al:nST(),ax:[nST(),nST()]};ROUNDS=(window.NLROOM&&NLROOM.rounds)||5;
SQM=window.NLMAP==='ref'&&!window.NETM;DUOM=SQM||(!!window.NLDUO&&(window.NLMAP==='arena'||window.NLMAP==='ref'));
const MMB=!!window.__mmBots;window.__mmBots=false;const pool=MMB?['Bot1','Bot2','Bot3','Bot4','Bot5','Bot6','Bot7']:NAMES.slice().sort(()=>Math.random()-.5);
ENN=pool.slice(0,SQM?4:DUOM?2:1);ALN=window.NLBOT?'BOT':pool[SQM?4:2];ALXN=SQM?[pool[5],pool[6]]:[];if(window.NETM){if(window.NETM.mode==='solo')ENN[0]=String(window.NETM.opp.n||'JOGADOR');else if(window.NETM.mode==='duo')ALN=String(window.NETM.ally.n||'AMIGO');
else if(window.NETM.mode==='quad'){const Q=window.NETM,nm=s=>{const r=Q.roster[s];return r&&r.id?String(r.n||'JOGADOR'):null};let bi=0;const bn=()=>['Bot1','Bot2','Bot3'][bi++];ENN=Q.enemySlots.map(s=>nm(s)||bn());ALN=nm(Q.allySlot)||bn()}}
later(()=>beginRound(true),MMB?2200:3700)}
function banner(k,extra){const C={w:['#ffc107','#2a1c00','VITÓRIA'],l:['#e4e4ea','#1b1b22','DERROTA!'],e:['#ffc107','#2a1c00','EMPATE']}[k];
mOv.innerHTML='<div style="display:inline-block;min-width:min(46vw,260px);padding:4px 22px;background:'+C[0]+';color:'+C[1]+';border:3px solid #000;border-radius:0;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6),4px 4px 0 rgba(0,0,0,.45);text-shadow:none;font-size:clamp(13px,2.6vw,22px);letter-spacing:2px;line-height:1.25">'+C[2]+'</div>'+(extra||'');mOv.style.display='block'}
var rdBan=null,mfBy=null,mfEl=null,mfN=null;
(function(){const st=document.createElement('style');st.textContent=`
.mfF{font-family:MFPix,Silkscreen,"Arial Black",Impact,sans-serif;text-transform:uppercase;font-synthesis:none;-webkit-font-smoothing:none;color:#fff}
.mfrb{position:relative;height:calc(min(44vw,340px)*.27);border:3px solid #000;box-shadow:inset 0 0 0 3px rgba(255,255,255,.3),0 4px 0 rgba(0,0,0,.55);overflow:hidden;animation:mfin .3s steps(5) both,mfout .25s steps(4) 1.35s forwards}
.mfrb i{position:absolute;top:0;bottom:0}.mfrb .bl{left:0;width:52%;background:linear-gradient(90deg,#0b4a8a,#1e90ff)}.mfrb .or{right:0;width:48%;background:linear-gradient(90deg,#ff7a1a,#a8430a)}
.mfrb .t1{position:absolute;left:0;right:0;top:14%;text-align:center;font-size:min(4.6vw,34px);text-shadow:3px 3px 0 #000;line-height:1}.mfrb .t1 b{font-weight:400;color:#ffc107}
.mfrb .t2{position:absolute;left:0;right:0;bottom:14%;text-align:center;font-size:min(2.4vw,18px);text-shadow:2px 2px 0 #000;line-height:1}.mfrb .t2 b{font-weight:400;color:#ffc107}
@keyframes mfin{from{transform:scaleX(0);opacity:0}to{transform:scaleX(1);opacity:1}}@keyframes mfout{to{opacity:0;transform:translateY(-8px)}}
.mfby{position:absolute;left:0;right:0;top:34%;height:min(17vh,120px);background:linear-gradient(90deg,rgba(255,200,0,0),rgba(255,212,0,.94) 16%,rgba(255,212,0,.94) 84%,rgba(255,200,0,0));border-top:4px solid #a86a00;border-bottom:4px solid #a86a00;animation:mfby .5s steps(6) both}
.mfby b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:400;font-size:min(13vh,88px);color:#7a3200;letter-spacing:4px;text-shadow:3px 3px 0 rgba(255,240,150,.8)}
@keyframes mfby{from{transform:translateX(-100%);opacity:0}to{transform:none;opacity:1}}
#mfEl button{font:inherit;color:inherit;padding:0;margin:0;border:0;cursor:pointer;text-transform:inherit;-webkit-tap-highlight-color:transparent;border-radius:0}
#mfEl button:active{filter:brightness(1.25)}
#mfEl .mq{display:inline-flex;white-space:nowrap;animation:mqs 7s linear infinite}#mfEl .mq>span{padding-right:60px}@keyframes mqs{to{transform:translateX(-50%)}}#mfEl .a{position:absolute}#mfEl .tx{text-shadow:3px 3px 0 #000;white-space:nowrap;line-height:1}`;
document.head.appendChild(st);
rdBan=mkDom("display:none;position:fixed;left:50%;top:21%;z-index:5;transform:translateX(-50%);pointer-events:none;width:min(44vw,340px)");rdBan.className='mfF';
mfBy=mkDom("position:fixed;inset:0;z-index:6;pointer-events:none");mfBy.className='mfF';
mfEl=mkDom("position:fixed;inset:0;z-index:45;display:none");mfEl.id='mfEl';mfEl.className='mfF';
['pointerdown','pointerup','pointermove','touchstart'].forEach(n=>mfEl.addEventListener(n,e=>e.stopPropagation()));
mfEl.addEventListener('click',e=>{if(mfEl.dataset.live){mfClose();return}let m;const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
if(a==='mfc')mfBoard('end');else if(a==='mfx'||a==='mfl'){const wasEnd=mfEl.dataset.live!=='1';mfClose();if(wasEnd&&window.__LD&&window.__gst==='lobby')__LD.show({img:'a',title:'LOBBY',sub:'VOLTANDO AO LOBBY',ms:1800,tip:'geral'})}else if(a==='mfr'){mfClose();document.getElementById('start').click()}
else if((m=a.match(/^mfa:(.*)$/))){const nmv=decodeURIComponent(m[1]);say(window.afReq?afReq(nmv):'');b.style.background='#ececec';b.style.borderBottomColor='#aaa';b.innerHTML=ICO_OK}
else if((m=a.match(/^mfk:(\d+)$/))){let nn='';try{nn=decodeURIComponent(b.dataset.n||'')}catch(e){}likeDo(m[1],nn)}});
addEventListener('resize',mfFit);
})();
function rdBanShow(n){rdBan.innerHTML='<div class="mfrb"><i class="bl"></i><i class="or"></i><div class="t1">RODADA <b>'+n+'</b></div><div class="t2">ÁREA: <b>'+(window.__ref?'PORTO':'GALPÃO')+'</b></div></div>';rdBan.style.display='block';later(()=>{rdBan.style.display='none'},1750)}
function mfBooyah(){mfBy.innerHTML='<div class="mfby"><b>BOOYAH</b></div>'}
function mfFit(){const e=mfEl&&mfEl.firstChild;if(e)e.style.transform='scale('+Math.min(innerHeight/1080,innerWidth/2340)+')'}
function mfSt(h){mfEl.innerHTML='<div style="position:absolute;left:50%;top:50%;width:2340px;height:1080px;margin:-540px 0 0 -1170px;transform-origin:center">'+h+'</div>';mfFit()}
function mfBlack(cb){mfBy.innerHTML='';mfEl.style.transition='none';mfEl.style.background='#000';mfEl.style.opacity=0;mfEl.style.display='block';
mfSt(`<div class="a" style="left:340px;top:130px;width:1660px;height:110px;background:linear-gradient(90deg,rgba(255,200,0,0),#ffd400 15%,#ffd400 85%,rgba(255,200,0,0));border-top:5px solid #a86a00;border-bottom:5px solid #a86a00;display:flex;align-items:center;justify-content:center;font-size:96px;color:#7a3200;text-shadow:4px 4px 0 rgba(255,240,150,.8)">BOOYAH</div>
<div class="a tx" style="left:220px;top:345px;width:890px;height:80px;background:linear-gradient(90deg,#001a33,#0a84ff);text-align:right;padding-right:70px;font-size:50px;line-height:80px">${SC[0]}</div>
<div class="a tx" style="left:1110px;top:335px;width:130px;height:100px;background:#000;text-align:center;font-size:66px;line-height:100px">VS</div>
<div class="a tx" style="left:1240px;top:345px;width:880px;height:80px;background:linear-gradient(90deg,#ff7a1a,#2a1000);padding-left:70px;font-size:50px;line-height:80px">${SC[1]}</div>`);
requestAnimationFrame(()=>{mfEl.style.transition='opacity .2s';mfEl.style.opacity=1});setTimeout(cb,1000)}
function mfResult(w,e,rr){mfLast={w:!!w,e:!!e};mfN=document.getElementById('nl');window.__skipLd=1;try{setState('lobby')}finally{window.__skipLd=0}window.NLPF=null;window.NLCF=0;window.NLRES=DUOM?{lx:890,rx:1450}:{lx:1170,rx:null};try{lobbyRot=0;lobbyVel=0}catch(e){}if(mfN)mfN.style.visibility='hidden';
const T=e?'EMPATE':w?'VITÓRIA!':'DERROTA!',col=e?'#ffc107':w?'#ffb800':'#e4e4ea',M=window.MST||{k:0,d:0,ak:0,ad:0},duo=!!DUOM,
nm=((typeof PERFIL!=='undefined'&&PERFIL.nome)||'JOGADOR').toUpperCase(),an=String(ALN||'BOT').toUpperCase();
const card=(x,name,k,d)=>{const row=(t,v,y,c)=>`<div class="a tx" style="left:${x}px;top:${y}px;width:${duo?420:460}px;height:60px;background:rgba(20,20,30,.88);border:4px solid rgba(60,59,74,.95);padding:0 20px;font-size:34px;line-height:52px;color:#b4b3c0">${t}<span style="position:absolute;right:20px;color:${c||'#fff'}">${v}</span></div>`;
return`<div class="a tx" style="left:${x}px;top:640px;width:${duo?420:460}px;height:64px;background:#ececec;border:4px solid #aaa;color:#16121f;text-shadow:none;padding:0 20px;font-size:36px;line-height:56px;font-weight:700;overflow:hidden">${name}</div>${row('ABATES',k,704)}${row('DANO',d,764)}${rr?row('PONTOS',(rr.d>0?'+':'')+rr.d,824,rr.d>0?'#7dff9a':'#ff4a3a'):''}`};
mfBy.innerHTML='';mfEl.style.transition='none';mfEl.style.background='rgba(0,0,0,0)';mfEl.style.opacity=1;mfEl.style.display='block';
mfSt(`<div class="a" style="left:0;top:0;width:2340px;height:100px;background:rgba(10,10,18,.55)"></div>
<div class="a tx" style="left:40px;top:22px;font-size:44px">${window.NLMAP==='ref'?'CS RANQUEADO':'GLADIADORES'}</div><div class="a tx" style="left:40px;top:70px;font-size:24px;color:#b4b3c0">${window.NLMAP==='ref'?'PORTO':'GALPÃO'}</div>
<div class="a tx" style="right:190px;top:24px;height:76px;font-size:50px;color:#ffc107;border-bottom:6px solid #ffc107">RESULTADO</div>
<button data-a="mfx" style="position:absolute;right:60px;top:18px;width:80px;height:64px;display:flex;align-items:center;justify-content:center;background:none"><svg viewBox="0 0 70 64" width="70" height="64" stroke="#fff" stroke-width="6" fill="none"><path d="M6 4L64 60M64 4L6 60"/></svg></button>
<div class="a tx" style="left:0;width:2340px;top:150px;text-align:center;font-size:120px;color:${col}">${T}</div>
${w&&!e?'<div class="a tx" style="left:0;width:2340px;top:290px;text-align:center;font-size:56px">BOOYAH !</div>':''}
${duo?card(680,nm,M.k,M.d)+card(1240,an,M.ak||0,M.ad||0):card(940,nm,M.k,M.d)}
<button data-a="mfr" class="a tx" style="left:1380px;top:944px;width:500px;height:100px;background:#3a3a46;border-bottom:10px solid #22222c;font-size:42px">PEDIR REVANCHE</button>
<button data-a="mfc" class="a" style="left:1910px;top:944px;width:380px;height:100px;background:#ececec;border-bottom:10px solid #aaa;color:#16121f;font-size:42px;font-weight:700">CONTINUAR</button>`)}
function mfClose(){window.NLRES=null;mfEl.dataset.live='';mfEl.style.display='none';mfEl.innerHTML='';if(mfN)mfN.style.visibility=''}
var specI=0,killer='',mfLast={w:false,e:false};
function MQ(n){n=String(n);return n.length>9?'<span class="mq"><span>'+n+'</span><span>'+n+'</span></span>':n}
const LKP='<path d="M8 28h12v26H8zM20 30l12-22c6 0 8 4 6 12l-2 8h18c4 0 6 3 5 7l-5 20c-1 3-3 5-7 5H20"/>',LKS=(c,w)=>'<svg viewBox="0 0 64 64" width="'+w+'" height="'+w+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="square" style="display:block">'+LKP+'</svg>',ICO_LK=LKS('#fff',44),ICO_LK_ON=LKS('#16121f',44);
function likeDo(pid,nm){pid=String(pid||'');const N=String(nm||'').toUpperCase();
if(!/^\d{6,10}$/.test(pid)){say(N==='BOT'||!N?'NÃO DÁ PRA CURTIR BOT':'NÃO DÁ PRA CURTIR ESSE JOGADOR');return}
if(!window.__lkSend){say('SEM CONEXÃO');return}
window.__lkSend(pid,function(r){say(r==='ok'?'VOCÊ CURTIU '+N.slice(0,10)+'!':r==='already'?'VOCÊ JÁ CURTIU':r==='self'?'ESSE É VOCÊ':r==='err'?'NÃO FOI POSSÍVEL CURTIR':'SEM CONEXÃO');try{window.__lkRepaint&&__lkRepaint()}catch(e){}})}
const ICO_ADD='<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="square"><circle cx="24" cy="20" r="11"/><path d="M4 56v-4c0-9 8-15 20-15s20 6 20 15v4"/><path d="M50 10v18M41 19h18"/></svg>',
ICO_OK='<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#16121f" stroke-width="8" stroke-linecap="square"><path d="M10 34l16 16 28-34"/></svg>';
const VBM='<svg viewBox="0 0 100 100" width="24" height="24" style="position:absolute;top:-10px;right:-10px;z-index:2;overflow:hidden;filter:drop-shadow(0 2px 0 #000)"><polygon points="50,5 90,28 90,72 50,95 10,72 10,28" fill="#ffc61a" stroke="#ffc61a" stroke-width="8" stroke-linejoin="round"/><polygon points="50,18 79,34 79,66 50,82 21,66 21,34" fill="#8c2a07" stroke="#8c2a07" stroke-width="7" stroke-linejoin="round"/><polygon points="50,18 79,34 79,50 21,50 21,34" fill="#c4500e" opacity=".55" stroke="#c4500e" stroke-width="7" stroke-linejoin="round"/><path d="M27 29h15l8 26 8-26h15L58 73H42z" fill="#ffcf2e" stroke="#ffcf2e" stroke-width="3" stroke-linejoin="round"/><path d="M33 33h6l8 22-3 0z" fill="#fff3b0" opacity=".85"/><path d="M50 5L90 28L90 72L50 95L10 72L10 28Z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="24 252" opacity=".9"><animate attributeName="stroke-dashoffset" values="0;-276" dur="2.6s" repeatCount="indefinite"/></path><g transform="translate(68 38)"><g><animateTransform attributeName="transform" type="scale" values="0;0;1.3;0" keyTimes="0;.6;.78;1" dur="3.2s" repeatCount="indefinite"/><path d="M0-10L2.5-2.5L10 0L2.5 2.5L0 10L-2.5 2.5L-10 0L-2.5-2.5Z" fill="#fff"/></g></g></svg>';
function mfAv(n,v,me){const h=[...String(n)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0),bot=String(n).toUpperCase()==='BOT',
H=me?'#4a2a18':['#4a2a18','#222','#7a4a1a','#c9a227','#2a3a6a','#6a2a2a'][h%6],S=me?'#c98a5a':['#c98a5a','#e8b890','#8d5a3a','#f1c9a5'][(h>>3)%4];
const r=(x,y,w,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="1" fill="'+c+'"/>';let g='';
if(bot){g=r(3,0,2,'#ff4a4a');for(let y=1;y<8;y++)g+=r(0,y,8,'#9aa3ad');g+=r(1,3,2,'#1b1b1b')+r(5,3,2,'#1b1b1b')}
else{g=r(0,0,8,H)+r(0,1,8,H);for(let y=2;y<8;y++)g+=r(0,y,8,S);g+=r(2,3,1,'#fff')+r(5,3,1,'#fff')}
return'<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:'+(me?'#ffc107':'#fff')+';padding:'+(me?'4px':'5px')+';box-sizing:border-box"><svg viewBox="0 0 8 8" width="100%" height="100%" shape-rendering="crispEdges" style="display:block">'+g+'</svg>'+(v?window.vbT(VBM,me?(window.AFX&&AFX.AFS?AFX.AFS.me:''):(window.mfIdByName?mfIdByName(n):'')):'')+'</div>'}
function mfRowsData(){const M=window.MST||{k:0,d:0,dd:0},duo=!!DUOM,me=((typeof PERFIL!=='undefined'&&PERFIL.nome)||'JOGADOR').toUpperCase(),L=[{n:me,k:M.k||0,d:M.dd||0,dm:M.d||0,me:1}];
if(duo)L.push({n:String(ALN||'BOT').toUpperCase(),k:ST.al.k,d:ST.al.d,dm:ST.al.dm});if(SQM)for(let j=0;j<2;j++)L.push({n:String(ALXN[j]||'BOT').toUpperCase(),k:ST.ax[j].k,d:ST.ax[j].d,dm:ST.ax[j].dm});
const R=ENN.slice(0,SQM?4:duo?2:1).map((n,i)=>({n:String(n).toUpperCase(),k:ST.en[i].k,d:ST.en[i].d,dm:ST.en[i].dm}));
const N=window.NETLAST;if(N){
if(N.mode==='solo'&&N.ropp&&N.ropp.mk!=null&&R[0]){R[0].k=N.ropp.mk;R[0].d=N.ropp.mdd||0;R[0].dm=N.ropp.md||0}
if(N.mode==='duo'){if(duo&&L[1]&&N.rally&&N.rally.mk!=null){L[1].k=N.rally.mk;L[1].d=N.rally.mdd||0;L[1].dm=N.rally.md||0}
if(!N.lead)R.forEach((r,i)=>{const b=N.rbot&&N.rbot[i];if(b&&b.sk!=null){r.k=b.sk;r.d=b.sd||0;r.dm=b.sm||0}})}
if(N.mode==='quad'){const inf=sl=>{const r=N.roster[sl];if(r&&r.id){const x=N.rh[r.id];return x&&x.mk!=null?{k:x.mk,d:x.mdd||0,dm:x.md||0}:null}
if(N.hosted.indexOf(sl)>=0)return null;const b=N.rbot[sl];return b&&b.sk!=null?{k:b.sk,d:b.sd||0,dm:b.sm||0}:null};
if(duo&&L[1]){const a=inf(N.allySlot);if(a){L[1].k=a.k;L[1].d=a.d;L[1].dm=a.dm}}
R.forEach((r,i)=>{const a=inf(N.enemySlots[i]);if(a){r.k=a.k;r.d=a.d;r.dm=a.dm}})}}
return[L,R]}
function mfBoard(kind){window.NLRES=null;const live=kind==='live',[L,R]=mfRowsData(),w=mfLast.w,e=mfLast.e;
const side=(x,W,rows,right)=>{let h=`<div class="a" style="left:${x}px;top:418px;width:${W}px;height:55px;background:rgba(10,10,18,.8)"></div><div class="a tx" style="left:${x+115}px;top:432px;font-size:27px;color:#b4b3c0">APELIDO</div><div class="a tx" style="left:${x+430}px;top:432px;font-size:27px;color:#b4b3c0">K / D / A</div><div class="a tx" style="left:${x+650}px;top:432px;font-size:27px;color:#b4b3c0">DMG</div>`;
for(let i=0;i<4;i++){const r=rows[i],y=478+i*90;
h+=`<div class="a" style="left:${x}px;top:${y}px;width:${W}px;height:86px;background:${r?(r.me?'rgba(30,144,255,.8)':'rgba(10,10,18,.78)'):'rgba(10,10,18,.5)'};border-bottom:3px solid rgba(60,59,74,.9)"></div>`;
if(r){h+=`<div class="a" style="left:${x+80}px;top:${y}px;width:86px;height:86px">${mfAv(r.n,r.me?window.afMeVer:(window.afVer&&afVer(window.mfIdByName&&mfIdByName(r.n))),r.me)}</div><div class="a tx" style="left:${x+190}px;top:${y+28}px;width:290px;overflow:hidden;font-size:32px">${MQ(r.n)}</div><div class="a tx" style="left:${x+430}px;top:${y+30}px;font-size:30px">${r.k} / ${r.d} / 0</div><div class="a tx" style="left:${x+650}px;top:${y+30}px;font-size:30px">${r.dm}</div>`;
if(!live&&!r.me){const st=window.afState?afState(r.n):'none',ok=st!=='none';h+=`<button data-a="mfa:${encodeURIComponent(r.n)}" class="a" style="left:${x+W-90}px;top:${y+10}px;width:66px;height:66px;display:flex;align-items:center;justify-content:center;background:${ok?'#ececec':'#3a3a46'};border-bottom:6px solid ${ok?'#aaa':'#22222c'}">${ok?ICO_OK:ICO_ADD}</button>`;{const pid=String(window.mfIdByName&&mfIdByName(r.n)||'');if(/^\d{6,10}$/.test(pid)){const lk=window.__lkGet?window.__lkGet(pid):{me:false};h+=`<button data-a="mfk:${pid}" data-n="${encodeURIComponent(r.n)}" class="a" style="left:${x+8}px;top:${y+10}px;width:66px;height:66px;display:flex;align-items:center;justify-content:center;background:${lk.me?'#ffc107':'#3a3a46'};border-bottom:6px solid ${lk.me?'#b8901a':'#22222c'}">${lk.me?ICO_LK_ON:ICO_LK}</button>`}}}}}
return h};
const T=e?'EMPATE':w?'VITÓRIA!':'DERROTA...',col=e?'#ffc107':w?'#ffb800':'#fff',sub=e?'':w?'BOOYAH! VOCÊ VENCEU':'POR POUCO, QUASE CONSEGUIU!';
mfN=document.getElementById('nl');if(!live&&mfN)mfN.style.visibility='hidden';
mfBy.innerHTML='';mfEl.dataset.live=live?'1':'';mfEl.style.transition='none';mfEl.style.background=live?'rgba(0,0,0,.55)':'rgba(0,0,0,.35)';mfEl.style.opacity=1;mfEl.style.display='block';
mfSt(`<div class="a tx" style="left:260px;top:22px;font-size:44px">${window.NLMAP==='ref'?'CS RANQUEADO':'GLADIADORES'}</div><div class="a tx" style="left:260px;top:72px;font-size:24px;color:#b4b3c0">${window.NLMAP==='ref'?'PORTO':'GALPÃO'}</div>
<button data-a="mfx" style="position:absolute;right:60px;top:18px;width:80px;height:64px;display:flex;align-items:center;justify-content:center;background:none"><svg viewBox="0 0 70 64" width="70" height="64" stroke="#fff" stroke-width="6" fill="none"><path d="M6 4L64 60M64 4L6 60"/></svg></button>
${live?'':`<div class="a tx" style="left:0;width:2340px;top:110px;text-align:center;font-size:96px;color:${col}">${T}</div><div class="a tx" style="left:0;width:2340px;top:240px;text-align:center;font-size:42px">${sub}</div>`}
<div class="a" style="left:258px;top:325px;width:862px;height:80px;background:linear-gradient(90deg,#0b4a8a,#1e90ff)"></div><div class="a tx" style="left:258px;width:862px;top:348px;text-align:center;font-size:34px">SEU TIME</div><div class="a tx" style="left:1020px;top:342px;font-size:46px">${SC[0]}</div>
<div class="a" style="left:1215px;top:325px;width:885px;height:80px;background:linear-gradient(90deg,#ff7a1a,#a8430a)"></div><div class="a tx" style="left:1215px;width:885px;top:348px;text-align:center;font-size:34px">INIMIGOS</div><div class="a tx" style="left:1275px;top:342px;font-size:46px">${SC[1]}</div>
<div class="a tx" style="left:1120px;top:327px;width:95px;text-align:center;font-size:72px">VS</div>
${side(258,894,L)}${side(1187,893,R)}
${live?'<div class="a tx" style="left:0;width:2340px;top:900px;text-align:center;font-size:40px;color:#b4b3c0">TOQUE PARA FECHAR</div>':`<button data-a="mfr" class="a tx" style="left:1447px;top:969px;width:304px;height:72px;background:#3a3a46;border-bottom:8px solid #22222c;font-size:30px">PEDIR REVANCHE</button><button data-a="mfx" class="a" style="left:1777px;top:969px;width:303px;height:72px;background:#ececec;border-bottom:8px solid #aaa;color:#16121f;font-size:40px;font-weight:700">LOBBY</button>`}`)}
rdBox.style.pointerEvents='auto';rdBox.style.cursor='pointer';
['pointerdown','pointerup','touchstart'].forEach(n=>rdBox.addEventListener(n,e=>e.stopPropagation()));
rdBox.addEventListener('click',()=>{if(AR.on&&mfEl.style.display!=='block')mfBoard('live')});
const SV=(d,x)=>'<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" stroke="'+(x||'#fff')+'" stroke-width="5" stroke-linecap="square" style="display:block">'+d+'</svg>';
const ICO_EYE='<svg viewBox="0 0 64 40" width="100%" height="100%" fill="none" stroke="#fff" stroke-width="5"><path d="M3 20C14 4 50 4 61 20 50 36 14 36 3 20z"/><circle cx="32" cy="20" r="8" fill="#fff"/></svg>',
ICO_UP=SV('<path d="M8 28h12v26H8zM20 30l12-22c6 0 8 4 6 12l-2 8h18c4 0 6 3 5 7l-5 20c-1 3-3 5-7 5H20"/>'),
ICO_EM=SV('<circle cx="32" cy="32" r="25"/><path d="M22 24v4M42 24v4M20 38c6 9 18 9 24 0"/>'),
ICO_RP=SV('<path d="M32 8L58 54H6z"/><path d="M32 24v14M32 44v2"/>','#ff3b30'),
ICO_SK='<svg viewBox="0 0 64 64" width="26" height="26" fill="#fff"><path d="M32 6C18 6 10 16 10 28c0 8 4 12 8 14v10h8v-5h4v5h8V42c4-2 8-6 8-14C54 16 46 6 32 6zM22 26h8v8h-8zM34 26h8v8h-8z"/></svg>';
const sk="font-family:MFPix,Silkscreen,'Arial Black',sans-serif;text-transform:uppercase;color:#fff;line-height:1;text-shadow:calc(var(--k)*3) calc(var(--k)*3) 0 #000;font-synthesis:none;-webkit-font-smoothing:none;",
bt="border:0;border-radius:0;margin:0;display:flex;align-items:center;justify-content:center;pointer-events:auto;-webkit-tap-highlight-color:transparent;box-sizing:border-box;",
sq="width:calc(var(--k)*76);height:calc(var(--k)*76);padding:calc(var(--k)*14);",dk="background:rgba(10,10,18,.82);border-bottom:calc(var(--k)*6) solid rgba(92,90,106,.95);",
pos=(x,y,w,h)=>"position:absolute;right:calc(var(--k)*"+x+");top:calc(var(--k)*"+y+");width:calc(var(--k)*"+w+");"+(h?"height:calc(var(--k)*"+h+");":"");
const specB=mkDom("display:none;position:fixed;inset:0;z-index:4;pointer-events:none;--k:1px",
`<style>#spKA svg[viewBox="0 0 100 100"]{width:calc(var(--k)*24)!important;height:calc(var(--k)*24)!important;top:calc(var(--k)*-8)!important;right:calc(var(--k)*-8)!important}body.spc #joy,body.spc #run,body.spc #fire2,body.spc #fire,body.spc #jump,body.spc #wp,body.spc #scope,body.spc #gloo,body.spc #med,body.spc #scopeov{display:none!important}</style>
<div style="position:absolute;left:calc(var(--k)*660);top:calc(var(--k)*14);height:calc(var(--k)*32);padding:0 calc(var(--k)*12);display:flex;align-items:center;gap:calc(var(--k)*8);background:rgba(10,10,18,.82);${sk}font-size:calc(var(--k)*22)"><span style="display:block;width:calc(var(--k)*24);height:calc(var(--k)*15)">${ICO_EYE}</span>1</div>
<div style="${pos(108,706,492)}display:flex;justify-content:flex-end">
<button id="spL" data-s="like" style="${bt}${sq}margin-right:calc(var(--k)*12)"></button><button id="spA" data-s="add" style="${bt}${sq}"></button></div>
<div style="${pos(108,804,492,44)}background:linear-gradient(90deg,rgba(60,50,10,.9),#b8901a);display:flex;align-items:center;justify-content:center;${sk}font-size:calc(var(--k)*30);color:#ffe27a">ASSISTINDO</div>
<div style="${pos(108,852,492,86)}display:flex;${dk}">
<button data-s="prev" style="${bt}width:calc(var(--k)*60);background:rgba(40,40,52,.9);color:#fff;font-size:calc(var(--k)*44)">‹</button>
<div id="spN" style="flex:1;display:flex;align-items:center;padding:0 calc(var(--k)*20);overflow:hidden;white-space:nowrap;${sk}font-size:calc(var(--k)*32)"></div>
<button data-s="next" style="${bt}width:calc(var(--k)*60);background:rgba(40,40,52,.9);color:#fff;font-size:calc(var(--k)*44)">›</button></div>
<div id="spID" style="position:absolute;left:calc(var(--k)*75);top:calc(var(--k)*842);width:calc(var(--k)*545);height:calc(var(--k)*56);display:flex;align-items:stretch;background:rgba(10,10,18,.85);${sk}font-size:calc(var(--k)*26)"><div style="flex:1;display:flex;align-items:center;padding:0 calc(var(--k)*16);overflow:hidden;white-space:nowrap">ID DO KILLER<span id="spIDv" style="color:#ffc107;margin-left:calc(var(--k)*14);-webkit-user-select:text;user-select:text"></span></div></div>
<div style="position:absolute;left:calc(var(--k)*75);top:calc(var(--k)*906);width:calc(var(--k)*545);height:calc(var(--k)*52);background:rgba(150,20,20,.88);border-left:calc(var(--k)*6) solid #ff3b30;display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--k)*24);box-sizing:border-box;${sk}font-size:calc(var(--k)*28)"><span id="spK1" style="max-width:35%;overflow:hidden"></span><span style="display:flex;align-items:center;gap:calc(var(--k)*14)">${ICO_SK}VOCÊ</span><span id="spK2" style="color:#ff6a6a"></span></div>
<div style="position:absolute;left:calc(var(--k)*75);top:calc(var(--k)*964);width:calc(var(--k)*545);height:calc(var(--k)*92);background:rgba(10,10,18,.85);display:flex;align-items:center">
<div id="spKA" style="position:relative;width:calc(var(--k)*80);height:calc(var(--k)*80);margin-left:calc(var(--k)*6);flex:none"></div>
<div style="flex:1;padding:0 calc(var(--k)*16);${sk}font-size:calc(var(--k)*30);line-height:1.2;overflow:hidden">ELIMINADO POR<br><span id="spK3"></span></div>
</div>`);
['pointerdown','pointerup','pointermove','touchstart'].forEach(n=>specB.addEventListener(n,e=>e.stopPropagation()));
const killerId=()=>{try{const k=String(killer||(EN[0]&&EN[0].nm)||'');const i=window.mfIdByName?mfIdByName(k):'';return/^\d{6,10}$/.test(i)?i:''}catch(e){return''}};
function specList(){const a=[AL,...ALX,...EN].filter(Boolean),l=a.filter(f=>!f.dead);return l.length?l:a}
function specCur(){if(!window.__WATCH&&performance.now()<(window.__kcU||0)){const k=[AL,...ALX,...EN].find(f=>f&&!f.dead&&String(f.nm)===String(killer));if(k)return k}const pn=window.__watchPin;if(window.__WATCH&&pn&&!pn.dead&&EN.indexOf(pn)>=0)return pn;const l=specList();return l.length?l[((specI%l.length)+l.length)%l.length]:null}
window.__specT=function(){if(!AR.on||PHP>0)return null;const f=specCur();return f?{x:f.g.position.x,y:f.g.position.y,z:f.g.position.z}:null};
let spKey='';window.__lkRepaint=function(){spKey='';try{mfEl.querySelectorAll('[data-a^="mfk:"]').forEach(function(b){var c=window.__lkGet(b.dataset.a.slice(4));b.style.background=c.me?'#ffc107':'#3a3a46';b.style.borderBottomColor=c.me?'#b8901a':'#22222c';b.innerHTML=c.me?ICO_LK_ON:ICO_LK})}catch(e){}};const spK=()=>specB.style.setProperty('--k',Math.min(innerHeight/1080,innerWidth/2340)+'px');addEventListener('resize',spK);spK();
function labUpd(){const sp=AR.on&&PHP<=0,cur=sp?specCur():null;[AL,...ALX,...EN].forEach(F=>{if(!F||!F.lab)return;F.lab.visible=!window.__photo&&!F.dead&&(F===AL||ALX.indexOf(F)>=0||F===cur||!!(window.NLROOM&&window.__WATCH))})}
function specUpd(){try{labUpd()}catch(e){}const on=AR.on&&PHP<=0&&mfEl.style.display!=='block'&&!window.__photo&&!window.__drone;
if(on)spK();specB.style.display=on?'block':'none';document.body.classList.toggle('spc',on);if(!on){spKey='';return}
try{const ib=specB.querySelector('#spID'),iv=specB.querySelector('#spIDv'),me=killerId()||'—';if(ib)ib.style.display=window.__WATCH?'none':'flex';if(iv&&iv.textContent!==me)iv.textContent=me}catch(e){}
const f=specCur();if(!f)return;
const st=window.afState?afState(f.nm):'none',ok=st!=='none',a=specB.querySelector('#spA'),nm=String(f.nm).toUpperCase(),kn=String(killer||(EN[0]&&EN[0].nm)||'').toUpperCase();
try{hpF.style.width=Math.max(0,f.hp/f.max*100)+'%';hpT.textContent='HP '+Math.ceil(f.hp)+'/'+f.max}catch(e){}
try{const w=!!window.__WATCH;[['#spK1',1],['#spK3',2]].forEach(q=>{const e=specB.querySelector(q[0]);if(e){const b=q[1]===1?e.parentNode:e.parentNode.parentNode;b.style.visibility=w?'hidden':'visible'}})}catch(e){}
const pid0=String(f.pid||(window.mfIdByName&&mfIdByName(f.nm))||''),pidOK=/^\d{6,10}$/.test(pid0),lk0=(pidOK&&window.__lkGet)?window.__lkGet(pid0):{n:0,me:false};
const key=(ok?1:0)+nm+kn+(pidOK?(lk0.me?'L':'l'):'x');if(key===spKey)return;spKey=key;
specB.querySelector('#spN').textContent=nm;
a.innerHTML=ok?SV('<path d="M10 34l16 16 28-34"/>','#16121f'):SV('<circle cx="24" cy="20" r="11"/><path d="M4 56v-4c0-9 8-15 20-15s20 6 20 15v4"/><path d="M50 10v18M41 19h18"/>');
a.style.background=ok?'#ececec':'rgba(10,10,18,.82)';a.style.borderBottom=ok?'6px solid #aaa':'6px solid rgba(92,90,106,.95)';
{const Lb=specB.querySelector('#spL');if(Lb){Lb.innerHTML=lk0.me?LKS('#16121f','100%'):LKS('#fff','100%');Lb.style.background=lk0.me?'#ffc107':'rgba(10,10,18,.82)';Lb.style.borderBottom=lk0.me?'6px solid #b8901a':'6px solid rgba(92,90,106,.95)';Lb.style.opacity=pidOK?'1':'.45'}}
const ki=ENN.findIndex(x=>String(x).toUpperCase()===kn);
specB.querySelector('#spK1').textContent=kn;specB.querySelector('#spK3').textContent=kn;specB.querySelector('#spK2').textContent=ki>=0?ST.en[ki].dm:'';
specB.querySelector('#spKA').innerHTML=mfAv(kn,window.afVer&&afVer(window.mfIdByName&&mfIdByName(kn)),false)}
specB.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;
if(k==='prev'){specI--;window.__watchPin=null}else if(k==='next'){specI++;window.__watchPin=null}
else if(k==='add'){const f=specCur();if(f&&window.afReq)say(afReq(f.nm))}
else if(k==='like'){const f=specCur();if(f)likeDo(String(f.pid||(window.mfIdByName&&mfIdByName(f.nm))||''),f.nm)}
else say('EM BREVE');spKey='';specUpd()});
setInterval(specUpd,120);
function endMatch(win){if(AR.end)return;AR.end=true;try{window.WeaponShopUI.endRound(win,PHP<=0,RD)}catch(e){}window.GA&&GA.ev('round',win,PHP<=0);AR.lose=!win;if(!win||PHP<=0)window.__spec=true;window.__rdEnd=!!win&&PHP>0;SC[win?0:1]++;paintRd();
const last=SC[0]>=ROUNDS||SC[1]>=ROUNDS,wm=last&&SC[0]>SC[1];
if(wm)mfBooyah();else banner(win?'w':'l');
later(()=>{
if(last){try{window.__tokMatch&&window.__tokMatch()}catch(_t){}const w=SC[0]>SC[1],e=SC[0]===SC[1];const rr=e?null:(!window.NLROOM&&window.nlRank&&window.nlRank(w));try{window.__MS&&__MS.match(w&&!e,(window.MST&&+window.MST.k)||0)}catch(_m){}try{window.__evMatch&&window.__evMatch(w&&!e)}catch(_v){}try{window.nlXp&&nlXp()}catch(_x){}
mOv.style.display='none';if(wm)mfBlack(()=>mfResult(w,e,rr));else mfResult(w,e,rr)}
else{RD++;beginRound(false)}},wm?2800:5000)}
const GLOO_VX={n:[20,12,8],c:0.200,d:"4PDg4ODg4ODg4GBA8PDw+Pj48PDw8HBw/Pj4+Pz8/Px8eHg4fHx8fHx8PD4+Pj4+Hj4ePh4eHh4eHh4eDx8fDw8PDw8PDw8HDw8PDw8PDw8HBwcDBwcPBwcHBwcHBwMDBwcHBwcHBwcHBwMDBwcHBwcHBwcHAwMDBwcHBwcHBwcHAwMDBwcHBwcHBwcHBwMDDwcHBwcHBwcHBwcHDw8PDw8PDw8PDw8HHx8fHx8eHh4eDg4OPj4+Pj4+Pj4+Hh4cPHx8fHx8PHw8PDw8ePj4+Hh4eHh4eHh48Pjw8PDw8PD4eHAw4PDw8PBg4ODgYGAA"};
const GLOO={hp:450,life:15,cd:4,max:3,scale:1.0,cols:20};   /* cd = tempo mínimo (s) entre um gelo e outro · max = gelos seus ao mesmo tempo no mapa (modos com gelo liberado) · igual ao Ruby Fire */
const WALLDMG={...Object.fromEntries(Object.entries(TZ_GUNS).map(([k,g])=>[k,Math.round(g.body*.7)])),ump:22,deagle:45,xm8:26,m1014:60,fist:8};
let COLV=0,glooGeo=null,glooCd=0,glooN=0,glooPv=null;const WALLS=[],SHARDS=[];
const GLOO_TEX_URL="data:image/webp;base64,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";
const GLOO_CUBES=[[-26,1,-1,4,32,5,0,0,0],[22,1,-1,4,32,5,0,0,1],[-29,1,-3,4,32,4,0,0,0],[25,1,-3,4,32,4,0,0,1],[-32,1,-6,4,32,4,0,0,0],[28,1,-6,4,32,4,0,0,1],[-22,1,1,44,32,6,28,0,0]];
function glooTex(){const img=new Image(),t=new THREE.Texture(img);img.onload=()=>{t.needsUpdate=true};img.src=GLOO_TEX_URL;
t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return t}
function glooGeoGet(){if(glooGeo)return glooGeo;
const SX=.0656,SY=.075,ZC=.5,TW=128,TH=40,P=[],N=[],U=[],cols=[];
for(const[ox,oy,oz,w,h,d,u0,v0,mir]of GLOO_CUBES){
const g=new THREE.BoxGeometry(w*SX,h*SY,d*SX).toNonIndexed(),uv=g.attributes.uv.array;
const R=[[u0+d+w,v0+d,d,h],[u0,v0+d,d,h],[u0+d,v0,w,d],[u0+d+w,v0,w,d],[u0+2*d+w,v0+d,w,h],[u0+d,v0+d,w,h]];
for(let f=0;f<6;f++){const[ru,rv,rw,rh]=R[f];for(let k=0;k<6;k++){const i=(f*6+k)*2;let uu=uv[i],vv=uv[i+1];if(mir)uu=1-uu;uv[i]=(ru+uu*rw)/TW;uv[i+1]=1-(rv+(1-vv)*rh)/TH}}
const xa=ox*SX,xb=(ox+w)*SX,za=(oz-ZC)*SX,zb=(oz+d-ZC)*SX,y0=0,y1=h*SY;
g.translate((xa+xb)/2,(y0+y1)/2,(za+zb)/2);
P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);U.push(...uv);cols.push({xa,xb,za,zb,h:y1})}
const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
glooGeo={geo:G,hw:32*SX,hd:6.5*SX,h:32*SY,cols,tex:glooTex()};
return glooGeo}
let glooGeoS=null;
/* skin de gelo: a arte (frente/trás do atlas 128x40) é esticada por TODA a parede, não só no bloco do meio */
function glooGeoSkin(){if(glooGeoS)return glooGeoS;const g=glooGeoGet().geo.clone(),p=g.attributes.position.array,n=g.attributes.normal.array,uv=new Float32Array(p.length/3*2);
let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<p.length;i+=3){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1]);z0=Math.min(z0,p[i+2]);z1=Math.max(z1,p[i+2])}
const W=(x1-x0)||1,Hh=(y1-y0)||1,D=(z1-z0)||1;
for(let i=0,j=0;i<p.length;i+=3,j+=2){let u=(p[i]-x0)/W,v=(p[i+1]-y0)/Hh;const z=(p[i+2]-z0)/D;
if(n[i+2]<-.5)u=1-u;
else if(Math.abs(n[i])>.5)u=p[i]<(x0+x1)/2?.01+z*.12:.99-z*.12;
else if(Math.abs(n[i+1])>.5)v=Math.max(0,Math.min(1,v-.1+z*.1));
uv[j]=u;uv[j+1]=v}
g.setAttribute('uv',new THREE.BufferAttribute(uv,2));glooGeoS=g;return g}
/* recorte de cada arte dentro do atlas ampliado 8x (1024x320), sem a borda escura e o chão */
const GLOO_CROP={iceasas:[276,62,344,228],icepalhaco:[272,60,352,218],icecuringa:[290,60,320,228]},GLOO_SKC={};
function glooSkinTex(sk){const src=window.__iceTex&&window.__iceTex(sk,THREE);if(!src||!src.image)return null;if(GLOO_SKC[sk])return GLOO_SKC[sk];
const img=src.image,c=document.createElement('canvas');c.width=560;c.height=320;const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;
const draw=()=>{const R=GLOO_CROP[sk]||GLOO_CROP.iceasas,kx=img.naturalWidth/1024,ky=img.naturalHeight/320,cx=R[0]*kx,cy=R[1]*ky,cw=R[2]*kx,ch=R[3]*ky,g=c.getContext('2d');
const dw=Math.min(560,Math.round(320*R[2]/R[3])),pad=Math.ceil((560-dw)/2),sw=pad*cw/dw;g.imageSmoothingEnabled=false;
if(pad>0){g.save();g.translate(pad,0);g.scale(-1,1);g.drawImage(img,cx,cy,sw,ch,0,0,pad,320);g.restore();g.save();g.translate(560-pad,0);g.scale(-1,1);g.drawImage(img,cx+cw-sw,cy,sw,ch,-pad,0,pad,320);g.restore()}
g.drawImage(img,cx,cy,cw,ch,pad,0,dw,320);t.needsUpdate=true};
if(img.complete&&img.naturalWidth)draw();else img.addEventListener('load',draw);
return GLOO_SKC[sk]=t}
const glooMatV=(sk)=>new THREE.MeshPhongMaterial({color:0xffffff,map:(sk&&glooSkinTex(sk))||glooGeoGet().tex,specular:0x222222,shininess:25,transparent:true,opacity:1,side:THREE.DoubleSide,emissive:0x2a2a2a});
const glooMat=()=>new THREE.MeshPhongMaterial({color:0xffffff,specular:0x222222,shininess:25,transparent:true,opacity:.85,side:THREE.DoubleSide,emissive:0x2a2a2a});
let glooSh=null;
function glooShadowMat(){if(glooSh)return glooSh;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,10,64,64,64);
r.addColorStop(0,'rgba(0,0,0,.6)');r.addColorStop(.55,'rgba(0,0,0,.4)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
glooSh=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});return glooSh}
function glooBarTex(w){const c=document.createElement('canvas');c.width=128;c.height=24;const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;w.bc=c;w.bt=t;return t}
function glooBarPaint(w){if(!w.bc)return;const c=w.bc,g=c.getContext('2d'),k=Math.max(0,w.hp/w.max);g.clearRect(0,0,128,24);
g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,0,128,24);g.fillStyle=k>.5?'#7fe9ff':k>.25?'#ffd23a':'#ff4a3a';g.fillRect(3,3,122*k,10);
g.fillStyle='#fff';g.font='bold 11px system-ui,sans-serif';g.textAlign='center';g.fillText(Math.ceil(Math.max(0,w.life))+'s',64,22);w.bt.needsUpdate=true}
function paintGloo(){const b=document.getElementById('gloo');if(!b)return;b.querySelector('b').textContent=GINF()?Math.max(0,GLOO.max-glooLive()):glooN;
b.querySelector('i').textContent=glooCd>0?Math.ceil(glooCd):'';const no=GINF()?glooFull():glooN<=0;b.classList.toggle('cd',glooCd>0||no);b.classList.toggle('noice',no)}
function glooLive(){let n=0;for(const w of WALLS)if(w.own&&w.hp>0&&w.life>0)n++;return n}
function glooFull(){return GINF()&&glooLive()>=GLOO.max}
const GINF=()=>TR.on||!!(window.NLROOM&&NLROOM.gloo);
function glooReset(){glooClearFx();glooCancel();glooCd=0;paintGloo()}
window.__ice={set:n=>{glooN=Math.max(0,n|0);paintGloo()}};
function clearWalls(){glooClearFx();glooCancel();for(const w of WALLS.splice(0)){for(const q of w.boxes){const i=COL.indexOf(q);if(i>=0)COL.splice(i,1)}scene.remove(w.m);if(w.sp)scene.remove(w.sp)}
for(const q of SHARDS.splice(0))scene.remove(q.m);COLV++}
function myNid(){return Math.random().toString(36).slice(2,9)}
function mkGlooWall(cx,cz,th,hx,hz,nid,send,cy,sk){cy=+cy||0;if(send&&!sk){try{sk=(window.__iceEq&&window.__iceEq())||null}catch(e){sk=null}}const G=glooGeoGet(),co=Math.round(Math.cos(th)),si=Math.round(Math.sin(th));
const skT=sk&&window.__iceTex?window.__iceTex(sk,THREE):null;const m=new THREE.Mesh(skT?glooGeoSkin():G.geo,glooMatV(sk));m.position.set(cx,cy-.1,cz);m.rotation.y=th;m.castShadow=true;scene.add(m);
const sh=new THREE.Mesh(new THREE.PlaneGeometry(G.hw*2+1,G.hd*2+1),glooShadowMat());sh.rotation.x=-Math.PI/2;sh.position.y=.15;sh.renderOrder=1;m.add(sh);
const w={m,hp:GLOO.hp,max:GLOO.hp,life:GLOO.life,h:G.h,y0:cy,fl:0,bp:0,bd:1,box:null,sp:null};if(cy>.3)sh.visible=false;
w.box={x0:cx-hx,x1:cx+hx,z0:cz-hz,z1:cz+hz};
w.boxes=G.cols.map(c=>{const h=c.h,X=[],Z=[];for(const q of[[c.xa,c.za],[c.xa,c.zb],[c.xb,c.za],[c.xb,c.zb]]){X.push(cx+q[0]*co+q[1]*si);Z.push(cz-q[0]*si+q[1]*co)}
return{x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z),t:()=>cy+h,h:cy+h,y0:cy}});
w.own=!!send;w.sp=null;
for(const q of w.boxes)COL.push(q);WALLS.push(w);COLV++;
w.nid=nid;if(send&&window.NETX&&window.__netSend)window.__netSend(Object.assign({k:'w',x:Math.round(cx*100)/100,y:Math.round(cy*100)/100,z:Math.round(cz*100)/100,t:th,id:nid},sk?{s:sk}:{}));return w}
let glooTh=null,glooHM=null;const glooFly=[];
let NG=null;
function glooNadeParts(){if(NG)return NG;const M=(c,e,sh)=>new THREE.MeshPhongMaterial({color:c,emissive:e,specular:0xffffff,shininess:sh});
NG={gB:new THREE.SphereGeometry(.5,16,12),gBub:new THREE.SphereGeometry(.17,8,6),gBand:new THREE.TorusGeometry(.5,.035,5,20),gNeck:new THREE.CylinderGeometry(.19,.25,.22,10),
gCap:new THREE.BoxGeometry(.38,.3,.32),gNoz:new THREE.BoxGeometry(.24,.13,.2),gLev:new THREE.BoxGeometry(.06,.5,.2),gPin:new THREE.TorusGeometry(.075,.018,5,10),
mI:M(0xd9ecff,0x2d5a96,90),mW:M(0xffffff,0x66758c,60),mD:M(0x2c2e36,0x050608,30),mC:M(0xaec6e8,0x1f3050,50),mL:M(0x5a514b,0x120f0e,20),mG:M(0xd9a520,0x2a1c00,40),
mBub:new THREE.MeshPhongMaterial({color:0x8fc8ff,emissive:0x1a4a88,transparent:true,opacity:.55,shininess:100})};return NG}
function glooMakeNade(sc){const N=glooNadeParts(),g=new THREE.Group(),i=new THREE.Group();i.position.y=-.2;g.add(i);
const add=(geo,mat,x,y,z,rx,ry,rz,sy)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);if(sy)m.scale.y=sy;i.add(m);return m};
add(N.gB,N.mI,0,0,0,0,0,0,1.08);
add(N.gBand,N.mW,0,.03,0,Math.PI/2);
add(N.gBub,N.mBub,-.22,-.2,.4);add(N.gBub,N.mBub,.28,-.3,.3).scale.setScalar(.8);add(N.gBub,N.mBub,-.05,-.4,.3).scale.setScalar(.65);
add(N.gNeck,N.mD,0,.56,0);
add(N.gCap,N.mC,.02,.78,0);add(N.gNoz,N.mC,-.2,.92,0);
add(N.gLev,N.mL,.32,.64,0,0,0,.43,.94);add(N.gLev,N.mL,.47,.21,0,0,0,.23,.86);add(N.gLev,N.mL,.51,-.15,0,0,0,-.07,.6);
add(N.gPin,N.mG,.2,.93,0,0,Math.PI/2,0);
g.scale.setScalar(sc);return g}
const glooYq=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),.5),_gw=new THREE.Vector3();
function glooHasStock(){return GINF()||glooN>0}
function glooGunBack(){try{gunG.visible=isGun(EQ)}catch(e){}}
function glooHoldShow(on){try{const R=P.braco_direito;if(on&&R){if(!glooHM)glooHM=glooMakeNade(.22);if(glooHM.parent!==R)R.add(glooHM)}if(glooHM)glooHM.visible=!!on}catch(e){}}
window.__glooArms=function(k,tt,wb,rk,sw){
try{if(!window.__glooHand&&!glooTh)return false;
const R=P.braco_direito,L=P.braco_esquerdo;if(!R||!L)return false;
sw=sw||0;wb=wb||0;gunG.visible=false;
const b=Math.sin(tt*1.6)*.012+wb,e=u=>u*u*(3-2*u);let rx=-.85+b+sw*.2,lx=-sw*.7+b,pop=1,vis=!!window.__glooHand;
if(glooTh){const T=glooTh.t;
if(T<.18)rx=lerp(rx,.75,e(T/.18));
else if(T<.32)rx=lerp(.75,-1.75,e((T-.18)/.14));
else rx=lerp(-1.75,-.85+b,e(Math.min(1,(T-.32)/.3)));
lx=lx*.4-(rx+.85)*.3;
vis=vis&&(T<.3||(T>=.5&&glooHasStock()));if(T>=.5)pop=Math.min(1,(T-.5)/.1)}
R.rotation.z=.12;R.rotation.x=rx;L.rotation.z=0;L.rotation.x=lx;
if(glooHM){glooHM.visible=vis;if(vis){glooHM.position.set(0,-.68,.1);glooHM.scale.setScalar(.22*pop);
const q=glooHM.quaternion;q.copy(R.quaternion);if(q.invert)q.invert();else q.inverse();q.multiply(glooYq)}}
return true}catch(er){return false}}
function glooLaunch(Q){
const m=glooMakeNade(.22);let x=player.position.x,y=1.1,z=player.position.z;
try{if(glooHM){glooHM.updateWorldMatrix(true,false);glooHM.getWorldPosition(_gw);x=_gw.x;y=_gw.y;z=_gw.z}}catch(e){}
m.position.set(x,y,z);scene.add(m);glooFly.push({m,Q,x0:x,y0:y,z0:z,t:0,d:.42})}
function glooAfterThrow(){
if(window.__glooHand){if(glooHasStock()&&glooOK())glooPvStart();else glooCancel()}else glooGunBack()}
function glooThTick(dt){try{
if(glooTh){const T=glooTh;T.t+=dt;if(!T.rel&&T.t>=.30){T.rel=true;glooLaunch(T.Q)}if(T.t>=.62){glooTh=null;glooAfterThrow()}}
if(window.__glooHand&&!glooOK())glooCancel();
for(let i=glooFly.length-1;i>=0;i--){const f=glooFly[i];f.t+=dt;const u=Math.min(1,f.t/f.d);
f.m.position.set(lerp(f.x0,f.Q.cx,u),lerp(f.y0,.14,u)+1.1*4*u*(1-u),lerp(f.z0,f.Q.cz,u));f.m.rotation.x+=9*dt;f.m.rotation.z+=5*dt;
if(u>=1){scene.remove(f.m);glooFly.splice(i,1);mkGlooWall(f.Q.cx,f.Q.cz,f.Q.th,f.Q.hx,f.Q.hz,'w'+myNid(),true);glooBuildFx(f.Q)}}
}catch(e){console.warn(e)}}
function glooClearFx(){glooTh=null;for(const f of glooFly.splice(0))scene.remove(f.m);glooGunBack()}
const _gd=new THREE.Vector3();
function glooOK(){return state==='game'&&(AR.on||TR.on&&!TR.isl)&&!(AR.on&&(BAR.on||window.__spec||AR.end))&&!(AR.on&&typeof PHP!=='undefined'&&PHP<=0)}
function glooPoseFloor(){
const d=_gd;cam.getWorldDirection(d);d.y=0;if(d.lengthSq()<1e-6)d.set(0,0,-1);d.normalize();
const G=glooGeoGet(),alongX=Math.abs(d.z)>=Math.abs(d.x),hx=alongX?G.hw:G.hd,hz=alongX?G.hd:G.hw;
const t=Math.min(6.2,(alongX?hz+2.1:hx+2.1)/Math.max(.35,alongX?Math.abs(d.z):Math.abs(d.x)));
let cx=player.position.x+d.x*t,cz=player.position.z+d.z*t;
cx=Math.max(-HX+hx+.2,Math.min(HX-hx-.2,cx));cz=Math.max(-HZ+hz+.2,Math.min(HZ-hz-.2,cz));
const th=alongX?(d.z>=0?0:Math.PI):(d.x>=0?Math.PI/2:-Math.PI/2);
return{cx,cz,cy:0,th,hx,hz}}
const _ga=new THREE.Vector3();
function glooTh_(dx,dz){const G=glooGeoGet(),alongX=Math.abs(dz)>=Math.abs(dx);return{alongX,hx:alongX?G.hw:G.hd,hz:alongX?G.hd:G.hw,th:alongX?(dz>=0?0:Math.PI):(dx>=0?Math.PI/2:-Math.PI/2)}}
function glooAim(){
const o=cam.position,d=_ga;cam.getWorldDirection(d);let best=null;
const cand=(t,nx,ny,nz,b)=>{if(t>.05&&(!best||t<best.t))best={t,nx,ny,nz,b}};
if(d.y<-1e-6)cand(-o.y/d.y,0,1,0);
if(d.y>1e-6)cand((HH-o.y)/d.y,0,-1,0);
if(d.x>1e-6)cand((HX-o.x)/d.x,-1,0,0);else if(d.x<-1e-6)cand((-HX-o.x)/d.x,1,0,0);
if(d.z>1e-6)cand((HZ-o.z)/d.z,0,0,-1);else if(d.z<-1e-6)cand((-HZ-o.z)/d.z,0,0,1);
for(const b of COL){
const top=Math.max(b.t(b.x0,b.z0),b.t(b.x1,b.z1),b.t((b.x0+b.x1)/2,(b.z0+b.z1)/2),b.t(b.x0,b.z1),b.t(b.x1,b.z0)),bot=b.y0||0;
const A=[[o.x,d.x,b.x0,b.x1],[o.y,d.y,bot,top],[o.z,d.z,b.z0,b.z1]];let t0=0,t1=1e9,ax=-1,sg=0,ok=true;
for(let i=0;i<3;i++){const oo=A[i][0],dd=A[i][1],lo=A[i][2],hi=A[i][3];
if(Math.abs(dd)<1e-9){if(oo<lo||oo>hi){ok=false;break}continue}
let a=(lo-oo)/dd,c=(hi-oo)/dd,sn=-1;if(a>c){const z=a;a=c;c=z;sn=1}
if(a>t0){t0=a;ax=i;sg=sn}if(c<t1)t1=c;if(t0>t1){ok=false;break}}
if(ok&&ax>=0)cand(t0,ax===0?sg:0,ax===1?sg:0,ax===2?sg:0,b)}
if(!best)return null;
const px=o.x+d.x*best.t,py=o.y+d.y*best.t,pz=o.z+d.z*best.t;
if(Math.hypot(px-player.position.x,pz-player.position.z)>16)return null;
const G=glooGeoGet();let cx=px,cz=pz,cy=0,dir;
if(best.ny>.5){dir=glooTh_(d.x,d.z);cy=best.b?best.b.t(px,pz):0}
else if(best.ny<-.5){dir=glooTh_(d.x,d.z);cy=HH-G.h}
else{dir=glooTh_(-best.nx,-best.nz);cx+=best.nx*(G.hd+.06);cz+=best.nz*(G.hd+.06);cy=Math.max(0,Math.min(HH-G.h,py-G.h/2))}
const hx=dir.hx,hz=dir.hz;
cx=Math.max(-HX+hx+.1,Math.min(HX-hx-.1,cx));cz=Math.max(-HZ+hz+.1,Math.min(HZ-hz-.1,cz));
return{cx,cy,cz,th:dir.th,hx,hz}}
function glooPose(){return glooPoseFloor()}
function glooPvStart(){const G=glooGeoGet(),b=document.getElementById('gloo');
const mat=new THREE.MeshBasicMaterial({color:0x3fa9ff,transparent:true,opacity:.36,depthWrite:false,side:THREE.DoubleSide});
const m=new THREE.Mesh(G.geo,mat);m.renderOrder=5;m.frustumCulled=false;
const eg=new THREE.EdgesGeometry(G.geo,40),lm=new THREE.LineBasicMaterial({color:0xb4ecff,transparent:true,opacity:.9,depthWrite:false}),ln=new THREE.LineSegments(eg,lm);ln.renderOrder=6;m.add(ln);
const pg=new THREE.PlaneGeometry(G.hw*2+1,G.hd*2+1),pm=new THREE.MeshBasicMaterial({color:0x58b8ff,transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),pl=new THREE.Mesh(pg,pm);
pl.rotation.x=-Math.PI/2;pl.position.y=.22;pl.renderOrder=4;m.add(pl);
const P=glooPose();m.position.set(P.cx,P.cy-.1,P.cz);m.rotation.y=P.th;m.scale.set(1,1,1);scene.add(m);
glooPv={m,mat,lm,ln,eg,pg,pm,t:0};if(b)b.classList.add('prv')}
function glooPvTick(dt){if(!glooPv)return;
if(!glooOK()){glooCancel();return}
const P=glooPose(),v=glooPv;v.m.position.set(P.cx,P.cy-.1,P.cz);v.m.rotation.y=P.th;
v.t+=dt;const k=.5+.5*Math.sin(v.t*6);v.mat.opacity=.3+.14*k;v.lm.opacity=.65+.35*k;v.pm.opacity=.2+.16*k;
v.m.scale.set(1,1,1)}
function glooPvHide(){if(!glooPv)return;const v=glooPv;glooPv=null;scene.remove(v.m);v.mat.dispose();v.lm.dispose();v.eg.dispose();v.pg.dispose();v.pm.dispose();
const b=document.getElementById('gloo');if(b)b.classList.remove('prv')}
function glooCancel(){const was=window.__glooHand||glooPv;glooPvHide();window.__glooHand=false;document.body.classList.remove('gloo-hand');if(glooHM)glooHM.visible=false;if(was&&!glooTh)glooGunBack()}
window.__glooCancel=glooCancel;
function glooBuildFx(P){
const mat=new THREE.MeshBasicMaterial({color:0xa8e8ff,transparent:true,opacity:.9,depthWrite:false}),geo=new THREE.BoxGeometry(.1,.1,.1),alongX=Math.abs(Math.cos(P.th))>.5,hw=alongX?P.hx:P.hz;
for(let k=0;k<26;k++){const m=new THREE.Mesh(geo,mat);m.scale.setScalar(.6+Math.random()*1.2);const u=(Math.random()*2-1)*hw,v=(Math.random()-.5)*.6;
m.position.set(P.cx+(alongX?u:v),(P.cy||0)+.08,P.cz+(alongX?v:u));scene.add(m);
SHARDS.push({m,mat,vx:(Math.random()-.5)*1.2,vy:2.5+Math.random()*3,vz:(Math.random()-.5)*1.2,t:0,rx:(Math.random()-.5)*8,rz:(Math.random()-.5)*8})}}
function glooHand(){
if(!glooOK()||glooTh||glooCd>0)return;
if(!GINF()&&glooN<=0){glooCancel();say('SEM GELO');return}
if(glooFull()){glooCancel();say('MÁXIMO DE '+GLOO.max+' GELOS NO MAPA');return}
if(!window.__glooHand){glooQuick();return}
if(window.__glooHand){if(document.body.classList.contains('pc'))glooCancel();return}
window.__glooHand=true;document.body.classList.add('gloo-hand');
try{if(typeof cancelReload==='function')cancelReload()}catch(e){}
glooHoldShow(true);glooPvStart()}
function glooBuild(){
if(!window.__glooHand||!glooPv||!glooOK()||glooCd>0)return;
if(!GINF()&&glooN<=0){glooCancel();say('SEM GELO');return}
if(glooFull()){glooCancel();say('MÁXIMO DE '+GLOO.max+' GELOS NO MAPA');return}
const Q=glooPose();window.__glooFaceUntil=performance.now()+350;
mkGlooWall(Q.cx,Q.cz,Q.th,Q.hx,Q.hz,'w'+myNid(),true,Q.cy);glooBuildFx(Q);
glooCd=GLOO.cd;if(!GINF()){glooN--;try{WeaponShopUI.iceUsed()}catch(e){}}paintGloo();
const b=document.getElementById('gloo');b.classList.add('on');setTimeout(()=>b.classList.remove('on'),160);
if(!glooHasStock()||glooFull())glooCancel()}
function placeGloo(){glooHand()}
function glooQuick(){try{
if(glooCd>0||glooFull())return;
const Q=glooPose();window.__glooFaceUntil=performance.now()+350;
mkGlooWall(Q.cx,Q.cz,Q.th,Q.hx,Q.hz,'w'+myNid(),true,Q.cy);glooBuildFx(Q);
glooCd=GLOO.cd;if(!GINF()){glooN--;try{WeaponShopUI.iceUsed()}catch(e){}}paintGloo();
const b=document.getElementById('gloo');b.classList.add('on');setTimeout(()=>b.classList.remove('on'),160)
}catch(e){console.warn('gelo rápido',e)}}
const GAUTO={on:false,cd:1.5,last:-1e9,warn:-1e9};
try{GAUTO.on=localStorage.getItem('mc_glooauto')==='1'}catch(e){}
function glooAutoPaint(){const t=document.getElementById('gauto'),c=document.getElementById('c-gauto'),on=GAUTO.on;
if(t){t.classList.toggle('on',on);t.setAttribute('aria-pressed',on)}
if(c){c.classList.toggle('y',on);c.setAttribute('aria-pressed',on);c.textContent='GELO AUTO: '+(on?'LIGADO':'DESLIGADO')}}
function glooAutoSet(v){GAUTO.on=!!v;try{localStorage.setItem('mc_glooauto',GAUTO.on?'1':'0')}catch(e){}glooAutoPaint()}
function glooAutoHit(src){try{
if(!GAUTO.on||!glooOK()||glooTh||glooCd>0||glooFull())return;
if(!glooHasStock()){if(performance.now()-GAUTO.warn>6000){GAUTO.warn=performance.now();say('GELO AUTO: SEM GELO · COMPRE NA LOJA')}return}
const now=performance.now();if(now-GAUTO.last<GAUTO.cd*1000)return;
const px=player.position.x,pz=player.position.z;let dx=0,dz=0,dist=9;
if(src&&src.g){dx=src.g.position.x-px;dz=src.g.position.z-pz;dist=Math.hypot(dx,dz)}
if(Math.hypot(dx,dz)<.01){const d=new THREE.Vector3();cam.getWorldDirection(d);dx=d.x;dz=d.z;dist=9}
const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
const q=glooTh_(dx,dz),along=Math.max(.35,Math.abs(q.alongX?dz:dx)),half=q.alongX?q.hz:q.hx;
const t=Math.min(half+1.2,Math.max(half+.7,dist*.5*along))/along;
const cx=Math.max(-HX+q.hx+.2,Math.min(HX-q.hx-.2,px+dx*t)),cz=Math.max(-HZ+q.hz+.2,Math.min(HZ-q.hz-.2,pz+dz*t));
const o={x:px,y:1.2,z:pz},v={x:dx,y:0,z:dz};
if(WALLS.some(w=>{const h=rayWall(o,v,w);return h>=0&&h<Math.min(dist,5)}))return;
GAUTO.last=now;
mkGlooWall(cx,cz,q.th,q.hx,q.hz,'w'+myNid(),true,0);glooBuildFx({cx,cz,cy:0,th:q.th,hx:q.hx,hz:q.hz});
glooCd=GLOO.cd;if(!GINF()){glooN--;try{WeaponShopUI.iceUsed()}catch(e){}}paintGloo();
if(window.__glooHand&&!glooHasStock())glooCancel()
}catch(e){console.warn('gelo automático',e)}}
(function(){const st=document.createElement('style');
st.textContent="#gauto{position:absolute;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);padding:5px 8px;border-radius:5px;background:rgba(20,22,24,.75);box-shadow:inset 0 0 0 2px rgba(255,255,255,.55);color:#fff;font:800 11px/1 system-ui,sans-serif;white-space:nowrap;cursor:pointer}"
+"#gauto.on{background:#ffc107;color:#101819;box-shadow:0 0 10px rgba(255,193,7,.8)}"
+"body.hedit #gauto,#mock #gauto,body.pc #gauto{display:none}";
document.head.appendChild(st);
const flip=e=>{e.preventDefault();e.stopPropagation();glooAutoSet(!GAUTO.on);try{say(!GAUTO.on?'GELO AUTOMÁTICO DESLIGADO':(typeof state!=='undefined'&&state==='game'&&!glooHasStock())?'GELO AUTO LIGADO · COMPRE GELO NA LOJA':'GELO AUTOMÁTICO LIGADO')}catch(er){}};
const b=document.getElementById('gloo');
if(b){const t=document.createElement('span');t.id='gauto';t.setAttribute('role','button');t.setAttribute('aria-label','Gelo automático');t.textContent='AUTO';t.addEventListener('pointerdown',flip);b.appendChild(t)}
const stg=document.querySelector('#cfg .stage');
if(stg){const c=document.createElement('button');c.id='c-gauto';c.type='button';c.className='cb s';
c.style.cssText='left:calc(var(--k)*38);top:calc(var(--k)*756);width:calc(var(--k)*398);height:calc(var(--k)*62);font-size:calc(var(--k)*24)';
c.onclick=()=>glooAutoSet(!GAUTO.on);stg.insertBefore(c,document.getElementById('rc-wrap'))}
addEventListener('keydown',e=>{if(e.code==='KeyT'&&!e.repeat&&!(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))&&typeof state!=='undefined'&&state==='game')flip(e)});
glooAutoPaint()})();
window.__glooBuild=glooBuild;
function rayBox(o,d,b){let t0=0,t1=1e9,inside=true;
for(const q of[[o.x,d.x,b.x0,b.x1],[o.y,d.y,b.y0||0,b.h],[o.z,d.z,b.z0,b.z1]]){const oo=q[0],dd=q[1],lo=q[2],hi=q[3];
if(oo<lo||oo>hi)inside=false;
if(Math.abs(dd)<1e-9){if(oo<lo||oo>hi)return-1}
else{let a=(lo-oo)/dd,c=(hi-oo)/dd;if(a>c){const z=a;a=c;c=z}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)return-1}}
return inside?-2:t0}
function rayWall(o,d,w){let best=-1;for(const b of w.boxes){const t=rayBox(o,d,b);if(t===-2)return-1;if(t>=0&&(best<0||t<best))best=t}return best}
function damageWall(w,dmg,pt,fromNet){if(w.hp<=0)return;if(!fromNet&&w.nid&&window.__netSend)window.__netSend({k:'wd',id:w.nid,d:dmg});w.hp-=dmg;w.fl=.14;glooBarPaint(w);if(w.hp<=0)breakWall(w)}
function breakWall(w){const i=WALLS.indexOf(w);if(i<0)return;WALLS.splice(i,1);for(const q of w.boxes){const j=COL.indexOf(q);if(j>=0)COL.splice(j,1)}COLV++;
const cx=(w.box.x0+w.box.x1)/2,cz=(w.box.z0+w.box.z1)/2,hw=Math.max(w.box.x1-w.box.x0,w.box.z1-w.box.z0)/2;
scene.remove(w.m);
const mat=glooMat(),geo=new THREE.BoxGeometry(.28,.28,.28);
for(let k=0;k<30;k++){const m=new THREE.Mesh(geo,mat);m.scale.setScalar(.5+Math.random()*1.1);
const px=cx+(w.box.x1-w.box.x0>w.box.z1-w.box.z0?(Math.random()*2-1)*hw:(Math.random()-.5)*.8),pz=cz+(w.box.x1-w.box.x0>w.box.z1-w.box.z0?(Math.random()-.5)*.8:(Math.random()*2-1)*hw);
m.position.set(px,(w.y0||0)+.2+Math.random()*w.h,pz);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);scene.add(m);
SHARDS.push({m,mat,vx:(Math.random()-.5)*4,vy:1.5+Math.random()*3.5,vz:(Math.random()-.5)*4,t:0,rx:(Math.random()-.5)*8,rz:(Math.random()-.5)*8})}}
function wallTick(dt){
if(glooCd>0){glooCd=Math.max(0,glooCd-dt);paintGloo()}
glooPvTick(dt);glooThTick(dt);
for(let i=WALLS.length-1;i>=0;i--){const w=WALLS[i];
if(!(AR.on&&BAR.on&&!window.__WATCH))w.life-=dt;
w.fl=Math.max(0,w.fl-dt);const k=Math.max(0,w.hp/w.max),mt=w.m.material;
if(w.bd<1)w.bd=Math.min(1,w.bd+dt/.42);const bq=1-w.bd;
if(w.fl>0)mt.emissive.setHex(0x707070);else mt.emissive.setRGB(.165-.05*bq,.165+.3*bq,.165+.6*bq);
mt.opacity=(.6+.4*k)*(w.life<2.5?(.55+.45*Math.abs(Math.sin(w.life*9))):1)*Math.min(1,w.bd*3);
{const sc=1+(w.fl>0?.025:0),x=w.bd-1,e=1+2.2*x*x*x+1.2*x*x;w.m.scale.set(sc,sc*Math.max(.04,e),sc)}
w.bp-=dt;if(w.bp<=0){w.bp=.1;glooBarPaint(w)}
if(w.life<=0)breakWall(w)}
for(let i=SHARDS.length-1;i>=0;i--){const q=SHARDS[i];q.t+=dt;q.vy-=14*dt;q.m.position.x+=q.vx*dt;q.m.position.z+=q.vz*dt;q.m.position.y=Math.max(.05,q.m.position.y+q.vy*dt);q.m.rotation.x+=q.rx*dt;q.m.rotation.z+=q.rz*dt;
q.mat.opacity=Math.max(0,.8*(1-q.t/.9));if(q.t>.9){scene.remove(q.m);SHARDS.splice(i,1)}}}
(function(){const b=document.getElementById('gloo');
b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();glooHand()});b.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat&&!(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)))glooHand()});
{const st=document.createElement('style');
st.textContent="#fireice{display:none;position:absolute;inset:0;align-items:center;justify-content:center;pointer-events:none}"
+"#fireice img{width:72%;height:72%;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}"
+"#gswap{display:none;position:absolute;left:0;top:0;width:100%;height:calc(var(--w)*.34);z-index:2;padding:0;border:0;align-items:center;justify-content:center;background:rgba(20,22,24,.62);box-shadow:inset 0 0 0 2px #ffc107;color:#fff;font-size:calc(var(--w)*.058);white-space:nowrap;font-weight:700;text-shadow:0 2px 4px #000;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}"
+"#gslot{display:none;position:absolute;z-index:2;left:0;top:calc(var(--w)*.365);width:calc((var(--w) - var(--w)*.05)/3);aspect-ratio:1/.82;background:rgba(28,30,32,.9);box-shadow:inset 0 0 0 2px #ffc107;cursor:pointer;touch-action:none}"
+"#gslot img{position:absolute;left:12%;top:8%;width:76%;height:64%;object-fit:contain;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}"
+"body.gloo-hand:not(.pc):not(.hedit) #fireice{display:flex}"
+"body.gloo-hand:not(.pc):not(.hedit) #fire,#fire2{background:rgba(20,26,34,.6)!important;box-shadow:inset 0 0 0 3px rgba(255,255,255,.85),0 0 14px rgba(120,210,255,.8)}"
+"body.gloo-hand:not(.pc):not(.hedit) #gswap{display:flex}"
+"body.gloo-hand:not(.pc):not(.hedit) #gslot{display:block}";
document.head.appendChild(st);
const im=b.querySelector('img'),src=im?im.src:'',fireEl=document.getElementById('fire'),wp=document.getElementById('wp');
if(fireEl){const fi=document.createElement('div');fi.id='fireice';fi.innerHTML='<img alt="" draggable="false" src="'+src+'">';fireEl.appendChild(fi)}
if(wp){
const sw=document.createElement('button');sw.id='gswap';sw.type='button';sw.setAttribute('aria-label','Guardar o gelo');sw.textContent='Toque para trocar';
const sl=document.createElement('div');sl.id='gslot';sl.innerHTML='<img alt="" draggable="false" src="'+src+'">';
const back=e=>{e.preventDefault();e.stopPropagation();glooCancel()};
for(const el of[sw,sl]){el.addEventListener('pointerdown',back);el.addEventListener('contextmenu',e=>e.preventDefault())}
wp.appendChild(sw);wp.appendChild(sl)}}
const _sg=setState;setState=function(st){_sg(st);st=state;b.style.display=st==='game'?'flex':'none';if(st!=='game')clearWalls();else glooReset()};
const _ts=window.trSet;window.trSet=function(st,mp){clearWalls();_ts(st,mp);glooReset()};paintGloo()})();
function reset1(D){D.hp=D.max;D.dead=false;D.g.rotation.x=0;D.g.position.y=0;D.fg.scale.x=1;D.bar.visible=!D.test}
})();
