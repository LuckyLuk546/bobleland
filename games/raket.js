/* Rumraketten: prik løs, så raketten bliver pumpet op. Mekanik: mange hurtige prik */
MINI.raket=(()=>{
const ROCKET=VB(200,300,'<path d="M52 150L6 236L58 224ZM148 150L194 236L142 224Z" fill="#e5433d"/><path d="M148 150L194 236L142 224Z" fill="#b53630"/><path d="M78 244H122L132 272H68Z" fill="#6b6f85"/><path d="M100 4Q176 90 150 250H50Q24 90 100 4Z" fill="#fff"/><path d="M100 4Q176 90 150 250H118Q146 100 100 4Z" fill="#d5dfea"/><path d="M100 4Q138 44 150 92H50Q62 44 100 4Z" fill="#ff6a4d"/><path d="M100 4Q138 44 150 92H128Q122 44 100 4Z" fill="#d8503a"/><circle cx="100" cy="142" r="36" fill="#ffb02e"/><circle cx="100" cy="142" r="28" fill="#c9f0fb"/>'+at(0,130,1,cheeks(80,30)+line('M88 80Q100 92 112 80')));
const PUMP=VB(200,180,'<path d="M20 168H180V178H20Z" fill="#6b6f85"/><path d="M40 90H160L150 168H50Z" fill="#8f7bf0"/><path d="M46 110H154M48 130H152M50 150H150" stroke="#6a55d0" stroke-width="6"/><rect x="28" y="70" width="144" height="24" rx="10" fill="#ffd83d"/>');
const SATEL=VB(260,120,'<path d="M4 30H84V90H4ZM176 30H256V90H176Z" fill="#4a7fe0"/><path d="M30 30V90M57 30V90M202 30V90M229 30V90M4 60H84M176 60H256" stroke="#9cc0ff" stroke-width="4"/><path d="M84 54H176V66H84Z" fill="#9aabbd"/><rect x="98" y="18" width="64" height="84" rx="20" fill="#eef3f8"/>'+at(30,-22,1,eyes(76,13,7)+line('M90 90Q100 98 110 90')));
const KOMET=VB(260,140,'<path d="M90 26Q180 30 256 8Q210 50 258 66Q200 74 240 118Q160 100 90 116Z" fill="#7fd4f5"/><path d="M90 40Q160 46 210 36Q170 60 210 74Q160 80 190 98Q130 92 90 102Z" fill="#d6f4ff"/>'+ball(66,70,56,54,'#ffd83d','#eeb512')+at(-34,-12,1,eyes(74,18,8)+cheeks(92,32)+line('M90 94Q100 104 110 94')));
const UFO=VB(240,170,'<path d="M64 84Q64 14 120 14T176 84Z" fill="#c9f0fb"/>'+ball(120,66,28,30,'#8be36a','#5fbf45')+at(20,-20,1,eyes(80,11,7)+line('M92 96Q100 103 108 96'))+line('M108 38L100 22M132 38L140 22','#5fbf45',5)+'<path d="M64 84Q64 14 120 14T176 84Z" fill="#fff" opacity=".25"/><ellipse cx="120" cy="104" rx="114" ry="38" fill="#8f7bf0"/><ellipse cx="120" cy="96" rx="110" ry="30" fill="#b4a5ff"/>'+[40,80,120,160,200].map((x,i)=>E(x,104-Math.abs(i-2)*-1,9,8,'#ffd83d')).join(''));
const ASTRO=k=>wrap(PETS[k].svg+'<ellipse cx="100" cy="78" rx="76" ry="72" fill="#c9f0fb" opacity=".38"/><ellipse cx="100" cy="78" rx="76" ry="72" fill="none" stroke="#fff" stroke-width="9"/><path d="M50 50Q60 28 84 20" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>');
const FLAGG=VB(100,160,'<path d="M14 6H26V158H14Z" fill="#9aabbd"/><path d="M26 10H94V58H26Z" fill="#e5433d"/><path d="M46 10H56V58H46ZM26 29H94V39H26Z" fill="#fff"/>');
const SLIK=VB(100,190,'<path d="M46 80H54V186H46Z" fill="#fff"/>'+ball(50,46,44,44,'#ff7fb0','#e0588f')+line('M50 46Q58 36 66 46T50 66T26 46T50 18T80 46','#fff',7));
const ISTAP=VB(120,170,'<path d="M60 4L96 60L84 164H36L24 60Z" fill="#a9e6fb"/><path d="M60 4L96 60L84 164H64Z" fill="#6fc6ea"/>'+at(6,16,.54,eyes(120,18,10)+line('M86 142Q100 156 114 142')));
const OSTK=VB(150,110,'<path d="M6 60L112 6Q146 20 146 60V104H6Z" fill="#ffd83d"/><path d="M6 60H146V104H6Z" fill="#eeb512"/>'+E(40,82,11,9,'#c98f0a')+E(104,84,14,10,'#c98f0a')+E(110,36,9,7,'#d99a10'));
const P=[
 {n:'jord',c:'#6fce5a',d:'#4fae3f',top:['#58bdf0','#d8f5fb'],deco:[['trae',()=>TREE,.13,.62],['hus',()=>HOUSE('#ffd9a0'),.87,.7],['flag',()=>FLAGG,.73,.3]],dyr:['and','kat']},
 {n:'ost',c:'#ffd83d',d:'#e8b414',top:['#2a2160','#7a4a9c'],krat:'#d99a10',deco:[['ost',()=>OSTK,.16,.5],['ost2',()=>OSTK,.84,.36],['flag',()=>FLAGG,.7,.26]],dyr:['mus','mus']},
 {n:'slik',c:'#ff9ec4',d:'#ee6fa4',top:['#3a1d66','#c26bb8'],krat:'#ffd0e2',deco:[['slik',()=>SLIK,.12,.34],['slik2',()=>SLIK,.86,.42],['slik3',()=>SLIK,.72,.24]],dyr:['kanin','gris']},
 {n:'is',c:'#d6f4ff',d:'#9fd9f2',top:['#122a5e','#4aa0c8'],krat:'#fff',deco:[['is1',()=>ISTAP,.13,.36],['is2',()=>ISTAP,.87,.46],['fir',()=>FIR,.73,.36]],dyr:['kylling','faar']},
 {n:'bold',c:'#ff7a5c',d:'#dd5238',top:['#1e1650','#5a3fa8'],krat:'#ffd83d',deco:[['bo1',()=>BALLS,.13,.3],['bo2',()=>BALLS,.86,.36],['bo3',()=>BALLS,.73,.2]],dyr:['froe','hund']}
];
const TAL=['en','to','tre','fire','fem','seks','syv','otte','ni','ti'];
let pi,ni,st,t0,n,pilot,last,A,gx,gy,shake,idle,jump,land,pumpT;
const to=s=>{st=s;t0=now};
function layout(){A=Math.min(W*.5,H*.34);gx=W*.5;gy=H*(W>H?.8:.76)}
function scene(){
 K.things=[];const p=P[pi],T=(id,svg,f,tap,x)=>K.ting(Object.assign({id,svg,at:f,tap},x));
 if(pi==0){T('sol',SUN,()=>[W*.86,H*.12+up()*H*.4,Math.min(W,H)*.22,Math.sin(now*.6)*.1],SOL_T);T('sk',CLOUD,()=>[W*.22,H*.22+up()*H*1.6,Math.min(W*.36,180)],SKY_T,{over:SKY_O})}
 else{T('ufo',UFO,()=>[W*.5+Math.sin(now*.5)*W*.32,H*.17+Math.sin(now*1.3)*10+up()*H,A*.62],t=>{t.b=now;[0,.12,.24,.36].forEach((a,i)=>voice({f:[[0,600+i*150],[.1,900+i*150]],len:.12,at:a,type:'sine',filt:5000,vol:.3}))},{sway:.08,under:(t,a)=>{if(a<1.5){const c=K.c;c.globalAlpha=.35*bump(a,1.5);c.fillStyle='#c8ff9a';c.beginPath();c.moveTo(t.x-t.w*.2,t.y);c.lineTo(t.x+t.w*.2,t.y);c.lineTo(t.x+t.w*.55,gy);c.lineTo(t.x-t.w*.55,gy);c.fill();c.globalAlpha=1}}});
  T('sat',SATEL,()=>[W*.2,H*.34+up()*H*.7,A*.5],()=>[0,.1,.3,.4].forEach(a=>voice({f:[[0,1300]],len:.07,at:a,type:'square',filt:3000,vol:.16})),{sway:.15});
  T('kom',KOMET,()=>[W*1.3-((now*.07)%1)*W*1.7,H*.1+((now*.07)%1)*H*.3+up()*H*.6,A*.55,-.3],t=>{hiss(0,.12,3000,.2);voice({f:[[0,500],[.25,1100]],len:.28,at:.1,type:'triangle',filt:4000,vol:.35});hiss(.42,.35,2200,.5);K.om(420,()=>K.puff(t.x-t.w*.3,t.y,18,['#ffd83d','#d6f4ff','#fff'],1.4))});
  const ak=pick(['kat','hund','gris'].filter(k=>k!=pilot));T('ast'+ak,ASTRO(ak),()=>[W*.84+Math.sin(now*.7)*12,H*.38+Math.cos(now*.9)*12+up()*H*.8,A*.4,now*.25],()=>{SAY[ak]();LYT.fnis()})}
 for(const[id,sv,x,w]of p.deco)T(id,sv(),t=>[W*x,surf(W*x)+4+up()*H*1.3-(p.n=='bold'?Math.abs(Math.sin(now*3+x*9))*A*.16:0),A*w],t=>{p.n=='bold'?FX.boing():p.n=='is'?[1568,2093].forEach((f,i)=>note(f,i*.1)):id=='trae'?FX.bird():note(pick(SCALE),0,.3,.3);K.puff(t.x,t.y-t.h*.6,7,COL,.7)},{ay:1,sway:.03});
 p.dyr.forEach((k,i)=>K.ting({id:'d'+i,svg:null,at:t=>[W*(i?.66:.31),surf(W*(i?.66:.31))+H*.045+up()*H*1.3,A*.36],ay:1,layer:1,tap:()=>(SAY[k]||FX[k])(),over:(t,a)=>K.pet(k,t.x,t.y-bump(a,.6)*A*.3-(st=='land'?Math.abs(Math.sin(now*6+i))*A*.12:0),t.w,{r:a<.6?a/.6*6.283:Math.sin(now*2+i)*.05})}));
}
const up=()=>st=='op'?Math.pow(clamp((now-t0-.7)/2.6),2):0;
const surf=x=>gy+(pi?Math.pow((x-W/2)/(W*.5),2)*H*.05:0);
function start(){pi=0;ni=1;n=0;pilot=pick(['kat','hund','gris','froe']);last=0;idle=0;shake=0;jump=-9;pumpT=-9;st='pump';t0=now;layout();scene()}
function pump(){
 if(st=='land'&&now-t0<2.2||st!='pump'&&st!='land')return;if(st=='land'){to('pump');n=0}
 if(now-last<.09)return;last=now;idle=0;n++;pumpT=jump=shake=now;const k=Math.min(10,n);voice({f:[[0,150+k*40],[.12,300+k*75]],len:.15,type:'triangle',filt:2500,vol:.45});hiss(0,.1,800+k*150,.25);note([262,294,330,349,392,440,494,523,587,659][k-1],.04,.2,.25);
 if(k<=10)speak(TAL[k-1]);K.puff(gx-A*.5,surf(gx-A*.5),4,['#fff','#e6e9f2'],.5);
 if(n>=10){to('op');K.om(50,()=>{hiss(0,2.8,500,.55);hiss(.2,2.6,1400,.3);voice({f:[[0,60],[2.8,240]],len:3,filt:500,vol:.5});voice({f:[[0,300],[2.6,1500]],len:2.8,type:'sine',filt:4000,vol:.16})})}
}
function flame(x,y,s){const c=K.c;for(const[k,col]of[[1,'#ff6a4d'],[.7,'#ffb02e'],[.4,'#fff1a8']]){const h=A*.5*k*s*(1+Math.sin(now*40+k*9)*.15);c.fillStyle=col;c.beginPath();c.moveTo(x-A*.12*k,y);c.quadraticCurveTo(x-A*.14*k,y+h*.6,x,y+h);c.quadraticCurveTo(x+A*.14*k,y+h*.6,x+A*.12*k,y);c.fill()}}
function rocket(x,y,r,k,o={}){const w=A*.62,s=K.sp('rak',ROCKET,w),c=K.c,j=now-shake<.3?Math.sin((now-shake)/.3*Math.PI)*.1:0,q=n>=6||st=='op'&&now-t0<.9?Math.sin(now*60)*A*.006*n*.4:0;c.save();c.translate(x+q,y);c.rotate(r);const sx=(1+k*.022)*(1+j),sy=(1+k*.006)*(1-j*.6);c.scale(sx,sy);if(o.fl)flame(0,-s.h*.09,o.fl);K.dw(s,0,0);const py=-s.h*(1-142/300);c.save();c.beginPath();c.arc(0,py,w*.14,0,7);c.clip();K.pet(pilot,0,py+w*.25+Math.sin(now*4)*w*.01,w*.46);c.restore();c.restore()}
function planet(p,alpha){const c=K.c;c.save();const y=up()*H*1.3;c.fillStyle=p.d;c.beginPath();if(pi==0){c.rect(0,gy+y,W,H)}else c.ellipse(W/2,gy+y+H*1.2,W*1.75,H*1.2,0,0,7);c.fill();c.fillStyle=p.c;c.beginPath();if(pi==0)c.rect(0,gy+y,W,H*.1);else c.ellipse(W/2,gy+y+H*1.2,W*1.7,H*1.185,0,0,7);c.fill();if(p.krat)for(const[x,z,r]of[[.2,.12,.05],[.55,.16,.07],[.86,.13,.045],[.36,.2,.035]])K.oval(W*x,gy+y+H*z,W*r,W*r*.36,p.krat);
 // planetens ansigt
 const fy=gy+y+H*(W>H?.13:.13),fs=A/200*.8;if(pi){const f=K.sp('ans',wrap(eyes(80,30,11)+cheeks(104,50)+line('M80 104Q100 126 120 104')),200*fs);K.dw(f,W/2,fy,.5,.45,0,1,1+K.jig(t0+.0)*.5)}c.restore()}
function frame(dt){
 const c=K.c,a=now-t0,p=P[pi],u=up();idle+=dt;
 // rejse
 if(st=='op'&&now-t0>3.4){pi=ni;ni=ni%4+1;if(pi==4)ni=0;to('rejs');K.puff(0,0,0,COL);scene()}
 if(st=='rejs'&&now-t0>3.4){to('ned');voice({f:[[0,900],[2,250]],len:2,type:'sine',filt:3000,vol:.2});hiss(0,2,700,.3)}
 if(st=='ned'&&now-t0>2){to('land');n=0;shake=now;LYT.dunk();LYT.fest();burst(W/2,H*.4,30,COL,1.8);K.puff(gx,gy,16,['#fff','#e6e9f2'],1.2)}
 const space=st=='rejs';
 if(space){K.sky('#0d1240','#3a2a78')}else{const m=pi==0?u:0,mix=(p1,q)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(p1.substr(i,2),16)*(1-m)+parseInt(q.substr(i,2),16)*m))+')';K.sky(mix(p.top[0],'#0d1240'),mix(p.top[1],'#3a2a78'))}
 if(pi||u>.3||space)K.stjerner(pi||space?1:(u-.3)*1.4,space||st=='op'?now*H*1.2:st=='ned'?now*H*.5:0);
 if(!space){const off=st=='ned'?(1-ease(a/2))*H*.9:0;c.save();c.translate(0,off);if(pi==0)K.bakke('#a5dc8f',gy-H*.02+u*H,H*.03,.012);planet(p);K.tegn(0);c.restore()}
 if(space){// forbi andre planeter
  const k=a/3.4;[['#ff9ec4','#e0588f',.15,.16],['#8be36a','#5fbf45',.85,.11],['#ffd83d','#e8b414',.2,.09]].forEach(([c1,d,x,r],i)=>{const y=(k*1.5-i*.45)*H*1.2;K.oval(W*x,y,A*r*2,A*r*2,d);K.oval(W*x-A*r*.15,y-A*r*.15,A*r*1.8,A*r*1.8,c1);if(i<2){c.strokeStyle='#ffffff90';c.lineWidth=A*.03;c.beginPath();c.ellipse(W*x,y,A*r*3,A*r*.7,-.3,0,7);c.stroke()}});
  rocket(gx+Math.sin(a*2)*W*.08,H*.62-Math.sin(a*1.4)*H*.05,Math.sin(a*2)*.16+(a>1&&a<2?ease(a-1)*6.283:0),4,{fl:1.2});if(Math.random()<.5)K.ps.push({x:gx+R(-10,10),y:H*.7,vx:R(-30,30),vy:H*.5,g:0,r:A*.05,c:pick(['#ffb02e','#ff6a4d','#fff1a8']),l:.7,t:0});
 }else if(st=='op'){const y=surf(gx)-u*H*.25-ease((a-.7)/2.6)*H*.1+(a>3?-(a-3)*H*2:0);rocket(gx,y,0,10*(1-clamp(a/2)),{fl:a<.7?.6:1.3});if(Math.random()<.95)for(let i=0;i<3;i++)K.ps.push({x:gx+R(-A*.12,A*.12),y:y+A*.1,vx:R(-160,160)*(1-u),vy:R(40,200),g:0,r:A*R(.05,.12),c:pick(['#fff','#e6e9f2','#ffd9a0']),l:R(.6,1.2),t:0,grow:1})}
 else if(st=='ned'){const e=ease(a/2);rocket(gx,surf(gx)-(1-e)*H*.75,Math.sin(a*5)*.08*(1-e),0,{fl:.9-e*.5})}
 else rocket(gx,surf(gx)-(st=='land'?bump(a,.5)*8:0),0,Math.min(10,n));
 if(!space){
  // pumpe med hoppende hjælper, og ti lamper der tæller
  if(st=='pump'||st=='land'||st=='op'){const px=gx-A*.62,py=surf(px)+H*.012+u*H*1.3,j=now-pumpT<.25?bump(now-pumpT,.25):0,w=A*.42,o=K.sp('pumpe',PUMP,w);c.strokeStyle='#40354b';c.lineWidth=A*.04;c.lineCap='round';c.beginPath();c.moveTo(px+w*.35,py-w*.1);c.quadraticCurveTo(px+w*.62,py-w*.02,gx-A*.14,surf(gx)-w*.1+u*H*1.3);c.stroke();K.dw(o,px,py,.5,1,0,1+j*.12,1-j*.35);const hj=now-pumpT,hy=hj<.25?-bump(hj,.25)*A*.02+j*o.h*.2:-Math.abs(Math.sin(now*3))*A*.05;K.pet('kanin'==p.dyr[0]?'hund':'kanin',px,py-o.h*.58+hy-(hj>.25&&hj<.5?bump(hj-.25,.25)*A*.14:0),A*.32);
   const L=10;for(let i=0;i<L;i++){const an=Math.PI*(1.12+i/(L-1)*.76),x=gx+Math.cos(an)*A*.86,y=surf(gx)-A*.42+Math.sin(an)*A*.66+(st=='op'?-u*H:0),on=i<n&&st!='land';if(st=='op'&&now-t0>1)break;const z=on&&i==n-1?1+bump(now-pumpT,.3)*.6:1;K.dot(x,y,A*.05*z,'#ffffffaa');K.dot(x,y,A*.038*z,on?'#ffd83d':'#00000030')}}
  K.tegn(1)}
 K.parts(dt);if(st=='land'&&a<5)K.konfetti();
 if((st=='pump'||st=='land'&&a>4)&&idle>3.5){const k=Math.abs(Math.sin(now*7));K.haand(gx+A*.08,surf(gx)-A*.45+k*12)}
}
return K.spil({start,layout,frame,down(x,y){const t=K.ramt(x,y,.85);if(!t||Math.hypot(x-gx,y-(gy-A*.4))<A*.55)pump()},stop(){},dbg:()=>({st,n,pi})})
})();
