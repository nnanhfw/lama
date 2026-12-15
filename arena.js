/* Sân đấu 3D cho chế độ Đấu trí của lama, dựng theo tranh Đông Hồ.
   Khối hình học three.js (r128, cdnjs), tô phẳng hai bậc như in mộc bản, viền đen than tre:
   nền giấy điệp, sân đất vàng hoè, luỹ tre, ao sen, cánh hoa son rơi.
   Hai nhân vật: "lama" (chú chuột áo son, cầm bút lông) và "Mèo" (mèo vàng vằn đen, cầm gậy tre),
   như cặp chuột và mèo trong tranh Đám cưới chuột.
   API: Arena.load(), Arena.mount(el), Arena.attack(attacker,{crit,onHit}),
        Arena.fail(side), Arena.bubble(side,text), Arena.float(side,d,crit), Arena.end(res),
        Arena.audio(), Arena.muted(v), Arena.unmount(). side = 'me' | 'bot'. */
(function(){
const A={ok:false};
let T,R,scene,cam,raf=0,host,fx,ro,last=0,shake=0,slow=0,F={},petals=[],sparks=[],rings=[],bubs={},running=false,grad=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,eOut=t=>1-Math.pow(1-t,3);
let sd=11;const rnd=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*((sd-1)/2147483646)};

A.load=()=>A._p||(A._p=new Promise((res,rej)=>{
 if(window.THREE){T=THREE;res();return}
 const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
 s.onload=()=>{T=window.THREE;T?res():rej(new Error('no THREE'))};s.onerror=()=>{A._p=null;rej(new Error('load'))};document.head.appendChild(s);
}));

/* ---------- âm thanh tự tổng hợp: mõ, phách, nét bút ---------- */
let ac=null,mute=false;try{mute=localStorage.getItem('pz_sfx')==='0'}catch(e){}
A.audio=()=>{try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,1,22050),n=ac.createBufferSource();n.buffer=b;n.connect(ac.destination);n.start(0)}if(ac.state!=='running')ac.resume()}catch(e){}};
A.sfx=n=>{try{SFX[n]&&SFX[n]()}catch(e){}};
A.muted=v=>{if(v!==undefined){mute=v;try{localStorage.setItem('pz_sfx',v?'0':'1')}catch(e){}}return mute};
function tone(f0,f1,d,g,type,at=0){if(!ac||mute)return;try{const t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function hiss(d,f0,f1,g,at=0){if(!ac||mute)return;try{const t=ac.currentTime+at,n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(v).connect(ac.destination);s.start(t)}catch(e){}}
const SFX={
 whoosh:()=>hiss(.2,700,2400,.2),
 hit:()=>{tone(620,600,.12,.35,'triangle');tone(180,60,.16,.35);hiss(.08,2500,900,.2)},
 crit:()=>{tone(880,860,.18,.3,'triangle');tone(620,600,.2,.35,'triangle',.06);tone(170,45,.28,.5);hiss(.16,3200,500,.3)},
 miss:()=>tone(330,180,.22,.12,'triangle'),
 ko:()=>{tone(220,60,.6,.3,'sawtooth');hiss(.35,900,200,.18)},
 win:()=>[523,587,784,880,1047].forEach((f,i)=>tone(f,f,.16,.13,'triangle',i*.1))
};

/* ---------- vật liệu: tô phẳng hai bậc, viền than ---------- */
const INK=0x1d1b18,PAPER=0xe2e5e1,SON=0xb3322a,HOE=0xe2b33c,CHAM=0x2f5d50,DIEP=0xf6f1e4,DAT=0xd9b35f;
function gradMap(){if(grad)return grad;const d=new Uint8Array([140,140,140,255,255,255,255,255]);grad=new T.DataTexture(d,2,1,T.RGBAFormat);grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true;return grad}
const mat=(c,e)=>new T.MeshToonMaterial({color:c,gradientMap:gradMap(),emissive:e||0});
function M(g,c,o={}){
 const m=new T.Mesh(g,mat(c,o.em));m.castShadow=!!o.sh;m.receiveShadow=!!o.rs;
 if(o.ol!==false){const l=new T.Mesh(g,new T.MeshBasicMaterial({color:INK,side:T.BackSide}));l.scale.setScalar(o.ol===undefined||o.ol===true?1.07:o.ol);m.add(l)}
 return m;
}
const flat=(g,c,o={})=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:o.ds?T.DoubleSide:T.FrontSide,transparent:!!o.op,opacity:o.op||1}));return m};
function put(p,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){m.position.set(x,y,z);m.rotation.set(rx,ry,rz);p.add(m);return m}

