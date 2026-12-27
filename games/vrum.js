/* Vrum!: træk bilen tilbage og slip. Mekanik: træk op og slip */
const BIL=(()=>{
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,face=(x,y)=>eye(x-13,y,8)+eye(x+13,y,8)+line(`M${x-9} ${y+15}Q${x} ${y+24} ${x+9} ${y+15}`)+E(x-22,y+12,6,4,'#ff8fa0')+E(x+22,y+12,6,4,'#ff8fa0');
const hjul=(x,y,r=31)=>ball(x,y,r,r,'#4a4058','#322a40')+E(x,y,r*.55,r*.55,'#eef3f8')+line(`M${x-r*.38} ${y}H${x+r*.38}M${x} ${y-r*.38}V${y+r*.38}`,'#9aabbd',5)+E(x,y,r*.18,r*.18,'#ff6a4d');
// seat = [x,y,skala] for chaufføren, der tegnes bag karosseriet
const V={
 racer:{wheels:[[72,160],[228,160]],seat:[142,66,.62],light:null,body:P('M6 74H52V88H40V118H20V88H6Z','#ffd83d')+P('M10 158Q6 108 60 104H96Q104 116 146 116T196 102Q286 104 294 140Q296 158 286 160H14Z','#ff4f45')+P('M10 158Q12 140 30 138H294Q296 158 286 160H14Z','#cf352f')+P('M190 104L206 74Q214 72 216 78L212 104Z','#c9f0fb')+E(128,136,21,21,'#fff')+line('M124 128L131 124V148','#ff4f45',6)+line('M60 108Q80 112 92 130M52 118Q70 122 80 134','#fff',5)+face(248,122)},
 brand:{wheels:[[70,164],[226,164]],seat:[228,64,.46],light:[214,20],body:P('M196 24Q196 12 214 12T232 24Z','#4aa8f0')+P('M8 56H176V160H8Z','#e5433d')+P('M176 28H262Q284 30 288 90L294 116V160H176ZM196 46V96H262Q260 50 250 46Z','#e5433d','fill-rule="evenodd"')+P('M8 134H294V160H8Z','#b53630')+P('M8 112H294V122H8Z','#fff')+line('M6 40H190M6 24H190M26 24V40M56 24V40M86 24V40M116 24V40M146 24V40M174 24V40','#e9eef4',7)+P('M24 68H78V104H24Z','#c3cfdc')+line('M24 80H78M24 92H78','#9aabbd',4)+ball(128,88,20,20,'#ffd83d','#eeb512')+E(128,88,8,8,'#b53630')+face(262,122)},
 politi:{wheels:[[70,162],[230,162]],seat:[142,72,.56],light:[136,26],body:P('M112 34Q112 18 136 18T160 34Z','#4aa8f0')+P('M10 158V116Q10 98 44 96L74 48Q80 34 100 34H176Q192 34 202 48L230 94Q290 98 294 130V158ZM88 92H138V50H106ZM150 92H212L188 50H150Z','#fff','fill-rule="evenodd"')+P('M10 158V132H294V158Z','#d5dfea')+P('M10 110H226V130H10Z','#3a6fe0')+P('M30 110H50L42 130H22ZM70 110H90L82 130H62ZM110 110H130L122 130H102ZM150 110H170L162 130H142ZM190 110H210L202 130H182Z','#ffd83d')+face(258,118)},
 is:{wheels:[[74,164],[228,164]],seat:[232,72,.5],light:null,body:at(74,-24,.44,'<path d="M60 92H140L100 176Z" fill="#e8a552"/>'+line('M78 96L112 150M122 96L88 150','#c98a4b',5)+ball(100,66,46,44,'#ff9ec4','#ee7fae')+E(100,22,12,12,'#e5433d'))+P('M8 44Q8 34 20 34H186V160H8Z','#fff4e4')+P('M186 40H250Q276 44 286 96L294 118V160H186ZM204 56V102H264Q258 58 246 56Z','#ff9ec4','fill-rule="evenodd"')+P('M8 134H294V160H8Z','#ee7fae')+P('M28 74H164V114H28Z','#8fdcff')+P('M20 56H172L180 78Q170 88 161 78Q151 88 142 78Q132 88 123 78Q113 88 104 78Q94 88 85 78Q75 88 66 78Q56 88 47 78Q37 88 28 78Q18 88 12 78Z','#ff6a4d')+P('M42 56H62L56 82H34ZM82 56H102V82H76ZM122 56H140L146 82H124Z','#fff')+face(262,122)},
 grav:{wheels:[[66,158,38],[196,164]],seat:[92,58,.56],light:[92,2],body:P('M80 6Q80 -6 92 -6T104 6Z','#ffb02e')+line('M196 112L236 52L272 96','#e0a316',17)+line('M196 112L236 52L272 96','#ffc62e',9)+P('M250 92H296Q300 132 274 138Q250 138 250 92Z','#6b6f85')+P('M252 134l6 14 8-12 8 12 6-14Z','#4a4e63')+P('M34 6H146V112H34ZM50 24V88H130V24Z','#ffc62e','fill-rule="evenodd"')+P('M16 92H214Q230 94 230 120V158H16Z','#ffc62e')+P('M16 138H230V158H16Z','#e0a316')+P('M16 118H60V130H16Z','#40354b')+face(186,112)}
};
for(const k in V){const v=V[k];v.full=d=>at(-150,-100,1,at(v.seat[0]-100*v.seat[2],v.seat[1]-84*v.seat[2],v.seat[2],PETS[d].svg)+v.body+v.wheels.map(w=>hjul(...w)).join(''))}
return Object.assign(V,{hjul});
})();
MINI.bil=(()=>{
const NAMES=['racer','brand','politi','is','grav'];
const VB=(w,h,x)=>`<svg viewBox="0 0 ${w} ${h}">${x}</svg>`,inner=x=>x.replace(/<\/?svg[^>]*>/g,'');
const HOUSE=c=>VB(200,220,`<path d="M24 96H176V214H24Z" fill="${c}"/><path d="M140 96H176V214H140Z" fill="#000" opacity=".12"/><path d="M4 104L100 14L196 104Z" fill="#8a4b5e"/><path d="M100 14L196 104H150Z" fill="#6f394b"/><path d="M84 214V158Q84 144 100 144T116 158V214Z" fill="#6b452b"/><path d="M40 116H72V146H40ZM128 116H160V146H128Z" fill="#fff3a8" stroke="#fff" stroke-width="6"/>`+at(0,-6,1,eyes(84,16,7)+line('M88 98Q100 108 112 98')));
const PALM=VB(200,240,line('M96 234Q120 160 104 84','#b07a48',19)+['M104 84Q60 40 16 84Q60 74 104 84','M104 84Q70 14 34 22Q80 44 104 84','M104 84Q120 8 160 14Q124 44 104 84','M104 84Q160 44 192 88Q150 74 104 84'].map((d,i)=>`<path d="${d}" fill="${i%2?'#4fae3f':'#6fcf55'}" stroke="${i%2?'#4fae3f':'#6fcf55'}" stroke-width="9" stroke-linejoin="round"/>`).join('')+ball(94,94,11,11,'#8a5a36','#6b452b')+ball(116,96,11,11,'#8a5a36','#6b452b'));
const FIR=VB(200,240,'<path d="M88 200H112V236H88Z" fill="#8a5a36"/><path d="M100 10L156 90H132L170 146H144L186 206H14L56 146H30L68 90H44Z" fill="#3f9a5a" stroke="#3f9a5a" stroke-width="8" stroke-linejoin="round"/><path d="M100 10L130 54Q116 48 108 58T84 56Q76 48 70 54Z" fill="#fff"/><path d="M50 116Q70 126 86 114T120 118T152 118L168 144Q140 134 124 146T84 142T34 142Z" fill="#fff"/>'+eyes(92,17,7)+line('M90 104Q100 113 110 104'));
const LIGHT=VB(80,220,'<path d="M34 100H46V216H34Z" fill="#6b6f85"/><rect x="12" y="4" width="56" height="112" rx="16" fill="#40354b"/>'+E(40,28,13,13,'#5e3038')+E(40,60,13,13,'#6a5a2c')+E(40,92,13,13,'#2f5a38'));
const BOX=VB(100,100,'<rect x="3" y="3" width="94" height="94" rx="9" fill="#d99a58"/><path d="M80 3H88Q97 3 97 12V88Q97 97 88 97H80Z" fill="#b87a3c"/><path d="M40 3H58V97H40Z" fill="#f2c98c"/>');
const BALLS=wrap(inner(TREATS[3])),FLAG=VB(400,300,'<path d="M20 20H38V296H20ZM362 20H380V296H362Z" fill="#e5433d"/><path d="M10 20H390V84H10Z" fill="#fff"/>'+Array.from({length:24},(_,i)=>(i+(i/12|0))%2?'':`<path d="M${10+i%12*31.7} ${20+(i/12|0)*32}h31.7v32h-31.7Z" fill="#40354b"/>`).join('')+E(29,12,14,14,'#ffd83d')+E(371,12,14,14,'#ffd83d'));
const ENV=[
 {sky:['#58bdf0','#d8f5fb'],far:'#a5dc8f',mid:'#7cc95f',near:'#55b146',road:'#747a92',tree:()=>TREE,tw:.72,pal:['#ffd9a0','#c4e6ff','#ffc2d6']},
 {sky:['#36b3ea','#ffeec4'],far:'#58c4dd',mid:'#f9e2a6',near:'#f2cb7c',road:'#9c8f86',tree:()=>PALM,tw:.84,pal:['#fff','#ffb0a0','#a8e6cf']},
 {sky:['#86c4ec','#f2fafe'],far:'#c6def0',mid:'#dcebf6',near:'#fff',road:'#8b9ab5',tree:()=>FIR,tw:.84,pal:['#e5786f','#7fb2e0','#f2c667']},
 {sky:['#1b2560','#7a6fc0'],far:'#414f8c',mid:'#34467a',near:'#2b5f5c',road:'#4a4d6b',tree:()=>TREE,tw:.72,night:1,pal:['#8a6fb8','#5f7fc4','#b86f8f']}
];
let cv,c,q=1,s=1,cache={},alive=false,ei=0,vi=0,dr=0,env,V,vn,driver,x,y,v,vy,air,rot,spin,cam,st,t0,pull,fin,items,deco,ps,clouds,sun,eng,idle,sq,spec,wheelA,ramps,smokeT,L=7000,horn=0;
/* sprites tegnes én gang på et lærred, så telefonen ikke skal tegne SVG for hvert billede */
function sp(key,svg,w){const id=key+'@'+Math.round(w*q);let o=cache[id];if(o)return o;const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),h=w*m[2]/m[1];o=cache[id]={w,h,ok:0,cv:document.createElement('canvas')};const pad=.12;o.pad=pad;const W2=Math.ceil(w*q*(1+2*pad)),H2=Math.ceil(h*q*(1+2*pad));o.cv.width=W2;o.cv.height=H2;
 const i=new Image();i.onload=()=>{o.cv.getContext('2d').drawImage(i,0,0,W2,H2);o.ok=1};i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W2}" height="${H2}" viewBox="${-m[1]*pad} ${-m[2]*pad} ${m[1]*(1+2*pad)} ${m[2]*(1+2*pad)}">${inner(svg)}</svg>`);return o}
// ax,ay = ankerpunkt i billedet (0..1)
function dw(o,X,Y,ax=.5,ay=1,r=0,sx=1,sy=1){if(!o.ok)return;c.save();c.translate(X,Y);if(r)c.rotate(r);c.scale(sx,sy);c.drawImage(o.cv,-(ax+o.pad)*o.w,-(ay+o.pad)*o.h,o.w*(1+2*o.pad),o.h*(1+2*o.pad));c.restore()}
const h=X=>{let z=24*Math.sin(X*.0041)+13*Math.sin(X*.0097+1);const e=Math.min(1,Math.max(0,X/300))*Math.min(1,Math.max(0,(L+100-X)/400));z*=e;for(const r of ramps){const t=X-r;if(t>0&&t<=170)z+=64*Math.pow(t/170,1.7);else if(t>170&&t<230)z+=64*(1-(t-170)/60)}return z};
const gy=()=>H*(W>H?.8:.7),SX=X=>(X-cam)*s,SY=z=>gy()-z*s;
function layout(){if(!cv)return;q=Math.min(devicePixelRatio||1,2);cv.width=W*q;cv.height=H*q;s=Math.min(W*.44,H*.36)/150;cache={}}
function setup(){
 env=ENV[ei%ENV.length];vn=NAMES[vi%NAMES.length];V=BIL[vn];driver=KEYS[dr%KEYS.length];x=0;y=0;v=0;vy=0;air=false;rot=0;spin=0;st='ind';t0=now;pull=null;idle=0;sq=-9;spec=-9;wheelA=0;ps=[];sun={t:-9};smokeT=0;
 ramps=[900,2100,3400,4700,5900].map(r=>r+R(-150,150));items=[];deco=[];
 const kinds=['boks','kyl','pyt','bold','boks','kyl','pyt'];let i=0;for(let X=560;X<L-300;X+=R(300,420)){if(ramps.some(r=>X>r-110&&X<r+260)){X+=120;continue}items.push({k:kinds[i++%kinds.length],x:X,hit:0})}
 for(const it of items){if(it.k=='boks')it.p=[[-24,0],[24,0],[0,46]].map(p=>({x:it.x+p[0],y:p[1],r:0}));if(it.k=='kyl'||it.k=='bold')it.p=[{x:it.x,y:0,r:0}]}
 i=0;const dk=['hus','trae','dyr','trae','lys','hus','trae','dyr'];for(let X=-420;X<L+900;X+=R(190,270)){let k=dk[i%dk.length];if(k=='dyr'&&Math.abs(X)<190)k='trae';deco.push({k,x:X,i,t:-9,pet:KEYS[(dr+1+i%7)%KEYS.length],n:0});i++}
 fin=KEYS.filter(k=>k!=driver).slice(0,4);clouds=[.15,.55,.9].map((u,i)=>({u,y:[.1,.2,.06][i],w:[.4,.3,.34][i],t:-9}));cam=camAt();x=-420;cam=-W*.5/s;
}
const camAt=()=>x-(st=='go'?W*.34:W*.56)/s;
function engine(on,f=60,g=.12){if(!ac)return;if(on&&!eng){const o1=ac.createOscillator(),o2=ac.createOscillator(),l=ac.createBiquadFilter(),e=ac.createGain();o1.type='sawtooth';o2.type='square';l.type='lowpass';l.frequency.value=420;e.gain.value=0;o1.connect(l);o2.connect(l);l.connect(e);e.connect(out);o1.start();o2.start();eng={o1,o2,l,e}}
 if(eng){const t=ac.currentTime;eng.o1.frequency.setTargetAtTime(f,t,.05);eng.o2.frequency.setTargetAtTime(f*.503,t,.05);eng.l.frequency.setTargetAtTime(260+f*3,t,.05);eng.e.gain.setTargetAtTime(on?g:0,t,.08)}}
const SP={
 racer(){[0,.2].forEach(a=>{voice({f:[[0,392]],len:.15,at:a,type:'square',filt:1500,vol:.3});voice({f:[[0,494]],len:.15,at:a,type:'square',filt:1500,vol:.22})})},
 brand(){[0,.35,.7,1.05].forEach((a,i)=>voice({f:[[0,i%2?440:587]],len:.33,at:a,type:'triangle',filt:2500,vol:.45}));hiss(.1,1.3,2400,.18)},
 politi(){voice({f:[[0,520],[.3,900],[.6,520],[.9,900],[1.2,520]],len:1.3,type:'triangle',filt:2600,vol:.42})},
 is(){[659,784,1047,784,880,1047,1319].forEach((f,i)=>note(f,i*.16,.3,.24))},
 grav(){voice({f:[[0,150]],len:.4,filt:700,vol:.55});voice({f:[[0,190]],len:.4,filt:700,vol:.4});hiss(.45,.5,500,.4)}
};
function special(){if(now-spec<.7)return;spec=now;SP[vn]();if(st=='rest'||st=='go')sq=now}
const puff=(X,Y,n,cols,pw=1,o={})=>{for(let i=0;i<n;i++)ps.push(Object.assign({x:X+R(-12,12),y:Y+R(0,8),vx:R(-130,130)*pw,vy:R(40,260)*pw,g:500,r:R(5,12),c:pick(cols),l:R(.5,1),t:0},o))};
function launch(p){st='go';t0=now;v=560+p*1150;idle=0;sq=now;puff(x-60,h(x),10,['#fff','#e6e9f2'],1,{g:-40,grow:1});voice({f:[[0,140],[.35,460]],len:.5,filt:1500,vol:.4});hiss(0,.35,1300,.25);dyr();}
function dyr(){for(const d of deco)if(d.k=='dyr')d.t=now+Math.abs(d.x-x)/2600}
function frame(dt){
 if(!cv)return;idle+=dt;const a=now-t0,px=x;let gh=h(x);
 // bevægelse
 if(st=='ind'){v=x<-6?Math.max(60,(0-x)*2.4):0;x+=v*dt;if(x>-8){x=0;v=0;st='rest';t0=now;idle=0}}
 else if(st=='go'){v-=(v*.42+30)*dt;x+=v*dt;if(x>L-260)v=Math.max(v,240);if(x>=L){st='win';t0=now;fanfare()}else if(v<45&&!air){st='rest';v=0;t0=now;idle=0;note(262,0,.12,.2)}}
 else if(st=='win'){v*=1-Math.min(1,dt*4);x+=v*dt;if(a>6){st='bye';t0=now;launchSound()}}
 else if(st=='bye'){v+=1500*dt;x+=v*dt;if(a>1.5){ei++;vi++;dr++;setup();return}}
 gh=h(x);
 if(!air){const n=dt?(gh-y)/dt:0;if(st=='go'&&vy>150&&n<vy-150){air=true;vy=Math.min(430,vy*.75);if(v>800)spin=6.283;voice({f:[[0,300],[.35,900]],len:.4,type:'sine',filt:4000,vol:.25})}else{y=gh;vy=n}}
 if(air){vy-=860*dt;y+=vy*dt;if(y<=gh){y=gh;air=false;vy=0;sq=now;spin=0;puff(x-40,gh,6,['#fff','#e8dcc8']);puff(x+40,gh,6,['#fff','#e8dcc8']);voice({f:[[0,170],[.12,70]],len:.14,type:'sine',filt:700,vol:.55})}}
 const sl=Math.atan2(h(x+42)-h(x-42),84);if(!air)rot+=(-sl-rot)*Math.min(1,dt*16);else rot+=(-.12-rot)*Math.min(1,dt*3);
 if(spin>0){spin=Math.max(0,spin-dt*8.5)}
 let off=0,p=0;if(pull){p=pull.p;off=-p*W*.3/s;wheelA=off/20}else wheelA+=(x-px)/31;
 const hint=st=='rest'&&idle>3.5&&!pull,hk=(now%2)/2;if(hint){p=hk<.6?hk/.6*.35:0;off=-p*W*.3/s}
 const jit=pull?Math.sin(now*70)*p*3:0;
 const tc=st=='win'||st=='bye'?L-W*.45/s:camAt();cam+=(tc-cam)*Math.min(1,dt*(st=='ind'?20:5));if(st=='ind')cam=-W*.56/s;
 engine(st=='go'||st=='bye'||st=='ind'||!!pull,pull?55+p*150:50+Math.min(1,v/1500)*170+(air?50:0),pull?.12+p*.1:.13);
 smokeT-=dt;if((pull&&p>.1||v>500)&&smokeT<0){smokeT=pull?.09-.05*p:.05;ps.push({x:x+off-72,y:y+18,vx:-R(40,120),vy:R(20,60),g:-50,r:R(6,11)*(pull?1+p:1),c:'#ffffffcc',l:.8,t:0,grow:1})}
 // ting på vejen
 for(const it of items){if(!it.hit&&Math.abs(it.x-(x+30))<62&&y-h(it.x)<60&&v>40){it.hit=1;it.t=now;
   if(it.k=='boks'){for(const b of it.p){b.f=1;b.vx=v*R(.4,.9)+60;b.vy=R(240,520);b.vr=R(-9,9)}[0,.06,.13].forEach(t=>voice({f:[[0,R(180,300)],[.07,90]],len:.1,at:t,type:'square',filt:900,vol:.3}));puff(it.x,30,8,COL)}
   if(it.k=='kyl'){const b=it.p[0];b.f=1;b.vx=v*.35;b.vy=520;b.vr=0;FX.kylling();puff(it.x,40,9,['#fff','#ffe45c'],.8,{g:120})}
   if(it.k=='bold'){const b=it.p[0];b.f=1;b.vx=v*1.05+120;b.vy=430;b.vr=12;b.b=1;FX.boing()}
   if(it.k=='pyt'){puff(it.x,h(it.x),26,env.night||ei%4!=2?['#5aa9f0','#8fd0ff','#fff']:['#fff','#d8ecf8'],1.7);hiss(0,.45,1100,.5)}}
  if(it.p)for(const b of it.p)if(b.f){b.vy-=(it.k=='kyl'?420:900)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;const g0=b.b?0:-9999;if(b.b&&b.y<0){b.y=0;b.vy=Math.abs(b.vy)*.75;b.vx*=.8;b.vr*=.8}}}
 if(vn=='brand'&&now-spec<1.4)for(let i=0;i<3;i++)ps.push({x:x+80,y:y+150,vx:R(260,420)+v,vy:R(120,220),g:500,r:R(5,9),c:pick(['#5aa9f0','#8fd0ff','#fff']),l:1,t:0});
 if(vn=='is'&&now-spec<1&&Math.random()<.4)ps.push({x:x-30,y:y+140,vx:R(-160,160)+v,vy:R(260,420),g:600,r:R(9,14),c:pick(['#ff9ec4','#fff4e4','#a8704a','#a8e6cf']),l:1.2,t:0});
 if(vn=='grav'&&now-spec>.4&&now-spec<.8)puff(x+100,y+60,3,['#8a5c3a','#6b452b'],1.3);
 draw(dt,{off,p,jit,hint,hk,a});
}
function launchSound(){voice({f:[[0,140],[.35,460]],len:.5,filt:1500,vol:.4});SP[vn]()}
function fanfare(){song2();burst(W*.5,H*.35,40,COL,2);dyr()}
function song2(){[[523,0],[523,.16],[523,.32],[784,.5],[659,.8],[784,1],[1047,1.25]].forEach(([f,t])=>note(f,t,.3,.34));for(let i=0;i<14;i++){const m=[523,659,784,880,784,659,587][i%7];note(m,1.9+i*.24,.24,.24);voice({f:[[0,130],[.1,60]],len:.12,type:'sine',filt:800,vol:i%2?.25:.5,at:1.9+i*.24})}}
function hills(col,k,base,amp,f){c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let X=0;X<=W+16;X+=16){const w=(X/s+cam*k);c.lineTo(X,base-amp*(Math.sin(w*f)+.6*Math.sin(w*f*2.3+2)))}c.lineTo(W+16,H);c.fill()}
function draw(dt,m){
 c.setTransform(q,0,0,q,0,0);const sk=c.createLinearGradient(0,0,0,gy());sk.addColorStop(0,env.sky[0]);sk.addColorStop(1,env.sky[1]);c.fillStyle=sk;c.fillRect(0,0,W,H);
 if(env.night){c.fillStyle='#fff';for(let i=0;i<30;i++){c.globalAlpha=.5+.5*Math.sin(now*2+i*2);c.beginPath();c.arc((i*137.5%100)/100*W,(i*61.8%45)/100*H,1.2+i%3*.8,0,7);c.fill()}c.globalAlpha=1}
 const sw=Math.min(W,H)*.24,sa=now-sun.t,sz=sa<.5?1+Math.sin(sa/.5*Math.PI)*.3:1;sun.x=W-sw*.65;sun.y=sw*.75;sun.w=sw;dw(sp(env.night?'moon':'sun',env.night?MOON:SUN,sw),sun.x,sun.y,.5,.5,Math.sin(now*.6)*.1+(sa<.8?sa/.8*6.283:0),sz,sz);
 if(sa>.7&&sa<4){c.strokeStyle='#2a2030';c.fillStyle='#2a2030';c.lineWidth=sw*.03;c.beginPath();c.arc(sun.x-sw*.12,sun.y-sw*.03,sw*.095,0,7);c.arc(sun.x+sw*.12,sun.y-sw*.03,sw*.095,0,7);c.fill();c.fillRect(sun.x-sw*.15,sun.y-sw*.075,sw*.3,sw*.03)}
 for(const o of clouds){o.cw=Math.min(W*.42,H*.4)*(o.w/.4);const span=W+o.cw*1.2;o.x=((o.u*span-cam*s*.06+now*4)%span+span)%span-o.cw*.6;o.Y=H*o.y+o.cw*.3;const a=now-o.t,j=a<.9?Math.sin(a*22)*.14*(1-a/.9):0;dw(sp('cloud',CLOUD,o.cw),o.x,o.Y,.5,.5,0,1+j,1-j);if(a<1.8&&Math.random()<.6)parts.push({x:o.x+R(-.35,.35)*o.cw,y:o.Y+o.cw*.22,vx:0,vy:H*.3,r:B*.04,c:ei%4==2?'#fff':'#5aa9f0',l:1,t:0,gr:H*.5,drop:1})}
 hills(env.far,.12,gy()-H*.09,H*.045,.0042);hills(env.mid,.3,gy()-H*.035,H*.028,.0051);
 // huse, træer og dyr
 for(const d of deco){const X=SX(d.x);d.X=X;if(X<-W*.35||X>W*1.35)continue;const Y=SY(h(d.x))+3*s,a=now-d.t,j=a>0&&a<.8?Math.sin(a*22)*.14*(1-a/.8):0;d.Y=Y;
  if(d.k=='hus'){d.w=128*s;d.hh=140*s;dw(sp('hus'+(d.i%3)+env.pal[d.i%3],HOUSE(env.pal[d.i%3]),d.w),X,Y,.5,1,0,1+j,1-j);if(a>0&&a<2.6){const u=Math.min(1,a/.3)*Math.min(1,(2.6-a)/.3);c.save();c.beginPath();c.rect(X-d.w*.33,Y-d.hh*.46-2,d.w*.66,d.hh*.16+4);c.clip();const o=sp('pet'+d.pet,wrap(PETS[d.pet].svg),d.w*.34);dw(o,X-d.w*.22,Y-d.hh*.31+o.h*(1.35-u*.75),.5,1);dw(o,X+d.w*.22,Y-d.hh*.31+o.h*(1.35-u*.75),.5,1);c.restore()}}
  else if(d.k=='trae'){d.w=118*s*(d.i%2?.9:1.12);const o=sp('trae'+(ei%4)+(d.i%2),env.tree(),d.w);d.hh=o.h;dw(o,X,Y,.5,1,Math.sin(now*1.2+d.i)*.015+j*.7,1,1);if(a>0&&a<.5&&Math.random()<.5)ps.push({x:d.x+R(-40,40),y:h(d.x)+R(90,150),vx:R(-30,30),vy:0,g:500,r:R(6,9),c:pick(ei%4==2?['#fff']:['#ff5a4d','#6fcf55','#ffd83d']),l:.8,t:0})}
  else if(d.k=='dyr'){d.w=78*s;d.hh=d.w;const hop=a>0&&a<1.4?Math.abs(Math.sin(a*6.7))*26*s*(1-a/1.6):0;dw(sp('pet'+d.pet,wrap(PETS[d.pet].svg),d.w),X,Y-hop,.5,1,Math.sin(now*2+d.i)*.05,1,1+Math.sin(now*3+d.i)*.02)}
  else{d.w=38*s;d.hh=104*s;dw(sp('lys',LIGHT,d.w),X,Y,.5,1,j*.5);const n=(d.n+(now/2.2|0))%3,ly=Y-d.hh+[28,60,92][n]*d.w/80;c.fillStyle=['#ff4f45','#ffd83d','#5fe06a'][n];c.beginPath();c.arc(X,ly,d.w*.17,0,7);c.fill();c.globalAlpha=.3;c.beginPath();c.arc(X,ly,d.w*.34,0,7);c.fill();c.globalAlpha=1}}
 if(st=='win'||x>L-1600)fin.forEach((k,i)=>{const X=SX(L-150+i*92+(i>1?70:0)),a=now-t0,b=st=='win'?Math.abs(Math.sin(now*6+i))*30*s:0;dw(sp('pet'+k,wrap(PETS[k].svg),78*s),X,SY(h(L-150+i*92))-b,.5,1,st=='win'?Math.sin(now*6+i)*.15:0)});
 // vej
 const path=o=>{c.beginPath();for(let X=-10;X<=W+14;X+=8){const Y=SY(h(X/s+cam))+o*s;X==-10?c.moveTo(X,Y):c.lineTo(X,Y)}};
 path(0);c.lineTo(W+14,H);c.lineTo(-10,H);c.closePath();c.fillStyle=env.near;c.fill();path(19);c.lineJoin='round';c.strokeStyle=env.road;c.lineWidth=38*s;c.stroke();c.strokeStyle='#fff';c.globalAlpha=.75;c.lineWidth=4*s;c.setLineDash([26*s,22*s]);c.lineDashOffset=cam*s;path(20);c.stroke();c.setLineDash([]);c.globalAlpha=1;
 for(let i=0;i<9;i++){const w=((i*97-cam*1.25)%870+870)%870-60,X=w*s*(W/s/750),Y=H-(H-gy())*(.15+(i*37%50)/100);c.fillStyle=['#ff7fb0','#fff','#ffd83d'][i%3];if(ei%4==2)c.fillStyle='#dbe9f5';for(let k=0;k<5;k++){c.beginPath();c.arc(X+Math.cos(k*1.257)*6*s,Y+Math.sin(k*1.257)*6*s,4.6*s,0,7);c.fill()}c.fillStyle='#ffb02e';c.beginPath();c.arc(X,Y,4*s,0,7);c.fill()}
 // ting
 for(const it of items){const X=SX(it.x);if(X<-W&&!it.hit||X>W*1.4)continue;if(it.k=='pyt'){const a=now-(it.t??-9),z=a<.4?1+Math.sin(a/.4*3.14)*.3:1;c.fillStyle=ei%4==2?'#fff':'#5aa9f0';c.beginPath();c.ellipse(X,SY(h(it.x))+15*s,52*s*z,9*s,-Math.atan2(h(it.x+20)-h(it.x-20),40),0,7);c.fill();c.fillStyle='#ffffff90';c.beginPath();c.ellipse(X-14*s,SY(h(it.x))+13*s,16*s,3*s,0,0,7);c.fill();continue}
  for(const b of it.p){const Y=SY(h(it.x)+b.y)+6*s,X2=SX(b.x);if(X2<-200||X2>W+200||Y>H+200)continue;if(it.k=='boks')dw(sp('boks',BOX,46*s),X2,Y-23*s,.5,.5,b.r);else if(it.k=='kyl')dw(sp('kyl',wrap(GUEST.kylling),62*s),X2,Y,.5,1,b.f?Math.sin(now*30)*.25:Math.sin(now*6+it.x)*.09);else dw(sp('bold',BALLS,64*s),X2,Y-18*s,.5,.5,b.r)}}
 // målbue bagved, bil, målbue
 const FX0=SX(L+30);if(FX0<W*1.6)dw(sp('flag',FLAG,330*s),FX0,SY(h(L+30))+4*s);
 const a=now-sq,z=a<.45?Math.sin(a/.45*Math.PI)*.12:0,X=SX(x+m.off),jy=m.jit*s,win=st=='win'?Math.abs(Math.sin(now*6))*14*s:0,idl=st=='rest'?Math.sin(now*9)*.006:0;
 c.save();c.translate(X,SY(st=='go'||st=='bye'?y:h(x+m.off))+18*s-win+jy*.4);if(!air||y-h(x)<4){c.fillStyle='#00000030';c.beginPath();c.ellipse(0,win,70*s,8*s,0,0,7);c.fill()}
 c.translate(0,-45*s);c.rotate(rot-spin-m.p*.1);c.scale(1+z+m.p*.06,1-z-m.p*.05+idl);c.translate(jy,45*s);const k=.5*s,by=-(V.wheels[1][1]+(V.wheels[1][2]||31))*k;c.translate(-150*k,by);
 const dp=sp('pet'+driver,wrap(PETS[driver].svg),200*V.seat[2]*k);dw(dp,V.seat[0]*k,(V.seat[1]+Math.sin(now*(v>100||m.p>.1?22:3))*2)*k,.5,.42,air?Math.sin(now*14)*.12:0);
 dw(sp('bil'+vn,VB(300,200,V.body),300*k),0,0,0,0);
 for(const w of V.wheels)dw(sp('hjul',VB(64,64,BIL.hjul(32,32)),(w[2]||31)*2*k*1.03),w[0]*k,w[1]*k,.5,.5,wheelA);
 if(V.light&&now-spec<1.4){const n=(now*7|0)%2;for(const g1 of[26,60]){c.globalAlpha=g1==26?.9:.3;c.fillStyle=n?(vn=='grav'?'#ffd83d':'#ff5a4d'):(vn=='grav'?'#ffb02e':'#4aa8f0');c.beginPath();c.arc(V.light[0]*k,V.light[1]*k,g1*k,0,7);c.fill()}c.globalAlpha=1}
 if(env.night){const G=c.createLinearGradient(280*k,0,620*k,0);G.addColorStop(0,'#fff6b890');G.addColorStop(1,'#fff6b800');c.fillStyle=G;c.beginPath();c.moveTo(284*k,118*k);c.lineTo(620*k,60*k);c.lineTo(620*k,200*k);c.closePath();c.fill()}
 c.restore();
 ps=ps.filter(p=>(p.t+=dt)<p.l);for(const p of ps){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.min(1,(p.l-p.t)*3);c.fillStyle=p.c;c.beginPath();c.arc(SX(p.x),SY(p.y),p.r*s*(p.grow?1+p.t*2.2:1),0,7);c.fill()}c.globalAlpha=1;
 if(st=='win'&&!calm&&Math.random()<.4)parts.push({x:R(0,W),y:-10,vx:R(-30,30),vy:H*.2,r:B*R(.04,.07),c:pick(COL),l:3.5,t:0,gr:20,rot:R(0,6),sq:1});
 if(m.hint){c.globalAlpha=m.hk<.6?1:Math.max(0,1-(m.hk-.6)*6);dw(sp('hand',HAND,46*s),X+4*s,SY(h(x))-20*s,.4,0);c.globalAlpha=1}
}
function down(X,Y,id){
 idle=0;const cX=SX(x),cY=SY(y)-28*s;
 if(pull)return;
 if(st=='rest'&&Math.hypot(X-cX,(Y-cY)*1.1)<98*s){pull={id,x0:X,y0:Y,p:0,t:now};FX.boing();return}
 if((st=='go'||st=='win')&&Math.hypot(X-cX,Y-cY)<95*s||st=='go'&&Y>gy()-H*.1){if(st=='go'){if(!air){air=true;vy=360}else if(spin<=0)spin=6.283}special();return}
 if(Math.hypot(X-sun.x,Y-sun.y)<sun.w*.6){sun.t=now;[659,784,988,1319].forEach((f,i)=>note(f,i*.1));return}
 for(const o of clouds)if(Math.abs(o.x-X)<o.cw*.52&&Math.abs(o.Y-Y)<o.cw*.34){o.t=now;FX.boing();for(let i=0;i<8;i++)note(R(1200,2200),.1+i*.13,.12,.1);return}
 for(const it of items)if(it.p&&!it.hit&&Math.abs(SX(it.x)-X)<48*s&&Math.abs(SY(h(it.x))-30*s-Y)<56*s){it.hit=1;it.t=now;for(const b of it.p){b.f=1;b.vx=R(60,240);b.vy=R(300,560);b.vr=R(-8,8);b.b=it.k=='bold'}it.k=='kyl'?FX.kylling():FX.boing();return}
 for(const d of [...deco].reverse())if(d.w&&Math.abs(d.X-X)<d.w*.5&&Y<d.Y+8*s&&Y>d.Y-d.hh){if(now-d.t<.5)return;d.t=now;if(d.k=='dyr')SAY[d.pet]();else if(d.k=='hus'){FX.door();setTimeout(()=>{if(cv)SAY[d.pet]()},300)}else if(d.k=='lys'){d.n++;note(880,0,.12,.3)}else{hiss(0,.4,2400,.25);FX.bird()}return}
 note(SCALE[nn++%6],0,.3,.22);burst(X,Y,8,COL,.6);
}
return{
 layout,frame,down,
 enter(){cv=document.createElement('canvas');cv.className='mroot';cv.style.cssText='width:100%;height:100%';game.insertBefore(cv,fx);c=cv.getContext('2d');parts=[];layout();setup()},
 leave(){if(eng){const e=eng;eng=null;e.e.gain.setTargetAtTime(0,ac.currentTime,.04);setTimeout(()=>{e.o1.stop();e.o2.stop()},300)}cv?.remove();cv=null;cache={};parts=[];pull=null},
 move(X,Y,id){if(!pull||pull.id!=id)return;const d=Math.hypot(X-pull.x0,Y-pull.y0),p=Math.min(1,d/(W*.34));if((p*8|0)>(pull.p*8|0))voice({f:[[0,180+p*320]],len:.06,type:'square',filt:1600,vol:.18});pull.p=p;idle=0},
 up(id){if(!pull||pull.id!=id)return;const p=pull.p;pull=null;if(p<.08){special();launch(0)}else{x-=p*W*.3/s*.999;y=h(x);launch(p)}},
 get dbg(){return{st,x,v,y,air,s,vn,ei,items,L,ps:ps.length,SX,SY,set(a){x=a}}}
}})();
