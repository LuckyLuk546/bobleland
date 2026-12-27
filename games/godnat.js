/* Godnat, dyr: træk i snore og dyner, så der bliver stille. Mekanik: dæk til og sluk */
MINI.godnat=(()=>{
const SENG=(c,d)=>VB(240,190,`<path d="M8 40Q8 20 24 20T40 40V180H8Z" fill="#a86b3c"/><path d="M200 78Q200 62 216 62T232 78V180H200Z" fill="#a86b3c"/><path d="M20 112H222V160H20Z" fill="#c98a4b"/><path d="M20 142H222V160H20Z" fill="#a86b3c"/><path d="M34 98H210V122H34Z" fill="#fff"/><path d="M44 66Q78 54 112 66Q122 88 112 108Q78 116 44 108Q34 88 44 66Z" fill="#eef3fb"/>`);
const DYNE=(c,d)=>VB(200,130,`<path d="M10 18Q60 2 100 12T190 18Q200 70 194 122Q150 132 100 124T8 122Q0 70 10 18Z" fill="${c}"/><path d="M150 14Q172 14 190 18Q200 70 194 122Q176 128 158 126Q172 70 150 14Z" fill="${d}"/><path d="M10 18Q60 2 100 12T190 18L192 40Q140 32 100 36T8 40Z" fill="#fff"/>`+[[44,70],[92,96],[134,66],[66,108],[166,100]].map(p=>at(p[0]-12,p[1]-12,.12,inner(wrap(TREATS[0].replace(/<g class="eye">[\s\S]*$/,''))))).join(''));
const LAMPE=VB(180,150,line('M90 0V34','#40354b',6)+'<path d="M52 32H128L172 112H8Z" fill="#ff8a5c"/><path d="M104 32H128L172 112H122Z" fill="#e06a3c"/><ellipse cx="90" cy="112" rx="82" ry="15" fill="#fff1a8"/>'+at(-10,-6,1,eyes(76,17,8)+cheeks(92,30)+line('M90 90Q100 101 110 90')));
const VIN=VB(260,240,'<rect x="6" y="6" width="248" height="228" rx="20" fill="#fff"/><rect x="24" y="24" width="212" height="192" rx="8" fill="#ff9e7a"/><path d="M24 24H236V110H24Z" fill="#ffc48a"/><path d="M24 168Q80 130 140 164T236 150V216H24Z" fill="#6fa06a"/>'+at(92,70,.6,inner(SUN))),NATV=VB(260,240,'<rect x="6" y="6" width="248" height="228" rx="20" fill="#fff"/><rect x="24" y="24" width="212" height="192" rx="8" fill="#1f2a66"/><path d="M24 168Q80 130 140 164T236 150V216H24Z" fill="#23484c"/>'+[[60,60],[200,52],[176,104],[84,112],[52,140]].map(p=>E(p[0],p[1],3.5,3.5,'#fff')).join('')+at(96,40,.58,inner(MOON)));
const BAMSE=wrap(ball(56,40,22,22,'#c98a5a','#a86b3c')+ball(144,40,22,22,'#c98a5a','#a86b3c')+E(56,40,11,11,'#f2c9a0')+E(144,40,11,11,'#f2c9a0')+ball(60,178,24,17,'#c98a5a','#a86b3c')+ball(140,178,24,17,'#c98a5a','#a86b3c')+ball(100,146,46,42,'#c98a5a','#a86b3c')+E(98,150,26,26,'#f2c9a0')+ball(100,78,54,48,'#c98a5a','#a86b3c')+E(100,96,24,18,'#f2c9a0')+eyes(72,22)+E(100,88,9,7,'#2a2030')+smile(98,9)+'<path d="M100 122L74 112V134ZM100 122L126 112V134Z" fill="#e5433d"/>'+E(100,123,7,7,'#b53630'));
const NATL=VB(110,140,'<path d="M30 112H80V134H30Z" fill="#8f7bf0"/>'+ball(55,62,44,52,'#fff','#e3e0f5')+at(-45,-18,1,eyes(76,14,7)+cheeks(92,26)+line('M91 92Q100 101 109 92'))),KATS=VB(240,120,TAA());
function TAA(){return line('M206 90Q236 60 210 40','#8a93ad',15)+ball(126,76,96,42,'#a9b1c4','#858da5')+at(-6,8,.62,shut(PETS.kat.svg.replace(/^[\s\S]*?(?=<path d="M50 66)/,'')).replaceAll('#ffa53d','#a9b1c4').replaceAll('#e0801f','#858da5').replaceAll('#c9660d','#6b7490'))}
const FARVER=[['#7fb2f0','#5f94d8'],['#ff9ec4','#ee7fae'],['#8fd68a','#6cb868'],['#ffcf6b','#eeb040']];
// Brahms' vuggevise i skala-trin (halvtoner, slag)
const MEL=[[4,.5],[4,.5],[7,2],[4,.5],[4,.5],[7,2],[4,.5],[7,.5],[12,1],[11,1],[9,1],[9,1],[7,1],[2,.5],[4,.5],[5,1],[2,1],[2,.5],[4,.5],[5,2],[2,.5],[5,.5],[11,.5],[9,.5],[7,1],[11,1],[12,2]];
let L,D,B1,S,senge,job,st,t0,drag,idle,dim,lm,mt,mi,zz,gard,lamp,stj,vis,melT,bort;
const to=q=>{st=q;t0=now};
function layout(){L=W>H;B1=L?W*.225:W*.46;S=B1*.56}
const sP=i=>L?[W*(.135+i*.243),H*.93]:[W*(.255+(i%2)*.49),H*(i<2?.7:.95)];
function start(){
 layout();const k=[...KEYS].sort(()=>Math.random()-.5).slice(0,4);senge=k.map((k,i)=>({k,i,o:0,m:0,t:-9,gab:-9}));lamp={o:0,m:0,t:-9};gard={o:0,m:0,t:-9};dim=0;idle=0;drag=null;mt=0;mi=0;vis=0;melT=-9;bort=0;to('leg');K.om(500,()=>speak('Godnat!'));
 K.ting({id:'uro',svg:null,at:()=>[W*(L?.62:.3),H*(L?.02:.16),B1*.5],hh:()=>B1*.7,ay:0,cd:3,tap:()=>[784,988,1175,988,784].forEach((f,i)=>note(f,i*.25,.8,.14*lyd())),over:(t,a)=>{const c=K.c,v=now*.4+(a<4?ease(a/4)*9:0),y=t.y+B1*.2;c.strokeStyle='#ffffff90';c.lineWidth=2.5;c.beginPath();c.moveTo(t.x,t.y-H*.2);c.lineTo(t.x,y);c.moveTo(t.x-B1*.24*Math.cos(v),y);c.lineTo(t.x+B1*.24*Math.cos(v),y);c.moveTo(t.x-B1*.24*Math.sin(v),y+3);c.lineTo(t.x+B1*.24*Math.sin(v),y+3);c.stroke();[[Math.cos(v),TREATS[0],'u0'],[-Math.cos(v),inner(MOON),'u1'],[Math.sin(v),TREATS[1],'u2'],[-Math.sin(v),inner(CLOUD),'u3']].forEach(([q,s,id],i)=>{const X=t.x+q*B1*.24,l=B1*(.12+.05*(i%2));c.beginPath();c.moveTo(X,y);c.lineTo(X,y+l);c.stroke();K.dw(K.sp(id,id=='u3'?CLOUD:wrap(s),B1*.17),X,y+l+B1*.07,.5,.5,Math.sin(now+i)*.1)})}});
 K.ting({id:'bam',svg:BAMSE,at:()=>[W*(L?.98:.5),H*(L?.62:.72),B1*(L?.36:.3)],ay:1,cd:1.6,tap:t=>{voice({f:[[0,300],[.2,380],[.5,280]],len:.55,type:'triangle',filt:1200,vol:.3*lyd()});K.puff(t.x,t.y-t.h*.6,6,['#ff5f7e','#ffb0bf'],.5,{h:1,g:-30,l:1.6})}});
 K.ting({id:'nl',svg:NATL,at:()=>[W*(L?.035:.055),H*(L?.62:.5),B1*.2],ay:1,cd:.6,tap:t=>{t.q=((t.q||0)+1)%5;note(523+t.q*60,0,.7,.2*lyd())},over:t=>{t.gl=['#ffd98a','#ff9ec4','#8be3f0','#a8e68f','#c9a5ff'][t.q||0]}});
 K.ting({id:'mis',svg:KATS,at:()=>[W*(L?.5:.5),H*(L?.99:.992),B1*.46,0],ay:1,layer:1,cd:2,tap:()=>voice({f:[[0,58],[1.8,62]],len:1.9,filt:300,trem:[24,.9],vol:.75*lyd()}),sway:0});
}
const lyd=()=>1-dim*.45,rest=()=>[lamp,gard,...senge].filter(q=>!q.o).length;
function gor(q){if(q.o)return;q.o=1;q.t=now;idle=0;const n=6-rest();
 if(q==lamp){voice({f:[[0,700],[.03,300]],len:.05,type:'square',filt:2500,vol:.3});K.om(200,()=>FX.owl())}
 else if(q==gard)hiss(0,.7,1400,.22);
 else{hiss(0,.35,700,.25);q.gab=now;K.om(350,()=>{const s=mt;voice({f:[[0,360],[.35,480],[1.1,170]],len:1.2,type:'triangle',filt:850,vol:.32*lyd()})});K.om(1700,()=>speak('Godnat, '+PETS[q.k].name.toLowerCase()))}
 if(rest()==0)K.om(2600,()=>{to('nat')})}
// vuggevisen bliver langsommere og svagere, jo flere der sover
function musik(dt){if(!ac)return;const n=6-rest(),bl=.62+n*.06+(st=='nat'?Math.min(.5,(now-t0)*.006):0);mt-=dt;if(mt<=0){const[s,b]=MEL[mi],v=(st=='nat'?.13:.2-n*.012);const f=349.2*Math.pow(2,s/12);voice({f:[[0,f]],len:Math.min(2.2,b*bl*1.5),type:'sine',filt:3000,vol:v*1.5});voice({f:[[0,f*2]],len:.35,type:'sine',filt:6000,vol:v*.35});if(b>=1)voice({f:[[0,f/2]],len:b*bl*1.3,type:'triangle',filt:700,vol:v*.7});mt=b*bl;mi++;if(mi>=MEL.length){mi=0;mt+=bl*2}}
 if((now/3.4|0)!=((now-dt)/3.4|0)&&senge.some(q=>q.o)){hiss(.0,1.1,420,.05);hiss(1.5,1.2,300,.045)}}
const FIG={kat:[[-1,-.7],[-.6,-.1],[.6,-.1],[1,-.7],[1,.5],[0,1],[-1,.5],[-1,-.7]],fisk:[[-1,0],[-.3,-.6],[.5,0],[1,-.5],[1,.5],[.5,0],[-.3,.6],[-1,0]],and:[[-.9,-.5],[-.4,-.9],[0,-.5],[0,0],[.9,-.1],[.6,.7],[-.5,.7],[-.4,-.2],[-.9,-.5]]};
function stjerner(c){ // loftet bliver en stjernehimmel, hvor stjernerne danner dyr
 const k=vis;if(k<=.01)return;const top=H*(L?.5:.46);for(let i=0;i<70;i++){const x=(i*137.5%100)/100*W,y=((i*61.8%100)/100)**1.2*top;c.globalAlpha=k*(.45+.45*Math.sin(now*1.3+i*2))*(1-y/top*.6);K.dot(x,y,1.2+i%3*.9,'#fff')}
 Object.entries(FIG).forEach(([n,P],i)=>{const cx=W*(L?[.42,.72,.88]:[.3,.56,.83])[i],cy=H*(L?[.4,.42,.2]:[.4,.455,.415])[i],r=Math.min(W*.1,H*.1),u=clamp(k*3-i*.7);if(u<=0)return;c.globalAlpha=.4*u;c.strokeStyle='#cfe0ff';c.lineWidth=2;c.beginPath();const m=u*(P.length-1);for(let q=0;q<=m;q++){const p=P[q];q?c.lineTo(cx+p[0]*r,cy+p[1]*r):c.moveTo(cx+p[0]*r,cy+p[1]*r)}c.stroke();P.forEach((p,q)=>{if(q>m)return;const b=bump(now-(stj?.t||-9),1.2)*(stj?.i==i?1:0);c.globalAlpha=u;K.dot(cx+p[0]*r,cy+p[1]*r,3.5+Math.sin(now*2+q)*1+b*5,'#fff6c0')})});c.globalAlpha=1}
function frame(dt){
 const c=K.c,a=now-t0;if(!drag)idle+=dt;const n=6-rest(),m=st=='nat'?1:n/6*.8;dim+=(m-dim)*Math.min(1,dt*1.1);vis+=((st=='nat'?1:0)-vis)*Math.min(1,dt*.45);musik(dt);
 const mix=(p,q,k=dim)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(p.substr(i,2),16)*(1-k)+parseInt(q.substr(i,2),16)*k))+')',fl=H*(L?.66:.545);
 c.fillStyle=mix('#ffe0b0','#2a2f66');c.fillRect(0,0,W,H);c.fillStyle=mix('#ffd294','#30366f');for(let x=0;x<W;x+=W/(L?14:7)){c.fillRect(x,0,W/(L?28:14),fl)}
 {const G=c.createLinearGradient(0,0,0,fl);G.addColorStop(0,'#0c1240');G.addColorStop(1,'#0c124000');c.globalAlpha=vis;c.fillStyle=G;c.fillRect(0,0,W,fl);c.globalAlpha=1}
 c.fillStyle=mix('#fff','#4a5190');c.fillRect(0,fl-H*.018,W,H*.018);c.fillStyle=mix('#d99a62','#2b2650');c.fillRect(0,fl,W,H);c.fillStyle=mix('#c98a52','#241f46');for(let i=1;i<7;i++)c.fillRect(0,fl+(H-fl)*i/7,W,3);
 K.oval(W/2,H*(L?.92:.84),W*.46,H*(L?.13:.1),mix('#ff9e8a','#4a3a78'));K.oval(W/2,H*(L?.92:.84),W*.38,H*(L?.1:.078),mix('#ffb8a8','#564588'));
 stjerner(c);
 // vindue med gardiner
 {const w=L?H*.44:W*.42,x=W*(L?.25:.73),y=H*(L?.27:.235),g=gard,k=Math.max(ease((now-g.t)/.9)*g.o,g.m),o=K.sp('vin',VIN,w),o2=K.sp('vin2',NATV,w);g.x=x;g.y=y;g.w=w;g.h=o.h;K.dw(o,x,y,.5,.5);c.globalAlpha=clamp(dim*1.3);K.dw(o2,x,y,.5,.5);c.globalAlpha=1;
  for(const d of[-1,1]){const cw=w*(.14+.43*k),X=x+d*w*.56;for(let i=0;i<4;i++){c.fillStyle=mix(i%2?'#8f7bf0':'#a594ff',i%2?'#4a3f9a':'#5648a8');const f0=X-d*cw*i/4,f1=X-d*cw*(i+1)/4;c.beginPath();c.moveTo(f0,y-o.h*.56);c.lineTo(f1,y-o.h*.56);c.lineTo(f1+Math.sin(now*1.2+i)*2,y+o.h*.58);c.lineTo(f0,y+o.h*.6);c.fill()}}c.fillStyle=mix('#a86b3c','#4a3a5a');c.beginPath();c.roundRect(x-w*.62,y-o.h*.6,w*1.24,o.h*.05,6);c.fill()}
 // lampe med snor
 {const w=B1*.52,x=W*(L?.46:.4),y=0,q=lamp,len=H*(L?.05:.03),tr=q.m*B1*.22+bump(now-q.t,.4)*B1*.16,o=K.sp('lam',LAMPE,w);q.x=x;q.w=w;const on=q.o?1-ease((now-q.t)/.4):1;if(on>0){c.globalAlpha=.22*on;c.fillStyle='#fff3b0';c.beginPath();c.moveTo(x-w*.4,len+o.h*.75);c.lineTo(x+w*.4,len+o.h*.75);c.lineTo(x+w*1.7,H);c.lineTo(x-w*1.7,H);c.fill();c.globalAlpha=1}c.strokeStyle='#40354b';c.lineWidth=4;c.beginPath();c.moveTo(x,0);c.lineTo(x,len+4);c.stroke();K.dw(o,x,len,.5,0,Math.sin(now*1.1)*.015+K.jig(q.t,.06));if(on<1){c.globalAlpha=(1-on)*.55;K.oval(x,len+o.h*.75,w*.45,w*.085,'#40354b');c.globalAlpha=1}
  q.sx=x+w*.3;q.sy=len+o.h*.78+B1*.3+tr;c.strokeStyle=mix('#fff','#c9cdf0');c.lineWidth=3.5;c.beginPath();c.moveTo(q.sx,len+o.h*.74);c.lineTo(q.sx,q.sy);c.stroke();K.dot(q.sx,q.sy,B1*(.052+(!q.o?Math.sin(now*4)*.006:0)),'#ff5f7e');K.dot(q.sx-B1*.015,q.sy-B1*.015,B1*.015,'#ffffffa0')}
 K.tegn(0);{const t=K.things.find(t=>t.id=='nl'),k=.12+dim*.4;const G=c.createRadialGradient(t.x,t.y-t.h*.55,0,t.x,t.y-t.h*.55,B1*.75);G.addColorStop(0,t.gl||'#ffd98a');G.addColorStop(1,'#ffffff00');c.globalAlpha=k;c.fillStyle=G;c.fillRect(t.x-B1,t.y-t.h*.55-B1,B1*2,B1*2);c.globalAlpha=1}
 // senge
 senge.forEach((q,i)=>{const[x,y]=sP(i),o=K.sp('seng',SENG(),B1),f=FARVER[i],d=K.sp('dyne'+i,DYNE(...f),B1*.76);q.x=x;q.y=y;const k=q.o?Math.max(q.m0||0,ease((now-q.t)/.6)):q.m;K.oval(x,y,B1*.46,B1*.05,'#00000026');K.dw(o,x,y);
  const sov=q.o&&now-q.gab>1.7,g=now-q.gab,gb=g>.35&&g<1.5?Math.sin((g-.35)/1.15*Math.PI):0,vaag=!q.o;const px=x-B1*.17,py=y-B1*.2,br=sov?Math.sin(now*1.7+i)*.018:0,hop=vaag?Math.abs(Math.sin(now*2.6+i*1.3))*B1*.03:0;
  c.save();c.beginPath();c.rect(x-B1,y-B1*2,B1*2,B1*2-B1*.27);c.clip();K.pet(q.k,px,py-hop,S,{sleep:q.o&&g>.3,r:vaag?Math.sin(now*2+i)*.05:-.05*ease(g),sy:1+br+gb*.04});
  if(gb>.05){const A=S/200,mu=({ko:[100,108],gris:[100,113],faar:[100,112],and:[100,97],kat:[100,106],hund:[100,110],hest:[100,116],froe:[100,104]})[q.k];K.oval(px+(mu[0]-100)*A,py-(200-mu[1])*A,14*A,17*A*gb,'#5e1f2e');K.oval(px,py-(192-mu[1])*A,9*A,7*A*gb,'#ff7d90')}c.restore();
  const dy=B1*(.02-.3*k),dh=1+br*2+(q.o?bump(now-q.t,.6)*.06:0);K.dw(d,x+B1*(.05+.0*k),y-B1*.17+0,.5,1,0,1,(.42+.27*k)*dh);
  if(!q.o&&!drag){const v=Math.sin(now*3+i)*.5+.5;c.globalAlpha=.5+.4*v;c.strokeStyle='#fff';c.lineWidth=B1*.02;c.lineCap='round';c.lineJoin='round';const ax=x+B1*.2,ay=y-B1*.44-v*B1*.03;c.beginPath();c.moveTo(ax-B1*.045,ay);c.lineTo(ax,ay-B1*.045);c.lineTo(ax+B1*.045,ay);c.stroke();c.globalAlpha=1}
  if(sov)for(let z=0;z<2;z++){const u=(now*.28+z*.5+i*.21)%1;c.globalAlpha=Math.sin(u*Math.PI)*.8;c.fillStyle='#fff';c.font='800 '+B1*(.06+u*.06)+'px system-ui,sans-serif';c.fillText('z',px+B1*(.16+u*.12+Math.sin(u*6)*.02),py-S*(.75+u*.4))}c.globalAlpha=1});
 K.tegn(1);{const t=K.things.find(t=>t.id=='mis');for(let z=0;z<1;z++){const u=(now*.25)%1;c.globalAlpha=Math.sin(u*Math.PI)*.6;c.fillStyle='#fff';c.font='800 '+B1*(.05+u*.05)+'px system-ui,sans-serif';c.fillText('z',t.x-t.w*.2+u*8,t.y-t.h-u*B1*.14);c.globalAlpha=1}}
 // mørke
 c.fillStyle='#0b1038';c.globalAlpha=dim*.34+(st=='nat'?Math.min(.22,a*.008):0);c.fillRect(0,0,W,H);c.globalAlpha=1;if(vis>.3){c.globalAlpha=(vis-.3)*.9;for(let i=0;i<9;i++){const u=(now*.05+i*.111)%1;K.dot(((i*37%100)/100)*W+Math.sin(now*.5+i)*20,H*(.98-u*.6),2.6,'#ffe9a0')}c.globalAlpha=1}
 K.parts(dt);
 if(st=='leg'&&idle>4){const q=!lamp.o&&n%3==0?lamp:senge.find(q=>!q.o)||(!gard.o?gard:lamp),k=(now%1.9)/1.9,e=ease(k/.7);if(!q.o){if(q==lamp)K.haand(q.sx,q.sy+e*B1*.2,k>.8?1-(k-.8)*5:1);else if(q==gard)K.haand(gard.x+gard.w*(.5-.35*e),gard.y,k>.8?1-(k-.8)*5:1);else K.haand(q.x+B1*.12,q.y-B1*(.22+e*.28),k>.8?1-(k-.8)*5:1)}}
}
return K.spil({start,layout,frame,down(x,y,id){idle=0;
 if(!lamp.o&&Math.abs(x-lamp.x)<lamp.w*.62&&y<lamp.sy+B1*.14&&Math.hypot(x-lamp.sx,y-lamp.sy)<B1*.9){drag={q:lamp,id,x,y};return}
 for(const q of senge)if(Math.abs(x-q.x)<B1*.5&&y<q.y+B1*.04&&y>q.y-B1*.82){if(!q.o){drag={q,id,x,y};LYT.plop()}else{voice({f:[[0,260],[.25,300],[.6,200]],len:.65,type:'triangle',filt:700,vol:.2*lyd()});K.puff(q.x-B1*.17,q.y-B1*.6,3,['#ff8fa8'],.3,{h:1,g:-20,l:1.8})}return}
 if(!gard.o&&Math.abs(x-gard.x)<gard.w*.62&&Math.abs(y-gard.y)<gard.h*.62){drag={q:gard,id,x,y};return}
 if(K.ramt(x,y))return;if(vis>.4&&y<H*.45){const i=clamp(Math.floor(x/W*3),0,2);stj={i,t:now};[784,988,1175].forEach((f,q)=>note(f,q*.22,.9,.09));K.puff(x,y,7,['#fff6c0','#fff'],.4,{g:0,l:1.6});return}
 note(pick([349,440,523]),0,.8,.12*lyd());K.puff(x,y,4,['#fff','#ffe9a0'],.3,{g:0,l:1.4})},
 move(x,y,id){if(drag?.id!=id)return;const q=drag.q,d=q==lamp?(y-drag.y)/(B1*.3):q==gard?Math.abs(x-drag.x)/(gard.w*.3):-(y-drag.y)/(B1*.34);q.m=clamp(d);if(q.m>=1){q.m0=1;gor(q);drag=null}},
 up(id){if(drag?.id!=id)return;const q=drag.q;q.m0=q.m;q.m=0;gor(q);drag=null},dbg:()=>({st,rest:rest(),lamp,gard,senge,B1,dim})})
})();
