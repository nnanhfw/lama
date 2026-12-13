/* Sân đấu 3D low-poly cho chế độ Đấu trí của lama.
   Dựng hoàn toàn bằng khối hình học three.js (r128, cdnjs): rừng thu, tàn tích đá, suối, lá rơi.
   Hai nhân vật cố định: "lama" (mũ trùm tai xanh, kiếm) và "Bot" (robot tím, búa).
   API: Arena.load(), Arena.mount(el,{botName}), Arena.attack(attacker,{crit,onHit}),
        Arena.fail(side), Arena.bubble(side,text), Arena.float(side,d,crit), Arena.end(res),
        Arena.audio(), Arena.muted(v), Arena.unmount(). side = 'me' | 'bot'. */
(function(){
const A={ok:false};
let T,R,scene,cam,raf=0,host,fx,ro,last=0,shake=0,slow=0,F={},leaves=[],sparks=[],rings=[],bubs={},running=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,eOut=t=>1-Math.pow(1-t,3);
let sd=11;const rnd=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*((sd-1)/2147483646)};

A.load=()=>A._p||(A._p=new Promise((res,rej)=>{
 if(window.THREE){T=THREE;res();return}
 const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
 s.onload=()=>{T=window.THREE;T?res():rej(new Error('no THREE'))};s.onerror=()=>{A._p=null;rej(new Error('load'))};document.head.appendChild(s);
}));

/* ---------- âm thanh tự tổng hợp ---------- */
let ac=null,mute=false;try{mute=localStorage.getItem('pz_sfx')==='0'}catch(e){}
A.audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume()}catch(e){}};
A.muted=v=>{if(v!==undefined){mute=v;try{localStorage.setItem('pz_sfx',v?'0':'1')}catch(e){}}return mute};
function tone(f0,f1,d,g,type,at=0){if(!ac||mute)return;try{const t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function hiss(d,f0,f1,g,at=0){if(!ac||mute)return;try{const t=ac.currentTime+at,n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(v).connect(ac.destination);s.start(t)}catch(e){}}
const SFX={
 whoosh:()=>hiss(.22,500,2600,.22),
 hit:()=>{tone(150,45,.2,.5);hiss(.12,2000,500,.3)},
 crit:()=>{tone(170,40,.3,.6);hiss(.18,3000,400,.4);tone(900,1500,.12,.12,'square',.02)},
 miss:()=>tone(320,170,.22,.12,'triangle'),
 ko:()=>{tone(240,55,.7,.35,'sawtooth');hiss(.4,800,200,.2)},
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.18,.14,'triangle',i*.11))
};

/* ---------- vật liệu & khối ---------- */
const OL=0x13274f;
const mat=(c,e)=>new T.MeshPhongMaterial({color:c,flatShading:true,shininess:6,emissive:e||0});
function M(g,c,o={}){
 const m=new T.Mesh(g,mat(c,o.em));m.castShadow=!!o.sh;m.receiveShadow=!!o.rs;
 if(o.ol){const l=new T.Mesh(g,new T.MeshBasicMaterial({color:OL,side:T.BackSide}));l.scale.setScalar(o.ol===true?1.08:o.ol);m.add(l)}
 return m;
}
function put(p,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){m.position.set(x,y,z);m.rotation.set(rx,ry,rz);p.add(m);return m}
function starGeo(r,ri,d){const s=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,rr=i%2?ri:r;i?s.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):s.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.center();return g}

