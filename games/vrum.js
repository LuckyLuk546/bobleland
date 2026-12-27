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
 trak:{wheels:[[84,146,48],[236,166,28]],seat:[96,54,.54],light:null,body:P('M40 8H156V20H40Z','#e5433d')+line('M52 18V96M144 18V80','#b53630',9)+P('M226 30H240V76H226Z','#40354b')+P('M130 78H270Q286 82 288 104V140H130Z','#4fae3f')+P('M130 116H288V140H130Z','#3b9440')+P('M34 92H140V140H34Z','#4fae3f')+P('M24 86Q84 50 142 90L134 104Q84 70 34 104Z','#6fcf55')+face(250,102)},
 ambu:{wheels:[[74,164],[230,164]],seat:[238,70,.48],light:[196,16],body:P('M178 24Q178 8 196 8T214 24Z','#ff5a4d')+P('M8 40Q8 24 24 24H190V160H8Z','#fff')+P('M190 24H252Q278 28 288 92L296 118V160H190ZM208 44V96H268Q262 50 250 44Z','#fff','fill-rule="evenodd"')+P('M8 112H296V130H8Z','#ff5a4d')+P('M8 144H296V160H8Z','#d5dfea')+P('M84 46H104V62H120V82H104V98H84V82H68V62H84Z','#ff5a4d')+P('M144 44H178V84H144Z','#c9f0fb')+face(262,122)},
 bus:{wheels:[[70,168,29],[228,168,29]],seat:[250,66,.44],light:null,body:P('M6 34Q6 10 30 10H262Q288 12 292 60L296 120V162H6ZM222 34V92H278Q276 44 262 34Z','#ffc62e','fill-rule="evenodd"')+P('M6 134H296V162H6Z','#eeb512')+[22,72,122,172].map((x,i)=>P(`M${x} 36H${x+40}V88H${x}Z`,'#c9f0fb')+at(x+20-22,52-(i%2)*2,.22,['kat','gris','and','faar'].map(k=>PETS[k].svg)[i]).replace(/^/,'<g>')+'</g>').join('')+P('M6 104H296V112H6Z','#40354b')+face(262,124)},
 monster:{wheels:[[74,150,50],[230,150,50]],seat:[128,34,.5],light:null,body:line('M74 150L110 96M230 150L190 96M74 150H230','#6b6f85',11)+P('M20 58H92L112 18H176L204 58H270Q292 62 292 86V104H20ZM118 28L104 58H146V28ZM156 28V58H190L172 28Z','#8f7bf0','fill-rule="evenodd"')+P('M20 86H292V104H20Z','#6a55d0')+P('M24 86Q44 66 60 84T96 82T134 84L120 98H24Z','#ff8a2e')+P('M34 96Q52 80 66 92T96 92L88 102H34Z','#ffd83d')+face(258,74)},
 raket:{wheels:[[76,164,27],[222,164,27]],seat:[138,62,.56],light:null,body:P('M8 84L40 60V120L8 140Z','#e5433d')+P('M40 40L84 92H40Z','#e5433d')+P('M4 98H34V136H4Z','#6b6f85')+P('M34 90H200Q270 94 298 134Q270 154 200 154H34Z','#fff')+P('M34 128H296Q270 154 200 154H34Z','#d5dfea')+P('M230 98Q276 108 298 134Q280 146 250 151Q262 122 230 98Z','#ff6a4d')+P('M182 92L200 62Q210 60 212 68L206 94Z','#c9f0fb')+at(20,72,.34,TREATS[0])+face(224,116)},
 grav:{wheels:[[66,158,38],[196,164]],seat:[92,58,.56],light:[92,2],body:P('M80 6Q80 -6 92 -6T104 6Z','#ffb02e')+line('M196 112L236 52L272 96','#e0a316',17)+line('M196 112L236 52L272 96','#ffc62e',9)+P('M250 92H296Q300 132 274 138Q250 138 250 92Z','#6b6f85')+P('M252 134l6 14 8-12 8 12 6-14Z','#4a4e63')+P('M34 6H146V112H34ZM50 24V88H130V24Z','#ffc62e','fill-rule="evenodd"')+P('M16 92H214Q230 94 230 120V158H16Z','#ffc62e')+P('M16 138H230V158H16Z','#e0a316')+P('M16 118H60V130H16Z','#40354b')+face(186,112)}
};
for(const k in V){const v=V[k];v.full=d=>at(-150,-100,1,at(v.seat[0]-100*v.seat[2],v.seat[1]-84*v.seat[2],v.seat[2],PETS[d].svg)+v.body+v.wheels.map(w=>hjul(...w)).join(''))}
return Object.assign(V,{hjul});
})();
const HOEJ=c=>VB(150,300,`<path d="M10 20H140V296H10Z" fill="${c}"/><path d="M110 20H140V296H110Z" fill="#000" opacity=".12"/><path d="M52 4H98V20H52Z" fill="#6b6f85"/>`+[0,1,2,3].map(r=>[24,64,104].map((x,i)=>`<rect x="${x}" y="${118+r*42}" width="24" height="26" rx="4" fill="${(r+i)%3?'#fff3a8':'#c9f0fb'}"/>`).join('')).join('')+at(-25,-10,1,eyes(76,18,8)+cheeks(92,32)+line('M88 90Q100 102 112 90')));
const JUNG=VB(200,240,line('M96 234Q108 160 98 90','#8a5a36',22)+['M98 92Q30 50 6 110Q56 86 98 92','M98 92Q50 10 10 34Q66 44 98 92','M98 92Q100 0 140 6Q118 44 98 92','M98 92Q170 40 194 104Q146 82 98 92'].map((d,i)=>`<path d="${d}" fill="${i%2?'#2f9a5c':'#48b870'}" stroke="${i%2?'#2f9a5c':'#48b870'}" stroke-width="12" stroke-linejoin="round"/>`).join('')+line('M60 60Q40 120 52 150','#48b870',6)+at(-2,42,1,eyes(76,16,7)+line('M90 90Q100 100 110 90')));
const DINOS=c=>VB(260,220,`<path d="M150 120Q230 130 256 176Q200 190 150 172Z" fill="${c[1]}"/>`+line('M96 170V210M140 172V210',c[1],24)+ball(120,140,62,48,c[0],c[1])+line('M84 118Q58 90 62 54',c[0],36)+ball(54,44,42,30,c[0],c[1])+[[96,88],[122,84],[148,92],[172,108]].map(p=>`<path d="M${p[0]-13} ${p[1]+14}L${p[0]} ${p[1]-14}L${p[0]+13} ${p[1]+14}Z" fill="${c[2]}"/>`).join('')+E(112,152,34,24,'#ffffff60')+eye(48,36,8)+E(66,52,7,5,'#ff8fa0')+line('M18 52Q30 64 48 58'));
const SLIKT=c=>VB(160,240,'<path d="M72 100H88V236H72Z" fill="#fff"/><path d="M72 120L88 108V124L72 136ZM72 160L88 148V164L72 176ZM72 200L88 188V204L72 216Z" fill="#ff7fb0"/>'+ball(80,70,64,64,c[0],c[1])+line('M80 70A9 9 0 0 1 98 70A20 20 0 0 1 58 70A31 31 0 0 1 120 70A42 42 0 0 1 36 70A50 50 0 0 1 80 20','#fff',9)+at(-20,-8,1,eyes(72,17,8)+cheeks(88,32)+line('M88 88Q100 100 112 88')));
const KRAT=VB(220,110,'<path d="M4 104Q20 30 60 26H160Q200 30 216 104Z" fill="#a7a3c9"/><ellipse cx="110" cy="28" rx="58" ry="15" fill="#6f6a99"/><path d="M160 26Q200 30 216 104H176Q184 54 160 26Z" fill="#8e89b5"/>'+at(10,-14,1,eyes(78,16,7)+line('M90 92Q100 102 110 92')));
const ALIEN=VB(150,190,line('M54 30L42 6M96 30L108 6','#5fbf45',7)+E(42,6,8,8,'#ffd83d')+E(108,6,8,8,'#ffd83d')+ball(75,142,38,40,'#8f7bf0','#6a55d0')+ball(75,70,58,50,'#8be36a','#5fbf45')+eye(48,64,10)+eye(75,56,11)+eye(102,64,10)+line('M56 90Q75 106 94 90'));
MINI.bil=(()=>{
const KEGL=VB(60,130,'<path d="M20 14Q20 2 30 2T40 14Q40 26 36 38Q52 70 52 96Q52 126 30 126T8 96Q8 70 24 38Q20 26 20 14Z" fill="#fff"/><path d="M24 34H36L38 46H22Z" fill="#e5433d"/>'+at(-20,40,.5,eyes(76,18,9)+line('M90 94Q100 104 110 94')));
const BALN=c=>VB(80,150,line('M40 84Q30 114 42 146','#ffffffc0',3)+ball(40,42,36,42,c,'#00000022')+E(40,42,36,42,c)+E(28,26,8,11,'#ffffff90',-30)+at(-40,-40,.8,eyes(104,17,8)+line('M90 118Q100 128 110 118')));
const SNEM=VB(130,170,ball(65,126,48,42,'#fff','#d3e3f0')+ball(65,56,36,34,'#fff','#d3e3f0')+'<path d="M36 26H94V32H36ZM46 2H84V28H46Z" fill="#40354b"/><path d="M62 58L96 66L62 70Z" fill="#ff8a2e"/>'+eye(54,48,6)+eye(76,48,6)+E(65,112,5,5,'#40354b')+E(65,132,5,5,'#40354b')+'<path d="M34 80Q65 96 96 80V92Q65 108 34 92Z" fill="#e5433d"/>');
const TRAMP=VB(170,60,line('M24 28L14 58M146 28L156 58M60 30L54 58M110 30L116 58','#6b6f85',8)+'<ellipse cx="85" cy="22" rx="80" ry="15" fill="#ff5f7e"/><ellipse cx="85" cy="20" rx="62" ry="10" fill="#40354b"/>');
const PORT=VB(200,150,'<path d="M8 146V40Q8 8 40 8H160Q192 8 192 40V146Z" fill="#fff"/><path d="M20 146V44Q20 20 44 20H156Q180 20 180 44V146Z" fill="#4a5270"/>');
const NAMES=['racer','brand','politi','monster','is','bus','grav','trak','ambu','raket'],DRV=['ko','gris','hund','kat','and','faar','froe','hest','kat','gris'];
ENV.push({sky:['#6cc4f0','#ffe3cf'],far:'#b9c3dc',mid:'#a3b0cf',near:'#8bcf72',road:'#6b7088',tree:()=>TREE,tw:.7,pal:['#ff9e8a','#8fb8f0','#ffcf6b'],hus:HOEJ,hw:100},
 {sky:['#7fd6c0','#f7f3b8'],far:'#6fbf8a',mid:'#4fa56c',near:'#3b8f56',road:'#9a7a5a',tree:()=>JUNG,tw:.9,pal:['#ffb98a','#c9a5ff','#ffe08a'],gst:[()=>DINOS(['#8be36a','#5fbf45','#ffb02e']),()=>DINOS(['#b49aff','#8f7bf0','#ffd83d'])],gl:()=>voice({f:[[0,120],[.4,210],[1,80]],len:1.1,filt:650,q:2,vol:.8})},
 {sky:['#ff9ed2','#fff0d8'],far:'#ffc6e4',mid:'#ff9fcb',near:'#a8ecd6',road:'#b56a4a',tree:()=>SLIKT(['#ff8fbe','#ee6fa4']),tw:.8,pal:['#ffe08a','#c9f0fb','#ffb3d1'],gst:[()=>VB(110,170,inner(F_IS))],gl:()=>LYT.fnis(1.4)},
 {sky:['#0d1240','#4a3a8c'],far:'#6f6a99',mid:'#8e89b5',near:'#c4c0de',road:'#5c5880',tree:()=>KRAT,tw:.9,night:1,pal:['#8f7bf0','#6fd0c0','#ff9ec4'],g:.42,gst:[()=>ALIEN],gl:()=>[0,.12,.24].forEach((a,i)=>voice({f:[[0,600+i*150],[.1,900+i*150]],len:.12,at:a,type:'sine',filt:5000,vol:.3}))});
const F_IS=VB(110,170,'<path d="M22 78H88L55 166Z" fill="#e8a552"/>'+line('M34 84L66 138M76 84L44 138','#c98a4b',5)+ball(55,50,44,42,'#c9a5ff','#a07ff0')+E(55,8,10,10,'#e5433d')+at(-45,-34,1,eyes(82,15,7)+line('M90 96Q100 106 110 96')));
const BANE=[0,4,1,5,2,6,3,7];
let cv,c,q=1,s=1,cache={},alive=false,ei=0,vi=0,dr=0,env,V,vn,driver,x,y,v,vy,air,rot,spin,cam,st,t0,pull,fin,items,deco,ps,clouds,sun,eng,idle,sq,spec,wheelA,ramps,smokeT,L=9400,horn=0,mud=0,loops=[],loop=null,vask=0,skum=0,gv=null,valgt=null,sk_n=0;
/* sprites tegnes én gang på et lærred, så telefonen ikke skal tegne SVG for hvert billede */
function sp(key,svg,w){const id=key+'@'+Math.round(w*q);let o=cache[id];if(o)return o;const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),h=w*m[2]/m[1];o=cache[id]={w,h,ok:0,cv:document.createElement('canvas')};const pad=.12;o.pad=pad;const W2=Math.ceil(w*q*(1+2*pad)),H2=Math.ceil(h*q*(1+2*pad));o.cv.width=W2;o.cv.height=H2;
 const i=new Image();i.onload=()=>{o.cv.getContext('2d').drawImage(i,0,0,W2,H2);o.ok=1};i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W2}" height="${H2}" viewBox="${-m[1]*pad} ${-m[2]*pad} ${m[1]*(1+2*pad)} ${m[2]*(1+2*pad)}">${inner(svg)}</svg>`);return o}
// ax,ay = ankerpunkt i billedet (0..1)
function dw(o,X,Y,ax=.5,ay=1,r=0,sx=1,sy=1){if(!o.ok)return;c.save();c.translate(X,Y);if(r)c.rotate(r);c.scale(sx,sy);c.drawImage(o.cv,-(ax+o.pad)*o.w,-(ay+o.pad)*o.h,o.w*(1+2*o.pad),o.h*(1+2*o.pad));c.restore()}
const h=X=>{let z=24*Math.sin(X*.0041)+13*Math.sin(X*.0097+1);const e=Math.min(1,Math.max(0,X/300))*Math.min(1,Math.max(0,(L+100-X)/400));z*=e;for(const r of ramps){const t=X-r;if(t>0&&t<=170)z+=64*Math.pow(t/170,1.7);else if(t>170&&t<230)z+=64*(1-(t-170)/60)}return z};
const gy=()=>H*(W>H?.8:.7),SX=X=>(X-cam)*s,SY=z=>gy()-z*s;
function layout(){if(!cv)return;q=Math.min(devicePixelRatio||1,2);cv.width=W*q;cv.height=H*q;s=Math.min(W*.44,H*.36)/150;cache={}}
function setup(){
 env=ENV[BANE[ei%BANE.length]];vn=NAMES[vi];V=BIL[vn];driver=DRV[vi];dr=KEYS.indexOf(driver);mud=0;loop=null;sk_n=0;x=0;y=0;v=0;vy=0;air=false;rot=0;spin=0;st='ind';t0=now;pull=null;idle=0;sq=-9;spec=-9;wheelA=0;ps=[];sun={t:-9};smokeT=0;
 loops=[2650,6300];vask=4480;
 ramps=[900,1900,3500,5400,7400,8300].map(r=>r+R(-110,110));items=[];deco=[];
 const fri=(X,m=0)=>!ramps.some(r=>X>r-120-m&&X<r+270+m)&&!loops.some(l=>X>l-420-m&&X<l+190+m)&&!(X>vask-200-m&&X<vask+330+m);
 const kinds=['boks','kyl','mudder','keg','bal','pyt','bold','tramp',env==ENV[2]?'snem':'boks','stj','kyl','mudder','keg','boost'];let i=ei*3;for(let X=520;X<L-420;X+=R(230,330)){if(!fri(X))continue;items.push({k:kinds[i++%kinds.length],x:X,hit:0})}
 for(const l of loops){items.push({k:'boost',x:l-330,hit:0});items.push({k:'boost',x:l-210,hit:0})}items.push({k:'mudder',x:vask-330,hit:0},{k:'mudder',x:vask-460,hit:0});
 // stjerner i luften efter hvert hop og på rad
 for(const r of ramps)for(let j=0;j<4;j++)items.push({k:'stjerne',x:r+215+j*75,z:[118,150,150,112][j],hit:0});for(const it of [...items])if(it.k=='stj'){it.k='stjerne';it.z=66;items.push({k:'stjerne',x:it.x+80,z:66,hit:0},{k:'stjerne',x:it.x+160,z:66,hit:0})}
 for(const it of items){if(it.k=='boks')it.p=[[-24,0],[24,0],[0,46]].map(p=>({x:it.x+p[0],y:p[1],r:0}));if(it.k=='keg')it.p=[-44,-22,0,22,44].map((d,j)=>({x:it.x+d,y:0,r:0}));if(it.k=='kyl'||it.k=='bold'||it.k=='snem')it.p=[{x:it.x,y:0,r:0}];if(it.k=='bal'){it.z=R(105,150);it.c=pick(['#ff5f7e','#ffd83d','#58aef2','#8f7bf0','#6fcf55'])}}
 i=0;const dk=['hus','trae','dyr','trae','lys','hus','trae','dyr'];for(let X=-420;X<L+900;X+=R(190,270)){let k=dk[i%dk.length];if(k=='dyr'&&Math.abs(X)<190)k='trae';if(k=='dyr'&&env.gst&&i%4!=3)k='gst';if(loops.some(l=>Math.abs(X-l)<150)||X>vask-150&&X<vask+280)continue;deco.push({k,x:X,i,t:-9,pet:KEYS[(dr+1+i%7)%KEYS.length],n:0});i++}
 fin=KEYS.filter(k=>k!=driver).slice(0,4);clouds=env.g?[]:[.15,.55,.9].map((u,i)=>({u,y:[.1,.2,.06][i],w:[.4,.3,.34][i],t:-9}));cam=camAt();x=-420;cam=-W*.5/s;
}
const camAt=()=>x-(st=='go'?W*.34:W*.56)/s;
function engine(on,f=60,g=.12){if(!ac)return;if(on&&!eng){const o1=ac.createOscillator(),o2=ac.createOscillator(),l=ac.createBiquadFilter(),e=ac.createGain();o1.type='sawtooth';o2.type='square';l.type='lowpass';l.frequency.value=420;e.gain.value=0;o1.connect(l);o2.connect(l);l.connect(e);e.connect(out);o1.start();o2.start();eng={o1,o2,l,e}}
 if(eng){const t=ac.currentTime;eng.o1.frequency.setTargetAtTime(f,t,.05);eng.o2.frequency.setTargetAtTime(f*.503,t,.05);eng.l.frequency.setTargetAtTime(260+f*3,t,.05);eng.e.gain.setTargetAtTime(on?g:0,t,.08)}}
const SP={
 racer(){[0,.2].forEach(a=>{voice({f:[[0,392]],len:.15,at:a,type:'square',filt:1500,vol:.3});voice({f:[[0,494]],len:.15,at:a,type:'square',filt:1500,vol:.22})})},
 brand(){[0,.35,.7,1.05].forEach((a,i)=>voice({f:[[0,i%2?440:587]],len:.33,at:a,type:'triangle',filt:2500,vol:.45}));hiss(.1,1.3,2400,.18)},
 politi(){voice({f:[[0,520],[.3,900],[.6,520],[.9,900],[1.2,520]],len:1.3,type:'triangle',filt:2600,vol:.42})},
 is(){[659,784,1047,784,880,1047,1319].forEach((f,i)=>note(f,i*.16,.3,.24))},
 trak(){[0,.13,.26,.39,.52].forEach(a=>voice({f:[[0,95],[.08,70]],len:.1,at:a,filt:500,vol:.7}));voice({f:[[0,330]],len:.3,at:.68,type:'square',filt:1300,vol:.3})},
 ambu(){[0,.25,.5,.75,1].forEach((a,i)=>voice({f:[[0,i%2?784:988]],len:.24,at:a,type:'triangle',filt:3000,vol:.4}))},
 bus(){[[0,.16],[.24,.4]].forEach(([a,l])=>{for(const f of[330,415])voice({f:[[0,f]],len:l,at:a,type:'square',filt:1300,vol:.24})});['kat','gris','and','faar'].forEach((k,i)=>K.om(600+i*170,()=>SAY[k]()))},
 monster(){voice({f:[[0,70],[.3,150],[1,60]],len:1.1,filt:480,trem:[26,.6],vol:1.1});if(!air&&st!='gar'){air=true;vy=430}},
 raket(){hiss(0,.9,900,.5);voice({f:[[0,200],[.8,1300]],len:.9,type:'sine',filt:4000,vol:.25});if(st=='go')v=Math.min(2100,v+650)},
 grav(){voice({f:[[0,150]],len:.4,filt:700,vol:.55});voice({f:[[0,190]],len:.4,filt:700,vol:.4});hiss(.45,.5,500,.4)}
};
function special(){if(now-spec<.7)return;spec=now;SP[vn]();if(st=='rest'||st=='go')sq=now}
const puff=(X,Y,n,cols,pw=1,o={})=>{for(let i=0;i<n;i++)ps.push(Object.assign({x:X+R(-12,12),y:Y+R(0,8),vx:R(-130,130)*pw,vy:R(40,260)*pw,g:500,r:R(5,12),c:pick(cols),l:R(.5,1),t:0},o))};
function launch(p){st='go';t0=now;v=560+p*1150;idle=0;sq=now;puff(x-60,h(x),10,['#fff','#e6e9f2'],1,{g:-40,grow:1});voice({f:[[0,140],[.35,460]],len:.5,filt:1500,vol:.4});hiss(0,.35,1300,.25);dyr();}
function dyr(){for(const d of deco)if(d.k=='dyr'||d.k=='gst')d.t=now+Math.abs(d.x-x)/2600}
function garage(){engine(0);st='gar';t0=now;idle=0;valgt=null;env=ENV[BANE[ei%BANE.length]];ps=[];vn=NAMES[vi]}
const gC=()=>{const l=W>H,co=l?5:2,ro=l?2:5,x0=l?W*.02:W*.03,y0=H*(l?.24:.17),w=(W-x0*2)/co,h=(H*(l?.97:.985)-y0)/ro;return NAMES.map((n,i)=>({n,i,x:x0+w*(i%co+.5),y:y0+h*((i/co|0)+.5),w,h}))};
function tegnGarage(dt){
 const a=now-t0;c.setTransform(q,0,0,q,0,0);const sk=c.createLinearGradient(0,0,0,H*.3);sk.addColorStop(0,env.sky[0]);sk.addColorStop(1,env.sky[1]);c.fillStyle=sk;c.fillRect(0,0,W,H);
 const g0=H*(W>H?.2:.145),l=W>H;if(env.night){c.fillStyle='#fff';for(let i=0;i<18;i++){c.beginPath();c.arc((i*137.5%100)/100*W,(i*61.8%100)/100*g0,1.6,0,7);c.fill()}}c.fillStyle=env.mid;c.beginPath();c.moveTo(0,g0);for(let x=0;x<=W+20;x+=20)c.lineTo(x,g0-H*.02-Math.sin(x*.02)*H*.012);c.lineTo(W,g0+9);c.fill();
 // kig ud på den næste bane
 const tw=H*(l?.13:.075);[.34,.5,.66,.82,.95].forEach((x,i)=>{const o=i==2&&env.gst?sp('gg',env.gst[0](),tw):i%2?sp('gh'+i,(env.hus||HOUSE)(env.pal[i%3]),tw*.8):sp('gt',env.tree(),tw*.8);dw(o,W*x,g0+2)});
 c.fillStyle='#59617f';c.fillRect(0,g0,W,H);c.fillStyle='#ffd83d';for(let x=-20;x<W+20;x+=44){c.beginPath();c.moveTo(x,g0);c.lineTo(x+22,g0);c.lineTo(x+10,g0+H*.014);c.lineTo(x-12,g0+H*.014);c.fill()}
 for(const b of gC()){const v2=BIL[b.n],e=ease((a-b.i*.05)/.4),val=valgt&&valgt.i==b.i,f=val?now-valgt.t:0,cw=Math.min(b.w*.8,b.h*1.02),wo=Math.sin(now*3+b.i*1.7);c.fillStyle=val?'#ffe28a':b.i%2^(b.i/2|0)%2&&!l?'#6b7494':'#727b9d';c.beginPath();c.roundRect(b.x-b.w*.47,b.y-b.h*.45,b.w*.94,b.h*.9,18);c.fill();c.strokeStyle='#ffffff90';c.lineWidth=3;c.stroke();
  const o=sp('G'+b.n,VB(300,215,at(150,108,1,v2.full(DRV[b.i]))),cw),x=b.x+(val&&f>.75?(f-.75)**2*W*3.2:0)+(1-e)*-W*.8,hop=val&&f<.75?Math.abs(Math.sin(f*12))*b.h*.16:Math.max(0,wo)*b.h*.02,y=b.y+b.h*.36;c.fillStyle='#00000030';c.beginPath();c.ellipse(x,y,cw*.44,b.h*.05,0,0,7);c.fill();dw(o,x,y-hop,.5,1,val&&f<.75?Math.sin(f*24)*.05:wo*.012,1,1);if(val&&f>.7&&Math.random()<.8)parts.push({x:x-cw*.5,y:y-6,vx:-R(40,140),vy:-R(10,50),r:B*R(.06,.12),c:'#ffffffc0',l:.6,t:0,gr:-20})}
 if(valgt&&now-valgt.t>1.55){vi=valgt.i;setup();return}
 if(!valgt&&idle>3.5){const b=gC()[(now/1.3|0)%10];dw(sp('hand',HAND,Math.min(W,H)*.12),b.x+b.w*.1,b.y+Math.abs(Math.sin(now*2.4))*10,.4,0)}
}
function frame(dt){
 if(!cv)return;idle+=dt;if(st=='gar'){tegnGarage(dt);return}const a=now-t0,px=x;let gh=h(x);
 if(loop){loop.a+=dt*Math.max(5.2,Math.min(8.5,v/loop.r));x=loop.x+Math.sin(loop.a)*loop.r;y=h(loop.x)+(1-Math.cos(loop.a))*loop.r;rot=-loop.a;if(loop.a>=6.283){x=loop.x+2;y=h(x);rot=0;air=false;vy=0;loop=null;v=Math.max(v,760);sq=now;puff(x,y,10,COL);LYT.op()}}
 else if(st=='go')for(const l of loops)if(px<=l&&px>l-90&&px+v*dt>=l&&!air){loop={x:l,r:86,a:0};v=Math.max(v,620);spin=0;voice({f:[[0,300],[.5,1200],[1,500]],len:1,type:'sine',filt:4000,vol:.28})}
 // bevægelse
 if(st=='ind'){v=x<-6?Math.max(60,(0-x)*2.4):0;x+=v*dt;if(x>-8){x=0;v=0;st='rest';t0=now;idle=0}}
 else if(st=='go'&&!loop){v-=(v*.42+30)*dt;if(x>vask-40&&x<vask+190){v=clamp(v,230,330);mud=Math.max(0,mud-dt*1.6);if(Math.random()<.8)ps.push({x:x+R(-80,80),y:y+R(10,110),vx:R(-40,40),vy:R(10,80),g:-10,r:R(6,13),c:pick(['#fff','#e4f4ff','#cfeaff']),l:.8,t:0});if((now*7|0)!=((now-dt)*7|0)){hiss(0,.14,2600,.22)}if(!skum){skum=1;LYT.splash()}}else if(skum){skum=0;v=Math.max(v,620);[1047,1319,1568,2093].forEach((f,i)=>note(f,i*.07,.3,.22));puff(x,y+60,16,['#fff','#ffe98a'],1.2)}x+=v*dt;if(x>L-260)v=Math.max(v,240);if(x>=L){st='win';t0=now;fanfare()}else if(v<45&&!air){st='rest';v=0;t0=now;idle=0;note(262,0,.12,.2)}}
 else if(st=='win'){v*=1-Math.min(1,dt*4);x+=v*dt;if(a>6){st='bye';t0=now;launchSound()}}
 else if(st=='bye'){v+=1500*dt;x+=v*dt;if(a>1.5){ei++;garage();return}}
 gh=h(x);
 if(!loop){if(!air){const n=dt?(gh-y)/dt:0;if(st=='go'&&vy>150&&n<vy-150){air=true;vy=Math.min(430,vy*.75);if(v>800)spin=6.283;voice({f:[[0,300],[.35,900]],len:.4,type:'sine',filt:4000,vol:.25})}else{y=gh;vy=n}}
 if(air){vy-=860*(env.g||1)*dt;y+=vy*dt;if(y<=gh){y=gh;air=false;vy=0;sq=now;spin=0;puff(x-40,gh,6,['#fff','#e8dcc8']);puff(x+40,gh,6,['#fff','#e8dcc8']);voice({f:[[0,170],[.12,70]],len:.14,type:'sine',filt:700,vol:.55})}}}
 const sl=Math.atan2(h(x+42)-h(x-42),84);if(!loop){if(!air)rot+=(-sl-rot)*Math.min(1,dt*16);else rot+=(-.12-rot)*Math.min(1,dt*3)}
 if(spin>0){spin=Math.max(0,spin-dt*8.5)}
 let off=0,p=0;if(pull){p=pull.p;off=-p*W*.3/s;wheelA=off/20}else wheelA+=(x-px)/31;
 const hint=st=='rest'&&idle>3.5&&!pull,hk=(now%2)/2;if(hint){p=hk<.6?hk/.6*.35:0;off=-p*W*.3/s}
 const jit=pull?Math.sin(now*70)*p*3:0;
 const tc=st=='win'||st=='bye'?L-W*.45/s:camAt();cam+=(tc-cam)*Math.min(1,dt*(st=='ind'?20:5));if(st=='ind')cam=-W*.56/s;
 engine(st=='go'||st=='bye'||st=='ind'||!!pull,pull?55+p*150:50+Math.min(1,v/1500)*170+(air?50:0),pull?.12+p*.1:.13);
 smokeT-=dt;if((pull&&p>.1||v>500)&&smokeT<0){smokeT=pull?.09-.05*p:.05;ps.push({x:x+off-72,y:y+18,vx:-R(40,120),vy:R(20,60),g:-50,r:R(6,11)*(pull?1+p:1),c:'#ffffffcc',l:.8,t:0,grow:1})}
 // ting på vejen
 for(const it of items){if(!it.hit&&it.z&&!loop&&Math.abs(it.x-x)<78&&Math.abs(y-h(x)*0+44-(h(it.x)+it.z))<78&&v>30){it.hit=1;it.t=now;if(it.k=='stjerne'){sk_n++;note([523,587,659,784,880,1047,1175,1319,1568][Math.min(8,sk_n%9)],0,.35,.3);puff(it.x,h(it.x)+it.z,8,['#ffd83d','#fff'],.8,{g:100})}else{popS();puff(it.x,h(it.x)+it.z,14,[it.c,'#fff'],1.1);LYT.fnis()}}
  if(!it.hit&&!it.z&&!loop&&Math.abs(it.x-(x+30))<62&&y-h(it.x)<60&&v>40){it.hit=1;it.t=now;
   if(it.k=='boost'){v=Math.min(1900,v+520);sq=now;hiss(0,.5,1600,.35);voice({f:[[0,300],[.35,1300]],len:.4,type:'sine',filt:5000,vol:.28});puff(x-60,y+10,10,['#ffd83d','#ff8a2e'],1.2)}
   if(it.k=='tramp'){air=true;vy=560;v=Math.max(v,420);spin=6.283;FX.boing();K.om(120,()=>FX.boing())}
   if(it.k=='mudder'){mud=Math.min(1,mud+.45);puff(it.x,h(it.x),26,['#8a5a36','#6b452b','#a87448'],1.6);hiss(0,.4,500,.6);voice({f:[[0,160],[.2,90]],len:.24,filt:500,vol:.5})}
   if(it.k=='keg'){it.p.forEach((b,j)=>{b.f=1;b.vx=v*R(.4,.95)+60;b.vy=R(220,520);b.vr=R(-10,10)});[0,.04,.09,.15].forEach(t=>voice({f:[[0,R(500,900)],[.06,300]],len:.08,at:t,type:'triangle',filt:2500,vol:.4}));K.om(350,()=>LYT.op());puff(it.x,40,10,COL)}
   if(it.k=='snem'){const b=it.p[0];b.f=1;b.vx=v*.5;b.vy=460;b.vr=7;hiss(0,.35,1500,.5);puff(it.x,50,24,['#fff','#e0eefa'],1.4);LYT.fnis()}
   if(it.k=='boks'){for(const b of it.p){b.f=1;b.vx=v*R(.4,.9)+60;b.vy=R(240,520);b.vr=R(-9,9)}[0,.06,.13].forEach(t=>voice({f:[[0,R(180,300)],[.07,90]],len:.1,at:t,type:'square',filt:900,vol:.3}));puff(it.x,30,8,COL)}
   if(it.k=='kyl'){const b=it.p[0];b.f=1;b.vx=v*.35;b.vy=520;b.vr=0;FX.kylling();puff(it.x,40,9,['#fff','#ffe45c'],.8,{g:120})}
   if(it.k=='bold'){const b=it.p[0];b.f=1;b.vx=v*1.05+120;b.vy=430;b.vr=12;b.b=1;FX.boing()}
   if(it.k=='pyt'){mud=Math.max(0,mud-.2);puff(it.x,h(it.x),26,env!=ENV[2]?['#5aa9f0','#8fd0ff','#fff']:['#fff','#d8ecf8'],1.7);hiss(0,.45,1100,.5)}}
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
 for(const o of clouds){o.cw=Math.min(W*.42,H*.4)*(o.w/.4);const span=W+o.cw*1.2;o.x=((o.u*span-cam*s*.06+now*4)%span+span)%span-o.cw*.6;o.Y=H*o.y+o.cw*.3;const a=now-o.t,j=a<.9?Math.sin(a*22)*.14*(1-a/.9):0;dw(sp('cloud',CLOUD,o.cw),o.x,o.Y,.5,.5,0,1+j,1-j);if(a<1.8&&Math.random()<.6)parts.push({x:o.x+R(-.35,.35)*o.cw,y:o.Y+o.cw*.22,vx:0,vy:H*.3,r:B*.04,c:env==ENV[2]?'#fff':'#5aa9f0',l:1,t:0,gr:H*.5,drop:1})}
 hills(env.far,.12,gy()-H*.09,H*.045,.0042);hills(env.mid,.3,gy()-H*.035,H*.028,.0051);
 // huse, træer og dyr
 for(const d of deco){const X=SX(d.x);d.X=X;if(X<-W*.35||X>W*1.35)continue;const Y=SY(h(d.x))+3*s,a=now-d.t,j=a>0&&a<.8?Math.sin(a*22)*.14*(1-a/.8):0;d.Y=Y;
  if(d.k=='hus'){d.w=128*s;d.hh=140*s;if(env.hus){d.w=env.hw*s;d.hh=d.w*2}dw(sp('hus'+(d.i%3)+env.pal[d.i%3],(env.hus||HOUSE)(env.pal[d.i%3]),d.w),X,Y,.5,1,0,1+j,1-j);if(env.hus&&a>0&&a<2.6)dw(sp('pet'+d.pet,wrap(PETS[d.pet].svg),d.w*.6),X,Y-d.hh*.93+(1-Math.min(1,a/.3)*Math.min(1,(2.6-a)/.3))*d.w*.5,.5,1,Math.sin(a*9)*.1);else if(a>0&&a<2.6){const u=Math.min(1,a/.3)*Math.min(1,(2.6-a)/.3);c.save();c.beginPath();c.rect(X-d.w*.33,Y-d.hh*.46-2,d.w*.66,d.hh*.16+4);c.clip();const o=sp('pet'+d.pet,wrap(PETS[d.pet].svg),d.w*.34);dw(o,X-d.w*.22,Y-d.hh*.31+o.h*(1.35-u*.75),.5,1);dw(o,X+d.w*.22,Y-d.hh*.31+o.h*(1.35-u*.75),.5,1);c.restore()}}
  else if(d.k=='trae'){d.w=118*s*(d.i%2?.9:1.12);const o=sp('trae'+ENV.indexOf(env)+(d.i%2),env.tree(),d.w);d.hh=o.h;dw(o,X,Y,.5,1,Math.sin(now*1.2+d.i)*.015+j*.7,1,1);if(a>0&&a<.5&&Math.random()<.5)ps.push({x:d.x+R(-40,40),y:h(d.x)+R(90,150),vx:R(-30,30),vy:0,g:500,r:R(6,9),c:pick(env==ENV[2]?['#fff']:['#ff5a4d','#6fcf55','#ffd83d']),l:.8,t:0})}
  else if(d.k=='gst'){const n=d.i%env.gst.length,o=sp('gst'+n+ENV.indexOf(env),env.gst[n](),(env==ENV[5]?150:64)*s);d.w=o.w;d.hh=o.h;const hop=a>0&&a<1.4?Math.abs(Math.sin(a*6.7))*26*s*(1-a/1.6):0;dw(o,X,Y-hop,.5,1,Math.sin(now*1.8+d.i)*.04,1,1+Math.sin(now*2.6+d.i)*.02)}
  else if(d.k=='dyr'){d.w=78*s;d.hh=d.w;const hop=a>0&&a<1.4?Math.abs(Math.sin(a*6.7))*26*s*(1-a/1.6):0;dw(sp('pet'+d.pet,wrap(PETS[d.pet].svg),d.w),X,Y-hop,.5,1,Math.sin(now*2+d.i)*.05,1,1+Math.sin(now*3+d.i)*.02)}
  else{d.w=38*s;d.hh=104*s;dw(sp('lys',LIGHT,d.w),X,Y,.5,1,j*.5);const n=(d.n+(now/2.2|0))%3,ly=Y-d.hh+[28,60,92][n]*d.w/80;c.fillStyle=['#ff4f45','#ffd83d','#5fe06a'][n];c.beginPath();c.arc(X,ly,d.w*.17,0,7);c.fill();c.globalAlpha=.3;c.beginPath();c.arc(X,ly,d.w*.34,0,7);c.fill();c.globalAlpha=1}}
 if(st=='win'||x>L-1600)fin.forEach((k,i)=>{const X=SX(L-150+i*92+(i>1?70:0)),a=now-t0,b=st=='win'?Math.abs(Math.sin(now*6+i))*30*s:0;dw(sp('pet'+k,wrap(PETS[k].svg),78*s),X,SY(h(L-150+i*92))-b,.5,1,st=='win'?Math.sin(now*6+i)*.15:0)});
 // vej
 const path=o=>{c.beginPath();for(let X=-10;X<=W+14;X+=8){const Y=SY(h(X/s+cam))+o*s;X==-10?c.moveTo(X,Y):c.lineTo(X,Y)}};
 path(0);c.lineTo(W+14,H);c.lineTo(-10,H);c.closePath();c.fillStyle=env.near;c.fill();path(19);c.lineJoin='round';c.strokeStyle=env.road;c.lineWidth=38*s;c.stroke();c.strokeStyle='#fff';c.globalAlpha=.75;c.lineWidth=4*s;c.setLineDash([26*s,22*s]);c.lineDashOffset=cam*s;path(20);c.stroke();c.setLineDash([]);c.globalAlpha=1;
 for(let i=0;i<9;i++){const w=((i*97-cam*1.25)%870+870)%870-60,X=w*s*(W/s/750),Y=H-(H-gy())*(.15+(i*37%50)/100);c.fillStyle=['#ff7fb0','#fff','#ffd83d'][i%3];if(env==ENV[2])c.fillStyle='#dbe9f5';for(let k=0;k<5;k++){c.beginPath();c.arc(X+Math.cos(k*1.257)*6*s,Y+Math.sin(k*1.257)*6*s,4.6*s,0,7);c.fill()}c.fillStyle='#ffb02e';c.beginPath();c.arc(X,Y,4*s,0,7);c.fill()}
 // loops og vaskehal (bagerst)
 for(const l of loops){const X=SX(l),Y=SY(h(l)+133)+18*s;if(X<-W||X>W*2)continue;c.lineWidth=20*s;for(let i=0;i<24;i++){c.strokeStyle=COL[i%6];c.beginPath();c.arc(X,Y,143*s,i*.2618+now*.3,i*.2618+.275+now*.3);c.stroke()}c.lineWidth=4*s;c.strokeStyle='#fff';c.beginPath();c.arc(X,Y,152*s,0,7);c.stroke();c.beginPath();c.arc(X,Y,134*s,0,7);c.stroke()}
 {const X=SX(vask),Y=SY(h(vask+75))+16*s;if(X>-W&&X<W*2){c.fillStyle='#3a8fb8';c.fillRect(X,Y-170*s,160*s,170*s);c.fillStyle='#2f7aa0';for(let i=0;i<4;i++)c.fillRect(X+i*40*s,Y-170*s,20*s,170*s)}}
 // ting
 for(const it of items){const X=SX(it.x);if(X<-W&&!it.hit||X>W*1.4)continue;
  if(it.z){const f=it.hit?now-it.t:0;if(it.hit&&(it.k!='stjerne'||f>.5))continue;const Y=SY(h(it.x)+it.z+Math.sin(now*3+it.x)*5+f*160);if(it.k=='stjerne')dw(sp('sti',wrap(TREATS[0]),44*s),X,Y,.5,.5,Math.sin(now*2+it.x)*.2,(it.hit?1+f*1.5:1)*(.55+.45*Math.abs(Math.cos(now*2.2+it.x*.01))),it.hit?1+f*1.5:1);else dw(sp('ba'+it.c,BALN(it.c),46*s),X,Y,.5,.3,Math.sin(now*1.6+it.x)*.1);continue}
  if(it.k=='boost'){const Y=SY(h(it.x))+19*s,sl2=-Math.atan2(h(it.x+30)-h(it.x-30),60);c.save();c.translate(X,Y);c.rotate(sl2);for(let i=0;i<3;i++){c.fillStyle=((now*6|0)+3-i)%3?'#ff8a2e':'#ffe45c';c.beginPath();const u=(i-1)*26*s;c.moveTo(u-12*s,-13*s);c.lineTo(u+4*s,-13*s);c.lineTo(u+18*s,0);c.lineTo(u+4*s,13*s);c.lineTo(u-12*s,13*s);c.lineTo(u+2*s,0);c.fill()}c.restore();continue}
  if(it.k=='tramp'){const j=it.hit?bump(now-it.t,.35):0;dw(sp('tra',TRAMP,104*s),X,SY(h(it.x))+16*s,.5,1,0,1+j*.15,1-j*.5);continue}
  if(it.k=='mudder'){const f=now-(it.t??-9),z=f<.4?1+Math.sin(f/.4*3.14)*.3:1;c.fillStyle='#6b452b';c.beginPath();c.ellipse(X,SY(h(it.x))+15*s,58*s*z,10*s,-Math.atan2(h(it.x+20)-h(it.x-20),40),0,7);c.fill();c.fillStyle='#8a5a36';c.beginPath();c.ellipse(X-8*s,SY(h(it.x))+13*s,34*s,5*s,0,0,7);c.fill();c.fillStyle='#a87448';for(const d of[-26,10,32]){c.beginPath();c.arc(X+d*s,SY(h(it.x))+12*s-Math.abs(Math.sin(now*2+d))*3*s,3.4*s,0,7);c.fill()}continue}if(it.k=='pyt'){const a=now-(it.t??-9),z=a<.4?1+Math.sin(a/.4*3.14)*.3:1;c.fillStyle=env==ENV[2]?'#fff':'#5aa9f0';c.beginPath();c.ellipse(X,SY(h(it.x))+15*s,52*s*z,9*s,-Math.atan2(h(it.x+20)-h(it.x-20),40),0,7);c.fill();c.fillStyle='#ffffff90';c.beginPath();c.ellipse(X-14*s,SY(h(it.x))+13*s,16*s,3*s,0,0,7);c.fill();continue}
  for(const b of it.p){const Y=SY(h(it.x)+b.y)+6*s,X2=SX(b.x);if(X2<-200||X2>W+200||Y>H+200)continue;if(it.k=='keg')dw(sp('kegl',KEGL,30*s),X2,Y+4*s-32*s,.5,.5,b.r);else if(it.k=='snem')dw(sp('snem',SNEM,72*s),X2,Y+4*s-47*s,.5,.5,b.r+(b.f?0:Math.sin(now*2)*.04));else if(it.k=='boks')dw(sp('boks',BOX,46*s),X2,Y-23*s,.5,.5,b.r);else if(it.k=='kyl')dw(sp('kyl',wrap(GUEST.kylling),62*s),X2,Y,.5,1,b.f?Math.sin(now*30)*.25:Math.sin(now*6+it.x)*.09);else dw(sp('bold',BALLS,64*s),X2,Y-18*s,.5,.5,b.r)}}
 // målbue bagved, bil, målbue
 const FX0=SX(L+30);if(FX0<W*1.6)dw(sp('flag',FLAG,330*s),FX0,SY(h(L+30))+4*s);
 const a=now-sq,z=a<.45?Math.sin(a/.45*Math.PI)*.12:0,X=SX(x+m.off),jy=m.jit*s,win=st=='win'?Math.abs(Math.sin(now*6))*14*s:0,idl=st=='rest'?Math.sin(now*9)*.006:0;
 c.save();c.translate(X,SY(st=='go'||st=='bye'?y:h(x+m.off))+18*s-win+jy*.4);if(!loop&&(!air||y-h(x)<4)){c.fillStyle='#00000030';c.beginPath();c.ellipse(0,win,70*s,8*s,0,0,7);c.fill()}
 c.translate(0,-45*s);c.rotate(rot-spin-m.p*.1);c.scale(1+z+m.p*.06,1-z-m.p*.05+idl);c.translate(jy,45*s);const k=.5*s,by=-(V.wheels[1][1]+(V.wheels[1][2]||31))*k;c.translate(-150*k,by);
 const dp=sp('pet'+driver,wrap(PETS[driver].svg),200*V.seat[2]*k);dw(dp,V.seat[0]*k,(V.seat[1]+Math.sin(now*(v>100||m.p>.1?22:3))*2)*k,.5,.42,air?Math.sin(now*14)*.12:0);
 dw(sp('bil'+vn,VB(300,200,V.body),300*k),0,0,0,0);
 for(const w of V.wheels)dw(sp('hjul',VB(64,64,BIL.hjul(32,32)),(w[2]||31)*2*k*1.03),w[0]*k,w[1]*k,.5,.5,wheelA);
 if(mud>.05)for(let i=0;i<16;i++)if(i/16<mud){const mx=(30+i*61.8%236)*k,my=(86+(i*37)%62)*k;c.fillStyle=i%2?'#7a4f2f':'#8a5a36';c.beginPath();c.ellipse(mx,my,(9+i%4*3)*k,(7+i%3*3)*k,i,0,7);c.fill()}
 if(vn=='raket'&&(st=='go'||st=='bye'||m.p>.2)||now-(items.find(i=>i.k=='boost'&&i.hit&&now-i.t<.7)?.t??-9)<.7){for(const[z2,co]of[[1,'#ff6a4d'],[.62,'#ffd83d'],[.34,'#fff']]){const l2=(60+Math.min(v,1500)*.05)*z2*k*(1+Math.sin(now*50+z2*9)*.15);c.fillStyle=co;c.beginPath();c.moveTo(6*k,(118-16*z2)*k);c.quadraticCurveTo(-l2*.7,(118-10*z2)*k,-l2,118*k);c.quadraticCurveTo(-l2*.7,(118+10*z2)*k,6*k,(118+16*z2)*k);c.fill()}}
 if(V.light&&now-spec<1.4){const n=(now*7|0)%2;for(const g1 of[26,60]){c.globalAlpha=g1==26?.9:.3;c.fillStyle=n?(vn=='grav'?'#ffd83d':'#ff5a4d'):(vn=='grav'?'#ffb02e':'#4aa8f0');c.beginPath();c.arc(V.light[0]*k,V.light[1]*k,g1*k,0,7);c.fill()}c.globalAlpha=1}
 if(env.night){const G=c.createLinearGradient(280*k,0,620*k,0);G.addColorStop(0,'#fff6b890');G.addColorStop(1,'#fff6b800');c.fillStyle=G;c.beginPath();c.moveTo(284*k,118*k);c.lineTo(620*k,60*k);c.lineTo(620*k,200*k);c.closePath();c.fill()}
 c.restore();
 {const X0=SX(vask),Y0=SY(h(vask+75))+16*s;if(X0>-W&&X0<W*2){const inde=x>vask-90&&x<vask+240,B2=(bx,co)=>{const w=26*s;for(let i=0;i<9;i++){c.fillStyle=i%2?co:'#ffffffd0';const o2=Math.sin(now*(inde?16:3)+i*1.3)*6*s;c.beginPath();c.roundRect(X0+bx*s-w/2+o2,Y0-150*s+i*15*s,w,13*s,6*s);c.fill()}};B2(26,'#ff7fb0');B2(134,'#ffd83d');c.fillStyle='#45b8d8';c.fillRect(X0-14*s,Y0-176*s,14*s,176*s);c.fillRect(X0+160*s,Y0-176*s,14*s,176*s);c.beginPath();c.roundRect(X0-28*s,Y0-206*s,216*s,38*s,14*s);c.fill();c.fillStyle='#2f94b2';c.fillRect(X0-28*s,Y0-180*s,216*s,8*s);dw(sp('vsk',wrap(eyes(86,30,12)+cheeks(108,50)+line('M78 106Q100 130 122 106')),84*s),X0+80*s,Y0-188*s,.5,.52);for(const d of[-16,176]){c.fillStyle='#ffffffb0';for(let i=0;i<3;i++){const u=(now*.5+i*.33+d)%1;c.beginPath();c.arc(X0+d*s+Math.sin(u*9)*8*s,Y0-206*s-u*50*s,(4+i*2)*s,0,7);c.fill()}}}}
 ps=ps.filter(p=>(p.t+=dt)<p.l);for(const p of ps){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.min(1,(p.l-p.t)*3);c.fillStyle=p.c;c.beginPath();c.arc(SX(p.x),SY(p.y),p.r*s*(p.grow?1+p.t*2.2:1),0,7);c.fill()}c.globalAlpha=1;
 if(st=='win'&&!calm&&Math.random()<.4)parts.push({x:R(0,W),y:-10,vx:R(-30,30),vy:H*.2,r:B*R(.04,.07),c:pick(COL),l:3.5,t:0,gr:20,rot:R(0,6),sq:1});
 if(m.hint){c.globalAlpha=m.hk<.6?1:Math.max(0,1-(m.hk-.6)*6);dw(sp('hand',HAND,46*s),X+4*s,SY(h(x))-20*s,.4,0);c.globalAlpha=1}
}
function down(X,Y,id){
 idle=0;if(st=='gar'){if(valgt)return;const b=gC().find(b=>Math.abs(X-b.x)<b.w*.5&&Math.abs(Y-b.y)<b.h*.5);if(b){valgt={i:b.i,t:now};SP[b.n]();K.om(700,()=>{hiss(0,.5,1300,.3);voice({f:[[0,120],[.6,420]],len:.7,filt:1300,vol:.4})})}else{note(pick(SCALE),0,.3,.2);burst(X,Y,6,COL,.5)}return}const cX=SX(x),cY=SY(y)-28*s;
 if(pull)return;
 if(st=='rest'&&Math.hypot(X-cX,(Y-cY)*1.1)<98*s){pull={id,x0:X,y0:Y,p:0,t:now};FX.boing();return}
 if((st=='go'||st=='win')&&Math.hypot(X-cX,Y-cY)<95*s||st=='go'&&Y>gy()-H*.1){if(st=='go'){if(!air){air=true;vy=360}else if(spin<=0)spin=6.283}special();return}
 if(Math.hypot(X-sun.x,Y-sun.y)<sun.w*.6){sun.t=now;[659,784,988,1319].forEach((f,i)=>note(f,i*.1));return}
 for(const o of clouds)if(Math.abs(o.x-X)<o.cw*.52&&Math.abs(o.Y-Y)<o.cw*.34){o.t=now;FX.boing();for(let i=0;i<8;i++)note(R(1200,2200),.1+i*.13,.12,.1);return}
 for(const it of items)if(it.p&&!it.hit&&Math.abs(SX(it.x)-X)<48*s&&Math.abs(SY(h(it.x))-30*s-Y)<56*s){it.hit=1;it.t=now;for(const b of it.p){b.f=1;b.vx=R(60,240);b.vy=R(300,560);b.vr=R(-8,8);b.b=it.k=='bold'}it.k=='kyl'?FX.kylling():FX.boing();return}
 for(const d of [...deco].reverse())if(d.w&&Math.abs(d.X-X)<d.w*.5&&Y<d.Y+8*s&&Y>d.Y-d.hh){if(now-d.t<.5)return;d.t=now;if(d.k=='gst')env.gl();else if(d.k=='dyr')SAY[d.pet]();else if(d.k=='hus'){FX.door();setTimeout(()=>{if(cv)SAY[d.pet]()},300)}else if(d.k=='lys'){d.n++;note(880,0,.12,.3)}else{hiss(0,.4,2400,.25);FX.bird()}return}
 note(SCALE[nn++%6],0,.3,.22);burst(X,Y,8,COL,.6);
}
return{
 layout,frame,down,
 enter(){cv=document.createElement('canvas');cv.className='mroot';cv.style.cssText='width:100%;height:100%';game.insertBefore(cv,fx);c=cv.getContext('2d');parts=[];K.n++;layout();garage()},
 leave(){K.n++;if(eng){const e=eng;eng=null;e.e.gain.setTargetAtTime(0,ac.currentTime,.04);setTimeout(()=>{e.o1.stop();e.o2.stop()},300)}cv?.remove();cv=null;cache={};parts=[];pull=null},
 move(X,Y,id){if(!pull||pull.id!=id)return;const d=Math.hypot(X-pull.x0,Y-pull.y0),p=Math.min(1,d/(W*.34));if((p*8|0)>(pull.p*8|0))voice({f:[[0,180+p*320]],len:.06,type:'square',filt:1600,vol:.18});pull.p=p;idle=0},
 up(id){if(!pull||pull.id!=id)return;const p=pull.p;pull=null;if(p<.08){special();launch(0)}else{x-=p*W*.3/s*.999;y=h(x);launch(p)}},
 get dbg(){return{st,x,v,y,air,s,vn,ei,items,L,ps:ps.length,SX,SY,set(a){x=a;y=h(a)},items,mud,gC,vask,loops,setE(a){ei=a},vv(a){v=a}}}
}})();
