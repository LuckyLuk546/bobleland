/* Tøf-tøf-toget: hold fingeren nede for at køre. Mekanik: hold og slip */
MINI.tog=(()=>{
const LOKO=VB(220,170,'<path d="M150 14H186L178 52H158Z" fill="#40354b"/><rect x="144" y="4" width="48" height="16" rx="7" fill="#5b4e66"/><path d="M16 26H96V140H16Z" fill="#3a8de0"/><path d="M30 42H82V84H30Z" fill="#c9f0fb"/><path d="M6 14H106V30H6Z" fill="#ffd83d"/><path d="M96 60H190Q212 64 212 98V140H96Z" fill="#e5433d"/><path d="M96 116H212V140H96Z" fill="#b53630"/><path d="M112 60V140" stroke="#ffd83d" stroke-width="7"/><path d="M206 128L220 150H188Z" fill="#40354b"/>'+E(212,96,8,12,'#fff1a8')+at(62,14,1,eyes(76,17,8)+cheeks(92,30)+line('M88 94Q100 106 112 94')));
const VOGN=c=>VB(160,110,`<path d="M8 40H152L142 96H18Z" fill="${c}"/><path d="M120 40H152L142 96H112Z" fill="#000" opacity=".14"/><path d="M2 32H158V48H2Z" fill="#fff"/>`+E(80,72,13,13,'#fff')+at(43,38,.36,line('M70 100L92 122L132 76',c,16)));
const COLV=['#ff7fb0','#6fcf55','#ffb02e','#8f7bf0','#45b8d8'],HJ=VB(64,64,BIL.hjul(32,32));
const PERRON=VB(420,150,'<path d="M20 100H400V146H20Z" fill="#d9c3a5"/><path d="M8 92H412V108H8Z" fill="#fff"/><path d="M60 96V30M360 96V30" stroke="#8a5a36" stroke-width="12"/><path d="M20 34Q210 -18 400 34L390 44Q210 4 30 44Z" fill="#e5433d"/>'+[60,120,180,240,300,360].map((x,i)=>`<path d="M${x-26} ${36-Math.abs(i-2.5)*-0}Q${x} ${54} ${x+26} 36" fill="${i%2?'#fff':'#e5433d'}"/>`).join(''));
const MOLLE=VB(120,200,'<path d="M34 196L46 70H74L86 196Z" fill="#fff4e4"/><path d="M62 70H74L86 196H70Z" fill="#dccfb8"/><path d="M40 74Q60 34 80 74Z" fill="#e5433d"/><path d="M50 196V166Q50 156 60 156T70 166V196Z" fill="#8a5a36"/>'+at(12,32,.48,eyes(140,18,9)+line('M88 160Q100 170 112 160')));
const VINGE=VB(200,200,[0,90,180,270].map(a=>`<path d="M96 100L92 14H124V84L104 100Z" fill="#fff" stroke="#c9b48e" stroke-width="5" transform="rotate(${a} 100 100)"/>`).join('')+E(100,100,10,10,'#e5433d'));
const BOM=VB(60,120,'<path d="M20 20H40V118H20Z" fill="#fff"/><path d="M20 50H40V74H20ZM20 98H40V118H20Z" fill="#e5433d"/>'+E(30,16,14,14,'#ff5a4d'));
const HUL=VB(200,190,'<path d="M0 190V96Q0 0 100 0T200 96V190Z" fill="#8f8a9a"/><path d="M24 190V100Q24 24 100 24T176 100V190Z" fill="#241b38"/>');
const N=5,GAP=1350,ST=i=>620+GAP*i,TA=i=>ST(i)+430,TL=470,BY=ST(N-1)+760;
let s,gy,x,v,hold,push,cam,st,t0,i0,seg,riders,wait,chuf,wheel,idle,whist,shape,runde=0;
const to=q=>{st=q;t0=now},SX=X=>(X-cam)*s;
function layout(){s=Math.min(W*.36,H*.34)/150;gy=H*(W>H?.84:.74)}
const segAt=X=>{let k=0;for(let i=0;i<N-1;i++)if(X>TA(i)+TL/2)k++;return k};
function start(){layout();begynd()}
function begynd(){
 x=0;v=0;hold=null;push=0;st='koer';t0=now;seg=0;chuf=0;wheel=0;idle=0;whist=-9;shape=0;cam=-W*.66/s;riders=[];const ks=[...KEYS,'kanin','mus','kylling'].sort(()=>Math.random()-.5);wait=ks.slice(0,N).map((k,i)=>({k,i,st:0}));K.things=[];
 const T=(id,svg,X,w,tap,o={})=>K.ting(Object.assign({id,svg,at:()=>[SX(X),gy-6*s,w*s],ay:1,tap,sway:0},o));
 K.ting({id:'sol',svg:SUN,at:()=>[ENV[(seg+runde)%4].night?-999:W*.84,H*.13,Math.min(W,H)*.22,Math.sin(now*.6)*.1],tap:SOL_T});K.ting({id:'maa',svg:MOON,at:()=>[ENV[(seg+runde)%4].night?W*.84:-999,H*.13,Math.min(W,H)*.18],tap:()=>note(392,0,.5,.3)});
 for(let i=0;i<3;i++)K.ting({id:'sky',svg:CLOUD,at:()=>[(((i*.37+.1)*W*1.5-cam*s*.07+now*4)%(W*1.5)+W*1.5)%(W*1.5)-W*.25,H*(.14+i*.09),Math.min(W*.34,170)],tap:SKY_T,over:SKY_O});
 K.ting({id:'bal',svg:VB(200,280,line('M66 176L78 226M134 176L122 226','#8a5a36',5)+'<path d="M72 222H128L122 270H78Z" fill="#c98a4b"/>'+ball(100,96,90,92,'#8f7bf0','#6a55d0')+'<path d="M100 4Q50 96 100 188Q150 96 100 4Z" fill="#ffd83d"/>'+at(0,16,1,eyes(80,22,9)+line('M86 100Q100 114 114 100'))),at:()=>[((W*1.2-cam*s*.12+now*6)%(W*1.8)+W*1.8)%(W*1.8)-W*.3,H*.36+Math.sin(now)*8,W>H?H*.2:W*.19],sway:.06,tap:t=>{LYT.fnis();LYT.swish()}});
 const kinds=['hus','trae','dyr','moelle','trae','hus','bom','trae','dyr'];let j=0;
 for(let X=-300;X<BY+700;X+=R(170,230)){const e=segAt(X),P=ENV[(e+runde)%4];if(wait.some(q=>X>ST(q.i)-430&&X<ST(q.i)+130))continue;let bad=0;for(let i=0;i<N-1;i++)if(X>TA(i)-130&&X<TA(i)+TL+130)bad=1;if(bad)continue;const k=X>BY-300?(j%2?'hus':'hoj'):kinds[j%kinds.length];j++;
  if(k=='hus'||k=='hoj'){const p=pick([...KEYS]),c=P.pal[j%3];T('h'+c,HOUSE(c),X,k=='hoj'?170:128,()=>{FX.door();K.om(300,()=>SAY[p]())},{under:null,over:(t,a)=>{if(a<2.6){const u=Math.min(1,a/.3)*Math.min(1,(2.6-a)/.3),c=K.c;c.save();c.beginPath();c.rect(t.x-t.w*.3,t.y-t.h*.455,t.w*.6,t.h*.14);c.clip();for(const q of[-1,1])K.pet(p,t.x+q*t.w*.22,t.y-t.h*.3+t.w*.34*(1.3-u*.75),t.w*.34);c.restore()}}})}
  else if(k=='trae')T('tr'+(e+runde)%4,P.tree(),X,R(95,135),t=>{FX.bird();K.puff(t.x,t.y-t.h*.6,8,(e+runde)%4==2?['#fff']:['#6fcf55','#ff5a4d','#ffd83d'],.8)},{sway:.012});
  else if(k=='moelle')T('mo',MOLLE,X,100,t=>{LYT.swish();FX.boing()},{over:(t,a)=>K.dw(K.sp('vin',VINGE,t.w*1.35),t.x,t.y-t.h*.68,.5,.5,now*.9+(a<2?ease(a/2)*18.85:0))});
  else if(k=='bom'){const c=pick(['politi','is','brand']),d=pick(KEYS);T('bc'+c+d,VB(300,210,at(150,106,1,BIL[c].full(d))),X,120,()=>BIL[c]&&(SAY[d](),[0,.2].forEach(a=>voice({f:[[0,440]],len:.15,at:a,type:'square',filt:1500,vol:.25}))));T('bom',BOM,X+80,34,()=>FX.boing(),{over:(t,a)=>{const c=K.c,near=Math.abs(X+80-x+200)<620;t.o=(t.o??1)+((near?0:1)-(t.o??1))*.08;c.save();c.translate(t.x,t.y-t.h*.72);c.rotate(-t.o*1.2);for(let i=0;i<6;i++){c.fillStyle=i%2?'#e5433d':'#fff';c.fillRect(-i*t.w*.5-t.w*.5,-t.w*.09,t.w*.5,t.w*.2)}c.restore();if(near&&(now*3|0)%2)K.dot(t.x,t.y-t.h*.87,t.w*.3,'#fff1a8')}})}
  else{const p=pick(KEYS);K.ting({id:'dyr',svg:null,at:()=>[SX(X),gy-4*s,80*s],ay:1,tap:()=>SAY[p](),over:(t,a)=>{const n=Math.abs(X-x)<260&&v>30;K.pet(p,t.x,t.y-bump(a,.6)*t.w*.4-(n?Math.abs(Math.sin(now*8))*t.w*.15:0),t.w,{r:Math.sin(now*2+X)*.05})}})}}
}
function floejt(){if(now-whist<.6)return;whist=now;shape=(shape+1)%3;[0,.32].forEach((a,i)=>{for(const f of[740,932])voice({f:[[0,f*.96],[.06,f]],len:i?.55:.2,at:a,type:'triangle',filt:3500,vol:.2})});for(let i=0;i<5;i++)roeg(1.5,1)}
function roeg(k,sp){const X=x+168-110,o={x:X+R(-6,6),y:gy-150*s,vx:-v*s*.25+R(-20,20),vy:-R(70,140),g:-20,r:R(8,13)*s*k,l:R(1,1.6),t:0,grow:1,c:sp?pick(COL):pick(['#fff','#eef1f7','#dfe4ee']),h:sp&&shape!=1};o.wx=1;o.x=SX(X);K.ps.push(o)}
function hjul(X,Y,r){K.dw(K.sp('hj',HJ,r*2.06),X,Y,.5,.5,wheel*31/(r/s))}
function vogn(i,al){const X=x-(i+1)*132-14,sx=SX(X),bob=Math.sin(x*.05+i)*1.2*s*(v>10),y=gy+bob;if(sx<-150*s||sx>W+150*s)return;const r=riders[i];if(r)K.pet(r,sx,y-62*s-(st=='by'?Math.abs(Math.sin(now*6+i))*16*s:0),76*s,{r:Math.sin(now*3+i)*.06,ay:.8});K.c.fillStyle='#40354b';K.c.fillRect(sx+58*s,gy-18*s,30*s,5*s);K.dw(K.sp('v'+i,VOGN(COLV[i]),128*s),sx,y-8*s);hjul(sx-36*s,gy-13*s,15*s);hjul(sx+36*s,gy-13*s,15*s)}
function tog(){for(let i=N;i--;)vogn(i);const sx=SX(x),bob=Math.sin(x*.07)*1.4*s*(v>10),j=K.jig(whist,.1),wst=now-whist<.5?1+bump(now-whist,.5)*.08:1;K.dw(K.sp('loko',LOKO,178*s),sx+8*s,gy-10*s+bob,.5,1,-v*.00006,1+j,(1-j)*wst);{const c=K.c,wx=sx-35.7*s,wy=gy-96.5*s+bob;c.save();c.beginPath();c.roundRect(wx-21*s,wy-17*s,42*s,34*s,4*s);c.clip();K.pet('hund',wx,wy+24*s,54*s,{ay:.8});c.restore()}
 hjul(sx-54*s,gy-22*s,24*s);hjul(sx+14*s,gy-14*s,16*s);hjul(sx+58*s,gy-14*s,16*s);const c=K.c,q=wheel*31/24;c.strokeStyle='#9aabbd';c.lineWidth=6*s;c.lineCap='round';c.beginPath();c.moveTo(sx-54*s+Math.cos(q)*12*s,gy-22*s+Math.sin(q)*12*s);c.lineTo(sx+14*s+Math.cos(q)*8*s,gy-14*s+Math.sin(q)*8*s);c.stroke()}
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;const go=(hold!=null||now<push)&&(st=='koer');
 // fart
 if(st=='koer'){const nx=wait.find(q=>q.st==0);let mx=go?330:0;const d=nx?ST(nx.i)-x:BY-x,lim=Math.sqrt(Math.max(0,2*230*d))+4;if(go&&d<400)mx=Math.min(mx,lim);v+=clamp(mx-v,-260*dt,190*dt);if(v>lim)v=lim;if(go)idle=0;
  // toget triller selv det sidste stykke ind til stationen og ud af tunneller
  const inT=wait.some(q=>q.i<N-1&&x>TA(q.i)-20&&x<TA(q.i)+TL+260);if(!go&&(d<150||inT))v=Math.max(v,Math.min(inT?200:70,lim));
  if(d<3){v=0;x=nx?ST(nx.i):BY;if(nx){to('ind');nx.st=1;nx.t=now;(SAY[nx.k]||FX[nx.k])();for(const f of[1047,1319])note(f,.1,.5,.2)}else{to('by');LYT.fest();floejt();burst(W/2,H*.4,40,COL,2)}}}
 if(st=='ind'){v=0;const q=wait.find(q=>q.st==1);if(a>.9&&!q.j){q.j=1;FX.boing()}if(a>1.75){q.st=2;riders.push(q.k);LYT.dunk(1.4);LYT.op();K.puff(SX(x-(q.i+1)*132-14),gy-90*s,12,COL,1);speak(PETS[q.k]?PETS[q.k].name:({kanin:'Kanin',mus:'Mus',kylling:'Kylling'})[q.k]);to('koer');idle=1}}
 if(st=='by'&&now-t0>7.5){to('ud');floejt()}if(st=='ud'){v+=260*dt;if(a>3.2){runde++;begynd();return}}
 const px=x;x+=v*dt;wheel+=(x-px)/31;chuf+=x-px;if(chuf>44){chuf=0;hiss(0,.09,500+v,.2+v*.0003);voice({f:[[0,95],[.06,60]],len:.08,filt:400,vol:.3});roeg(1)}
 seg=segAt(x);const q1=st=='ind'&&wait.find(q=>q.st==1),tgt=q1?x-(q1.i+1)*132-14-W*.42/s:st=='by'?x-300+Math.sin(a*.8)*230-W*.5/s:x-W*(W>H?.55:.64)/s;const pc=cam;cam+=(tgt-cam)*Math.min(1,dt*(st=='ud'?0:3.5));
 for(const p of K.ps)if(p.wx)p.x-=(cam-pc)*s;
 const P=ENV[(seg+runde)%4];K.sky(P.sky[0],P.sky[1],gy);if(P.night)K.stjerner(1);K.bakke(P.far,gy-H*.1,H*.045,.009,cam*s*.12);K.bakke(P.mid,gy-H*.045,H*.026,.012,cam*s*.3);
 c.fillStyle=P.near;c.fillRect(0,gy-H*.03,W,H);
 K.tegn(0);
 for(let i=0;i<12;i++){const X=((i*.093*W*1.3-cam*s)%(W*1.3)+W*1.3)%(W*1.3)-20,Y=gy+H*.045+(i*37%100)/100*(H-gy-H*.06);for(let k=0;k<5;k++)K.dot(X+Math.cos(k*1.257)*6*s,Y+Math.sin(k*1.257)*6*s,4.6*s,(seg+runde)%4==2?'#dbe9f5':['#ff7fb0','#fff','#ffd83d'][i%3]);K.dot(X,Y,4*s,'#ffb02e')}
 // stationer
 for(const q of wait){const X=ST(q.i)-(q.i+1)*132-14,sx=SX(X);if(sx<-W||sx>W*2)continue;K.dw(K.sp('per',PERRON,330*s),sx,gy+4*s);const an=now-(q.t||0);if(q.st<2){let y=gy-34*s,r=Math.sin(now*3)*.07,xx=sx;const near=Math.abs(ST(q.i)-x)<500;if(q.st==0&&near)y-=Math.abs(Math.sin(now*7))*16*s;if(q.st==1){const e=clamp((an-.9)/.8);y-=Math.sin(e*Math.PI)*110*s-e*10*s;r=e*6.283}K.pet(q.k,xx,y,82*s,{r})}}
 // skinner
 c.fillStyle='#a58d78';c.fillRect(0,gy-2*s,W,16*s);c.fillStyle='#7a5a44';const m=34*s,of=((cam*s)%m+m)%m;for(let X=-of-m;X<W+m;X+=m)c.fillRect(X,gy+1*s,15*s,11*s);c.fillStyle='#c3cfdc';c.fillRect(0,gy-2*s,W,5*s);
 const bx=SX(BY);if(bx<W*2){c.strokeStyle='#fff';c.lineWidth=3;const by=gy-250*s;c.beginPath();c.moveTo(bx-420*s,by);c.quadraticCurveTo(bx-100*s,by+90*s,bx+260*s,by);c.stroke();for(let i=0;i<14;i++){const k=i/13,X=bx-420*s+680*s*k,Y=by+4*k*(1-k)*45*s;c.fillStyle=COL[i%6];c.beginPath();c.moveTo(X-13*s,Y);c.lineTo(X+13*s,Y);c.lineTo(X,Y+30*s);c.fill()}}
 tog();
 // bjerge med tunnel foran toget
 for(let i=0;i<N-1;i++){const a0=SX(TA(i)),a1=SX(TA(i)+TL);if(a1<-W*.6||a0>W*1.6)continue;const w=a1-a0,hh=Math.min(H*.6,330*s);c.fillStyle='#8c93a8';c.beginPath();c.moveTo(a0-10*s,H);c.lineTo(a0-10*s,gy-150*s);c.lineTo(a0+w*.22,gy-hh*.8);c.lineTo(a0+w*.36,gy-hh*.66);c.lineTo(a0+w*.56,gy-hh);c.lineTo(a0+w*.78,gy-hh*.62);c.lineTo(a1+10*s,gy-150*s);c.lineTo(a1+10*s,H);c.fill();c.fillStyle='#767d94';c.beginPath();c.moveTo(a0+w*.56,gy-hh);c.lineTo(a0+w*.78,gy-hh*.62);c.lineTo(a1+10*s,gy-150*s);c.lineTo(a1+10*s,H);c.lineTo(a0+w*.7,H);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(a0+w*.56,gy-hh);c.lineTo(a0+w*.66,gy-hh*.82);c.lineTo(a0+w*.58,gy-hh*.86);c.lineTo(a0+w*.52,gy-hh*.8);c.lineTo(a0+w*.45,gy-hh*.83);c.fill();
  const f=K.sp('bja',wrap(eyes(80,34,12)+cheeks(108,56)+line('M76 108Q100 134 124 108')),150*s);K.dw(f,a0+w*.5,gy-hh*.42,.5,.5);c.fillStyle=ENV[(i+runde)%4].near;c.fillRect(a0-14*s,gy+14*s,w*.5+14*s,H);c.fillStyle=ENV[(i+1+runde)%4].near;c.fillRect(a0+w*.5,gy+14*s,w*.5+14*s,H);const o=K.sp('hul',HUL,150*s);c.save();c.beginPath();c.rect(a0-44*s,0,46*s,H);c.rect(a1-2*s,0,46*s,H);c.clip();K.dw(o,a0+26*s,gy+14*s);K.dw(o,a1-26*s,gy+14*s);c.restore()}
 // inde i tunnellen
 let k=0;for(let i=0;i<N-1;i++)k=Math.max(k,clamp(Math.min((x-TA(i)-30)/110,(TA(i)+TL+30-x)/110)));
 if(k>0){c.globalAlpha=k;c.fillStyle='#2a2140';c.fillRect(0,0,W,H);c.fillStyle='#3a2f56';for(let r=0;r<9;r++)for(let q=-1;q<W/(90*s)+2;q++){const bw=90*s,X=q*bw+(r%2?bw/2:0)-((cam*s)%bw+bw)%bw;c.beginPath();c.roundRect(X,gy-(r+1)*44*s,bw-7,44*s-7,8);c.fill()}for(let i=0;i<4;i++){const X=((i*.31*W*1.4-cam*s*.8)%(W*1.4)+W*1.4)%(W*1.4),Y=gy-(150+i%2*90)*s;if((now+i)%3>.15){K.dot(X-9*s,Y,7*s,'#ffe45c');K.dot(X+9*s,Y,7*s,'#ffe45c');K.dot(X-8*s,Y,3*s,'#2a2140');K.dot(X+10*s,Y,3*s,'#2a2140')}}
  c.fillStyle='#4a3d68';c.fillRect(0,gy+4*s,W,H);const G=c.createLinearGradient(SX(x+90),0,SX(x+420),0);G.addColorStop(0,'#fff1a8b0');G.addColorStop(1,'#fff1a800');c.fillStyle=G;c.beginPath();c.moveTo(SX(x+94),gy-66*s);c.lineTo(SX(x+420),gy-170*s);c.lineTo(SX(x+420),gy+10*s);c.lineTo(SX(x+94),gy-50*s);c.fill();tog();c.globalAlpha=1}
 K.parts(dt);if(st=='by')K.konfetti();
 // stor knap-hjælp: hånden holder nede
 if(st=='koer'&&idle>3&&hold==null){const h=(now%2.4)/2.4,d=h>.25&&h<.8;if(d)K.dot(W*.5,H*.93-H*.02,H*.045,'#ffffff70');K.haand(W*.5,H*.91+(d?0:-14))}
}
return K.spil({start,layout,frame,down(X,Y,id){idle=0;if(Math.abs(X-SX(x))<95*s&&Y>gy-150*s&&Y<gy+20*s)floejt();else{for(let i=0;i<riders.length;i++)if(Math.abs(X-SX(x-(i+1)*132-14))<55*s&&Y>gy-120*s&&Y<gy){(SAY[riders[i]]||FX[riders[i]])();break}if(Y<gy-20*s)K.ramt(X,Y)}hold=id;push=now+.9;if(st=='koer'&&v<40)LYT.plop()},up(id){if(hold==id)hold=null},stop(){hold=null},dbg:()=>({st,x,v,seg,riders,set(a){x=a}})})
})();