/* ---------- nhân vật ---------- */
function rig(){const g=new T.Group(),body=new T.Group(),head=new T.Group(),armR=new T.Group(),armL=new T.Group();g.add(body);body.add(head,armR,armL);return {g,body,head,armR,armL}}
function hero(){
 const r=rig(),{body,head,armR,armL}=r,c={sh:1,ol:true};
 const skin=0xf6cfa6,blue=0xa9d4ff,navy=0x1f3d78,dark=0x13274f,brown=0x7a5232,gold=0xffc83d;
 [-.14,.14].forEach(x=>{put(body,M(new T.CylinderGeometry(.12,.13,.34,8),navy,c),x,.2);put(body,M(new T.BoxGeometry(.22,.13,.32),brown,c),x,.07,.04)});
 put(body,M(new T.CylinderGeometry(.29,.37,.56,10),blue,c),0,.63);
 put(body,M(new T.CylinderGeometry(.375,.375,.08,10),brown),0,.44);
 put(body,M(starGeo(.12,.05,.05),gold,{ol:1.15}),0,.68,.31);
 put(body,M(new T.BoxGeometry(.62,.72,.05),dark,{sh:1}),0,.58,-.3,.14);
 head.position.set(0,1.2,0);
 put(head,M(new T.SphereGeometry(.4,14,12),skin,c));
 put(head,M(new T.SphereGeometry(.46,14,10,0,Math.PI*2,0,Math.PI*.58),blue,c),0,.02,-.05,-.55);
 [-1,1].forEach(s=>{
  put(head,M(new T.ConeGeometry(.1,.32,6),blue,c),s*.24,.46,-.08,0,0,-s*.35);
  put(head,M(new T.SphereGeometry(.055,8,8),0x16213d),s*.14,.0,.36);
  put(head,M(new T.SphereGeometry(.018,6,6),0xffffff),s*.14+.02,.025,.405);
  const ch=put(head,M(new T.SphereGeometry(.06,8,6),0xff9e9e),s*.25,-.1,.3);ch.scale.set(1,.55,.5);
 });
 put(head,M(new T.SphereGeometry(.06,10,8),gold,{ol:1.2}),0,.42,.28);
 armR.position.set(.4,.84,0);armL.position.set(-.4,.84,0);
 [armR,armL].forEach(a=>{put(a,M(new T.CylinderGeometry(.09,.09,.36,8),blue,c),0,-.16);put(a,M(new T.SphereGeometry(.1,8,8),skin,c),0,-.37)});
 const sw=put(armR,new T.Group(),0,-.38,.04,1.15);
 put(sw,M(new T.BoxGeometry(.06,.2,.06),brown,c));put(sw,M(new T.BoxGeometry(.32,.06,.09),gold,c),0,.11);
 put(sw,M(new T.BoxGeometry(.05,.78,.13),0xeef3fb,c),0,.53);
 put(armL,M(new T.CylinderGeometry(.24,.24,.06,12),navy,c),.02,-.33,.12,Math.PI/2);
 put(armL,M(starGeo(.1,.04,.04),gold),.02,-.33,.17);
 return r;
}
function robot(){
 const r=rig(),{body,head,armR,armL}=r,c={sh:1,ol:true};
 const pu=0x8f7ae6,li=0xc4b5ff,dk=0x3b2f73,co=0xff7a59,gr=0x8d96a8;
 [-.17,.17].forEach(x=>{put(body,M(new T.BoxGeometry(.2,.32,.24),dk,c),x,.18);put(body,M(new T.BoxGeometry(.26,.1,.34),dk,c),x,.05,.04)});
 put(body,M(new T.BoxGeometry(.72,.6,.5),pu,c),0,.64);
 put(body,M(new T.BoxGeometry(.4,.28,.04),li),0,.66,.26);
 put(body,M(new T.CylinderGeometry(.08,.08,.04,10),co,{em:0x7a2010}),0,.66,.29,Math.PI/2);
 head.position.set(0,1.22,0);
 put(head,M(new T.BoxGeometry(.66,.52,.52),li,c));
 put(head,M(new T.BoxGeometry(.52,.2,.04),0x16213d),0,.02,.27);
 [-1,1].forEach(s=>{put(head,M(new T.BoxGeometry(.11,.07,.03),0x7df9ff,{em:0x2fb8c8}),s*.13,.03,.3);put(head,M(new T.CylinderGeometry(.07,.07,.08,8),dk,c),s*.36,0,0,0,0,Math.PI/2)});
 put(head,M(new T.CylinderGeometry(.025,.025,.28,6),dk),0,.38);
 put(head,M(new T.SphereGeometry(.08,10,8),co,{em:0x8a2a12,ol:1.15}),0,.54);
 armR.position.set(.46,.86,0);armL.position.set(-.46,.86,0);
 [armR,armL].forEach(a=>{put(a,M(new T.BoxGeometry(.16,.36,.16),pu,c),0,-.16);put(a,M(new T.BoxGeometry(.2,.16,.2),dk,c),0,-.38)});
 const hm=put(armR,new T.Group(),0,-.4,.04,1.15);
 put(hm,M(new T.CylinderGeometry(.04,.04,.82,6),0x7a5232,c),0,.34);
 put(hm,M(new T.BoxGeometry(.42,.24,.24),gr,c),0,.78);
 put(hm,M(new T.BoxGeometry(.12,.28,.28),co,c),.2,.78);
 return r;
}
function fighter(r,side){
 const f=Object.assign(r,{side,dir:side==='me'?1:-1,home:0,t:rnd(0,6),anim:null,hk:1,flash:0,mats:[]});
 f.g.traverse(o=>{if(o.isMesh&&o.material.isMeshPhongMaterial)f.mats.push([o.material,o.material.emissive.getHex()])});
 const sh=new T.Mesh(new T.CircleGeometry(.5,16),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.18}));sh.rotation.x=-Math.PI/2;sh.position.y=.03;f.g.add(sh);
 scene.add(f.g);return f;
}

