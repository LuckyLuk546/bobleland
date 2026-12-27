/* Mums!: før mad hen til munden. Mekanik: flyt en ting */
MINI.mums=(()=>{
const MU={ko:[100,108,22],gris:[100,113,18],faar:[100,112,15],and:[100,97,22],kat:[100,106,16],hund:[100,110,17],hest:[100,116,20],froe:[100,104,26],kanin:[100,109,15],mus:[100,112,15]};
const an=(x,y,k=1,d=16)=>at(x-100*k,y-90*k,k,eyes(84,d,8)+line('M90 98Q100 108 110 98'));
const F={
 gulerod:VB(120,150,line('M60 40Q50 12 36 8M60 40V4M60 40Q72 14 88 10','#4fae3f',9)+'<path d="M26 44Q60 24 94 44Q92 110 60 146Q28 110 26 44Z" fill="#ff8a2e"/><path d="M76 38L94 44Q92 110 60 146Q82 96 76 38Z" fill="#e06a10"/>'+an(58,72,.9)),
 fisk:VB(170,110,'<path d="M126 55L166 20V90Z" fill="#3a8de0"/>'+ball(74,55,66,42,'#58aef2','#3a8de0')+'<path d="M66 20Q86 -6 104 22Z" fill="#3a8de0"/>'+eye(40,46,9)+line('M22 66Q34 76 44 68')+line('M84 40Q92 55 84 70M104 42Q112 55 104 68','#3a8de0',5)),
 ben:VB(170,90,'<path d="M34 30Q10 -4 38 6Q52 10 50 32H120Q118 10 132 6Q160 -4 136 30Q136 45 136 60Q160 94 132 84Q118 80 120 58H50Q52 80 38 84Q10 94 34 60Q34 45 34 30Z" fill="#fff4e4" stroke="#dccfb8" stroke-width="5"/>'+an(85,46,.8)),
 ost:VB(150,110,'<path d="M6 50L112 6Q146 18 146 50V104H6Z" fill="#ffd83d"/><path d="M6 50H146V104H6Z" fill="#eeb512"/>'+E(26,84,9,8,'#c98f0a')+E(124,70,9,8,'#c98f0a')+an(76,76,.85)),
 graes:VB(140,130,['M70 126Q30 80 14 30','M70 126Q56 60 44 10','M70 126V4','M70 126Q86 60 98 12','M70 126Q110 80 128 34'].map((d,i)=>line(d,i%2?'#4fae3f':'#6fcf55',15)).join('')+'<path d="M36 96H104V112H36Z" fill="#ff7fb0"/>'+an(70,82,.8)),
 is:VB(110,170,'<path d="M22 78H88L55 166Z" fill="#e8a552"/>'+line('M34 84L66 138M76 84L44 138','#c98a4b',5)+ball(55,50,44,42,'#ff9ec4','#ee7fae')+E(55,10,10,10,'#e5433d')+an(55,50,.9)),
 melon:VB(170,110,'<path d="M4 20Q85 0 166 20Q150 106 85 106T4 20Z" fill="#3f9f3c"/><path d="M16 22Q85 6 154 22Q140 92 85 92T16 22Z" fill="#fff"/><path d="M24 24Q85 10 146 24Q132 84 85 84T24 24Z" fill="#ff5a6a"/>'+an(85,46,.9)),
 kage:VB(140,130,'<path d="M14 56H126L112 124H28Z" fill="#ffb02e"/><path d="M36 56L42 124M62 56L64 124M88 56L84 124M112 56L104 124" stroke="#e0801f" stroke-width="6"/><path d="M8 58Q4 34 28 32Q36 6 70 8T112 32Q136 34 132 58Q70 74 8 58Z" fill="#fff"/>'+E(70,8,10,10,'#e5433d')+an(70,42,.85)),
 citron:VB(150,110,'<path d="M4 55Q22 48 30 32Q70 -8 118 30Q128 48 146 55Q128 62 118 80Q70 118 30 78Q22 62 4 55Z" fill="#ffe45c"/><path d="M96 14Q112 20 118 30Q128 48 146 55Q128 62 118 80Q106 94 88 98Q118 56 96 14Z" fill="#eec92a"/>'+at(-26,-34,1,eyes(82,17,8)+line('M88 104Q94 96 100 104T112 104'))),
 chili:VB(170,100,line('M136 24Q150 6 164 12','#4fae3f',11)+'<path d="M112 14Q146 8 146 36Q132 84 74 88Q30 90 6 74Q58 70 78 48Q92 22 112 14Z" fill="#e5433d"/><path d="M146 36Q132 84 74 88Q30 90 6 74Q92 82 128 26Q144 22 146 36Z" fill="#b53630"/>'+eye(100,38,7)+eye(124,36,7)+line('M102 56Q112 64 122 54'))
};
const LIV={ko:'graes',gris:'kage',faar:'graes',and:'melon',kat:'fisk',hund:'ben',hest:'gulerod',froe:'is',kanin:'gulerod',mus:'ost'};
const KURV=VB(200,170,line('M40 80Q40 8 100 8T160 80','#a86b3c',13)+'<path d="M10 76H190L172 164H28Z" fill="#c98a4b"/><path d="M150 76H190L172 164H140Z" fill="#a86b3c"/><path d="M16 100H184M22 124H178M26 146H174" stroke="#a86b3c" stroke-width="6"/><path d="M4 66H196V84H4Z" fill="#e0a968"/>'+an(98,122,.9));
const KANDE=VB(140,180,line('M106 60Q142 64 134 104T98 132','#c9f0fb',12)+'<path d="M24 30H100L112 172H14Z" fill="#c9f0fb"/><path d="M20 80H104L112 172H14Z" fill="#ff7fa8"/><path d="M24 30L6 18L30 16H98L100 30Z" fill="#e6f8fd"/>'+an(62,126,1));
const BI=VB(150,120,E(66,30,26,24,'#ffffffc0',-20)+E(98,28,24,22,'#ffffffc0',20)+ball(80,72,48,36,'#ffd83d','#eeb512')+line('M84 40V104M106 46V98','#40354b',11)+eye(48,64,7)+line('M38 80Q46 88 54 82')+line('M50 40Q42 22 30 24','#40354b',4));
const BLOM=VB(120,180,line('M60 70V176','#4fae3f',11)+E(84,130,26,11,'#4fae3f',-30)+[0,60,120,180,240,300].map(a=>`<ellipse cx="60" cy="26" rx="19" ry="25" fill="#ff7fb0" transform="rotate(${a} 60 58)"/>`).join('')+ball(60,58,22,22,'#ffd83d','#eeb512')+an(60,58,.6));
const LUFTB=VB(110,190,line('M55 120Q40 150 58 188','#fff',4)+ball(55,60,50,58,'#ff5f7e','#d8405f')+'<path d="M46 116H64L55 106Z" fill="#d8405f"/>'+an(55,62,1.05));
const HAT=VB(160,100,'<path d="M36 70Q34 8 80 8T124 70Z" fill="#8f7bf0"/><path d="M100 14Q124 22 124 70H100Q112 40 100 14Z" fill="#6a55d0"/><path d="M36 52H124V70H36Z" fill="#ffd83d"/><ellipse cx="80" cy="74" rx="76" ry="16" fill="#8f7bf0"/>');
const HY={ko:34,gris:36,faar:26,and:34,kat:36,hund:32,hest:22,froe:44,kanin:52,mus:56};
let L,A,F_,px,py,dyr,ks,mad,drag,st,t0,maet,reak,rt,gab,idle,ei,hat,run;
const to=q=>{st=q;t0=now};
function layout(){L=W>H;A=L?H*.62:Math.min(W*.74,H*.4);px=W*(L?.36:.5);py=H*(L?.86:.66);F_=L?H*.21:Math.min(W*.24,H*.13);if(mad)placer()}
const plads=i=>L?[W*(.7+(i%2)*.17),H*(i<2?.7:.95)]:[W*(.14+i*.24),H*.895];
function placer(){mad.forEach((m,i)=>{[m.hx,m.hy]=plads(i)})}
function nymad(i){const n=Object.keys(F).filter(k=>!mad.some((m,j)=>j!=i&&m&&m.k==k)),l=LIV[dyr],k=(!mad.some(m=>m&&m.k==l)&&(i==0||Math.random()<.6))?l:pick(n);const[hx,hy]=plads(i);mad[i]={k,hx,hy,x:hx,y:hy,t:now+.1*i}}
function nyt(){if(!ks.length)ks=Object.keys(MU).sort(()=>Math.random()-.5);dyr=ks.pop();maet=0;hat=null;reak=null;gab=0;mad=[];for(let i=0;i<4;i++)nymad(i);to('ind');idle=0;K.om(700,()=>(SAY[dyr]||FX[dyr])())}
function start(){
 ks=[];ei=0;run=0;layout();nyt();const T=(id,svg,f,tap,x)=>K.ting(Object.assign({id,svg,at:f,tap},x));
 T('sol',SUN,()=>[ENV[ei].night?-999:W*.86,H*.12,Math.min(W,H)*.2,Math.sin(now*.6)*.1],SOL_T);T('maa',MOON,()=>[ENV[ei].night?W*.86:-999,H*.12,Math.min(W,H)*.17],()=>note(392,0,.5,.3));
 T('sk',CLOUD,()=>[(now*6+W*.3)%(W*1.4)-W*.2,H*.09,Math.min(W*.3,150)],SKY_T,{over:SKY_O});
 for(let i=0;i<4;i++)K.ting({id:'tr'+i,svg:ENV[i].tree(),at:()=>[ei==i?W*(L?.06:.1):-999,H*(L?.62:.44),H*(L?.3:.15)],ay:1,sway:.012,tap:t=>{FX.bird();K.puff(t.x,t.y-t.h*.6,8,['#6fcf55','#ffd83d','#ff5a4d'],.8)}});
 T('bal',LUFTB,t=>{const a=now-t.t,u=a<5?a<2.5?ease(a/2.5):1-ease((a-2.5)/2.5):0;return[W*(L?.6:.9)+Math.sin(now*.8)*5,H*(L?.5:.38)-u*H*.42,H*(L?.12:.06)]},()=>{LYT.swish();LYT.fnis(1.3)},{cd:5,ay:.5,sway:.08});
 T('blom',BLOM,()=>[W*(L?.93:.78),H*(L?.44:.44),H*(L?.13:.062)],t=>{note(784,0,.3,.3);note(988,.1,.3,.3)},{ay:1,sway:.05});
 T('bi',BI,t=>{const a=now-t.t,q=a<2.4?a/2.4*6.283:0;return[W*(L?.8:.62)+Math.sin(now*1.1)*W*.08+Math.sin(q)*W*.1,H*(L?.2:.3)+Math.cos(now*1.7)*H*.02-(1-Math.cos(q))*H*.05,H*(L?.12:.06)]},()=>voice({f:[[0,210],[.4,260],[1.1,190]],len:1.2,filt:900,vib:[24,30],vol:.35}),{cd:1.5});
 T('kurv',KURV,()=>[W*(L?.12:.13),H*(L?.9:.63),H*(L?.24:.105)],t=>{FX.boing();K.om(200,()=>K.puff(t.x,t.y-t.h*.6,8,['#ffd83d','#ff7fa8','#fff'],1))},{ay:1});
 T('kande',KANDE,t=>{const a=now-t.t;return[W*(L?.57:.88),H*(L?.9:.63),H*(L?.17:.078),a<1.6?-bump(a,1.6)*1.1:0]},()=>K.om(500,()=>{hiss(0,.7,1300,.3);LYT.plop()}),{ay:1,cd:1.7,over:(t,a)=>{if(a>.5&&a<1.2)for(let i=0;i<2;i++)K.ps.push({x:t.x-t.w*1.1,y:t.y-t.h*.45,vx:R(-40,-10),vy:R(0,60),g:700,r:R(3,6),c:'#ff7fa8',l:.6,t:0})}});
 K.ting({id:'myr',svg:null,at:()=>[W*.5,H*(L?.965:.735),W*.5],hh:()=>H*.05,cd:3,tap:()=>[0,.1,.2,.3,.4].forEach((a,i)=>voice({f:[[0,900+i*90]],len:.06,at:a,type:'square',filt:3000,vol:.12})),over:(t,a)=>{const c=K.c,sp=a<3?3:1;t.p=(t.p||0)+.016*sp*W*.05;for(let i=0;i<6;i++){const x=((t.p+i*W*.055)%(W*1.4))-W*.2,y=t.y+Math.abs(Math.sin(now*9*sp+i))*-3,r=H*.0065+2;c.fillStyle='#40354b';K.dot(x,y,r,'#40354b');K.dot(x-r*1.7,y+1,r*1.05,'#40354b');K.dot(x+r*1.6,y-2,r*.95,'#40354b');K.dot(x+r*1.9,y-3,r*.3,'#fff');if(i%2==0)K.dot(x-r*.2,y-r*2.2,r*1.2,['#ffd83d','#ff7fa8','#6fcf55'][i/2])}}});
}
const mund=()=>{const[a,b]=MU[dyr];return[px+(a-100)/200*A*bred(),py-A*(200-b)/200]},bred=()=>1+maet*.045;
function spis(m,i){reak=m.k==LIV[dyr]?'elsk':m.k=='citron'?'sur':m.k=='chili'?'varm':'godt';rt=now;maet++;idle=0;const M_=mund();[0,.17,.34,.51].forEach((a,q)=>{hiss(a,.08,m.k=='gulerod'||m.k=='ben'||m.k=='kage'?2600:1100,.4);voice({f:[[0,260],[.06,170]],len:.07,at:a,filt:900,vol:.3});K.om(a*1000,()=>{const p=mund();K.puff(p[0],p[1],5,{gulerod:['#ff8a2e'],fisk:['#58aef2'],ben:['#fff4e4'],ost:['#ffd83d'],graes:['#6fcf55'],is:['#ff9ec4','#e8a552'],melon:['#ff5a6a','#3f9f3c'],kage:['#fff','#ffb02e'],citron:['#ffe45c'],chili:['#e5433d']}[m.k],.55)})});
 K.om(720,()=>{if(reak=='elsk'){LYT.op();(SAY[dyr]||FX[dyr])()}else if(reak=='sur')voice({f:[[0,700],[.25,420],[.6,900]],len:.65,type:'triangle',filt:3000,vib:[13,60],vol:.35});else if(reak=='varm'){hiss(0,1.3,3500,.4);voice({f:[[0,500],[.6,1600]],len:1.2,type:'sine',filt:5000,vib:[9,60],vol:.25})}else{LYT.fnis();speak('Mums!')}});
 mad[i]=null;K.om(900,()=>{if(maet<5&&st=='spis')nymad(i)});if(maet>=5){to('maet');K.om(2300,()=>{voice({f:[[0,95],[.3,150],[.9,60]],len:1.1,filt:480,q:3,trem:[27,.7],vol:1.1});hat={x:px,y:py-A,vy:-H*1.1,vx:R(-1,1)*W*.12,r:0,t:now};shakeT=now});K.om(3700,()=>{LYT.fnis();LYT.fest()})}}
let shakeT=-9;
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;
 if(st=='ind'&&now-t0>1)to('spis');else if(st=='maet'&&now-t0>7.2){to('ud')}else if(st=='ud'&&now-t0>1.1){run++;if(run%2==0){ei=(ei+1)%4;K.puff(W/2,H/2,20,['#fff'],2)}nyt()}
 const E_=ENV[ei],hz=H*(L?.6:.43);const sh=now-shakeT<.8?Math.sin(now*70)*6*(1-(now-shakeT)/.8):0;c.save();c.translate(sh,0);
 K.sky(E_.sky[0],E_.sky[1],hz);if(E_.night)K.stjerner(1);K.bakke(E_.far,hz-H*.03,H*.028,.012);K.bakke(E_.mid,hz,H*.02,.016,80);c.fillStyle=E_.near;c.fillRect(-20,hz+H*.012,W+40,H);
 // tæppe
 const ty=H*(L?.8:.6),bw=W*(L?.7:1.06),bx=(L?W*.32:W*.5)-bw/2,n=L?9:7;c.save();c.beginPath();c.moveTo(bx+bw*.08,ty);c.lineTo(bx+bw*.92,ty);c.lineTo(bx+bw,H*(L?.99:.725));c.lineTo(bx,H*(L?.99:.725));c.closePath();c.clip();c.fillStyle='#fff';c.fillRect(-20,ty,W+40,H);c.fillStyle='#ff6a5aa0';for(let i=0;i<n;i+=2)c.fillRect(bx+bw*i/n,ty,bw/n,H);for(let i=0;i<4;i+=2)c.fillRect(-20,ty+i*H*.032,W+40,H*.032);c.restore();
 K.tegn(0);
 // dyret
 const M_=mund();let nr=0;if(drag){const m=mad[drag.i];if(m)nr=clamp(1.25-Math.hypot(m.x-M_[0],m.y-M_[1])/(A*.75))}
 const rx=now-(rt??-9),ty_=rx<.7?.35+.5*Math.abs(Math.sin(rx*18)):0,bv=st=='maet'&&a>2.3&&a<3.3?1:st=='maet'&&a>1.5&&a<=2.3?0:0;gab+=((ty_||bv||nr)-gab)*Math.min(1,dt*18);
 let x=px,y=py,r=Math.sin(now*1.7)*.02,sx=bred(),sy=1+Math.sin(now*2.2)*.008;if(st=='ind')x=px+(1-ease(a/.9))*W,y-=Math.abs(Math.sin(a*11))*A*.1*(a<.9);if(st=='ud'){x=px-ease(a/1)*W*1.1;y-=Math.abs(Math.sin(a*11))*A*.1}
 if(rx<.7){sx+=Math.sin(rx*36)*.02;sy-=Math.sin(rx*36)*.02}else if(rx<2.6&&st=='spis'){if(reak=='elsk'){y-=Math.abs(Math.sin(rx*7))*A*.08;r=Math.sin(rx*7)*.08}if(reak=='sur'){sx*=.93+Math.sin(rx*40)*.02;sy*=1.04;r=Math.sin(rx*30)*.03}if(reak=='varm'){x+=Math.sin(rx*50)*3;sy*=1.03}}
 if(st=='maet'){if(a>1.2&&a<2.3){sx*=1+(a-1.2)*.12;sy*=1+(a-1.2)*.04}if(a>3.4)y-=Math.abs(Math.sin(now*6))*A*.09}
 K.oval(x,py,A*.36*sx,A*.05,'#00000028');const vk=rx>.7&&rx<2.4&&st=='spis'&&reak=='varm';
 K.pet(dyr,x,y,A,{r,sx,sy,sleep:rx>.7&&rx<2.2&&reak=='sur'||(st=='maet'&&a>1.2&&a<2.3)});
 c.save();c.translate(x,y);c.rotate(r);c.scale(A/200*sx,A/200*sy);const mx=MU[dyr][0]-100,my=MU[dyr][1]-200,mw=MU[dyr][2];
 if(vk){c.globalAlpha=.4*bump(rx-.7,1.7);K.oval(0,-116,46,40,'#ff2a1a');c.globalAlpha=1}
 if(maet>0){c.globalAlpha=.14;K.oval(-6,-50,24+maet*4,20+maet*2.6,'#fff');c.globalAlpha=1}
 if(gab>.06){const g=gab*(bv?1.5:1);K.oval(mx,my,mw*(.75+g*.4),mw*g*1.05+2,'#5e1f2e');c.save();c.beginPath();c.ellipse(mx,my,mw*(.75+g*.4),mw*g*1.05+2,0,0,7);c.clip();K.oval(mx,my+mw*g*.8,mw*.7,mw*.55*g,'#ff7d90');c.restore()}
 const ey=[...artOf(dyr).matchAll(/class="eye"><circle cx="([\d.]+)" cy="([\d.]+)"/g)];if(st=='spis'&&rx>.7&&rx<2.4&&reak=='elsk'||st=='maet'&&a>3.4)for(const e of ey)K.hjerte(e[1]-100,e[2]-200,12+Math.sin(now*9)*2,'#ff4f6e');
 if(!hat){const o=K.sp('hat',HAT,84);K.dw(o,0,HY[dyr]-200+8,.5,1,-.08)}c.restore();
 if(vk&&Math.random()<.8)for(const d of[-1,1])K.ps.push({x:x+d*A*.26,y:y-A*.62,vx:d*R(90,200),vy:-R(20,90),g:-60,r:A*R(.02,.04),c:'#ffffffd0',l:.7,t:0,grow:1});if(st=='spis'&&rx>.8&&rx<2&&reak=='elsk'&&Math.random()<.15)K.ps.push({x:x+R(-.4,.4)*A,y:y-A*.7,vx:R(-20,20),vy:-R(60,120),g:0,r:A*.03,c:'#ff5f7e',l:1.2,t:0,h:1});
 if(bv&&Math.random()<.9)K.ps.push({x:M_[0]+R(-9,9),y:M_[1],vx:R(-120,120),vy:-R(60,240),g:0,r:A*R(.03,.06),c:pick(['#c8f59a','#e4ffc8']),l:.9,t:0,grow:1});
 if(hat){const f=now-hat.t;hat.vy+=H*1.1*dt;hat.y+=hat.vy*dt;hat.x+=hat.vx*dt;if(hat.y>py-A*.86&&hat.vy>0&&st=='maet'){hat=null;LYT.dunk(2);K.puff(px,py-A*.9,8,['#ffd83d','#fff'],.8)}else K.dw(K.sp('hatf',HAT,A*.42),hat.x,hat.y,.5,.5,f*7)}
 c.restore();
 // tallerkener og mad
 for(let i=0;i<4;i++){const[X,Y]=plads(i);K.oval(X,Y,F_*.56,F_*.2,'#00000022');K.oval(X,Y-4,F_*.54,F_*.19,'#fff');K.oval(X,Y-5,F_*.4,F_*.13,'#e3edf5')}
 const od=mad.map((m,i)=>[m,i]).filter(q=>q[0]).sort((p,q)=>(drag&&p[1]==drag.i?1:0)-(drag&&q[1]==drag.i?1:0));
 for(const[m,i]of od){const b=ease((now-m.t)/.35),d=drag&&drag.i==i;if(!d&&!m.fly){m.x+=(m.hx-m.x)*Math.min(1,dt*9);m.y+=(m.hy-m.y)*Math.min(1,dt*9)}if(m.fly){const k=clamp((now-m.fly)/.32);m.x=m.fx+(M_[0]-m.fx)*k;m.y=m.fy+(M_[1]+F_*.3-m.fy)*k-Math.sin(k*Math.PI)*H*.08;if(k==1){spis(m,i);continue}}const o=K.sp('m'+m.k,F[m.k],F_*(m.k=='gulerod'||m.k=='is'?.66:.86)),z=(d?1.25:1)*b*(m.fly?1-.4*clamp((now-m.fly)/.32):1);K.dw(o,m.x,m.y-(d?-o.h*.5:F_*.06)-(d||m.fly?0:Math.abs(Math.sin(now*2.6+i*1.2))*F_*.05),.5,1,d?Math.sin(now*9)*.09:Math.sin(now*2+i)*.04,z,z)}
 K.parts(dt);if(st=='maet'&&a>3.6&&a<6.5)K.konfetti();
 if(st=='spis'&&idle>4&&!drag&&maet<5){const m=mad.find(m=>m),k=(now%2)/2;if(m){const e=ease(k/.7);K.haand(m.hx+(M_[0]-m.hx)*e,m.hy-F_*.3+(M_[1]-m.hy+F_*.3)*e,k>.8?1-(k-.8)*5:1)}}
}
return K.spil({start,layout,frame,down(x,y,id){idle=0;if(st=='spis'&&maet<5)for(let i=0;i<4;i++){const m=mad[i];if(m&&!m.fly&&Math.abs(m.x-x)<F_*.6&&Math.abs(m.y-F_*.35-y)<F_*.7){drag={i,id,t:now,x,y};LYT.plop();m.x=x;m.y=y;return}}
 if(Math.hypot(x-px,y-py+A*.5)<A*.42){(SAY[dyr]||FX[dyr])();rt=rt??-9;K.puff(x,y,6,COL,.6);LYT.fnis();return}if(!K.ramt(x,y)){note(pick(SCALE),0,.3,.2);K.puff(x,y,6,COL,.5)}},
 move(x,y,id){if(drag?.id!=id)return;const m=mad[drag.i];if(!m){drag=null;return}m.x=x;m.y=y;const M_=mund();idle=0;if(Math.hypot(x-M_[0],y-M_[1])<A*.17){m.fly=now-.2;m.fx=x;m.fy=y;drag=null}},
 up(id){if(drag?.id!=id)return;const m=mad[drag.i],M_=mund();if(m&&(now-drag.t<.35&&Math.hypot(m.x-drag.x,m.y-drag.y)<14||Math.hypot(m.x-M_[0],m.y-M_[1])<A*.5)){m.fly=now;m.fx=m.x;m.fy=m.y}drag=null},
 dbg:()=>({st,dyr,maet,mad,m:mund(),set(i,k){mad[i].k=k},env(i){ei=i}})})
})();