/* ---------- nhân vật ---------- */
function rig(){const g=new T.Group(),body=new T.Group(),head=new T.Group(),armR=new T.Group(),armL=new T.Group();g.add(body);body.add(head,armR,armL);return {g,body,head,armR,armL}}
function mouse(){
 const r=rig(),{body,head,armR,armL}=r,c={sh:1};
 const fur=0xe4ddcd,pink=0xe9a5a0;
 [-.13,.13].forEach(x=>put(body,M(new T.SphereGeometry(.13,10,8),fur,c),x,.1,.05).scale.set(1,.7,1.4));
 const torso=put(body,M(new T.SphereGeometry(.34,14,12),fur,c),0,.55);torso.scale.set(1,1.1,.95);
 put(body,M(new T.CylinderGeometry(.3,.38,.42,12,1,true),SON,{sh:1,ol:1.05}),0,.48);
 put(body,M(new T.TorusGeometry(.3,.035,6,16),HOE,{ol:1.15}),0,.68,0,Math.PI/2);
 const tail=new T.CatmullRomCurve3([new T.Vector3(0,.3,-.3),new T.Vector3(0,.25,-.65),new T.Vector3(0,.55,-.9),new T.Vector3(0,.85,-.8)]);
 put(body,M(new T.TubeGeometry(tail,16,.035,6),pink,{ol:1.25}));
 head.position.set(0,1.12,0);
 const hd=put(head,M(new T.SphereGeometry(.34,16,12),fur,c));hd.scale.set(1,.95,1.05);
 put(head,M(new T.ConeGeometry(.17,.34,10),fur,c),0,-.06,.36,Math.PI/2);
 put(head,M(new T.SphereGeometry(.055,8,8),INK,{ol:false}),0,-.06,.54);
 [-1,1].forEach(s=>{
  const ear=put(head,M(new T.CylinderGeometry(.2,.2,.05,16),fur,c),s*.26,.3,-.02,Math.PI/2,0,s*.25);
  put(ear,M(new T.CylinderGeometry(.12,.12,.02,14),pink,{ol:false}),0,.03,0);
  put(head,M(new T.SphereGeometry(.05,8,8),INK,{ol:false}),s*.14,.06,.28);
  put(head,M(new T.SphereGeometry(.016,6,6),0xffffff,{ol:false}),s*.14+.015,.08,.325);
  for(let k=-1;k<=1;k++){const w=flat(new T.BoxGeometry(.28,.008,.008),INK);w.position.set(s*.2,-.08+k*.035,.42);w.rotation.z=s*k*.18;head.add(w)}
 });
 put(head,M(new T.ConeGeometry(.42,.2,20),HOE,{ol:1.08}),0,.32,0);
 armR.position.set(.36,.78,0);armL.position.set(-.36,.78,0);
 [armR,armL].forEach(a=>{put(a,M(new T.CylinderGeometry(.07,.07,.32,8),SON,c),0,-.14);put(a,M(new T.SphereGeometry(.08,8,8),fur,c),0,-.33)});
 const br=put(armR,new T.Group(),0,-.35,.04,1.15);
 put(br,M(new T.CylinderGeometry(.035,.035,.8,8),0x8a5a2b,c),0,.34);
 put(br,M(new T.CylinderGeometry(.05,.05,.08,8),SON,c),0,.74);
 put(br,M(new T.ConeGeometry(.07,.24,10),INK,{ol:false}),0,-.14,0,Math.PI);
 put(armL,M(new T.BoxGeometry(.22,.3,.03),DIEP,{ol:1.12}),.02,-.32,.12,0,0,.1);
 return r;
}
function cat(){
 const r=rig(),{body,head,armR,armL}=r,c={sh:1};
 [-.16,.16].forEach(x=>put(body,M(new T.SphereGeometry(.15,10,8),HOE,c),x,.11,.06).scale.set(1,.7,1.5));
 const torso=put(body,M(new T.SphereGeometry(.4,14,12),HOE,c),0,.6);torso.scale.set(1,1.1,.95);
 [.42,.6,.78].forEach(y=>{const s=put(body,flat(new T.TorusGeometry(.39,.025,4,20,Math.PI*.7),INK),0,y,0,Math.PI/2,0,Math.PI*1.15);s.scale.set(1,.95,1)});
 put(body,M(new T.TorusGeometry(.34,.06,6,18),SON,{ol:1.1}),0,.88,0,Math.PI/2);
 const tail=new T.CatmullRomCurve3([new T.Vector3(0,.35,-.35),new T.Vector3(0,.3,-.75),new T.Vector3(0,.75,-.95),new T.Vector3(0,1.1,-.75)]);
 put(body,M(new T.TubeGeometry(tail,16,.06,6),HOE,{ol:1.15}));
 head.position.set(0,1.26,0);
 const hd=put(head,M(new T.SphereGeometry(.4,16,12),HOE,c));hd.scale.set(1.08,.92,1);
 [-1,1].forEach(s=>{
  put(head,M(new T.ConeGeometry(.14,.3,4),HOE,c),s*.26,.36,-.02,0,Math.PI/4,-s*.25);
  const eye=put(head,M(new T.SphereGeometry(.075,10,8),0xf6f1e4,{ol:1.2}),s*.15,.06,.33);eye.scale.set(1,1,.5);
  put(head,M(new T.BoxGeometry(.02,.1,.02),INK,{ol:false}),s*.15,.06,.37);
  for(let k=-1;k<=1;k+=2){const w=flat(new T.BoxGeometry(.34,.009,.009),INK);w.position.set(s*.28,-.1+k*.03,.3);w.rotation.z=s*k*.12;head.add(w)}
  put(head,flat(new T.BoxGeometry(.05,.16,.01),INK),s*.12,.3,.3,0,0,s*.2);
 });
 put(head,flat(new T.BoxGeometry(.05,.16,.01),INK),0,.33,.33);
 put(head,M(new T.SphereGeometry(.05,8,6),SON,{ol:false}),0,-.04,.4);
 armR.position.set(.44,.86,0);armL.position.set(-.44,.86,0);
 [armR,armL].forEach(a=>{put(a,M(new T.CylinderGeometry(.09,.09,.36,8),HOE,c),0,-.16);put(a,M(new T.SphereGeometry(.1,8,8),HOE,c),0,-.37)});
 const st=put(armR,new T.Group(),0,-.4,.04,1.15);
 put(st,M(new T.CylinderGeometry(.045,.045,1.05,8),0x9bb04a,c),0,.42);
 [.1,.42,.74].forEach(y=>put(st,M(new T.TorusGeometry(.05,.015,4,10),0x5f7a2a,{ol:false}),0,y,0,Math.PI/2));
 return r;
}
function fighter(r,side){
 const f=Object.assign(r,{side,dir:side==='me'?1:-1,home:0,t:rnd(0,6),anim:null,hk:1,flash:0,mats:[]});
 f.g.traverse(o=>{if(o.isMesh&&o.material.isMeshToonMaterial)f.mats.push([o.material,o.material.emissive.getHex()])});
 const sh=flat(new T.CircleGeometry(.5,20),INK,{op:.16});sh.rotation.x=-Math.PI/2;sh.position.y=.03;f.g.add(sh);
 scene.add(f.g);return f;
}

