/* Badetid: gnid mudderet af dyret. Mekanik: gnid */
MINI.bad=(()=>{
const TUB='<svg viewBox="0 0 400 176"><path d="M52 150L40 174H66L78 156ZM348 150L360 174H334L322 156Z" fill="#ffb02e"/><path d="M14 26H386Q378 158 304 162H96Q22 158 14 26Z" fill="var(--tub)"/><path d="M386 26Q378 158 304 162H230Q340 150 346 26Z" fill="#000" opacity=".12"/><path d="M44 52Q50 112 82 132" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="11" stroke-linecap="round"/><rect y="8" width="400" height="28" rx="14" fill="#fff"/><path d="M8 26Q200 34 392 26Q390 36 382 36H18Q10 36 8 26Z" fill="#d5e2ee"/><g class="face">'+at(100,-2,1,eyes(88,24,9)+cheeks(108,40)+line('M86 108Q100 122 114 108'))+'</g></svg>';
const BACK='<svg viewBox="0 0 400 70"><ellipse cx="200" cy="38" rx="198" ry="30" fill="#e6eff6"/><ellipse cx="200" cy="42" rx="182" ry="24" fill="var(--wat)"/></svg>';
const FOAMROW='<svg viewBox="0 0 400 60">'+Array.from({length:15},(_,i)=>ball(20+i*26,34+Math.sin(i*2.3)*7,20+(i*7%9),18+(i*5%8),'#fff','#cfe6f7')).join('')+'</svg>';
const PLUG='<svg viewBox="0 0 60 120">'+line('M30 0V72','#b9c4d2',7)+line('M30 6V70','#eef3f8',3)+ball(30,90,22,22,'#ff6a4d','#c43d2b')+line('M22 88Q30 96 38 88','#7c1f14',4)+'</svg>';
const DUCK=wrap('<path d="M150 130Q196 128 190 90Q168 110 146 104Z" fill="#eeb512"/>'+ball(104,140,64,40,'#ffd83d','#eeb512')+ball(78,84,42,40,'#ffd83d','#eeb512')+eye(66,76,7)+eye(92,76,7)+'<path d="M50 92Q72 82 92 94Q74 114 50 104Z" fill="#ff8a2e"/>'+line('M104 132Q130 150 148 126','#eeb512',8));
const TAP='<svg viewBox="0 0 140 120"><path d="M130 120V70Q130 34 92 34H60Q26 34 26 66V80H54V70Q54 62 64 62H92Q102 62 102 74V120Z" fill="#c3cfdc"/><path d="M130 120V70Q130 34 92 34H84Q118 40 118 74V120Z" fill="#9aabbd"/><path d="M78 34V16" stroke="#9aabbd" stroke-width="12"/><rect x="50" y="4" width="56" height="18" rx="9" fill="#ff6a4d"/></svg>';
const WIN='<svg viewBox="0 0 200 200"><rect x="6" y="6" width="188" height="188" rx="30" fill="#fff"/><clipPath id="wc"><rect x="22" y="22" width="156" height="156" rx="16"/></clipPath><g clip-path="url(#wc)"><rect x="22" y="22" width="156" height="156" fill="#8fdcff"/><path d="M10 150Q70 104 130 146T210 140V190H10Z" fill="#7cc95f"/><g class="wsun">'+at(76,34,.42,SUN.replace(/<\/?svg[^>]*>/g,''))+'</g><g class="wn"><rect x="22" y="22" width="156" height="156" fill="#27306f"/><path d="M10 150Q70 104 130 146T210 140V190H10Z" fill="#2f6362"/>'+at(84,34,.42,MOON.replace(/<\/?svg[^>]*>/g,''))+E(44,54,3,3,'#fff')+E(64,96,3,3,'#fff')+E(160,118,3,3,'#fff')+'</g></g><path d="M100 20V180M20 100H180" stroke="#fff" stroke-width="10"/></svg>';
const MIRROR=wrap('<circle cx="100" cy="100" r="92" fill="#ffb02e"/><circle cx="100" cy="100" r="76" fill="#d9f1fb"/><path d="M58 128L128 52M88 140L144 80" stroke="#fff" stroke-width="12" stroke-linecap="round"/><g class="fog"><circle cx="100" cy="100" r="76" fill="#f2f8fb"/><circle cx="76" cy="84" r="8" fill="#8fc9e6"/><circle cx="124" cy="84" r="8" fill="#8fc9e6"/><path d="M64 112Q100 152 136 112" fill="none" stroke="#8fc9e6" stroke-width="11" stroke-linecap="round"/></g>');
const SHELF='<svg viewBox="0 0 200 160"><path d="M6 132H194V148H6Z" fill="#c98a4b"/><path d="M24 148l14 12h10V148ZM176 148l-14 12h-10V148Z" fill="#9a6338"/><g class="b1"><path d="M26 66Q26 52 40 52H62Q76 52 76 66V132H26Z" fill="#ff7fb0"/><path d="M42 34H60V52H42Z" fill="#fff"/>'+at(-9,8,.6,eyes(140,16,9)+line('M90 158Q100 168 110 158'))+'</g><g class="b2"><path d="M90 84H128V132H90Z" fill="#8be36a"/><path d="M98 66H120V84H98Z" fill="#fff"/></g><g class="b3"><path d="M142 72Q160 52 178 72V132H142Z" fill="#8f7bf0"/><path d="M152 46H168V62H152Z" fill="#ffd83d"/></g></svg>';
const TOWEL='<svg viewBox="0 0 160 220"><path d="M4 14H156" stroke="#9aabbd" stroke-width="12" stroke-linecap="round"/><g class="owl">'+at(4,10,.76,OWL.replace(/<\/?svg[^>]*>/g,''))+'</g><g class="cloth"><path d="M20 10H140V196Q130 208 120 196T100 196T80 196T60 196T40 196T20 196Z" fill="#ffa53d"/><path d="M108 10H140V196Q130 208 120 196L108 196Z" fill="#e0801f"/><path d="M20 60H140M20 150H140" stroke="#fff1dd" stroke-width="11"/></g></svg>';
const SHOWER='<svg viewBox="0 0 200 260"><path d="M92 -900H108V190H92Z" fill="#c3cfdc"/><path d="M30 246Q30 186 100 186T170 246Z" fill="#c3cfdc"/><path d="M118 188Q170 196 170 246H140Q142 206 118 188Z" fill="#9aabbd"/><rect x="24" y="240" width="152" height="16" rx="8" fill="#eef3f8"/>'+at(0,136,1,eyes(84,18,7)+line('M90 96Q100 105 110 96'))+'</svg>';
const SPONGE='<svg viewBox="0 0 200 140"><rect x="8" y="16" width="184" height="112" rx="34" fill="#eeb512"/><rect x="8" y="10" width="178" height="104" rx="34" fill="#ffd83d"/>'+[[40,36,9],[150,30,7],[164,84,10],[34,88,7],[100,24,5]].map(p=>E(p[0],p[1],p[2],p[2]*.8,'#eeb512')).join('')+at(0,-22,1,eyes(80,24,9)+cheeks(98,40)+line('M86 100Q100 114 114 100'))+'</svg>';
const CSS='<style>#bad{background:#aee3ea;--tub:#ff9ec4;--wat:#7fd4f5}#bad .wall{position:absolute;inset:0 0 20% 0;background:repeating-linear-gradient(0deg,#ffffff70 0 4px,#fff0 4px 64px),repeating-linear-gradient(90deg,#ffffff70 0 4px,#fff0 4px 64px),#aee3ea}#bad .band{position:absolute;left:0;right:0;bottom:20%;height:7%;background:#5cc0cf}#bad .floor{position:absolute;inset:80% 0 0 0;background:conic-gradient(#ffe2b8 25%,#f6cf9b 0 50%,#ffe2b8 0 75%,#f6cf9b 0) 0 0/88px 60px}#bad .dim{position:absolute;inset:0;background:#141a5c;opacity:0;transition:opacity 1s;pointer-events:none}#bad.nat .dim{opacity:.38}#bad path{transition:fill .8s}.wn,.fog,.owl{opacity:0;transition:opacity .7s}#bad.nat .wn,.on .fog,.on .owl{opacity:1}.cloth{transition:transform .5s cubic-bezier(.3,1.5,.6,1);transform-origin:50% 5%}.on .cloth{transform:scaleY(.3)}.wrapc canvas{position:absolute;inset:0;width:100%;height:100%}.b1,.b2,.b3{transform-box:fill-box;transform-origin:50% 100%}.on .b1{animation:bh .5s 3}.on .b2{animation:bh .5s .12s 3}.on .b3{animation:bh .5s .24s 3}@keyframes bh{40%{transform:translateY(-22px) scale(.94,1.08) rotate(5deg)}80%{transform:scale(1.08,.9)}}</style>';
const COLS=[['#ff9ec4','#7fd4f5'],['#8f9cf5','#ffd0e6'],['#7bd28a','#fff0a0'],['#ffb75e','#b9a4ff'],['#5fc4dd','#c4f29a']];
let root,o,st,t0,order=[],p=null,clean=[],ci=0,A=1,S=1,tubY=0,tw=1,cx=0,py=0,finger=null,idle=0,lastSq=0,sample,big=0,N=360,plugT=-99;
const FX2={
 squeak(){voice({f:[[0,R(620,900)],[.07,R(950,1300)]],len:.09,type:'sine',filt:5000,vol:.22});hiss(0,.08,3800,.1)},
 splash(){hiss(0,.5,900,.55);hiss(.05,.35,2200,.3);voice({f:[[0,300],[.2,90]],len:.22,type:'sine',filt:1500,vol:.5})},
 giggle(){[0,.11,.22,.33].forEach((a,i)=>voice({f:[[0,760+i%2*150],[.07,620]],len:.09,at:a,type:'triangle',filt:3500,vol:.28}))},
 drain(){voice({f:[[0,420],[.9,120]],len:1,type:'sine',filt:1500,vib:[14,60],vol:.45});hiss(0,.9,700,.25)}
};
const svgImg=(inner,cb)=>{const i=new Image();i.onload=()=>cb(i);i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200">'+inner+'</svg>')};
function item(k,html,cls){o[k]={d:mk(root,html,cls),t:-9}}
function lay(k,x,y,w,h){const q=o[k];Object.assign(q,{x,y,w,h:h||w});size(q.d,q.w,q.h)}
function layout(){
 if(!root)return;const land=W>H;tw=Math.min(W*.94,H*(land?1:.62));const th=tw*.44,bot=H*(land?.93:.86);tubY=bot-th;cx=W/2;A=land?H*.56:Math.min(W*.76,H*.42);py=tubY-A*.2;S=land?H*.24:W/4.7;
 lay('back',cx,tubY+tw*.03,tw*.98,tw*.17);lay('tub',cx,tubY+th/2,tw,th);lay('foam',cx,tubY+tw*.012,tw*.96,tw*.144);
 const w=land?H*.34:W*.31;
 if(land){lay('win',W*.2,H*.27,w);lay('mir',W*.09,H*.58,w*.7);lay('shelf',W*.85,H*.2,w*.95,w*.76);lay('towel',W*.9,H*.6,w*.62,w*.85)}
 else{lay('win',W*.5,H*.125,w);lay('mir',W*.16,H*.26,w*.8);lay('shelf',W*.84,H*.14,w*.9,w*.72);lay('towel',W*.86,H*.35,w*.68,w*.94)}
 lay('duck',cx-tw*.41,tubY-tw*.055,tw*.17);lay('tap',cx+tw*.42,tubY-tw*.06,tw*.2,tw*.171);lay('plug',cx+tw*.33,tubY+th*.42,tw*.075,tw*.15);
 lay('shower',cx,0,Math.min(A*.62,W*.5),Math.min(A*.62,W*.5)*1.3);lay('sponge',0,0,A*.3,A*.21);lay('hand',0,0,A*.2,A*.24);
 if(p)size(p.d,A);for(const c of clean)size(c.d,S);
}
function next(){
 if(!order.length)order=[...KEYS].sort(()=>Math.random()-.5);const k=order.pop();
 const d=mk(root,wrap(PETS[k].svg)+'<canvas></canvas><canvas></canvas>','wrapc');root.insertBefore(d,o.tub.d);const[c1,c2]=d.querySelectorAll('canvas');for(const c of[c1,c2])c.width=c.height=N;
 p={k,d,m:c1.getContext('2d'),f:c2.getContext('2d'),x:W+A,y:py,left:1};size(d,A);st='in';t0=now;idle=0;d.style.visibility='hidden';
 const me=p;svgImg(PETS[k].svg,img=>{const m=me.m,q=N/200;
  for(let i=0;i<46;i++){m.fillStyle=pick(['#8a5a36','#7a4c2b','#946440']);m.beginPath();m.ellipse(R(20,180)*q,R(8,152)*q,R(13,25)*q,R(11,21)*q,R(0,3),0,7);m.fill()}
  m.fillStyle='#5f3a20';for(let i=0;i<26;i++){m.beginPath();m.arc(R(30,170)*q,R(15,145)*q,R(2,5)*q,0,7);m.fill()}
  m.globalCompositeOperation='destination-in';m.drawImage(img,0,0,N,N);m.globalCompositeOperation='destination-out';
  for(const e of PETS[me.k].svg.matchAll(/class="eye"><circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)){m.beginPath();m.arc(e[1]*q,e[2]*q,e[3]*q*1.35,0,7);m.fill()}
  m.fillRect(0,N*.7,N,N*.3);me.total=amount(me);me.ready=1;d.style.visibility='visible';t0=now});
 const c=COLS[ci++%COLS.length];recolor(c);
}
function recolor(c){root.style.setProperty('--tub',c[0]);root.style.setProperty('--wat',c[1])}
function amount(q){sample.clearRect(0,0,30,30);sample.drawImage(q.m.canvas,0,0,30,30);const d=sample.getImageData(0,0,30,30).data;let s=0;for(let i=3;i<d.length;i+=4)s+=d[i];return s}
function rub(x,y,tapped){
 if(!p||st!='rub')return;const lx=(x-(p.x-A/2))/A*N,ly=(y-(p.y-A/2))/A*N,m=p.m,f=p.f,L=finger.l||[lx,ly];
 if(lx<-40||lx>N+40||ly<-40||ly>N*.86){finger.l=null;return}
 m.globalCompositeOperation='destination-out';m.lineCap='round';m.lineWidth=N*(tapped?.3:.2);m.beginPath();m.moveTo(L[0],L[1]);m.lineTo(lx+.1,ly);m.stroke();
 const dist=Math.hypot(lx-L[0],ly-L[1]);finger.l=[lx,ly];finger.sum=(finger.sum||0)+dist;
 if(tapped||finger.sum>N*.05){finger.sum=0;for(let i=0;i<(tapped?6:2);i++){const r=N*R(.025,.06),a=lx+N*R(-.09,.09),b=ly+N*R(-.08,.08);if(b>N*.72||b-r<N*.02||Math.hypot((a-N/2)/(N*.42),(b-N*.45)/(N*.44))>1)continue;f.globalAlpha=.95;f.fillStyle='#c5e2f6';f.beginPath();f.arc(a,b,r,0,7);f.fill();f.fillStyle='#fff';f.beginPath();f.arc(a-r*.12,b-r*.14,r*.84,0,7);f.fill()}
  if(Math.random()<.5)parts.push({x:x+R(-20,20),y,vx:R(-60,60),vy:R(-120,-40),r:B*R(.03,.07),c:pick(['#fff','#e4f4ff']),l:1.1,t:0,gr:60})}
 if(now-lastSq>.15){lastSq=now;FX2.squeak();p.wig=now;if(++big%9==0)FX2.giggle();p.check=1}
 idle=0;
}
function burst2(x,y,n){burst(x,y,n,['#7fd4f5','#bfeaff','#fff'],1.4,B*2)}
function to(s){st=s;t0=now}
function finish(){to('rinse');p.m.globalCompositeOperation='source-over';hiss(.3,2,2600,.22);hiss(.3,2,5200,.12);[784,880,988,1047].forEach((h,i)=>note(h,i*.09))}
function frame(dt){
 if(!root)return;idle+=dt;const a=now-t0;
 for(const k in o){const q=o[k],b=now-q.t,j=b<.8?Math.sin(b*22)*.13*(1-b/.8):0;if(['shower','sponge','hand'].includes(k))continue;
  let y=q.y,r=0;if(k=='duck'){y+=Math.sin(now*2)*2;r=Math.sin(now*1.6)*.05;if(b<.7){y-=Math.sin(b/.7*Math.PI)*q.w*.9;r=b/.7*6.283}}if(k=='towel')r=Math.sin(now*1.1)*.02;if(k=='foam')y+=Math.sin(now*1.8)*2;if(k=='plug')y+=b<.5?-Math.sin(b/.5*Math.PI)*q.h*.4:0;
  put(q.d,q.x,y+q.h*j*.4,q.w,q.h,1+j,1-j,r)}
 {const b=now-o.tap.t;if(b<1.4&&Math.random()<.8)parts.push({x:o.tap.x-o.tap.w*.21,y:o.tap.y+o.tap.h*.2,vx:R(-8,8),vy:60,r:B*.045,c:'#7fd4f5',l:.45,t:0,gr:600,drop:1});if(now%3.4<dt)parts.push({x:o.tap.x-o.tap.w*.21,y:o.tap.y+o.tap.h*.2,vx:0,vy:10,r:B*.04,c:'#7fd4f5',l:.5,t:0,gr:500,drop:1})}
 // bruser
 {const s=o.shower,on=st=='rinse'&&a<2.5,k=st=='rinse'?Math.min(1,a/.35)*Math.min(1,Math.max(0,(2.8-a)/.3)):0,e=k*k*(3-2*k);s.k=e;const top=-s.h*.55,dn=Math.max(s.h*.1,py-A*.5-s.h*.45);put(s.d,cx,top+(dn-top)*e,s.w,s.h,1,1,on?Math.sin(now*14)*.03:0);s.d.style.visibility=e>0?'visible':'hidden';
  if(on&&a>.35)for(let i=0;i<4;i++)parts.push({x:cx+R(-.42,.42)*s.w,y:dn+s.h*.48,vx:R(-20,20),vy:H*.5,r:B*.045,c:pick(['#7fd4f5','#bfeaff']),l:Math.min(.8,A*.75/(H*.6)),t:0,gr:H*.6,drop:1})}
 let sx=1,sy=1,r=0;
 if(p&&p.ready){
  p.x=cx;p.y=py+Math.sin(now*2)*A*.008;const w=now-(p.wig??-9);
  if(st=='in'){const k=Math.min(1,a/1),e=k;p.x=W+A*.6+(cx-W-A*.6)*e;p.y=py-Math.sin(k*Math.PI)*H*.16;r=(1-k)*.5;if(k==1){to('rub');FX2.splash();burst2(cx-tw*.2,tubY,14);burst2(cx+tw*.2,tubY,14);p.land=now;setTimeout(()=>{if(p&&cur)SAY[p.k]?.()},350)}}
  if(w<.3){r+=Math.sin(now*26)*.035;sx+=Math.sin(now*30)*.015}
  const l=now-(p.land??-9);if(l<.5){const z=Math.sin(l/.5*Math.PI)*.14;sx+=z;sy-=z}
  if(st=='rub'&&p.check){p.check=0;p.left=amount(p)/p.total;if(p.left<.2)finish()}
  if(st=='rinse'){p.m.globalCompositeOperation='destination-out';p.m.globalAlpha=.07;p.m.fillRect(0,0,N,N);if(a>.5){const f=p.f;f.globalCompositeOperation='destination-out';f.globalAlpha=1;f.fillRect(0,0,N,N*Math.min(1,(a-.5)/1.6))}if(a>2.8){to('shake');[0,.12,.24,.36,.48,.6].forEach(t=>hiss(t,.1,1500,.3))}}
  if(st=='shake'){if(a<.95){r=Math.sin(a*46)*.2;sx=1+Math.sin(a*60)*.05;if(Math.random()<.9)burst(p.x+R(-.2,.2)*A,p.y+R(-.3,.1)*A,2,['#7fd4f5','#bfeaff'],1.9)}
   else{if(!p.poof){p.poof=1;p.d.querySelectorAll('canvas').forEach(c=>c.remove());popS();burst(p.x,p.y,26,['#fff','#ffd83d','#ffc2e2'],1.5);SAY[p.k]();setTimeout(()=>{if(cur)speak(PETS[k0].name)},900);const k0=p.k}
    const b=a-.95,z=b<.5?Math.sin(b/.5*Math.PI)*.22:0;sx=1.08+z;sy=1.08+z;r=Math.sin(b*8)*.06;if(b>1.7){to('out');p.sl=clean.length;root.insertBefore(p.d,o.sponge.d);FX.boing();burst2(cx,tubY,10)}}}
  if(st=='out'){const k=Math.min(1,a/.9),e=k*k*(3-2*k),z=1+(S/A-1)*e,q=slotB(p.sl);p.x=cx+(q.x-cx)*e;p.y=py+(q.y-py)*e-Math.sin(k*Math.PI)*H*.14;sx=sy=z;r=e*6.283;
   if(k==1){const c={k:p.k,d:p.d,i:p.sl,t:-9};size(c.d,S);clean.push(c);p=null;note(330,0,.12,.25);if(clean.length==4){to('party');song()}else next()}}
  if(p)put(p.d,p.x,p.y+A*(1-sy)*.4*(st=='out'?0:1),A,A,sx,sy,r)}
 // rene dyr
 if(st=='party'){if(!calm&&Math.random()<.4)parts.push({x:R(0,W),y:-10,vx:R(-30,30),vy:H*.2,r:B*R(.04,.07),c:pick(COL),l:3.5,t:0,gr:20,rot:R(0,6),sq:1});if(a>32*BEAT+.6)to('bye')}
 for(const c of[...clean]){const q=slotB(c.i),b=now-c.t;let y=q.y,x=q.x,rr=0,s2=1+Math.sin(now*2.4+c.i)*.02;if(b<.6){y-=Math.sin(b/.6*Math.PI)*S*.6;rr=b/.6*6.283}if(st=='party'){const f=a/BEAT+c.i%2;y-=Math.abs(Math.sin(f*Math.PI/2))*S*.4;rr=Math.sin(f*Math.PI/2)*.18}
  if(st=='bye'){const b=Math.max(0,a-c.i*.12);x+=(c.i<2?-1:1)*b*b*W;y-=Math.abs(Math.sin(b*9))*S*.25}c.x=x;c.y=y;put(c.d,x,y,S,S,s2,2-s2,rr)}
 if(st=='bye'&&a>1.7){for(const c of clean)c.d.remove();clean=[];next()}
 // svamp og hjælpehånd
 const s=o.sponge,h=o.hand,hint=st=='rub'&&idle>5&&!finger;let tx=cx-tw*.2,ty=tubY-s.h*.15;if(finger&&st=='rub'){tx=finger.x;ty=finger.y}else if(hint){tx=cx+Math.sin(now*4)*A*.24;ty=py-A*.02+Math.sin(now*2)*A*.08}
 s.x+=(tx-s.x)*Math.min(1,dt*(finger?30:7));s.y+=(ty-s.y)*Math.min(1,dt*(finger?30:7));put(s.d,s.x,s.y,s.w,s.h,1,1,finger||hint?Math.sin(now*14)*.12:Math.sin(now*1.5)*.04);
 h.d.style.visibility=hint?'visible':'hidden';put(h.d,s.x+h.w*.2,s.y+h.h*.6,h.w,h.h);
}
const slotB=i=>({x:W*(i+.5)/4,y:H-S*.53});
const hit=(k,x,y,m=1)=>{const q=o[k];return Math.abs(q.x-x)<q.w*.55*m&&Math.abs(q.y-y)<q.h*.55*m};
function on(k,ms){const q=o[k];q.t=now;q.d.classList.add('on');clearTimeout(q.to);q.to=setTimeout(()=>q.d.classList.remove('on'),ms)}
function down(x,y,id){
 for(const c of clean)if(Math.hypot(c.x-x,c.y-y)<S*.55){if(now-c.t>.6&&st!='party'){c.t=now;SAY[c.k]();burst(c.x,c.y,6,COL,.6)}return}
 if(hit('duck',x,y,1.1)){o.duck.t=now;SAY.and();burst2(o.duck.x,tubY,8);return}
 if(hit('tap',x,y,1)){if(now-o.tap.t>1.2){o.tap.t=now;hiss(0,1.3,1900,.3);FX.door()}return}
 if(hit('plug',x,y,1.4)){if(now-plugT>1.5){plugT=o.plug.t=now;FX2.drain();recolor(COLS[ci++%COLS.length]);o.tub.t=now;for(let i=0;i<10;i++)setTimeout(()=>{if(cur)parts.push({x:cx+R(-.4,.4)*tw,y:tubY,vx:0,vy:-R(60,160),r:B*R(.04,.1),c:'#ffffffcc',l:1.6,t:0,gr:-40})},i*90)}return}
 if(p&&st=='rub'&&Math.hypot(p.x-x,p.y-y)<A*.56&&y<tubY+A*.05||hit('sponge',x,y,.9)&&st=='rub'){finger={id,x,y};rub(x,y,true);return}
 if(hit('win',x,y)){o.win.t=now;const n=root.classList.toggle('nat');(n?[784,659,523,392]:[392,523,659,784]).forEach((h,i)=>note(h,i*.13,.4,.25));return}
 if(hit('mir',x,y)){on('mir',2600);hiss(0,.7,1600,.25);FX2.squeak();return}
 if(hit('shelf',x,y)){on('shelf',1900);[523,659,784].forEach((h,i)=>note(h,i*.12));for(let i=0;i<9;i++)parts.push({x:o.shelf.x-o.shelf.w*.25,y:o.shelf.y-o.shelf.h*.3,vx:R(-120,30),vy:R(-160,-40),r:B*R(.04,.1),c:pick(['#ffffffd0','#ffc2e2d0']),l:2,t:0,gr:-20});return}
 if(hit('towel',x,y)){on('towel',2300);setTimeout(()=>{if(cur)FX.owl()},350);return}
 if(hit('tub',x,y)){o.tub.t=now;FX.boing();burst2(x,tubY,8);return}
 finger={id,x,y};note(SCALE[nn++%6],0,.3,.2);burst(x,y,6,['#fff','#e4f4ff'],.5);
}
return{
 layout,frame,down,
 enter(){root=document.createElement('div');root.id='bad';root.className='mroot';root.innerHTML=CSS+'<div class="wall"></div><div class="band"></div><div class="floor"></div>';game.insertBefore(root,fx);o={};clean=[];p=null;finger=null;parts=[];
  sample=Object.assign(document.createElement('canvas'),{width:30,height:30}).getContext('2d',{willReadFrequently:true});
  item('win',WIN);item('mir',MIRROR);item('shelf',SHELF);item('towel',TOWEL);item('back',BACK);item('tap',TAP);item('shower',SHOWER);item('tub',TUB);item('foam',FOAMROW);item('plug',PLUG);item('duck',DUCK);const dim=document.createElement('div');dim.className='dim';root.appendChild(dim);item('sponge',SPONGE);item('hand',HAND);
  layout();o.sponge.x=cx;o.sponge.y=tubY;next()},
 leave(){root?.remove();root=null;p=null;clean=[];parts=[]},
 move(x,y,id){if(!finger||finger.id!=id)return;finger.x=x;finger.y=y;rub(x,y)},
 up(id){if(finger?.id==id)finger=null},
 get dbg(){return{st,left:p?.left,p,clean,o,A}}
}})();
