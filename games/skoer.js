/* Skøre dyr: stryg til siden og byt hoved, krop og ben. Mekanik: stryg */
MINI.skoer=(()=>{
const Y=[[-40,118],[118,167],[167,240]],DYR=['ko','gris','faar','and','kat','hund','hest','froe','kanin','mus'];
const del=(k,b,z)=>VB(200,200,`<defs><clipPath id="c${b}"><path d="M-60 ${Y[b][0]}H260V${Y[b][1]+.8}H-60Z"/></clipPath></defs><g clip-path="url(#c${b})">${z?shut(artOf(k)):artOf(k)}</g>`);
const TROMME=VB(180,150,'<path d="M10 34V120Q90 158 170 120V34Z" fill="#e5433d"/>'+line('M12 42L50 132L90 48L130 132L168 42','#ffd83d',7)+'<ellipse cx="90" cy="34" rx="80" ry="24" fill="#fff4e4" stroke="#b53630" stroke-width="6"/>'+line('M40 2L84 30M140 2L98 28','#c98a4b',9));
const POP=VB(150,210,'<path d="M14 6H136L128 34H22Z" fill="#e5433d"/><rect x="18" y="34" width="114" height="96" fill="#c9f0fb"/><path d="M18 96Q40 78 60 94T100 90T132 98V130H18Z" fill="#fff1c4"/><path d="M10 130H140V200H10Z" fill="#e5433d"/><path d="M32 130H54V200H32ZM96 130H118V200H96Z" fill="#fff"/>'+at(-25,84,1,eyes(76,17,8)+line('M88 94Q100 106 112 94')));
const SKAAL=VB(180,170,'<path d="M40 26Q-20 90 40 152H140Q200 90 140 26Z" fill="#c9f0fb"/><path d="M18 74Q6 118 40 152H140Q174 118 162 74Q90 90 18 74Z" fill="#7fd4f5"/><path d="M36 14H144V32H36Z" fill="#fff"/><path d="M36 146H144V162H36Z" fill="#9adbf0"/><path d="M48 44Q30 66 34 92" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>'),KLOV=VB(130,84,'<path d="M92 42L126 14Q118 42 126 70Z" fill="#e0681a"/>'+ball(56,42,50,34,'#ff8a2e','#e0681a')+'<path d="M64 10Q78 42 64 74L78 70Q90 42 78 14Z" fill="#fff"/>'+eye(34,34,8)+E(10,42,9,9,'#e5433d'));
const KANON=VB(200,140,'<path d="M20 40L170 10L190 70L50 104Z" fill="#8f7bf0"/><path d="M150 14L176 8L196 70L168 76Z" fill="#ffd83d"/>'+at(16,-34,1,eyes(88,16,8)+line('M88 104Q100 114 112 104'))+ball(66,102,34,34,'#e5433d','#b53630')+E(66,102,11,11,'#ffd83d'));
const FARV=[['#ff8f8a','#ff7a78'],['#ffc65c','#ffb63d'],['#7fd0ee','#63c0e4']],DIS=[['#8a3fb0','#7a30a2'],['#4a4fc4','#3d42b4'],['#c03f94','#ae3184']];
let L,A,bx,bw,top,ix,an,drag,st,t0,n,dis,dk,idle,last,puls,glad;
const to=q=>{st=q;t0=now};
function layout(){L=W>H;if(L){A=Math.min(H*.9,W*.5);bw=W*.6;bx=(W-bw)/2;top=H*.5-A*.52}else{A=Math.min(W*.86,H*.5);bw=W;bx=0;top=H*.27}}
const bY=b=>[top+A*[-.09,.59,.835][b],top+A*[.59,.835,1.05][b]];
function start(){
 layout();ix=[0,0,0].map(()=>Math.random()*10|0);if(ix[0]==ix[1])ix[1]=(ix[1]+3)%10;if(ix[2]==ix[1])ix[2]=(ix[2]+4)%10;an=[null,null,null];drag=null;n=0;dis=0;dk=0;idle=0;last=-9;glad=-9;puls=[-9,-9,-9];to('leg');
 K.om(400,()=>lydAf());const T=(id,svg,p,l,w,tap,x={})=>K.ting(Object.assign({id,svg,at:()=>{const[a,b]=L?l:p;return[W*a,H*b,(L?H*.2:W*.21)*w]},ay:1,tap},x));
 T('trom',TROMME,[.15,.985],[.1,.97],1.1,()=>{for(let i=0;i<12;i++)hiss(i*.06,.05,900,.12+i*.02);K.om(760,()=>{hiss(0,.5,6000,.35);LYT.dunk(.7)})});
 T('pop',POP,[.4,.985],[.1,.56],1,()=>{for(let i=0;i<9;i++)voice({f:[[0,R(500,1000)],[.04,1500]],len:.05,at:i*.12+R(0,.05),type:'sine',filt:5000,vol:.35})},{cd:1.4,over:(t,a)=>{if(a<1.2&&Math.random()<.4)K.ps.push({x:t.x+R(-.2,.2)*t.w,y:t.y-t.h*.95,vx:R(-150,150),vy:-R(200,430),g:700,r:R(5,9),c:pick(['#fff','#fff1c4','#ffe28a']),l:1.4,t:0})}});
 T('skaal',SKAAL,[.65,.985],[.9,.97],1,()=>{LYT.splash()},{cd:1.6,over:(t,a)=>{const u=a<1.3?bump(a,1.3):0;K.dw(K.sp('klov',KLOV,t.w*.5),t.x+Math.sin(now*1.2)*t.w*.14*(1-u),t.y-t.h*.4-u*t.w*1.1,.5,.5,a<1.3?a/1.3*6.283:0,Math.cos(now*1.2)>0&&a>1.3?-1:1);if(a<.4||a>1.1&&a<1.3)K.ps.push({x:t.x,y:t.y-t.h*.85,vx:R(-90,90),vy:-R(60,200),g:600,r:R(3,6),c:'#8be3f0',l:.8,t:0})}});
 T('kan',KANON,[.88,.985],[.9,.56],1.05,t=>{LYT.dunk(.8);hiss(0,.3,700,.6);K.puff(t.x+t.w*.4,t.y-t.h*.8,26,COL,1.7);LYT.fnis()},{at:t=>[W*(L?.9:.87),H*(L?.56:.985),(L?H*.2:W*.21)*1.05,-.35]});
 K.ting({id:'lys',svg:null,at:()=>[W*.55,H*(L?.05:.1),W*(L?.8:.72)],hh:()=>H*.09,cd:.8,tap:()=>{dis=dis?0:1;(dis?[392,523,659,784,1047]:[1047,784,659,523]).forEach((f,i)=>note(f,i*.08,.25,.3))}});
}
function lydAf(){const h=DYR[ix[0]],b=DYR[ix[2]],s=k=>(SAY[k]||FX[k])();s(h);if(h!=b)K.om(620,()=>s(b))}
function skift(b,d){if(st!='leg')return;an[b]={d,t:now,fra:drag&&drag.b==b?drag.dx:0,gl:ix[b]};ix[b]=(ix[b]+d+10)%10;n++;idle=0;LYT.swish();note([523,659,784][b],.22,.25,.3);
 K.om(330,()=>{puls[b]=now;glad=now;LYT.plop();const m=ix[0]==ix[1]&&ix[1]==ix[2];if(m){LYT.op();speak(({kanin:'Kanin',mus:'Mus'})[DYR[ix[0]]]||PETS[DYR[ix[0]]].name);K.puff(bx+bw/2,top+A*.4,34,COL,2);n=Math.max(n,8)}else lydAf();
  if(n>=8&&st=='leg'){n=0;K.om(900,()=>{if(st=='leg'){to('show');LYT.fest();for(let i=0;i<14;i++)hiss(i*.05,.05,900,.15)}})}})}
function dyr(x,y,w,o={}){const z=(now%4.1)<.13;for(const b of[2,1,0]){const q=K.sp('d'+DYR[ix[b]]+b+(b==0&&z?'z':''),del(DYR[ix[b]],b,z&&b==0),A),k=w/A;K.dw(q,x+(o.dx?.[b]||0),y+(o.dy?.[b]||0),.5,1,o.r||0,k*(o.sx||1),k*(o.sy||1))}}
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;dk+=(dis-dk)*Math.min(1,dt*3);const X=bx+bw/2,bund=top+A*1.0;
 if(st=='show'&&now-t0>8.5)to('leg');
 // telt
 const s1=dk>.5?['#3a1a66','#2c1252']:['#e5534c','#fff1e0'];c.fillStyle=s1[0];c.fillRect(0,0,W,H);for(let i=0;i<13;i++){c.fillStyle=i%2?s1[1]:s1[0];c.beginPath();c.moveTo(W/2,-H*.25);c.lineTo(W/2+(i-6.5)*W*.26,H);c.lineTo(W/2+(i-5.5)*W*.26,H);c.fill()}
 c.fillStyle=dk>.5?'#241046':'#f0c987';c.fillRect(0,H*(L?.8:.83),W,H);c.fillStyle=dk>.5?'#3a1a66':'#e0b36a';for(let i=0;i<20;i++)K.oval((i*61.8%100)/100*W,H*(L?.83:.85)+(i*37%100)/100*H*.15,12,4,c.fillStyle);
 const F=dk>.5?DIS:FARV,sk=st=='show'?ease(a/.5)*(1-ease((a-7.9)/.6)):0;
 // de tre bånd
 for(let b=0;b<3;b++){const[y0,y1]=bY(b),off=(b%2?1:-1)*sk*W*1.2;c.save();c.beginPath();c.roundRect(bx+off+(L?0:-20),y0,bw+(L?0:40),y1-y0,L?20:0);c.clip();c.fillStyle=F[b][0];c.fillRect(bx+off-20,y0,bw+40,y1-y0);c.fillStyle=F[b][1];const ph=(now*14*(b%2?1:-1))%60;for(let x=-60;x<bw+80;x+=60){c.beginPath();if(b==0)c.arc(bx+off+x+ph,y0+30,13,0,7),c.closePath(),c.moveTo(bx+off+x+43+ph,y0+(y1-y0)*.55),c.arc(bx+off+x+30+ph,y0+(y1-y0)*.55,13,0,7),c.closePath(),c.moveTo(bx+off+x+13+ph,y1-26),c.arc(bx+off+x+ph,y1-26,13,0,7);else if(b==1)c.rect(bx+off+x+ph,y0,26,y1-y0);else{c.moveTo(bx+off+x+ph,y1);c.lineTo(bx+off+x+30+ph,y0+8);c.lineTo(bx+off+x+60+ph,y1)}c.fill()}c.restore();c.fillStyle='#ffffffc0';if(b&&!sk)c.fillRect(bx,y0-2,bw,4)}
 // pile
 if(sk<.5)for(let b=0;b<3;b++){const[y0,y1]=bY(b),y=(y0+y1)/2,q=Math.sin(now*4+b)*5*(1+(idle>3)*1.2);for(const d of[-1,1]){const x=X+d*(bw/2-A*.075)+d*q,r=A*.035;c.strokeStyle='#fff';c.lineWidth=A*.028;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x-d*r*.6,y-r*1.1);c.lineTo(x+d*r*.6,y);c.lineTo(x-d*r*.6,y+r*1.1);c.stroke()}}
 if(st=='leg'||sk<.02){
  const g=now-glad,ben=DYR[ix[2]],fl=['froe','kanin'].includes(ben),jp=g<1.6?(fl?Math.abs(Math.sin(g*8))*A*.09:Math.abs(Math.sin(g*11))*A*.02):0,vr=g<1.6?Math.sin(g*(fl?8:11))*(ben=='and'?.09:.035):Math.sin(now*1.6)*.012;
  c.save();if(L){c.beginPath();c.rect(bx,0,bw,H);c.clip()}c.translate(X,bund-jp);c.rotate(vr);for(const b of[2,1,0]){const[y0,y1]=bY(b),q=an[b],p=now-puls[b],pz=p<.35?Math.sin(p/.35*Math.PI)*.08:0;const tegn=(k,dx,z)=>K.dw(K.sp('d'+k+b+(z?'z':''),del(k,b,z),A),dx,0,.5,1,0,1+pz,1);
   if(q){const e=ease((now-q.t)/.32),D=bw*.9;tegn(DYR[q.gl],q.fra+(-q.d*D-q.fra)*e);tegn(DYR[ix[b]],q.fra+q.d*D+(-q.fra-q.d*D)*e);if(e>=1)an[b]=null}
   else{const dx=drag&&drag.b==b?drag.dx:0;tegn(DYR[ix[b]],dx,b==0&&(now%4.1)<.13);if(dx){const d=dx>0?-1:1;tegn(DYR[(ix[b]+d+10)%10],dx+d*bw*.9)}}}
  c.restore()}
 // show på manegen
 if(st=='show'&&a>.3){const w=A*.72,k=clamp((a-.4)/7.2),x=W*.5+Math.sin(k*Math.PI*4)*W*.27,y=H*(L?.9:.76),ben=DYR[ix[2]],fl=['froe','kanin'].includes(ben),hop=Math.abs(Math.sin(a*(fl?6:9)))*w*(fl?.2:.06);for(const d of[-1,1]){c.globalAlpha=.3;c.fillStyle=d<0?'#fff6b0':'#ffc6ea';c.beginPath();c.moveTo(W*(.5+d*.4)-10,0);c.lineTo(W*(.5+d*.4)+10,0);c.lineTo(x+w*.55,y);c.lineTo(x-w*.55,y);c.fill()}c.globalAlpha=1;K.oval(x,y,w*.62,w*.12,'#fff6b0a0');const sp=a>5.6&&a<6.6;c.save();c.translate(x,y-hop);c.rotate(Math.sin(a*9)*(ben=='and'?.16:.07)+(sp?ease(a-5.6)*6.283:0));if(sp)c.translate(0,0);dyr(0,0,w,{sx:1+Math.sin(a*18)*.02});c.restore();K.konfetti();DYR.filter((k,i)=>!ix.includes(i)).slice(0,L?7:5).forEach((k,i,l)=>K.pet(k,W*(i+.5)/l.length,H*1.03-Math.abs(Math.sin(now*6+i))*A*.05,A*.24));if(Math.floor(a*1.1)!=Math.floor((a-dt)*1.1))hiss(0,.25,2200,.1)}
 // lyskæde
 {const n1=L?16:10,yy=H*(L?.03:.075);c.strokeStyle='#40354b';c.lineWidth=3;c.beginPath();c.moveTo(W*(L?.1:.19),yy);c.quadraticCurveTo(W*.58,yy+H*.07,W+4,yy-6);c.stroke();for(let i=0;i<n1;i++){const k=(i+.5)/n1,x0=W*(L?.1:.19),x=(1-k)**2*x0+2*k*(1-k)*W*.58+k*k*(W+4),y=(1-k)**2*yy+2*k*(1-k)*(yy+H*.07)+k*k*(yy-6),o=Math.sin(now*(dk>.5?9:3)+i*2)>-.2,j=K.jig(K.things[4]?.t??-9,.5);c.globalAlpha=o?.35:.08;K.dot(x,y+10+j*10,H*.022,COL[(i+(dk>.5?now*5|0:0))%6]);c.globalAlpha=1;K.dot(x,y+10+j*10,H*.0115,COL[(i+(dk>.5?now*5|0:0))%6])}}
 // gardiner
 if(!L){c.fillStyle='#b5304a';for(const d of[0,1]){c.beginPath();const x=d?W:0,s=d?-1:1;c.moveTo(x,H*.12);c.quadraticCurveTo(x+s*W*.2,H*.13,x+s*W*.03,H*.255);c.lineTo(x,H*.255);c.fill()}}
 if(st!='show'||L)K.tegn(0);if(dk>.4)for(let i=0;i<7;i++){const an2=now*.7+i*.9;c.globalAlpha=.1*dk;c.fillStyle=COL[i%6];c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2+Math.cos(an2)*H*1.4,Math.abs(Math.sin(an2))*H*1.4);c.lineTo(W/2+Math.cos(an2+.22)*H*1.4,Math.abs(Math.sin(an2+.22))*H*1.4);c.fill()}c.globalAlpha=1;
 K.parts(dt);
 if(st=='leg'&&idle>4&&!drag){const k=(now%1.8)/1.8,b=(now/1.8|0)%3,[y0,y1]=bY(b);K.haand(X+(.28-.56*ease(k/.75))*bw,(y0+y1)/2-10,k>.8?1-(k-.8)*5:1)}
}
return K.spil({start,layout,frame,down(x,y,id){idle=0;if(st=='leg'&&x>bx&&x<bx+bw)for(let b=0;b<3;b++){const[y0,y1]=bY(b);if(y>=y0&&y<y1&&!an[b]){drag={b,id,x,y,dx:0,t:now};LYT.plop();return}}if(st=='show'){K.puff(x,y,10,COL,1);LYT.fnis();return}const t=K.ramt(x,y);if(!t){note(pick(SCALE),0,.3,.2);K.puff(x,y,6,COL,.5)}},
 move(x,y,id){if(drag?.id!=id)return;drag.dx=x-drag.x;idle=0;if(Math.abs(drag.dx)>bw*.3){skift(drag.b,drag.dx>0?-1:1);drag=null}},
 up(id){if(drag?.id!=id)return;const d=drag;skift(d.b,Math.abs(d.dx)<12?(d.x<bx+bw/2?-1:1):d.dx>0?-1:1);drag=null},dbg:()=>({st,ix,n,bx,bw,y:[0,1,2].map(bY),set(a){ix=a},N(a){n=a}})})
})();