/* ---------- sân làng ---------- */
function world(){
 sd=11;
 scene.background=new T.Color(PAPER);scene.fog=new T.Fog(PAPER,14,34);
 scene.add(new T.HemisphereLight(0xffffff,0xffffff,.58));
 const sun=new T.DirectionalLight(0xffffff,.42);sun.position.set(4,9,6);
 Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:25});scene.add(sun);
 put(scene,M(new T.PlaneGeometry(80,80),PAPER,{ol:false}),0,0,0,-Math.PI/2);
 // sân đất: thảm tròn vàng hoè, viền khung khắc
 const yard=put(scene,M(new T.CircleGeometry(4.3,40),DAT,{rs:1,ol:false}),0,.02,.4,-Math.PI/2);yard.scale.set(1,.62,1);
 const rim=put(scene,flat(new T.RingGeometry(4.3,4.45,48),INK),0,.025,.4,-Math.PI/2);rim.scale.set(1,.62,1);
 const rim2=put(scene,flat(new T.RingGeometry(3.95,4.02,48),SON),0,.026,.4,-Math.PI/2);rim2.scale.set(1,.62,1);
 // ao sen
 const pond=put(scene,M(new T.CircleGeometry(3,32),CHAM,{ol:false}),-5.2,.03,-3.6,-Math.PI/2);pond.scale.set(1.5,.7,1);
 put(scene,flat(new T.RingGeometry(3,3.12,40),INK),-5.2,.035,-3.6,-Math.PI/2).scale.set(1.5,.7,1);
 for(let i=0;i<7;i++){const x=-5.2+rnd(-3.4,3.4),z=-3.6+rnd(-1.4,1.4);put(scene,M(new T.CylinderGeometry(.32,.32,.03,12),0x6f9a4a,{ol:1.1}),x,.06,z);
  if(i%2===0){const f=put(scene,new T.Group(),x+.1,.12,z);for(let k=0;k<5;k++)put(f,M(new T.ConeGeometry(.08,.22,4),0xe9a5a0,{ol:1.12}),Math.cos(k*1.26)*.07,.08,Math.sin(k*1.26)*.07,Math.cos(k*1.26)*.5,0,Math.sin(k*1.26)*.5)}}
 // luỹ tre
 const bamboo=(x,z,h)=>{const g=new T.Group();g.position.set(x,0,z);
  const n=3+Math.floor(rnd(0,3));for(let i=0;i<n;i++){const hh=h*rnd(.75,1.1),bx=rnd(-.35,.35),bz=rnd(-.3,.3),lean=rnd(-.12,.12);
   const st=put(g,M(new T.CylinderGeometry(.06,.07,hh,6),0x8aa548,{ol:1.15}),bx,hh/2,bz,lean,0,lean);
   for(let k=1;k<hh/.55;k++)put(st,flat(new T.TorusGeometry(.068,.012,3,8),INK),0,-hh/2+k*.55,0,Math.PI/2);
   for(let k=0;k<4;k++){const lf=put(st,M(new T.ConeGeometry(.09,.55,3),k%2?0x4f7a33:0x6f9a4a,{ol:1.1}),0,hh/2-.1-k*.22,0,1.2,k*1.6,.4);lf.scale.z=.3}}
  scene.add(g)};
 for(let i=0;i<16;i++){const x=rnd(-14,14),z=rnd(-13,-7);bamboo(x,z,rnd(3,4.6))}
 for(let i=0;i<8;i++){const s=i%2?1:-1;bamboo(s*rnd(6.5,11),rnd(-6,1.5),rnd(2.6,4))}
 // cây tròn kiểu tranh: tán xanh chàm hoặc đỏ son
 const tree=(x,z,s,c)=>{const t=new T.Group();t.position.set(x,0,z);t.scale.setScalar(s);
  put(t,M(new T.CylinderGeometry(.13,.18,1.3,6),0x7a4a2a),0,.65);
  const cr=put(t,M(new T.SphereGeometry(.85,12,10),c),0,1.75);cr.scale.y=.85;
  for(let k=0;k<6;k++)put(cr,flat(new T.CircleGeometry(.09,8),INK),Math.cos(k)*.5,Math.sin(k*1.7)*.4,.7+Math.sin(k)*.08);
  scene.add(t)};
 [[-3.2,-6.2,1.2,CHAM],[3.6,-6.4,1.35,SON],[7.5,-8.5,1.5,CHAM],[-8.5,-8,1.4,SON],[10.5,-4,1.2,CHAM]].forEach(a=>tree(...a));
 // mái đình xa
 const roof=new T.Group();roof.position.set(1.5,0,-9.5);
 put(roof,M(new T.BoxGeometry(3.6,1.1,1.4),0xcfb68a),0,.55);
 put(roof,M(new T.CylinderGeometry(0,1.4,.9,4,1),SON,{ol:1.04}),0,1.55,0,0,Math.PI/4).scale.set(1.8,1,1);
 [-1,1].forEach(s=>put(roof,M(new T.ConeGeometry(.12,.5,4),SON),s*2.2,1.35,0,0,0,-s*.9));
 scene.add(roof);
 // cánh hoa rơi: son, hoè, trắng điệp
 const pg=new T.PlaneGeometry(.11,.07),pc=[SON,HOE,0xffffff,SON];
 petals=[];for(let i=0;i<40;i++){const m=flat(pg,pc[i%4],{ds:1});m.position.set(rnd(-8,8),rnd(0,6),rnd(-6,3));m.userData={v:rnd(.25,.55),w:rnd(.5,1.5),p:rnd(0,6)};scene.add(m);petals.push(m)}
}