/* ---------- sân đấu ---------- */
function world(){
 sd=11;
 scene.background=new T.Color(0xbfe6dc);scene.fog=new T.Fog(0xbfe6dc,13,34);
 scene.add(new T.HemisphereLight(0xffffff,0x5f9e55,.78));
 const sun=new T.DirectionalLight(0xfff0d2,.85);sun.position.set(4,9,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:25});scene.add(sun);
 const gr=put(scene,M(new T.PlaneGeometry(80,80),0x6aaa5c,{rs:1}),0,0,0,-Math.PI/2);
 const cl=put(scene,M(new T.CircleGeometry(4.4,28),0xdcc58e,{rs:1}),0,.02,.4,-Math.PI/2);cl.scale.set(1,.62,1);
 put(scene,M(new T.PlaneGeometry(1.6,9),0xdcc58e,{rs:1}),0,.015,4.5,-Math.PI/2);
 put(scene,M(new T.PlaneGeometry(90,3),0x67bfd0),0,.03,-8.6,-Math.PI/2);
 // tàn tích đá
 const st=0xaaa59b,st2=0x8f8a82;
 put(scene,M(new T.BoxGeometry(.7,2.8,.7),st),-1.4,1.4,-5.6);put(scene,M(new T.BoxGeometry(.7,2.8,.7),st),1.4,1.4,-5.6);
 put(scene,M(new T.BoxGeometry(3.6,.55,.8),st2),0,3.05,-5.6,0,0,.04);
 put(scene,M(new T.BoxGeometry(.7,1.5,.7),st),-3.6,.75,-5.2,0,.3,.05);put(scene,M(new T.BoxGeometry(.6,2.1,.6),st),3.7,1,-5,0,-.2,-.12);
 put(scene,M(new T.BoxGeometry(2.6,1.1,.5),st2),-6,.55,-6.4,0,.15);put(scene,M(new T.BoxGeometry(.8,.4,.8),st),2.6,.2,-4.2,0,.6);
 // cây
 const leafC=[0x4f9a4e,0x3f7f45,0x66b05a,0xd9653b,0xe8923a,0xc94a32,0x7fb85a];
 const tree=(x,z,s)=>{const t=new T.Group();t.position.set(x,0,z);t.scale.setScalar(s);
  put(t,M(new T.CylinderGeometry(.14,.2,1.4,6),0x6e4b2e),0,.7);
  const n=2+Math.floor(rnd(0,2));for(let i=0;i<n;i++){const c=leafC[Math.floor(rnd(0,leafC.length))];const m=put(t,M(new T.IcosahedronGeometry(.9-i*.18,0),c),rnd(-.2,.2),1.6+i*.6,rnd(-.2,.2),rnd(0,3),rnd(0,3));m.scale.y=.9}
  scene.add(t)};
 for(let i=0;i<34;i++){const side=i%2?1:-1,x=i<20?rnd(-15,15):side*rnd(6,14),z=i<20?rnd(-15,-6.5):rnd(-6,2.5);tree(x,z,rnd(.9,1.6))}
 // đá & cỏ
 for(let i=0;i<10;i++){const x=(i%2?1:-1)*rnd(3.2,7),z=rnd(-4,3.2),m=put(scene,M(new T.DodecahedronGeometry(rnd(.2,.55),0),i%3?0x9a968e:0xb3aea4),x,.12,z,rnd(0,3),rnd(0,3));m.scale.y=.6}
 const grass=new T.ConeGeometry(.05,.3,4),gm=mat(0x3f7f45);
 for(let i=0;i<90;i++){const a=rnd(0,Math.PI*2),d=rnd(4.3,10),m=new T.Mesh(grass,gm);m.position.set(Math.cos(a)*d,.14,Math.sin(a)*d*.7+.5);m.rotation.z=rnd(-.3,.3);scene.add(m)}
 // lá rơi
 const lg=new T.PlaneGeometry(.12,.08),lc=[0xe8923a,0xd9653b,0xffd36b,0xffffff];
 leaves=[];for(let i=0;i<46;i++){const m=new T.Mesh(lg,new T.MeshBasicMaterial({color:lc[i%4],side:T.DoubleSide}));m.position.set(rnd(-8,8),rnd(0,6),rnd(-6,3));m.userData={v:rnd(.25,.6),w:rnd(.5,1.6),p:rnd(0,6)};scene.add(m);leaves.push(m)}
}

