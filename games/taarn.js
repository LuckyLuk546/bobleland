/* Vælte-tårnet: slip ting fra kranen, så de stabler sig. Mekanik: slip */
MINI.taarn=(()=>{
const f=(x,y,k=1)=>at(x-100*k,y-88*k,k,eyes(82,20,9)+cheeks(100,34)+line('M88 100Q100 113 112 100'));
const T={
 kasse:VB(200,130,'<rect x="4" y="4" width="192" height="122" rx="12" fill="#d99a58"/><path d="M160 4H184Q196 4 196 16V114Q196 126 184 126H160Z" fill="#b87a3c"/><path d="M4 34H196M4 96H196" stroke="#b87a3c" stroke-width="6"/>'+f(96,66)),
 ost:VB(200,110,'<path d="M6 60L150 8Q196 20 196 60V104H6Z" fill="#ffd83d"/><path d="M6 60H196V104H6Z" fill="#eeb512"/>'+[[34,88,9],[168,82,12],[150,34,8],[60,72,6]].map(p=>E(p[0],p[1],p[2],p[2]*.8,'#d99a10')).join('')+f(106,76,.85)),
 sofa:VB(240,130,'<rect x="24" y="4" width="192" height="90" rx="30" fill="#ff7fb0"/><rect x="2" y="42" width="48" height="80" rx="22" fill="#e85f96"/><rect x="190" y="42" width="48" height="80" rx="22" fill="#e85f96"/><rect x="36" y="70" width="168" height="50" rx="16" fill="#ff9ec4"/>'+f(120,44)),
 budding:VB(180,120,'<path d="M40 22H140L172 104H8Z" fill="#f9d37a"/><path d="M36 22Q90 -6 144 22L150 44Q138 60 126 46Q112 66 96 48Q80 66 66 46Q48 62 30 42Z" fill="#a8603a"/><rect y="100" width="180" height="16" rx="8" fill="#fff"/>'+f(90,74,.9)),
 gave:VB(150,140,'<rect x="8" y="36" width="134" height="100" rx="8" fill="#8f7bf0"/><rect x="2" y="24" width="146" height="30" rx="8" fill="#a594ff"/><path d="M65 24H85V136H65Z" fill="#ffd83d"/><path d="M75 24Q40 -10 34 12Q36 26 75 24Q114 26 116 12Q110 -10 75 24Z" fill="#ffd83d"/>'+f(75,92,.8)),
 tv:VB(200,130,'<rect x="4" y="4" width="192" height="116" rx="18" fill="#40354b"/><rect x="18" y="18" width="136" height="88" rx="12" fill="#8fdcff"/>'+E(175,38,9,9,'#ffd83d')+E(175,64,9,9,'#ff6a4d')+f(86,60,.95)),
 melon:VB(200,110,'<path d="M4 8H196Q190 106 100 106T4 8Z" fill="#3f9f3c"/><path d="M18 8H182Q174 92 100 92T18 8Z" fill="#fff"/><path d="M26 8H174Q166 84 100 84T26 8Z" fill="#ff5a6a"/>'+E(48,26,4,7,'#40354b')+E(152,26,4,7,'#40354b')+f(100,44,.8)),
 kat:VB(220,110,line('M196 84Q222 60 200 34','#e0801f',14)+ball(120,70,88,40,'#ffa53d','#e0801f')+line('M120 32V52M146 34L142 54M168 44L160 60','#c9660d',7)+at(-14,-8,.62,shut(PETS.kat.svg.replace(/^[\s\S]*?(?=<path d="M50 66)/,''))))
};
const NN=Object.keys(T),PUDE=VB(200,90,'<rect x="4" y="8" width="192" height="76" rx="36" fill="#7fd4f5"/><rect x="4" y="8" width="180" height="64" rx="32" fill="#a9e6fb"/>'+line('M40 28Q60 22 80 28','#fff',7));
const KEGLE=VB(100,120,'<path d="M50 4L82 104H18Z" fill="#ff8a2e"/><path d="M38 42H62L70 66H30Z" fill="#fff"/><rect x="4" y="100" width="92" height="16" rx="8" fill="#e06a10"/>'+at(-2,40,.52,eyes(70,18,9)));
const FLY_=VB(260,130,'<path d="M20 34L50 34L70 70H30Z" fill="#e5433d"/><path d="M30 60Q60 44 200 48Q250 54 250 78Q240 98 190 98H70Q36 96 30 60Z" fill="#fff"/><path d="M70 98Q36 96 30 72H250V78Q240 98 190 98Z" fill="#d5dfea"/><path d="M110 78H170L130 126H104Z" fill="#e5433d"/>'+[90,118,146].map(x=>E(x,64,8,8,'#4aa8f0')).join('')+at(120,-14,.95,eyes(80,14,7)+line('M92 92Q100 100 108 92')));
const BALLON=VB(200,280,line('M66 176L78 226M134 176L122 226','#8a5a36',5)+'<path d="M72 222H128L122 270H78Z" fill="#c98a4b"/>'+ball(100,96,90,92,'#ff5f7e','#d8405f')+'<path d="M100 4Q50 96 100 188Q150 96 100 4Z" fill="#ffd83d"/>'+f(100,96,1.1));
const ORDER=['kasse','sofa','ost','tv','budding','gave','melon','kat'];
let u,cx,gnd,tower,hang,drop,cam,st,t0,wob,order,driver,idle,nedk,wind;
const top=()=>tower.reduce((a,b)=>a+b.h,0),sz=k=>{const m=T[k].match(/viewBox="0 0 (\d+) (\d+)/);return[m[1]/200*u,m[2]/200*u]};
const SYo=z=>gnd-z+cam;// z = højde over jorden
function layout(){u=Math.min(W*.44,H*.3);cx=W*.46;gnd=H*(W>H?.86:.84);if(tower)for(const b of tower)[b.w,b.h]=sz(b.k)}
function ny(){const k=order.pop();const[w,h]=sz(k);hang={k,w,h,t:now}}
function runde(){tower=[];drop=null;order=[...ORDER].sort(()=>Math.random()-.5);st='leg';t0=now;wob=0;idle=0;driver=pick(KEYS);ny()}
function start(){
 cam=0;const g=(id,svg,at_,tap,x)=>K.ting(Object.assign({id,svg,at:at_,tap},x));
 g('sol',SUN,()=>[W*.62,H*.15+cam*.12,Math.min(W,H)*.22,Math.sin(now*.6)*.1],SOL_T);
 g('sk1',CLOUD,()=>[W*.24+Math.sin(now*.1)*20,H*.24+cam*.3,W*.3<150?W*.3:150],SKY_T,{over:SKY_O});
 g('sk2',CLOUD,()=>[W*.8,-H*.25+cam*.45,Math.min(W*.36,190)],SKY_T,{over:SKY_O});g('sk3',CLOUD,()=>[W*.1,-H*.62+cam*.5,Math.min(W*.4,210)],SKY_T,{over:SKY_O});
 g('bal',BALLON,()=>[W*.86,H*.1-u*2.1+cam*.8+Math.sin(now)*8,u*.42],t=>{t.p=1;popS();[523,659,784].forEach((h,i)=>note(h,i*.1))},{sway:.05});
 g('fly',FLY_,()=>[(now*W*.09+W*.2)%(W*1.6)-W*.3,-u*1.5+cam*.85+Math.sin(now*2)*6,u*.62],()=>{voice({f:[[0,160],[.5,260],[1,150]],len:1.05,filt:700,vol:.4})});
 g('gra',VB(300,210,at(150,106,1,BIL.grav.full('hund'))),t=>[W*(W>H?.13:.17),gnd+cam+6,u*.72],()=>{SAY.hund();voice({f:[[0,150]],len:.4,filt:700,vol:.5})},{ay:1});
 g('bra',VB(300,210,at(150,106,1,BIL.brand.full('gris'))),()=>[W*(W>H?.84:.85),gnd+cam+6,u*.78],()=>[0,.35,.7].forEach((a,i)=>voice({f:[[0,i%2?440:587]],len:.33,at:a,type:'triangle',filt:2500,vol:.4})),{ay:1,over:(t,a)=>{if(a<1.2)for(let i=0;i<2;i++)K.ps.push({x:t.x-t.w*.2,y:t.y-t.h*.8,vx:-R(80,220),vy:-R(160,330),g:600,r:R(3,7),c:pick(['#5aa9f0','#8fd0ff']),l:1,t:0})}});
 g('keg',KEGLE,()=>[W*(W>H?.3:.36),gnd+cam+H*.07,u*.24],()=>FX.boing(),{ay:1,layer:1});g('ke2',KEGLE,()=>[W*(W>H?.68:.66),gnd+cam+H*.1,u*.28],()=>{FX.boing();LYT.fnis()},{ay:1,layer:1});
 layout();runde();
}
function slip(){if(st!='leg'||drop||!hang||now-hang.t<.25)return;idle=0;drop=Object.assign(hang,{x:hookX(),y:hookY()+hang.h*.5+u*.12,v:0});hang=null;LYT.plop();voice({f:[[0,900],[.4,300]],len:.4,type:'sine',filt:3000,vol:.18})}
const hookX=()=>cx+Math.sin(now*1.5)*W*(W>H?.13:.24),hookY=()=>H*(W>H?.13:.15);
function frame(dt){
 const c=K.c,a=now-t0,n=tower.length;idle+=dt;
 const mål=Math.max(0,top()-(gnd-H*(W>H?.52:.46)));cam+=((st=='fald'||st=='ryd'?0:mål)-cam)*Math.min(1,dt*(st=='fald'?4:3));
 const hi=clamp(cam/(u*2.6)),mix=(p,q)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(p.substr(i,2),16)*(1-hi)+parseInt(q.substr(i,2),16)*hi))+')';
 K.sky(mix('#58bdf0','#20286a'),mix('#d8f5fb','#8a7fd0'),gnd);if(hi>.35)K.stjerner((hi-.35)*1.5);
 K.bakke('#a5dc8f',gnd-H*.05+cam,H*.03,.012);
 // kran
 const mx=W*.955,hx=st=='leg'?hookX():cx+W*.1,hy=hookY();c.strokeStyle='#ffb02e';c.lineWidth=u*.07;c.beginPath();c.moveTo(mx,H+40);c.lineTo(mx,H*.05);c.moveTo(W+20,H*.05);c.lineTo(cx-W*.36,H*.05);c.stroke();c.lineWidth=u*.022;c.strokeStyle='#e0801f';c.beginPath();for(let y=H*.05;y<H;y+=u*.16){c.moveTo(mx-u*.035,y);c.lineTo(mx+u*.035,y+u*.16)}for(let x=cx-W*.36;x<W;x+=u*.16){c.moveTo(x,H*.05-u*.035);c.lineTo(x+u*.16,H*.05+u*.035)}c.stroke();
 K.tegn(0);
 c.fillStyle='#e2b377';c.fillRect(0,gnd+cam,W,H*2);c.fillStyle='#cf9b5c';for(let i=0;i<14;i++)K.oval((i*97%100)/100*W,gnd+cam+H*.03+(i*37%100)/100*H*.12,14,4,'#cf9b5c');
 K.oval(cx,gnd+cam+4,u*.75,u*.07,'#b98448');
 // tårnet
 wob*=1-Math.min(1,dt*.9);const sway=st=='vakl'?.05+a*.05:.004+n*.0022+wob;
 if(st!='fald'&&st!='ryd'){let z=0;tower.forEach((b,i)=>{const l=now-b.t,s=l<.4?Math.sin(l/.4*Math.PI)*.2*(1-l/.4+.3):0,ph=now*(st=='vakl'?5:2.4)-i*.25,dx=Math.sin(ph)*sway*z*1.1;b.x=cx+b.o+dx;b.z=z;b.r=Math.cos(ph)*sway*.7;const bx=1+s+(b.k=='budding'?Math.sin(now*9)*.03*(1+wob*30):0);K.dw(K.sp(b.k,T[b.k],b.w),b.x,SYo(z),.5,1,b.r,bx,2-bx);z+=b.h})}
 // falder ned i puderne
 if(st=='fald'||st=='ryd'){const pu=K.sp('pude',PUDE,u*.8);for(let i=0;i<7;i++)K.dw(pu,W*(.1+i*.135),gnd+cam+(i%2?10:-6)+(st=='ryd'?a*a*H*.8:H*.5*(1-ease(a/.35))),.5,1,Math.sin(i*3)*.15);
  for(const b of tower){if(st=='fald'){b.vy+=H*2.2*dt;b.X+=b.vx*dt;b.Y+=b.vy*dt;b.r+=b.vr*dt;const fl=gnd-u*.18;if(b.Y>fl&&b.vy>0){if(b.vy>H*.4)LYT.dunk(R(.8,1.6));b.Y=fl;b.vy*=-.42;b.vx*=.6;b.vr*=.5}b.X=clamp(b.X,b.w*.4,W-b.w*.4)}else b.Y+=dt*H*(1+a*3);K.dw(K.sp(b.k,T[b.k],b.w),b.X,b.Y+cam,.5,.5,b.r)}
  K.konfetti();if(st=='fald'&&now-t0>5.5){st='ryd';t0=now}if(st=='ryd'&&now-t0>.9)runde();
  KEYS.slice(0,5).forEach((k,i)=>K.pet(k,W*(.1+i*.2),H+u*.06-Math.abs(Math.sin(now*5+i))*u*.18+(st=='ryd'?a*H*.4:H*.3*(1-ease(a/.6))),u*.4))}
 // krog og ting
 const it=hang;c.strokeStyle='#40354b';c.lineWidth=u*.025;const sw=Math.sin(now*1.5-.9)*.12;c.save();c.translate(hx,H*.05);c.rotate(-sw*.5);c.beginPath();c.moveTo(0,0);c.lineTo(0,hy-H*.05);c.stroke();c.translate(0,hy-H*.05);K.dot(0,0,u*.05,'#e5433d');
 if(it){const e=ease((now-it.t)/.3);c.beginPath();c.moveTo(0,0);c.lineTo(-it.w*.4*e,u*.12);c.moveTo(0,0);c.lineTo(it.w*.4*e,u*.12);c.stroke();K.dw(K.sp(it.k,T[it.k],it.w),0,u*.12,.5,0,0,e,e)}c.restore();
 K.oval(hx,H*.05,u*.09,u*.04,'#40354b');{const w=u*.36;c.fillStyle='#ff6a4d';c.beginPath();c.roundRect(mx-w*.75,H*.05+u*.05,w,w*.95,w*.2);c.fill();c.fillStyle='#c9f0fb';c.beginPath();c.roundRect(mx-w*.65,H*.05+u*.05+w*.1,w*.8,w*.6,w*.12);c.fill();K.pet(driver,mx-w*.25,H*.05+u*.05+w*.72,w*.62,{ay:.8})}
 if(drop){drop.v+=H*2.6*dt;drop.y+=drop.v*dt;const zt=SYo(top());if(drop.y+drop.h*.5>=zt){const b={k:drop.k,w:drop.w,h:drop.h,o:clamp((drop.x-cx)*.32,-u*.2,u*.2),t:now};tower.push(b);drop=null;wob+=.012;const i=tower.length;LYT.dunk(.8+i*.12);note([262,294,330,349,392,440,494,523][i-1],.05,.3,.3);if(b.k=='kat')SAY.kat();if(b.k=='budding')FX.boing();K.puff(cx,zt,8,['#fff','#ffe9c0'],.7);
   if(i>=8){st='vakl';t0=now;for(let q=0;q<22;q++)hiss(q*.1,.07,400+q*20,.1+q*.012);voice({f:[[0,300],[2.2,900]],len:2.3,type:'sine',filt:3000,vib:[7,40],vol:.2})}else ny()}
  else K.dw(K.sp(drop.k,T[drop.k],drop.w),drop.x,drop.y,.5,.5,Math.sin(now*12)*.05)}
 if(st=='vakl'&&now-t0>2.4){let z=0;for(const b of tower){b.X=b.x;b.Y=SYo(z+b.h/2)-cam;b.vx=R(-1,1)*W*.45;b.vy=-R(0,H*.5);b.vr=R(-6,6);z+=b.h}st='fald';t0=now;FX.boing();LYT.fnis();LYT.fnis(1.3);K.om(700,()=>LYT.fest());burst(W/2,H*.4,40,COL,2)}
 K.tegn(1);K.parts(dt);
 if(st=='leg'&&idle>5&&hang)K.haand(hx+Math.sin(now*3)*4,hy+hang.h*.9+u*.1+Math.abs(Math.sin(now*4))*10);
}
return K.spil({start,layout,frame,down(x,y){const t=K.ramt(x,y,.9);if(t&&st=='leg'&&t.id[0]=='s'){}if(!t||t.layer==0&&y<H*.5&&t.id.startsWith('sk'))slip()},stop(){tower=null},dbg:()=>({st,n:tower.length,cam})})
})();