/* ---------- hiệu ứng: nét mực ---------- */
const chest=f=>new T.Vector3(f.g.position.x,f.g.position.y+1.05,f.g.position.z);
function burst(p,crit){
 const n=crit?24:14,cs=crit?[HOE,SON,INK]:[INK,SON,0xffffff];
 for(let i=0;i<n;i++){const m=flat(new T.BoxGeometry(crit?.1:.07,crit?.1:.07,.02),cs[i%cs.length],{op:1});m.material.transparent=true;m.position.copy(p);
  m.userData={v:new T.Vector3(rnd(-3,3),rnd(.5,4),rnd(-1.5,2.5)),l:rnd(.35,.6)};scene.add(m);sparks.push(m)}
 const ring=new T.Mesh(new T.TorusGeometry(.75,crit?.09:.06,4,28,Math.PI*1.15),new T.MeshBasicMaterial({color:crit?SON:INK,transparent:true,depthWrite:false}));
 ring.position.copy(p);ring.lookAt(cam.position);ring.rotateZ(crit?-.9:rnd(-1.2,-.4));ring.userData={l:0};scene.add(ring);rings.push(ring);
}
function proj(p){const v=p.clone().project(cam);return [(v.x+1)/2*host.clientWidth,(1-v.y)/2*host.clientHeight]}
A.float=(side,d,crit)=>{if(!host)return;const f=F[side];const [x,y]=proj(new T.Vector3(f.g.position.x,2.5,f.g.position.z));const e=document.createElement('div');e.className='f3'+(crit?' crit':'');e.style.left=x+'px';e.style.top=y+'px';e.innerHTML='−'+d+(crit?'<small>CHÍ MẠNG</small>':'');fx.appendChild(e);setTimeout(()=>e.remove(),1100)};
A.bubble=(side,t)=>{if(!fx)return;let b=bubs[side];if(!b){b=bubs[side]=document.createElement('div');b.className='bub3';fx.appendChild(b)}b.textContent=t;b.hidden=!t};
function impact(d,o){
 const p=chest(d);burst(p,o.crit);d.hk=0;d.flash=1;shake=reduced?0:(o.crit?.3:.14);if(o.crit&&!reduced)slow=.16;
 (o.crit?SFX.crit:SFX.hit)();try{o.onHit&&o.onHit()}catch(e){}
}
function setAnim(f,a){if(f.anim&&f.anim.type==='atk'&&!f.anim.hit){f.anim.hit=1;f.anim.on()}f.anim=a}
A.attack=(att,o={})=>{
 if(!running){o.onHit&&o.onHit();return}
 const a=F[att],d=F[att==='me'?'bot':'me'];
 setAnim(a,{type:'atk',k:0,dur:reduced?.4:.82,tx:d.home-a.dir*1.25,on:()=>impact(d,o)});
};
A.fail=side=>{if(!running)return;setAnim(F[side],{type:'fail',k:0,dur:.8});SFX.miss()};
A.end=res=>{if(!running)return;
 const w=res==='w'?'me':res==='l'?'bot':null;
 ['me','bot'].forEach(s=>{if(!w)return;setAnim(F[s],s===w?{type:'win',k:0,dur:1,hold:1}:{type:'ko',k:0,dur:.8,hold:1})});
 if(w){SFX.ko();setTimeout(()=>w==='me'&&SFX.win(),650)}A.bubble('bot','');
};