/* ---------- hiệu ứng ---------- */
const chest=f=>new T.Vector3(f.g.position.x,f.g.position.y+1.1,f.g.position.z);
function burst(p,crit){
 const n=crit?26:16,cs=crit?[0xffc83d,0xffffff,0xff7a59]:[0xffffff,0xffd36b,0xff7a59];
 for(let i=0;i<n;i++){const m=new T.Mesh(new T.TetrahedronGeometry(crit?.07:.05),new T.MeshBasicMaterial({color:cs[i%cs.length],transparent:true}));m.position.copy(p);
  m.userData={v:new T.Vector3(rnd(-3,3),rnd(.5,4),rnd(-1.5,2.5)),l:rnd(.35,.6)};scene.add(m);sparks.push(m)}
 const ring=new T.Mesh(new T.TorusGeometry(.75,crit?.07:.05,6,28,Math.PI*1.1),new T.MeshBasicMaterial({color:crit?0xffc83d:0xffffff,transparent:true,depthWrite:false}));
 ring.position.copy(p);ring.lookAt(cam.position);ring.rotateZ(crit?-.9:rnd(-1.2,-.4));ring.userData={l:0};scene.add(ring);rings.push(ring);
}
function proj(p){const v=p.clone().project(cam);return [(v.x+1)/2*host.clientWidth,(1-v.y)/2*host.clientHeight]}
A.float=(side,d,crit)=>{if(!host)return;const f=F[side];const [x,y]=proj(new T.Vector3(f.g.position.x,2.55,f.g.position.z));const e=document.createElement('div');e.className='f3'+(crit?' crit':'');e.style.left=x+'px';e.style.top=y+'px';e.innerHTML='−'+d+(crit?'<small>CHÍ MẠNG</small>':'');fx.appendChild(e);setTimeout(()=>e.remove(),1100)};
A.bubble=(side,t)=>{if(!fx)return;let b=bubs[side];if(!b){b=bubs[side]=document.createElement('div');b.className='bub3';fx.appendChild(b)}b.textContent=t;b.hidden=!t};
function impact(d,o){
 const p=chest(d);burst(p,o.crit);d.hk=0;d.flash=1;shake=reduced?0:(o.crit?.32:.16);if(o.crit&&!reduced)slow=.16;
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
function upd(f,dt,now){
 f.t+=dt;let x=f.home,y=0,lean=0,arm=0,armL=0,hy=0,hr=0,rz=0;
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
  else if(a.type==='win'){y=Math.abs(Math.sin(f.t*6))*.32;arm=2.7;armL=.4;hr=Math.sin(f.t*3)*.15}
  if(a.k>=1&&!a.hold)f.anim=null;
 }
 if(f.hk<1){f.hk=Math.min(1,f.hk+dt/.45);const s=Math.sin(f.hk*Math.PI);x-=f.dir*.5*s;lean-=.45*s}
 if(f.flash>0){f.flash=Math.max(0,f.flash-dt*3.2);const fl=f.flash;f.mats.forEach(([m,e])=>{const c=new T.Color(e);c.lerp(new T.Color(0xff3b30),fl*.85);m.emissive.copy(c)})}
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
 upd(F.me,dt,now);upd(F.bot,dt,now);
 leaves.forEach(l=>{const u=l.userData;l.position.y-=u.v*dt;l.position.x+=Math.sin(now/1000*u.w+u.p)*dt*.4;l.rotation.x+=dt*u.w;l.rotation.z+=dt*u.w*.7;if(l.position.y<0){l.position.y=6;l.position.x=rnd(-8,8)}});
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i],u=s.userData;u.l-=dt;s.position.addScaledVector(u.v,dt);u.v.y-=9*dt;s.rotation.x+=dt*8;s.material.opacity=Math.max(0,u.l*2);if(u.l<=0){scene.remove(s);s.geometry.dispose();s.material.dispose();sparks.splice(i,1)}}
 for(let i=rings.length-1;i>=0;i--){const r=rings[i],u=r.userData;u.l+=dt/.32;r.scale.setScalar(.6+u.l*.8);r.material.opacity=Math.max(0,1-u.l);if(u.l>=1){scene.remove(r);r.geometry.dispose();r.material.dispose();rings.splice(i,1)}}
 const b=cam.userData.base;cam.position.copy(b);
 if(shake>0){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;shake=Math.max(0,shake-dt*1.4)}
 cam.lookAt(0,1.05,0);
 R.render(scene,cam);
 Object.entries(bubs).forEach(([s,e])=>{if(e.hidden)return;const f=F[s],[x,y]=proj(new T.Vector3(f.g.position.x,f.g.position.y+2.5,f.g.position.z));e.style.left=x+'px';e.style.top=y+'px'});
}
A.mount=(el,opt={})=>{
 if(!T)return false;
 A.unmount();
 try{
  R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 }catch(e){R=null;return false}
 host=el;scene=new T.Scene();cam=new T.PerspectiveCamera(38,1,.1,80);
 world();
 F.me=fighter(hero(),'me');F.bot=fighter(robot(),'bot');
 F.me.g.position.z=.3;F.bot.g.position.z=.3;F.me.g.scale.setScalar(1.25);F.bot.g.scale.setScalar(1.25);
 F.me.g.rotation.y=Math.PI/2-.55;F.bot.g.rotation.y=-Math.PI/2+.55;
 R.domElement.className='c3';el.prepend(R.domElement);
 fx=document.createElement('div');fx.className='fxl';el.appendChild(fx);bubs={};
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
 scene=null;sparks=[];rings=[];leaves=[];F={};bubs={};host=null;shake=0;slow=0;
};
window.Arena=A;
})();
