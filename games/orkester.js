/* Dyreorkestret: væk musikerne, så sangen bygges op i lag. Mekanik: tænd og sluk */
MINI.ork=(()=>{
const TROM=VB(160,120,'<path d="M10 26V92Q80 124 150 92V26Z" fill="#e5433d"/>'+line('M12 34L44 102L78 38L112 104L148 34','#ffd83d',6)+'<ellipse cx="80" cy="26" rx="70" ry="20" fill="#fff4e4" stroke="#b53630" stroke-width="5"/>');
const TUBA=VB(170,170,line('M40 60V110Q40 146 80 146H104Q136 146 136 112V60','#eeb512',20)+line('M62 66V108Q62 124 80 124H100Q114 124 114 108V60','#ffd83d',13)+'<path d="M92 66Q114 60 104 10H168Q158 60 136 66Z" fill="#ffd83d"/><ellipse cx="136" cy="12" rx="34" ry="10" fill="#c98f0a"/>'+line('M20 56H46','#ffd83d',11));
const XYL=VB(210,100,'<path d="M10 62L200 44V84L10 92Z" fill="#8a5a36"/>'+['#ff5f7e','#ffb02e','#ffd83d','#6fcf55','#45b8d8','#8f7bf0'].map((c,i)=>`<rect x="${14+i*31}" y="${22+i*2}" width="26" height="${72-i*6}" rx="8" fill="${c}"/>`+E(27+i*31,32+i*2,3,3,'#fff')).join(''));
const TRUM=VB(200,90,'<path d="M196 4Q160 34 100 36H20V56H100Q160 58 196 88Z" fill="#ffd83d"/><path d="M196 4Q184 46 196 88Q172 70 160 64V28Q176 20 196 4Z" fill="#eeb512"/><rect x="4" y="34" width="20" height="24" rx="6" fill="#eeb512"/>'+line('M62 22V34M80 22V34M98 22V34','#fff',9)+line('M52 58Q52 78 76 78T100 58','#eeb512',9));
const MAR=VB(80,150,line('M40 70V142','#8a5a36',12)+ball(40,42,34,38,'#6fcf55','#4fae3f')+line('M12 34Q40 48 68 34M10 50Q40 64 70 50','#ffd83d',6)),KLK=VB(200,110,line('M10 14H190','#8a5a36',12)+[0,1,2,3,4].map(i=>`<path d="M${26+i*37} 18V${88-i*11}" stroke="${['#c9f0fb','#ffd83d','#ffb0c4','#c9f0fb','#ffd83d'][i]}" stroke-width="16" stroke-linecap="round"/>`).join(''));
const SVAMP=(c,d)=>VB(140,130,'<path d="M50 60H90L98 124H42Z" fill="#fff4e4"/><path d="M4 66Q8 6 70 6T136 66Q70 84 4 66Z" fill="'+c+'"/><path d="M96 10Q134 24 136 66Q112 74 92 74Q112 40 96 10Z" fill="'+d+'"/>'+E(40,42,11,9,'#fff')+E(74,26,9,7,'#fff')+E(104,50,9,8,'#fff')+at(20,48,.5,eyes(86,18,9)+line('M90 102Q100 112 110 102')));
const STEN=VB(110,80,'<path d="M4 74Q2 20 48 10T106 74Z" fill="#9aa3b8"/><path d="M66 10Q104 22 106 74H78Q92 40 66 10Z" fill="#7d869c"/>'+at(4,-2,.48,eyes(94,18,9)+line('M90 110Q100 120 110 110')));
const DISKO=wrap(ball(100,100,84,84,'#c3cfdc','#8f9ab0')+[-2,-1,0,1,2].map(i=>line(`M${100+i*30} 22Q${100+i*42} 100 ${100+i*30} 178M22 ${100+i*30}Q100 ${100+i*36} 178 ${100+i*30}`,'#7a86a0',3)).join('')+E(66,62,16,12,'#fff',-30)+eyes(94,22,11)+cheeks(114,38)+line('M84 114Q100 132 116 114'));
const M=[
 {bar:8,d:.2,m:[[0,2],[2,2],[4,2],[0,2],[0,2],[2,2],[4,2],[0,2],[4,2],[5,2],[7,4],[4,2],[5,2],[7,4],[7,1],[9,1],[7,1],[5,1],[4,2],[0,2],[7,1],[9,1],[7,1],[5,1],[4,2],[0,2],[0,2],[-5,2],[0,4],[0,2],[-5,2],[0,4]],ch:'CC CC CC CC CC CC CG CG'},
 {bar:8,d:.21,m:[0,0,7,7,9,9,'7',5,5,4,4,2,2,'0',7,7,5,5,4,4,'2',7,7,5,5,4,4,'2',0,0,7,7,9,9,'7',5,5,4,4,2,2,'0'].map(x=>typeof x=='string'?[+x,4]:[x,2]),ch:'CC FC FC GC CF CG CF CG CC FC FC GC'},
 {bar:8,d:.18,m:[[0,2],[0,2],[0,2],[-5,2],[-3,2],[-3,2],[-5,4],[4,2],[4,2],[2,2],[2,2],[0,8],[0,2],[0,2],[0,2],[-5,2],[-3,2],[-3,2],[-5,4],[4,2],[4,2],[2,2],[2,2],[0,8],[0,1],[0,1],[0,2],[0,1],[0,1],[0,2],[0,1],[0,1],[0,1],[0,1],[0,2],[0,2],[0,2],[0,2],[0,2],[-5,2],[-3,2],[-3,2],[-5,4],[4,2],[4,2],[2,2],[2,2],[0,8]],ch:'CC FC CG CC CC FC CG CC CC CC CC FC CG CC'},
 {bar:8,d:.165,m:[[4,2],[4,2],[4,4],[4,2],[4,2],[4,4],[4,2],[7,2],[0,3],[2,1],[4,8],[5,2],[5,2],[5,3],[5,1],[5,2],[4,2],[4,2],[4,1],[4,1],[7,2],[7,2],[5,2],[2,2],[0,8]],ch:'CC CC CC CC FF CC GG CC'},
 {bar:6,d:.19,m:[[0,2],[0,1],[0,2],[2,1],[4,3],[4,3],[4,2],[2,1],[0,2],[2,1],[4,3],[0,3],[4,3],[4,2],[5,1],[7,3],[7,3],[7,2],[5,1],[4,2],[5,1],[7,3],[4,3],[0,3],[0,2],[2,1],[4,3],[4,3],[4,2],[2,1],[0,2],[2,1],[4,3],[0,3],[0,2],[0,1],[0,2],[2,1],[4,3],[4,3],[4,2],[2,1],[0,2],[2,1],[4,3],[0,3]],ch:'CC CC GG CC CC CC GG CC CC CC GG CC CC CC GG CC'}
].map(q=>{const ev={};let t=0;for(const[n,l]of q.m){ev[t]=[n,l];t+=l}return{...q,ev,ch:q.ch.replace(/ /g,''),len:t}});
const CH={C:[0,4,7],F:[5,9,12],G:[-1,2,7]},ROD={C:0,F:5,G:-5},hz=n=>261.63*Math.pow(2,n/12);
const DEL=[{k:'froe',i:TROM,w:.66,dy:.02},{k:'ko',i:TUBA,w:.62,dy:.0,dx:.12},{k:'kat',i:XYL,w:.84,dy:.03},{k:'and',i:TRUM,w:.62,dy:-.2,dx:.34},{k:'mus',i:MAR,w:.26,dy:-.12,dx:.3,to:1},{k:'gris',i:KLK,w:.8,dy:.06}];
let D,A,sang,trin,naeste,st,t0,alle,mode,bt,idle,clk,L;
const ur=()=>ac&&ac.state=='running'?ac.currentTime:now,to=q=>{st=q;t0=now},step=()=>M[sang].d*(mode==2?1.45:mode==1?.88:1);
function layout(){L=W>H;A=L?Math.min(W*.15,H*.4):Math.min(W*.3,H*.2)}
const pos=i=>L?[W*(.1+i*.16),H*(i%2?.8:.7)]:[W*(.19+(i%3)*.31),H*(i<3?.55:.77)];
function start(){
 layout();sang=0;D=DEL.map(q=>({...q,on:0,hit:-9,t:-9}));trin=0;naeste=0;alle=0;mode=0;idle=0;to('spil');clk=ur();
 K.ting({id:'dis',svg:DISKO,at:()=>[W*.5,H*(L?.17:.15),Math.min(W,H)*(L?.24:.3)],tap:()=>{mode=(mode+1)%3;(mode==2?[784,659,523]:[523,659,784]).forEach((f,i)=>note(f*2,i*.08,.2,.15))},over:t=>{const c=K.c;c.strokeStyle='#c3cfdc';c.lineWidth=3;c.beginPath();c.moveTo(t.x,0);c.lineTo(t.x,t.y-t.w*.42);c.stroke()}});
 [[.07,.36,SVAMP('#e5433d','#b53630'),.3],[.93,.36,SVAMP('#8f7bf0','#6a55d0'),.26]].forEach(([x,y,s,w],i)=>K.ting({id:'sv'+i,svg:s,at:()=>[W*(L?(i?.965:.02):x),H*(L?.52:y),A*w*3],ay:1,cd:.12,tap:()=>i?FX.boing():LYT.dunk(1.2)}));
 K.ting({id:'ugle',svg:OWL,at:()=>[W*(L?.84:.86),H*(L?.36:.265)+(anyOn()?Math.abs(Math.sin(puls()*Math.PI))*-6:0),A*.62,anyOn()?Math.sin(puls()*Math.PI)*.14:0],ay:1,tap:()=>FX.owl(),under:t=>{K.c.fillStyle='#4a3524';K.c.beginPath();K.c.roundRect(t.x-t.w*.8,t.y-4,W,t.w*.16,6);K.c.fill()}});
 for(let i=0;i<3;i++)K.ting({id:'st'+i,svg:STEN,at:()=>[W*(L?[.3,.5,.7][i]:[.2,.5,.8][i]),H*(L?.56:.375)+(i%2)*H*.012,A*.38],ay:1,cd:.12,tap:()=>note([523,659,784][i],0,.6,.35)});
 for(let i=0;i<3;i++)K.ting({id:'fly'+i,svg:FLY[i],at:t=>[W*(.2+i*.3)+Math.sin(now*.6+i*2)*W*.12,H*(L?.32:.3)+Math.cos(now*.9+i)*H*.05,A*.26,Math.sin(now+i)*.3],tap:t=>{note(1047+i*200,0,.2,.2);K.puff(t.x,t.y,6,COL,.5)}});
 ['kanin','hund','kylling','hest','faar'].forEach((k,i)=>K.ting({id:'pub'+i,svg:null,at:()=>[W*(.1+i*.2),H+A*.16,A*.62],ay:1,layer:1,tap:()=>(SAY[k]||FX[k])(),over:(t,a)=>K.pet(k,t.x,t.y-(anyOn()||st=='buk'?Math.abs(Math.sin(puls()*Math.PI+(st=='buk'?now*3:0)+i*.5))*A*.12:0)-bump(a,.5)*A*.2,t.w,{r:anyOn()?Math.sin(puls()*Math.PI)*.08:0})}));
}
const anyOn=()=>D.some(q=>q.on),puls=()=>clk/step()/2;
function lyd(i,s,at){const Q=M[sang],b=s%Q.bar,half=Q.bar/2,c=Q.ch[(s/half|0)%Q.ch.length],bl=mode==2?.55:1,o=(w)=>w*bl;const g=D[i];
 const hit=()=>K.om(Math.max(0,at*1000),()=>{g.hit=now});
 if(i==0){const k=b==0||b==half,sn=Q.bar==8?(b==2||b==6):(b==3);if(b==0||Q.bar==8&&b==4){voice({f:[[0,150],[.11,50]],len:.14,at,type:'sine',filt:800,vol:o(.75)});hit()}else if(sn||Q.bar==8&&b==7&&s%16==15){hiss(at,.09,1900,o(.32));voice({f:[[0,220],[.05,150]],len:.06,at,filt:1500,vol:o(.2)});hit()}}
 if(i==1&&(b==0||b==half||Q.bar==8&&(b==2||b==6)&&0)){voice({f:[[0,hz(ROD[c]-24+(b==half&&Q.ch[(s/half|0)-1]==c?-0+7-(c=='C'?12:0)+(c=='C'?0:0):0))]],len:step()*(half-.6),at,type:'sawtooth',filt:420,vol:o(.6)});hit()}
 if(i==2&&Q.ev[s]){const[n,l]=Q.ev[s];voice({f:[[0,hz(n+12)]],len:Math.min(.5,step()*l*.95),at,type:'triangle',filt:5000,vol:o(.5)});voice({f:[[0,hz(n+24)]],len:.09,at,type:'sine',filt:8000,vol:o(.2)});hit()}
 if(i==3&&(Q.bar==8?b==2||b==6:b==2||b==5)){for(const n of CH[c])voice({f:[[0,hz(n)*.98],[.04,hz(n)]],len:step()*1.1,at,type:'sawtooth',filt:1500,vol:o(.13)});hit()}
 if(i==4){hiss(at,b%2?.04:.07,6500,o(b%2?.12:.22));if(b%2==0)hit()}
 if(i==5&&(Q.bar==8?b%2==1:b%3!=0)){const n=CH[c][(s*2+1)%3];voice({f:[[0,hz(n+24)]],len:.5,at,type:'sine',filt:8000,vol:o(.16)});hit()}
}
function frame(dt){
 const c=K.c,a=now-t0;idle+=dt;const u=ur();if(Math.abs(u-clk)>.6||naeste<u-.4)naeste=u+.05;clk=u;
 if(st=='spil'&&anyOn()){while(naeste<u+.14){D.forEach((q,i)=>{if(q.on)lyd(i,trin,Math.max(0,naeste-u))});naeste+=step();trin++;if(trin>=M[sang].len){trin=0;if(alle>0){alle++;if(alle>2){to('buk');K.om(250,()=>{[523,659,784].forEach(f=>note(f,0,.9,.28));for(let i=0;i<60;i++)hiss(.3+i*.045,.04,R(1500,3500),.12)});D.forEach((q,i)=>K.om(1200+i*180,()=>(SAY[q.k]||FX[q.k])()));break}}}}}else if(st=='spil'){trin=0;naeste=u+.05}
 if(st=='buk'&&now-t0>5.5){D.forEach(q=>{q.on=0;q.t=now});sang=(sang+1)%M.length;alle=0;trin=0;to('spil');LYT.gab();idle=0}
 const dis=mode==1;K.sky(dis?'#2a1150':'#142050',dis?'#8a2f8f':'#3f6a78',H*.7);K.stjerner(mode==1?.4:1);
 // disko-stråler
 const dx=W*.5,dy=H*(L?.17:.15),en=anyOn()||st=='buk';for(let i=0;i<10;i++){const an=i*.628+now*(mode==2?.12:mode==1?.8:.3);c.globalAlpha=mode==1?.2:.09;c.fillStyle=COL[i%6];c.beginPath();c.moveTo(dx,dy);c.lineTo(dx+Math.cos(an)*H*1.3,dy+Math.sin(an)*H*1.3);c.lineTo(dx+Math.cos(an+.2)*H*1.3,dy+Math.sin(an+.2)*H*1.3);c.fill()}c.globalAlpha=1;
 // skov
 for(const[x,w]of L?[[.0,.09],[.17,.05],[.8,.05],[.96,.1]]:[[-.02,.16],[.24,.07],[.76,.07],[.98,.18]]){c.fillStyle='#1c3440';c.fillRect(W*x-W*w/2,0,W*w,H*.6)}K.bakke('#24505a',H*(L?.5:.36),H*.02,.014);
 K.bakke('#2f6b5a',H*(L?.56:.385),H*.012,.02,60);
 // scene
 c.fillStyle='#a8643c';c.beginPath();c.roundRect(-20,H*(L?.6:.41),W+40,H,30);c.fill();c.fillStyle='#c27b4c';c.beginPath();c.roundRect(-20,H*(L?.6:.41),W+40,H*(L?.27:.43),24);c.fill();c.strokeStyle='#a8643c';c.lineWidth=3;for(let i=1;i<9;i++){c.beginPath();c.moveTo(W*i/9,H*(L?.6:.41));c.lineTo(W*(.5+(i/9-.5)*1.25),H*(L?.87:.84));c.stroke()}
 for(let i=0;i<8;i++){const x=W*(i+.5)/8,y=H*(L?.885:.862);K.dot(x,y,H*.013,(en&&((puls()|0)+i)%2)?'#fff1a8':'#ffb02e')}
 K.tegn(0);
 // musikere
 D.forEach((q,i)=>{const[x,y]=pos(i);q.x=x;q.y=y;const h=now-q.hit,b=bump(h,.22),w=now-q.t,j=w<.5?bump(w,.5):0,buk=st=='buk'?Math.max(0,Math.sin(a*2.6))*.5:0,g=q.on||st=='buk';
  if(q.on||st=='buk'){c.globalAlpha=.3+b*.3;K.oval(x,y,A*.62,A*.13,COL[i]);c.globalAlpha=.12+b*.08;c.fillStyle='#fff6d0';c.beginPath();c.moveTo(x-A*.12,0);c.lineTo(x+A*.12,0);c.lineTo(x+A*.6,y);c.lineTo(x-A*.6,y);c.fill();c.globalAlpha=1}
  K.oval(x,y,A*.42,A*.07,'#00000030');
  const sw=g?Math.sin(puls()*Math.PI)*.07:Math.sin(now*1.4+i)*.02+.1,br=g?0:Math.sin(now*1.6+i)*.025;
  K.pet(q.k,x,y-j*A*.45-b*A*.05,A*.95,{sleep:!g,r:sw+(st=='buk'?0:0),sx:1+br+b*.05+buk*.12,sy:1-br-b*.06-buk*.45+j*.1});
  const iw=A*q.w,o=K.sp('ins'+i,q.i,iw),ix=x+(q.dx||0)*A,iy=y+(q.dy||0)*A-j*A*.4;
  if(q.to){for(const d of[-1,1])K.dw(o,x+d*A*.4,iy+A*.02-(g?bump(h,.16)*A*.14:-A*.1),.5,1,d*(g?.3+Math.sin(now*22)*.18*b:1.2))}
  else K.dw(o,ix,iy,.5,1,i==3?(g?-.12-b*.15:.35):0,1+b*.07,1-b*.09);
  if(i==0||i==2){const n=b>.05;for(const d of[-1,1]){const up=(d>0)==((trin>>1)%2==0)&&n;c.strokeStyle='#e8c79a';c.lineWidth=A*.035;c.lineCap='round';const sx=ix+d*A*.3,sy=iy-o.h*(g?1.25:.9),ex=ix+d*A*(i?.16:.12),ey=iy-o.h*(up?.86:g?1.3:.95);c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.stroke();K.dot(ex,ey,A*.045,'#fff')}}
  if(!g)for(let z=0;z<2;z++){const k=(now*.4+z*.5+i*.17)%1;c.globalAlpha=Math.sin(k*Math.PI)*.9;c.fillStyle='#fff';c.font='800 '+A*(.13+k*.12)+'px system-ui,sans-serif';c.fillText('z',x+A*(.26+k*.16),y-A*(.8+k*.3))}c.globalAlpha=1;
  if(b>.9&&!q.nt){q.nt=1;K.ps.push({x:x+R(-.2,.2)*A,y:y-A*.95,vx:R(-30,30),vy:-R(60,120),g:-10,r:A*.05,c:COL[i],l:1.2,t:0,node:1})}if(b<.2)q.nt=0});
 for(const p of K.ps)if(p.node){c.globalAlpha=Math.min(1,(p.l-p.t)*2);c.strokeStyle=p.c;c.lineWidth=A*.025;c.beginPath();c.moveTo(p.x+p.r*.9,p.y);c.lineTo(p.x+p.r*.9,p.y-p.r*3.4);c.lineTo(p.x+p.r*2.2,p.y-p.r*2.6);c.stroke();c.globalAlpha=1}
 K.tegn(1);K.parts(dt);
 if((alle>0||st=='buk')&&Math.random()<dt*2.6){const x=R(.1,.9)*W,y=R(.05,.33)*H,k=pick(COL);K.puff(x,y,20,[k,'#fff'],1.3,{g:B*1.2,l:1.2});if(st!='buk')voice({f:[[0,90],[.1,45]],len:.12,type:'sine',filt:500,vol:.18})}if(st=='buk')K.konfetti();
 if(st=='spil'&&idle>4&&!D.every(q=>q.on)){const q=D.find(q=>!q.on);K.haand(q.x,q.y-A*.4+Math.abs(Math.sin(now*4))*12)}
}
return K.spil({start,layout,frame,down(x,y){idle=0;let best=null,bd=A*.62;for(const q of D){const d=Math.hypot(q.x-x,q.y-A*.45-y);if(d<bd){bd=d;best=q}}
 if(best&&st=='spil'){best.on=best.on?0:1;best.t=now;if(best.on){(SAY[best.k]||FX[best.k])();K.puff(best.x,best.y-A*.5,12,COL,1);if(D.every(q=>q.on)&&!alle)alle=1}else{alle=0;LYT.gab()}return}
 if(best){(SAY[best.k]||FX[best.k])();return}if(!K.ramt(x,y))note(pick(SCALE),0,.3,.2)},dbg:()=>({st,sang,trin,alle,D,M:M.map(q=>[q.len,q.ch.length*q.bar/2]),set(a){trin=a}})})
})();
