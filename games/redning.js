/* Redningsbilerne: vælg, hvem der skal hjælpe. Mekanik: vælg en løsning (alle virker) */
MINI.redning=(()=>{
const TOWER=VB(140,300,'<path d="M20 90H120V296H20Z" fill="#e8a27c"/><path d="M96 90H120V296H96Z" fill="#c9805a"/><path d="M10 94L70 10L130 94Z" fill="#4a7fe0"/><path d="M52 296V240Q52 222 70 222T88 240V296Z" fill="#8a4b5e"/><circle cx="70" cy="140" r="36" fill="#fff" stroke="#ffd83d" stroke-width="8"/>'+at(0,60,.7,eyes(98,14,7)+line('M88 118Q100 130 112 118')));
const HYD=VB(100,140,'<path d="M24 50Q24 14 50 14T76 50V120H24Z" fill="#e5433d"/><path d="M60 18Q76 26 76 50V120H60Z" fill="#b53630"/><path d="M14 116H86V134H14Z" fill="#b53630"/><path d="M6 62H24V84H6ZM76 62H94V84H76Z" fill="#ffd83d"/><path d="M40 4H60V16H40Z" fill="#ffd83d"/>'+at(-7,0,.57,eyes(100,18,9)+cheeks(118,32)+line('M88 120Q100 130 112 120')));
const BIN=VB(120,140,'<path d="M14 34H106L96 136H24Z" fill="#7a8aa8"/><path d="M80 34H106L96 136H78Z" fill="#5f6d8a"/><path d="M36 50L42 122M60 50V122M84 50L78 122" stroke="#5f6d8a" stroke-width="6"/>');
const LID=VB(130,40,'<path d="M4 36Q10 12 65 12T126 36Z" fill="#9aabc4"/><path d="M52 14Q52 2 65 2T78 14Z" fill="#7a8aa8"/>');
const FLAME=VB(160,200,'<path d="M80 6Q120 60 128 90Q138 80 134 62Q160 100 148 144Q136 194 80 194T12 144Q2 100 30 66Q34 88 46 92Q46 50 80 6Z" fill="#ff6a4d"/><path d="M82 70Q104 100 112 126Q122 182 80 184T44 134Q50 106 82 70Z" fill="#ffb02e"/><path d="M80 120Q100 146 94 166Q90 180 80 180T64 166Q62 144 80 120Z" fill="#fff1a8"/>'+at(-20,40,1,eyes(80,20,8)+line('M90 98Q100 106 110 98')));
const LOGS=VB(200,60,'<path d="M10 34L180 12L186 34L16 56Z" fill="#8a5a36"/><path d="M190 34L20 12L14 34L184 56Z" fill="#a86b3c"/>');
const BALS=VB(200,200,line('M60 90L100 196M100 80V196M140 90L100 196','#fff',4)+ball(56,58,42,48,'#ff5f7e','#d8405f')+ball(144,58,42,48,'#58aef2','#2f78c9')+ball(100,50,44,50,'#ffd83d','#eeb512')+at(0,-30,1,eyes(76,15,7)+line('M90 92Q100 102 110 92')));
const PR=['kat','ild','bil','bal'],NAVN={brand:'brand',politi:'politi',is:'is',grav:'grav'},DRV={brand:'hund',politi:'ko',is:'and',grav:'froe'};
let st,t0,prob,plist,cars,sel,solved,rd,CW,px,idle,tod,bird,L;
const to=s=>{st=s;t0=now},carS=k=>VB(300,210,at(150,106,1,BIL[k].full(DRV[k])));
function layout(){L=W>H;rd=H*(L?.62:.6);CW=Math.min(W*(L?.21:.31),H*.36);px=W*(L?.6:.68)}
const slotX=i=>W*(i+.5)/3,slotY=()=>H*(L?.95:.9);
function sirene(k){k=='brand'?[0,.35,.7,1.05].forEach((a,i)=>voice({f:[[0,i%2?440:587]],len:.33,at:a,type:'triangle',filt:2500,vol:.4})):k=='politi'?voice({f:[[0,520],[.3,900],[.6,520],[.9,900],[1.2,520]],len:1.3,type:'triangle',filt:2600,vol:.36}):k=='is'?[659,784,1047,784,880,1047,1319].forEach((f,i)=>note(f,i*.16,.3,.24)):(voice({f:[[0,150]],len:.4,filt:700,vol:.5}),voice({f:[[0,190]],len:.4,at:.5,filt:700,vol:.5}))}
function nyt(){if(!plist.length)plist=[...PR].sort(()=>Math.random()-.5);prob=plist.pop();sel=null;idle=0;cars=['brand','politi',Math.random()<.5?'is':'grav'].sort(()=>Math.random()-.5).map((k,i)=>({k,i,t:now+.3+i*.12}));to('hop');K.om(700,()=>hjaelp())}
function hjaelp(){({kat:SAY.kat,ild:()=>{[0,.1,.25].forEach(a=>hiss(a,.09,1800,.3))},bil:()=>[0,.3].forEach(a=>voice({f:[[0,330],[.2,280]],len:.22,at:a,type:'square',filt:1200,vol:.3})),bal:SAY.gris})[prob]()}
function start(){
 solved=0;plist=[];tod=0;layout();const T=(id,svg,f,tap,x)=>K.ting(Object.assign({id,svg,at:f,tap},x));
 T('sol',SUN,()=>[W*.85,H*(.11+tod*.5),Math.min(W,H)*.2,Math.sin(now*.6)*.1],SOL_T);T('maane',MOON,()=>[W*.85,H*(-.25+tod*.37),Math.min(W,H)*.17],t=>{note(392,0,.4,.3);note(523,.2,.5,.3)});
 T('sk',CLOUD,()=>[(now*7+W*.3)%(W*1.4)-W*.2,H*.12,Math.min(W*.3,150)],SKY_T,{over:SKY_O});
 const cols=['#ffd9a0','#c4e6ff','#ffc2d6','#cdeeb4'];const n=L?4:3;
 for(let i=0;i<n;i++){const k=['kat','faar','gris','hest'][i];K.ting({id:'hus'+i,svg:HOUSE(cols[i]),at:()=>[W*(L?[.08,.24,.8,.94][i]:[.12,.43,.9][i]),rd-H*.045,CW*(L?.8:.95)*[1,.86,.94,.9][i]],ay:1,tap:()=>{FX.door();K.om(300,()=>SAY[k]())},over:(t,a)=>{if(a<2.6){const u=Math.min(1,a/.3)*Math.min(1,(2.6-a)/.3),c=K.c;c.save();c.beginPath();c.rect(t.x-t.w*.3,t.y-t.h*.455,t.w*.6,t.h*.14);c.clip();for(const s of[-1,1])K.pet(k,t.x+s*t.w*.22,t.y-t.h*.3+t.w*.34*(1.3-u*.75),t.w*.34);c.restore()}}})}
 T('ur',TOWER,()=>[W*(L?.4:.27),rd-H*.04,CW*.52],()=>[0,.6,1.2].forEach(a=>{note(392,a,.6,.35);note(523,a,.6,.2)}),{ay:1,over:t=>{const c=K.c,x=t.x,y=t.y-t.h*(1-140/300);c.strokeStyle='#40354b';c.lineCap='round';c.lineWidth=t.w*.035;for(const[r,v]of[[.2,now*.9],[.14,now*.12]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(v)*t.w*r,y-Math.cos(v)*t.w*r);c.stroke()}}});
 T('hyd',HYD,()=>[W*(L?.7:.93),rd+H*.13,CW*.2],t=>{LYT.splash()},{ay:1,layer:1,over:(t,a)=>{if(a<1.6)for(let i=0;i<4;i++)K.ps.push({x:t.x-t.w*.4,y:t.y-t.h*.5,vx:-R(60,260),vy:-R(160,380),g:700,r:R(3,7),c:pick(['#5aa9f0','#8fd0ff','#fff']),l:1.1,t:0})}});
 K.ting({id:'spand',svg:null,at:()=>[W*.08,rd+H*.13,CW*.27],ay:1,layer:1,hh:t=>t.w*1.17,tap:()=>{FX.boing();K.om(250,()=>FX.mus())},cd:2.2,over:(t,a)=>{const u=a<2.2?Math.min(1,a/.25)*Math.min(1,(2.2-a)/.25):0;K.pet('mus',t.x,t.y-t.w*.15-u*t.w*.72,t.w*.75);K.dw(K.sp('spand',BIN,t.w),t.x,t.y);K.dw(K.sp('laag',LID,t.w*1.08),t.x,t.y-t.w*1.02-u*t.w*.75,.5,.5,u*.3+Math.sin(a*14)*u*.1)}});
 for(let i=0;i<3;i++)K.ting({id:'fugl',svg:BIRD,at:t=>{const a=now-t.t,f=a<3.4;return[W*(.5+i*.09)+(f?Math.sin(a*2+i)*W*.2*bump(a,3.4):0),rd-H*(L?.52:.4)-(f?bump(a,3.4)*H*.22:0)-Math.abs(Math.sin(now*3+i))*2,CW*.17]},cd:3.4,ay:1,tap:()=>{FX.bird();for(const b of K.things)if(b.id=='fugl')b.t=Math.max(b.t,now-R(0,.2))}});
 nyt();
}
function vaelg(c){if(st!='vent')return;sel=c;c.t=now;to('koer');sirene(c.k);K.om(1300,()=>speak(({brand:'Brandbil',politi:'Politibil',is:'Isbil',grav:'Gravko'})[c.k]))}
const maal=()=>({kat:[px,rd-CW*1.02],ild:[px,rd-CW*.25],bil:[px,rd-CW*.12],bal:[px,rd-Math.min(CW*.95,rd*.4)-CW*.3]})[prob];
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;tod+=(solved/4-tod)*Math.min(1,dt);const m=clamp(tod*1.15-.1),mix=(p,q)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(p.substr(i,2),16)*(1-m)+parseInt(q.substr(i,2),16)*m))+')';
 if(st=='hop'&&now-t0>1){to('vent')}if(st=='koer'&&now-t0>1.5){to('hj')}if(st=='hj'&&now-t0>2.3){to('glad');solved++;LYT.op();K.puff(maal()[0],maal()[1],22,COL,1.4);if(prob=='kat')K.om(500,SAY.kat);if(prob=='bal')K.om(500,()=>{popS();K.om(120,popS)});K.om(700,()=>SAY[DRV[sel.k]]())}
 if(st=='glad'&&now-t0>3){to('vaek')}if(st=='vaek'&&now-t0>1.5){if(solved>=4){to('parade');LYT.fest();sirene('brand');K.om(1600,()=>sirene('is'));K.om(3000,()=>sirene('politi'))}else nyt()}if(st=='parade'&&now-t0>7.5){solved=0;nyt()}
 K.sky(mix('#58bdf0','#1b2560'),mix('#dff6fb','#e08a8f'),rd);if(m>.4)K.stjerner((m-.4)*1.5);K.bakke(mix('#a5dc8f','#3c5a78'),rd-H*.09,H*.03,.013);
 c.strokeStyle='#40354b';c.lineWidth=2;c.beginPath();c.moveTo(0,rd-H*(L?.5:.385));c.quadraticCurveTo(W*.5,rd-H*(L?.54:.415)+14,W,rd-H*(L?.5:.385));c.stroke();
 K.tegn(0);
 c.fillStyle=mix('#d9d3c7','#8f87a0');c.fillRect(0,rd-H*.05,W,H);c.fillStyle='#ffffff50';for(let i=0;i<9;i++)c.fillRect(i*W/8,rd-H*.05,3,H*.05);c.fillStyle=mix('#747a92','#4a4d6b');c.fillRect(0,rd,W,H*.115);c.fillStyle='#ffffffcc';for(let x=-20;x<W;x+=62)c.fillRect(x,rd+H*.054,36,5);
 c.fillStyle=mix('#7cc95f','#2f6362');c.fillRect(0,rd+H*.115,W,H);const ty=slotY();for(let i=0;i<3;i++){c.fillStyle=mix('#8d93a8','#5c6080');c.beginPath();c.roundRect(slotX(i)-CW*.5,ty-CW*.52,CW,CW*.62,14);c.fill();c.strokeStyle='#ffffffb0';c.lineWidth=4;c.stroke()}
 // problemet
 const g=st=='glad'||st=='vaek',ga=g?(st=='vaek'?3+a:a):0,ry=rd+H*.03,carX=()=>W*(L?.36:.25),hop=ease((now-t0)/.5),pin=st=='hop'?ease((a-.1)/.5):1;
 const sees=st!='parade';
 if(sees){c.save();if(pin<1){c.translate(px,ry);c.scale(pin,pin);c.translate(-px,-ry)}
 const katpaa=()=>{};
 if(prob=='kat'){K.dw(K.sp('traeR',TREE,CW*.8),px,ry,.5,1,g?0:Math.sin(now*8)*.008);if(!g)K.pet('kat',px,ry-CW*.93,CW*.36,{r:Math.sin(now*5)*.06})}
 if(prob=='ild'){const k=g?Math.max(0,1-ga/.7):st=='hj'?1-a/2.3*.6:1;K.dw(K.sp('logs',LOGS,CW*.6),px,ry);if(k>0){K.dw(K.sp('flam',FLAME,CW*.46),px,ry-CW*.08,.5,1,Math.sin(now*9)*.05,k*(1+Math.sin(now*17)*.05),k*(1+Math.sin(now*13)*.08));if(Math.random()<.35)K.ps.push({x:px+R(-10,10),y:ry-CW*.6*k,vx:R(-20,20),vy:-R(50,110),g:-20,r:R(6,12),c:'#8f8a9a90',l:1.3,t:0,grow:1})}else K.pet('kylling',px,ry-CW*.02-Math.abs(Math.sin(now*6))*CW*.12,CW*.34)}
 if(prob=='bil'){const o=g?Math.max(0,ga-1.1):0,j=g?bump(ga,.6):0,s=K.sp('racr',VB(300,210,at(150,106,1,BIL.racer.full('hest'))),CW*.78);K.dw(s,px+o*o*W*.9,ry-j*CW*.3,.5,1,g?-j*.4:.09+Math.sin(now*22)*.012);if(!g&&Math.random()<.3)K.ps.push({x:px+CW*.28,y:ry-CW*.25,vx:R(-20,20),vy:-R(60,120),g:-20,r:R(5,10),c:'#8f8a9aa0',l:1.1,t:0,grow:1})}
 if(prob=='bal'){const h=g?Math.max(0,1-ease(ga/1)):1,y=ry-h*(Math.min(CW*.95,rd*.4)+Math.sin(now*2)*10);if(!g||ga<1)K.dw(K.sp('bals',BALS,CW*.55),px,y-CW*.33,.5,1,Math.sin(now*1.5)*.06);K.pet('gris',px,y-(g&&ga>1?Math.abs(Math.sin(now*6))*CW*.12:0),CW*.42,{r:h>0?Math.sin(now*6)*.12:0})}
 c.restore()}
 // bilerne
 for(const q of cars){let x=slotX(q.i),y=ty,s=1,r=0,b=now-q.t;if(st=='parade')break;if(st=='hop'){y+=(1-ease((now-q.t)/.4))*H*.3}
  if(q==sel){const e=st=='koer'?ease(a/1.5):1;const x1=carX();x+=(x1-x)*e;y+=(ry+H*.045-y)*e;if(st=='koer'){y-=Math.sin(e*Math.PI)*H*.02+Math.abs(Math.sin(now*20))*2;r=-Math.sin(e*Math.PI)*.12}if(st=='glad')y-=Math.abs(Math.sin(now*6))*CW*.1;if(st=='vaek')x+=a*a*W*.8;s=1+e*.12}
  else y-=st=='vent'?Math.abs(Math.sin(now*3+q.i*1.1))*CW*.035:0;
  const j=K.jig(q.t,.12);K.oval(x,y,CW*.45*s,CW*.05,'#00000025');K.dw(K.sp('b'+q.k,carS(q.k),CW*.96),x,y,.5,1,r,s*(1+j),s*(1-j));q.x=x;q.y=y;
  if(q==sel){const V=BIL[q.k];if(V.light&&st!='vaek'||q.k=='brand'){const n=(now*7|0)%2,kx=CW*.96/300*s,lx=x+(V.light[0]-150)*kx,ly=y-(210-V.light[1]-6)*kx;for(const g1 of[14,34]){c.globalAlpha=g1==14?.85:.25;K.dot(lx,ly,g1*kx*1.6,n?'#ff5a4d':'#4aa8f0')}c.globalAlpha=1}
   if(st=='hj'){const[mx,my]=maal(),ox=x+CW*.12,oy=y-CW*.55;
    if(q.k=='brand'&&(prob=='kat'||prob=='bal')){const e=ease(a/.8),X=ox+(mx-ox-CW*.1)*e,Y=oy+(my-oy+CW*.12)*e;c.strokeStyle='#e9eef4';c.lineWidth=CW*.03;const nx=-(Y-oy),ny=X-ox,nl=Math.hypot(nx,ny)||1,dx=nx/nl*CW*.05,dy=ny/nl*CW*.05;c.beginPath();c.moveTo(ox+dx,oy+dy);c.lineTo(X+dx,Y+dy);c.moveTo(ox-dx,oy-dy);c.lineTo(X-dx,Y-dy);for(let i=1;i<9;i++){const w=i/9;c.moveTo(ox+(X-ox)*w+dx,oy+(Y-oy)*w+dy);c.lineTo(ox+(X-ox)*w-dx,oy+(Y-oy)*w-dy)}c.stroke();if(a>.8)K.pet('hund',ox+(mx-ox-CW*.1)*Math.min(1,(a-.8)/1),oy+(my-oy+CW*.12)*Math.min(1,(a-.8)/1),CW*.26)}
    else if(a<1.9){const T=.62,N={brand:3,politi:1,is:.25,grav:.7}[q.k];for(let i=0;i<Math.ceil(N);i++)if(Math.random()<N){const vx=(mx-ox)/T,vy=(my-oy)/T-H*.5*T;K.ps.push({x:ox,y:oy,vx:vx+R(-20,20),vy:vy+R(-20,20),g:H,r:q.k=='is'?R(9,13):R(4,8),c:pick({brand:['#5aa9f0','#8fd0ff','#fff'],politi:['#ff5f7e','#ffb0bf'],is:['#ff9ec4','#fff4e4','#a8704a','#a8e6cf'],grav:['#8a5c3a','#a87448']}[q.k]),l:T,t:0,h:q.k=='politi'})}if(q.k=='brand'&&(a*8|0)!=((a-dt)*8|0))hiss(0,.14,1500,.25);else if((a*5|0)!=((a-dt)*5|0))q.k=='grav'?LYT.dunk(1.4):note(pick(SCALE),0,.12,.2)}}}}
 // katten hopper ned på biltaget
 if(prob=='kat'&&g&&sel){const e=clamp(ga/.7),x0=px,y0=ry-CW*.93,x1=sel.x,y1=sel.y-CW*.66;K.pet('kat',x0+(x1-x0)*e,y0+(y1-y0)*e-Math.sin(e*Math.PI)*CW*.35,CW*.36,{r:(1-e)*0-e*(e<1?6.283:0)})}
 if(st=='glad'&&a<2.6&&Math.random()<.12)K.puff(sel.x,sel.y-CW*.5,1,['#ff5f7e'],.7,{h:1,g:-40,l:1.2});
 if(st=='parade'){['brand','politi','is','grav'].forEach((k,i)=>{const x=-CW*.6+a*W*(L?.3:.42)-i*CW*1.05,y=ry+H*.045-Math.abs(Math.sin(now*6+i))*CW*.06;K.dw(K.sp('b'+k,carS(k),CW*.96),x,y,.5,1,Math.sin(now*8+i)*.03,1.12,1.12);const V=BIL[k];if(V.light)K.dot(x+(V.light[0]-150)*CW*.96/300*1.12,y-(204-V.light[1])*CW*.96/300*1.12,CW*.07,(now*7+i|0)%2?'#ff5a4dd0':'#4aa8f0d0')});K.konfetti();['kat','gris','hest','faar','kylling'].forEach((k,i)=>K.pet(k,W*(.1+i*.2),ty-Math.abs(Math.sin(now*6+i))*CW*.18+H*.3*(1-ease(a/.6)),CW*.5))}
 K.tegn(1);K.parts(dt);
 if(st=='vent'&&idle>4){const i=(now/1.1|0)%3;K.haand(slotX(i),ty-CW*.3+Math.abs(Math.sin(now*2.86))*10)}
}
return K.spil({start,layout,frame,down(x,y){idle=0;if(st=='vent')for(const q of cars)if(Math.abs(q.x-x)<CW*.52&&Math.abs(q.y-CW*.35-y)<CW*.55)return vaelg(q);
 const m=maal();if(prob&&Math.hypot(x-px,y-(m[1]+rd)/2)<CW*.6&&(st=='vent'||st=='hop')){hjaelp();K.puff(px,m[1],5,['#fff'],.5);return}
 if(sel&&st!='parade'&&Math.hypot(x-sel.x,y-sel.y+CW*.3)<CW*.5){sirene(sel.k);sel.t=now;return}
 if(!K.ramt(x,y)){note(pick(SCALE),0,.3,.2);K.puff(x,y,6,COL,.5)}},dbg:()=>({st,prob,solved,cars})})
})();
