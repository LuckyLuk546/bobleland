/* Titte-bøh: træk dækket væk og find dyret. Mekanik: træk væk + huske */
MINI.titte=(()=>{
const TAEP=(c,d)=>VB(200,200,`<path d="M20 60Q30 14 100 14T180 60Q188 130 192 188Q176 200 164 188T136 188T108 188T80 188T52 188T24 188Q14 196 8 186Q14 120 20 60Z" fill="${c}"/><path d="M150 24Q176 34 180 60Q188 130 192 188Q176 200 164 188Q166 90 150 24Z" fill="${d}"/>`+[[60,60],[110,46],[150,84],[40,120],[92,104],[136,140],[70,160]].map(p=>E(p[0],p[1],10,10,'#fff')).join(''));
const HO=VB(200,190,ball(100,104,92,82,'#f2c14e','#d99e2b')+line('M100 104Q112 92 124 104T100 134T64 104T100 60T150 104T100 160T34 104T100 34','#c98a1e',7)+line('M20 176L8 190M50 186L44 196M160 182L172 194','#f2c14e',7));
const KAS=VB(200,190,'<path d="M10 40H190V184H10Z" fill="#d99a58"/><path d="M154 40H190V184H154Z" fill="#b87a3c"/><path d="M2 20H198V52H2Z" fill="#e8b070"/><path d="M84 20H116V84L108 76L100 84L92 76L84 84Z" fill="#f2dcb8"/>'+at(0,40,1,eyes(80,22,9)+line('M88 100Q100 112 112 100')));
const TOEN=VB(170,200,'<path d="M18 20H152Q174 100 152 184H18Q-4 100 18 20Z" fill="#a86b3c"/><path d="M118 20H152Q174 100 152 184H118Q134 100 118 20Z" fill="#85522b"/><path d="M12 48H158M6 100H164M12 152H158" stroke="#6b6f85" stroke-width="13"/><path d="M14 12H156V28H14Z" fill="#c98a5a"/>');
const COVER=[TAEP('#8f7bf0','#6a55d0'),HO,KAS,TOEN,TAEP('#ff7fb0','#e0588f')],CW_=[1.12,1.1,1,.92,1.12];
const LANT=VB(100,160,line('M50 0V40','#40354b',5)+'<path d="M24 54Q50 20 76 54Z" fill="#40354b"/><rect x="26" y="54" width="48" height="66" rx="10" fill="#fff1a8"/><rect x="18" y="118" width="64" height="16" rx="6" fill="#40354b"/>'+at(0,16,.5,eyes(142,18,8)+line('M88 164Q100 176 112 164')));
const EDD=VB(120,110,[[-1,20],[-1,42],[-1,64],[1,20],[1,42],[1,64]].map(([d,y])=>line(`M${60+d*20} ${50}Q${60+d*52} ${y-10} ${60+d*54} ${y+34}`,'#40354b',6)).join('')+ball(60,56,34,32,'#6b5a88','#4d3f66')+at(-40,-24,1,eyes(74,14,8)+cheeks(90,24)+line('M90 92Q100 102 110 92')));
const HOEN=VB(200,200,'<path d="M150 120Q196 60 186 130Q180 160 150 160Z" fill="#c96a3a"/>'+line('M88 176V194M116 176V194','#ffb02e',8)+ball(102,130,64,54,'#fff','#e2dbe8')+ball(76,74,38,38,'#fff','#e2dbe8')+'<path d="M56 40Q56 20 68 32Q74 14 82 32Q96 22 92 44Z" fill="#e5433d"/>'+eye(66,72,6)+eye(90,72,6)+'<path d="M62 84H92L76 100Z" fill="#ffb02e"/><path d="M72 100Q78 116 86 100Z" fill="#e5433d"/><path d="M100 120Q140 120 146 150Q110 168 92 142Z" fill="#e2dbe8"/>');
const REDE=VB(200,80,'<path d="M8 24Q100 60 192 24Q184 76 100 76T8 24Z" fill="#d99e2b"/>'+line('M14 32Q100 66 186 32M30 50Q100 76 170 50','#f2c14e',8));
const SPAND=VB(120,120,'<path d="M10 20H110L96 114H24Z" fill="#45b8d8"/><path d="M84 20H110L96 114H78Z" fill="#2f94b2"/><ellipse cx="60" cy="20" rx="50" ry="11" fill="#c9f0fb"/>'+at(0,16,.6,eyes(76,17,9)+line('M90 94Q100 104 110 94')));
const LUGE=VB(220,220,'<rect x="6" y="6" width="208" height="208" rx="14" fill="#8a4b32"/><rect x="24" y="24" width="172" height="172" rx="6" fill="#8fdcff"/><path d="M24 150Q90 110 130 146T196 140V196H24Z" fill="#7cc95f"/>'+at(110,34,.36,inner(SUN))),LEM=VB(90,180,'<rect x="2" y="2" width="86" height="176" rx="6" fill="#c0583a"/><path d="M8 8L82 172M82 8L8 172" stroke="#fff4e4" stroke-width="9"/><rect x="2" y="2" width="86" height="176" rx="6" fill="none" stroke="#fff4e4" stroke-width="9"/>');
const SJOV=[['and',()=>wrap(PETS.and.svg),()=>SAY.and()],['bold',()=>BALLS,()=>FX.boing()],['sok',()=>VB(120,140,'<path d="M36 8H84V70L112 100Q118 132 88 132H56Q36 126 36 100Z" fill="#6fcf55"/><path d="M36 8H84V30H36Z" fill="#fff"/><path d="M36 50H84M36 72H86" stroke="#fff" stroke-width="8"/>'+at(-30,20,.9,eyes(96,10,6))),()=>LYT.fnis()],['hjerte',()=>wrap(TREATS[1]),()=>LYT.op()]];
let D,S,fl,n,runde,spots,skjul,dyr,st,t0,drag,idle,koe,fundet,lys,sidst;
const to=q=>{st=q;t0=now};
function layout(){D=Math.min(W*.4,H*.32);S=D*.78;fl=H*(W>H?.88:.78);if(spots)placer()}
function placer(){const m=spots.length,L=W>H;spots.forEach((q,i)=>{if(m==1){q.x=W*.5;q.y=fl}else if(m==2){q.x=W*(L?.36+i*.3:.27+i*.46);q.y=fl-(L?0:i?H*.0:0)}else{q.x=W*(L?.27+i*.235:[.25,.75,.5][i]);q.y=L?fl:fl+[-H*.06,-H*.06,H*.12][i]}})}
function start(){
 layout();runde=0;fundet=[];lys=0;koe=[...KEYS].sort(()=>Math.random()-.5);const L=W>H,T=(id,svg,f,tap,x)=>K.ting(Object.assign({id,svg,at:f,tap},x));
 K.ting({id:'luge',svg:LUGE,at:()=>[W*(L?.5:.52),H*(L?.24:.22),D*(L?.62:.78)],tap:t=>{t.o=!t.o;FX.door();if(t.o)[523,659,784,1047].forEach((f,i)=>note(f,.2+i*.1))},over:t=>{lys+=((t.o?1:0)-lys)*.07;const o=K.sp('lem',LEM,t.w*.42),k=1-lys*.86;for(const d of[-1,1]){const c=K.c;c.save();c.translate(t.x+d*t.w*.45,t.y);c.scale(-d*k,1);K.dw(o,0,0,0,.5);c.restore()}}});
 T('edd',EDD,t=>{const a=now-t.t,u=a<3?bump(a,3):0;return[W*(L?.3:.27),H*.1+u*H*.2+Math.sin(now*1.4)*5,D*.3]},t=>{voice({f:[[0,900],[.5,350]],len:.5,type:'sine',filt:4000,vol:.25});K.om(900,()=>LYT.fnis(1.4))},{cd:3,sway:.08,under:t=>{const c=K.c;c.strokeStyle='#ffffffa0';c.lineWidth=2;c.beginPath();c.moveTo(t.x,0);c.lineTo(t.x,t.y);c.stroke()}});
 T('lant',LANT,()=>[W*(L?.76:.86),H*(L?.17:.13),D*.3],t=>{note(784,0,.3,.3);note(1175,.12,.4,.25)},{over:t=>{const c=K.c;t.on=t.n%2==0;if(t.on){c.globalAlpha=.16+.03*Math.sin(now*5);K.dot(t.x,t.y,t.w*1.7,'#fff1a8');c.globalAlpha=1}else{c.globalAlpha=.5;c.fillStyle='#40354b';c.fillRect(t.x-t.w*.2,t.y-t.h*.13,t.w*.4,t.h*.34);c.globalAlpha=1}},sway:.12});
 T('rede',REDE,()=>[W*(L?.09:.17),H*(L?.62:.445),D*.5],()=>hoen(),{ay:1,under:(t,a)=>{const j=K.jig(t.t,.1);K.dw(K.sp('hoen',HOEN,t.w*.8),t.x,t.y-t.h*.35-bump(a,.5)*t.w*.35,.5,1,Math.sin(now*2)*.04,1+j,1-j);t.æg=(t.æg||[]).filter(e=>now-e<4);t.æg.forEach((e,i)=>{const b=now-e,y=Math.min(b*b*H*.6,fl+H*.04-t.y);const x=t.x+t.w*.55+(y>=fl+H*.04-t.y?(b-.6)*W*.05:0);K.oval(x,t.y+y-8,D*.055,D*.07,'#fff4e4',b*2);if(b>3.3)K.pet('kylling',x,t.y+y,D*.22)})}});
 function hoen(){[0,.18,.36].forEach((a,i)=>voice({f:[[0,520],[.06,i==2?900:640],[.14,480]],len:i==2?.35:.14,at:a,filt:1700,ft:'bandpass',q:2,vol:.7}));const t=K.things.find(q=>q.id=='rede');t.æg.push(now)}
 T('spand',SPAND,t=>[W*(L?.93:.9),fl-H*(L?0:.2),D*.32,now-t.t<2.4?ease((now-t.t)/.2)*(1-ease((now-t.t-1.8)/.5))*1.6:0],t=>{LYT.dunk(2.4);K.om(150,()=>{LYT.splash();K.puff(t.x+t.w*.4,t.y,16,['#5aa9f0','#8fd0ff'],1.1)})},{ay:1,cd:2.4});
 K.ting({id:'mus',svg:null,at:()=>[W*(L?.86:.62),fl-H*(L?.2:.215),D*.24],ay:1,cd:2,tap:()=>FX.mus(),under:(t,a)=>{const c=K.c,u=a<2?Math.min(1,a/.2)*Math.min(1,(2-a)/.2):.12;c.fillStyle='#2f1c14';c.beginPath();c.arc(t.x,t.y-t.w*.42,t.w*.5,Math.PI,0);c.rect(t.x-t.w*.5,t.y-t.w*.42,t.w,t.w*.42);c.fill();c.save();c.beginPath();c.arc(t.x,t.y-t.w*.42,t.w*.5,Math.PI,0);c.rect(t.x-t.w*.5,t.y-t.w*.42,t.w,t.w*.42);c.clip();K.pet('mus',t.x,t.y+t.w*.75*(1-u),t.w*.78);c.restore()}});
 nyRunde();
}
function nyRunde(){drag=null;idle=0;if(!koe.length){finale();return}
 dyr=koe.pop();n=runde<2?1:runde<4?2:3;runde++;const c=[0,1,2,3,4].sort(()=>Math.random()-.5);spots=Array.from({length:n},(_,i)=>({c:c[i],dx:0,dy:0,off:0,ind:now+i*.12,sj:pick(SJOV),v:0}));let g;do{g=Math.random()*n|0}while(n>1&&g===sidst&&Math.random()<.6);sidst=skjul=g;placer();to('gem');K.om(500,()=>SAY[dyr]());[0,.2,.4,.6].forEach(t=>K.om(700+t*1000,()=>LYT.plop()))}
function finale(){n=1;spots=[{c:0,dx:0,dy:0,off:0,ind:now,stor:1}];placer();dyr=null;to('alle');K.om(700,()=>LYT.fnis());K.om(1500,()=>LYT.fnis(1.3))}
function vaek(q){if(q.off)return;q.off=now;q.vx=q.dx*3||R(-1,1)*W*.6;q.vy=Math.min(-H*.7,q.dy*4);LYT.swish();const i=spots.indexOf(q);
 if(q.stor){to('fest');LYT.fest();burst(W/2,H*.5,40,COL,2);KEYS.forEach((k,j)=>K.om(j*130,()=>SAY[k]()));return}
 if(i==skjul){to('boeh');voice({f:[[0,260],[.08,520],[.3,330]],len:.34,filt:1300,vol:.5,q:2});K.om(120,()=>speak('Bøh!'));K.om(650,()=>SAY[dyr]());K.om(1500,()=>speak(PETS[dyr].name));K.puff(q.x,q.y-S*.6,18,COL,1.3)}
 else{q.sjt=now;K.om(150,q.sj[2]);K.puff(q.x,q.y-S*.5,8,['#fff','#f2c14e'],.9)}idle=0}
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;
 if(st=='gem'&&now-t0>1.75)to('led');if(st=='boeh'&&now-t0>3){fundet.push(dyr);nyRunde()}if(st=='fest'&&now-t0>8){koe=[...KEYS].sort(()=>Math.random()-.5);fundet=[];runde=0;nyRunde()}
 // laden
 c.fillStyle='#a8583a';c.fillRect(0,0,W,H);const pw=Math.max(44,W/9);for(let x=0;x<W;x+=pw){c.fillStyle=(x/pw|0)%2?'#a25236':'#ae5e40';c.fillRect(x,0,pw-4,H)}c.fillStyle='#7c3d28';c.fillRect(0,H*.035,W,H*.03);c.fillRect(0,fl-H*(W>H?.2:.215),W,H*.018);
 c.fillStyle='#e3b25a';c.fillRect(0,fl-H*(W>H?.182:.197),W,H);c.fillStyle='#d19c43';for(let i=0;i<26;i++){c.save();c.translate((i*61.8%100)/100*W,fl-H*.15+(i*37%100)/100*(H-fl+H*.15));c.rotate(i);c.fillRect(-13,-2,26,4);c.restore()}
 K.tegn(0);
 if(lys>.02){c.save();c.globalAlpha=.3*lys;const l=K.things[0];c.fillStyle='#fff3b0';c.beginPath();c.moveTo(l.x-l.w*.35,l.y-l.w*.3);c.lineTo(l.x+l.w*.35,l.y-l.w*.3);c.lineTo(l.x+W*.42,H);c.lineTo(l.x-W*.5,H);c.fill();for(let i=0;i<22;i++){c.globalAlpha=lys*(.4+.4*Math.sin(now*2+i));K.dot(l.x+Math.sin(i*2.4+now*.2)*W*.3*((i%7+3)/9),l.y+((i*.127+now*.03)%1)*(H-l.y),2.5,'#fff')}c.restore()}
 // fundne dyr sidder på bjælken
 // gemmesteder
 [...spots].sort((p,q)=>p.y-q.y).forEach(q=>{const i=spots.indexOf(q),b=now-q.ind,e=ease(b/.35),w=D*CW_[q.c]*(q.stor?(W>H?2.1:2.25):1),o=K.sp('co'+q.c+(q.stor?'s':''),COVER[q.c],w),her=i==skjul&&st!='gem'&&!q.stor;
  K.oval(q.x,q.y,w*.5*e,w*.07*e,'#00000028');
  if(q.stor&&st=='fest'){KEYS.forEach((k,j)=>{const x=q.x+(j%4-1.5)*w*.24,y=q.y-(j<4?S*.45:0);K.pet(k,x,y-Math.abs(Math.sin(now*6+j))*S*.3,S*.72,{r:Math.sin(now*6+j)*.15})})}
  if(her){const fn=st=='boeh'?a:0;if(st=='boeh'){const h=bump(fn,.55)*S*.75+(fn>.55?Math.abs(Math.sin(fn*6))*S*.12:0);K.pet(dyr,q.x,q.y-h,S*(1+bump(fn,.55)*.35),{r:fn>1&&fn<1.7?ease((fn-1)/.7)*6.283:Math.sin(fn*9)*.06})}else K.pet(dyr,q.x,q.y,S*.92)}
  if(q.sjt){const f=now-q.sjt,y=Math.abs(Math.sin(Math.min(f,1.6)*4))*S*.5*Math.max(0,1-f/1.7);K.dw(K.sp('sj'+q.sj[0],q.sj[1](),S*.55),q.x+Math.min(f,1.6)*S*.1,q.y-y,.5,1,f<1.6?f*5:8)}
  // hale/øre stikker ud
  if(her&&st=='led'&&!q.off){const sd=i%2?-1:1,wg=Math.sin(now*7)*.12;c.save();c.beginPath();c.rect(sd>0?q.x+w*.3:q.x-w,q.y-w*1.2,w*.7,w*1.3);c.clip();K.pet(dyr,q.x+sd*(w*.3+Math.abs(Math.sin(now*1.6))*S*.12),q.y,S*.92,{r:sd*(.12+wg*.4)});c.restore()}
  if(q.off){const f=now-q.off;if(f<1.4){q.dx+=q.vx*dt;q.vy+=H*1.8*dt;q.dy+=q.vy*dt;K.dw(o,q.x+q.dx,q.y+q.dy-o.h*.5,.5,.5,f*(q.vx>0?4:-4))}}
  else{const gn=(her&&st=='led'||q.stor)?Math.sin(now*13)*.014*(Math.sin(now*1.7)>.2?1:0):0,hd=q.stor?Math.abs(Math.sin(now*3))*.03:0;K.dw(o,q.x+q.dx,q.y+q.dy+(1-e)*-H*.8,.5,1,gn+q.dx/W*.9,(1+(b>.35?bump(b-.35,.3)*.12:0)+gn*2),1-(b>.35?bump(b-.35,.3)*.14:0)+hd);if(!drag||drag.q!=q){q.dx*=1-Math.min(1,dt*9);q.dy*=1-Math.min(1,dt*9)}}});
 // dyret løber ind og gemmer sig
 if(st=='gem'){const q=spots[skjul],e=clamp((a-.35)/1.05),sd=q.x>W/2?1:-1,x0=sd>0?W+S:-S,x=x0+(q.x-x0)*ease(e),y=q.y-Math.abs(Math.sin(e*13))*S*.2;c.save();if(e>.82)c.globalAlpha=Math.max(0,1-(e-.82)/.18);if(a>.35)K.pet(dyr,x,y,S*.92,{r:Math.sin(e*26)*.1});c.restore()}
 if(st=='led'&&((now/2.6|0)!=((now-dt)/2.6|0))&&idle>1.2)LYT.fnis(R(.9,1.4));
 // små fundne
 const m=fundet.length;fundet.forEach((k,i)=>K.pet(k,W*(i+.5)/8,H-6-(st=='fest'||st=='boeh'?Math.abs(Math.sin(now*7+i))*S*.1:0),Math.min(W/8.5,S*.5),{r:Math.sin(now*2+i)*.05}));
 K.parts(dt);if(st=='fest')K.konfetti();
 if((st=='led'||st=='alle')&&idle>4.5&&!drag){const q=spots[Math.max(0,q0())],k=(now%1.6)/1.6;K.haand(q.x+k*D*.5,q.y-D*.5-k*D*.5,1-Math.max(0,k-.7)*3)}
}
const q0=()=>{const l=spots.findIndex(q=>!q.off);return l};
return K.spil({start,layout,frame,down(x,y,id){idle=0;if(st=='led'||st=='alle')for(const q of[...spots].sort((p,r)=>r.y-p.y))if(!q.off&&Math.abs(q.x-x)<D*.62*(q.stor?2:1)&&y<q.y+D*.15&&y>q.y-D*1.1*(q.stor?1.8:1)){drag={q,id,x,y,t:now};LYT.plop();return}
 if(st=='boeh'){const q=spots[skjul];if(Math.hypot(x-q.x,y-q.y+S*.5)<S*.6){SAY[dyr]();K.puff(x,y,8,COL,.8);return}}const i=fundet.findIndex((k,i)=>Math.abs(W*(i+.5)/8-x)<W/18&&y>H-S*.6);if(i>=0){SAY[fundet[i]]();return}if(!K.ramt(x,y)){note(pick(SCALE),0,.3,.2);K.puff(x,y,6,['#f2c14e','#fff'],.5)}},
 move(x,y,id){if(!drag||drag.id!=id)return;const q=drag.q;q.dx=x-drag.x;q.dy=Math.min(D*.1,y-drag.y);if(Math.hypot(q.dx,q.dy)>D*.38){vaek(q);drag=null}},up(id){if(drag?.id==id){vaek(drag.q);drag=null}},dbg:()=>({st,n,spots,skjul,koe,D})})
})();