/* ---------- vòng lặp ---------- */
function upd(f,dt){
 f.t+=dt;let x=f.home,y=0,lean=0,arm=0,armL=0,hr=0,rz=0;
 f.body.position.y=Math.sin(f.t*3)*.03;
 arm=Math.sin(f.t*2)*.08;armL=-Math.sin(f.t*2)*.08;
 const a=f.anim;
 if(a){a.k+=dt/a.dur;const k=Math.min(1,a.k);
  if(a.type==='atk'){
   if(k<.3){const p=ease(k/.3);x=lerp(f.home,a.tx,p);lean=.32*p;arm=.6*p}
   else if(k<.44){const p=(k-.3)/.14;x=a.tx;lean=.32;arm=lerp(.6,2.5,eOut(p));if(!a.ws){a.ws=1;SFX.whoosh()}}
   else if(k<.56){const p=(k-.44)/.12;x=a.tx;lean=lerp(.32,.5,p);arm=lerp(2.5,-1.3,eOut(p));if(!a.hit&&p>.45){a.hit=1;a.on()}}
   else{const p=ease((k-.56)/.44);x=lerp(a.tx,f.home,p);lean=.5*(1-p);arm=-1.3*(1-p)}
  }else if(a.type==='fail'){hr=Math.sin(k*Math.PI*5)*.45*(1-k);lean=-.15*Math.sin(k*Math.PI);armL=arm=.5*Math.sin(k*Math.PI)}
  else if(a.type==='ko'){const p=eOut(k);lean=-1.45*p;y=-.05*p;rz=.2*p;arm=1.2*p;armL=1.2*p}
  else if(a.type==='win'){y=Math.abs(Math.sin(f.t*6))*.3;arm=2.7;armL=.4;hr=Math.sin(f.t*3)*.15}
  if(a.k>=1&&!a.hold)f.anim=null;
 }
 if(f.hk<1){f.hk=Math.min(1,f.hk+dt/.45);const s=Math.sin(f.hk*Math.PI);x-=f.dir*.5*s;lean-=.45*s}
 if(f.flash>0){f.flash=Math.max(0,f.flash-dt*3.2);const fl=f.flash;f.mats.forEach(([m,e])=>{const c=new T.Color(e);c.lerp(new T.Color(SON),fl*.8);m.emissive.copy(c)})}
 f.g.position.set(x,y,f.g.position.z);f.body.rotation.x=lean;f.body.rotation.z=rz*f.dir;f.armR.rotation.x=arm;f.armL.rotation.x=armL;f.head.rotation.y=hr;
}
function size(){
 if(!R||!host)return;const w=host.clientWidth||1,h=host.clientHeight||1,asp=w/h;
 R.setSize(w,h,false);cam.aspect=asp;
 const home=asp<1?1.25:asp<1.5?1.6:1.95;F.me.home=-home;F.bot.home=home;
 const dist=asp<1?8.2:asp<1.5?8:7.4;cam.userData.base=new T.Vector3(0,2.2,dist);cam.updateProjectionMatrix();
}
function loop(now){
 raf=requestAnimationFrame(loop);
 let dt=Math.min(.05,(now-(last||now))/1000);last=now;
 if(slow>0){slow-=dt;dt*=.18}
 upd(F.me,dt);upd(F.bot,dt);
 if(!reduced)petals.forEach(l=>{const u=l.userData;l.position.y-=u.v*dt;l.position.x+=Math.sin(now/1000*u.w+u.p)*dt*.4;l.rotation.x+=dt*u.w;l.rotation.z+=dt*u.w*.7;if(l.position.y<0){l.position.y=6;l.position.x=rnd(-8,8)}});
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i],u=s.userData;u.l-=dt;s.position.addScaledVector(u.v,dt);u.v.y-=9*dt;s.rotation.z+=dt*8;s.material.opacity=Math.max(0,u.l*2);if(u.l<=0){scene.remove(s);s.geometry.dispose();s.material.dispose();sparks.splice(i,1)}}
 for(let i=rings.length-1;i>=0;i--){const r=rings[i],u=r.userData;u.l+=dt/.32;r.scale.setScalar(.6+u.l*.8);r.material.opacity=Math.max(0,1-u.l);if(u.l>=1){scene.remove(r);r.geometry.dispose();r.material.dispose();rings.splice(i,1)}}
 const b=cam.userData.base;cam.position.copy(b);
 if(shake>0){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;shake=Math.max(0,shake-dt*1.4)}
 cam.lookAt(0,1.05,0);
 R.render(scene,cam);
 Object.entries(bubs).forEach(([s,e])=>{if(e.hidden)return;const f=F[s],[x,y]=proj(new T.Vector3(f.g.position.x,f.g.position.y+2.45,f.g.position.z));e.style.left=x+'px';e.style.top=y+'px'});
}
A.mount=el=>{
 if(!T)return false;
 A.unmount();
 try{
  R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(2,devicePixelRatio||1));
 }catch(e){R=null;return false}
 host=el;scene=new T.Scene();cam=new T.PerspectiveCamera(38,1,.1,80);
 world();
 F.me=fighter(mouse(),'me');F.bot=fighter(cat(),'bot');
 F.me.g.position.z=.3;F.bot.g.position.z=.3;F.me.g.scale.setScalar(1.3);F.bot.g.scale.setScalar(1.25);
 F.me.g.rotation.y=Math.PI/2-.55;F.bot.g.rotation.y=-Math.PI/2+.55;
 R.domElement.className='c3';R.domElement.setAttribute('aria-hidden','true');el.prepend(R.domElement);
 fx=document.createElement('div');fx.className='fxl';fx.setAttribute('aria-hidden','true');el.appendChild(fx);bubs={};
 size();ro=new ResizeObserver(size);ro.observe(el);
 running=true;A.ok=true;last=0;raf=requestAnimationFrame(loop);
 return true;
};
A.unmount=()=>{
 running=false;cancelAnimationFrame(raf);raf=0;
 if(ro){ro.disconnect();ro=null}
 if(scene)scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
 if(R){try{R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}R.domElement.remove();R=null}
 if(fx){fx.remove();fx=null}
 scene=null;sparks=[];rings=[];petals=[];F={};bubs={};host=null;shake=0;slow=0;
};
window.Arena=A;
})();
