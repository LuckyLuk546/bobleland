/* Fælles værktøj til spillene: tegning på lærred, dyr, partikler og ting i baggrunden */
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

const artOf=k=>PETS[k]?.svg||GUEST[k];
const shut=x=>x.replace(/<g class="eye"><circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"[^>]*\/><circle[^>]*\/><\/g>/g,(m,x,y,r)=>line(`M${x-r} ${y}Q${x} ${+y+ +r} ${+x+ +r} ${y}`,'#2a2030',4.5));
const ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),bump=(a,d)=>a>0&&a<d?Math.sin(a/d*Math.PI):0;
const LYT={
 plop(){voice({f:[[0,500],[.09,180]],len:.11,type:'sine',filt:2500,vol:.5})},
 dunk(h=1){voice({f:[[0,170*h],[.13,60*h]],len:.16,type:'sine',filt:800,vol:.65});hiss(0,.07,500,.3)},
 swish(){hiss(0,.25,1500,.28);voice({f:[[0,300],[.2,700]],len:.22,type:'sine',filt:3000,vol:.16})},
 fnis(p=1){[0,.1,.2,.3].forEach((a,i)=>voice({f:[[0,(760+i%2*150)*p],[.07,620*p]],len:.09,at:a,type:'triangle',filt:3500,vol:.28}))},
 splash(){hiss(0,.5,900,.5);hiss(.05,.35,2200,.28);voice({f:[[0,300],[.2,90]],len:.22,type:'sine',filt:1500,vol:.45})},
 gab(){voice({f:[[0,420],[.3,560],[1,210]],len:1.05,type:'triangle',filt:900,vol:.3})},
 op(){[523,659,784,1047].forEach((f,i)=>note(f,i*.08))},
 fest(){[[523,0],[523,.16],[523,.32],[784,.5],[659,.8],[784,1],[1047,1.25]].forEach(([f,t])=>note(f,t,.3,.34));for(let i=0;i<14;i++){const m=[523,659,784,880,784,659,587][i%7];note(m,1.9+i*.24,.24,.24);voice({f:[[0,130],[.1,60]],len:.12,type:'sine',filt:800,vol:i%2?.25:.5,at:1.9+i*.24})}}
};
const K={
 c:null,q:1,cache:{},ps:[],things:[],n:0,
 sp(key,svg,w){w=Math.max(4,w);const id=key+'@'+Math.round(w*K.q);let o=K.cache[id];if(o)return o;const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),pad=.14,h=w*m[2]/m[1];o=K.cache[id]={w,h,pad,ok:0,cv:document.createElement('canvas')};const W2=Math.ceil(w*K.q*(1+2*pad)),H2=Math.ceil(h*K.q*(1+2*pad));o.cv.width=W2;o.cv.height=H2;
  const i=new Image();i.onload=()=>{o.cv.getContext('2d').drawImage(i,0,0,W2,H2);o.ok=1};i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W2}" height="${H2}" preserveAspectRatio="none" viewBox="${-m[1]*pad} ${-m[2]*pad} ${m[1]*(1+2*pad)} ${m[2]*(1+2*pad)}">${inner(svg)}</svg>`);return o},
 dw(o,X,Y,ax=.5,ay=1,r=0,sx=1,sy=1){if(!o.ok)return;const c=K.c;c.save();c.translate(X,Y);if(r)c.rotate(r);if(sx!=1||sy!=1)c.scale(sx,sy);c.drawImage(o.cv,-(ax+o.pad)*o.w,-(ay+o.pad)*o.h,o.w*(1+2*o.pad),o.h*(1+2*o.pad));c.restore()},
 // o: sleep, r, sx, sy, ax, ay
 pet(k,X,Y,w,o={}){const bl=o.sleep||(now+k.length*1.7+k.charCodeAt(1))%4.1<.13;K.dw(K.sp((bl?'z':'p')+k,wrap(bl?shut(artOf(k)):artOf(k)),w),X,Y,o.ax??.5,o.ay??1,o.r||0,o.sx??1,o.sy??1)},
 sky(a,b,y=H){const c=K.c,G=c.createLinearGradient(0,0,0,y);G.addColorStop(0,a);G.addColorStop(1,b);c.fillStyle=G;c.fillRect(0,0,W,H)},
 dot(x,y,r,col){const c=K.c;c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()},
 oval(x,y,a,b,col,r=0){const c=K.c;c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);c.fill()},
 bakke(col,base,amp,f,off=0){const c=K.c;c.fillStyle=col;c.beginPath();c.moveTo(0,Math.max(H,base));for(let X=0;X<=W+16;X+=16)c.lineTo(X,base-amp*(Math.sin((X+off)*f)+.6*Math.sin((X+off)*f*2.3+2)));c.lineTo(W+16,Math.max(H,base));c.fill()},
 stjerner(al,off=0){const c=K.c;c.fillStyle='#fff';for(let i=0;i<46;i++){c.globalAlpha=al*(.5+.5*Math.sin(now*2+i*2));c.beginPath();c.arc((i*137.5%100)/100*W,((i*61.8%100)/100*H+off*(.3+i%3*.2))%H,1.2+i%3*.8,0,7);c.fill()}c.globalAlpha=1},
 puff(x,y,n,cols,pw=1,o={}){for(let i=0;i<n;i++){const a=R(0,6.28),v=R(.3,1)*B*2.2*pw;K.ps.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-B*pw,g:B*4,r:B*R(.03,.08),c:pick(cols),l:R(.5,1),t:0},o))}},
 parts(dt){const c=K.c;K.ps=K.ps.filter(p=>(p.t+=dt)<p.l);for(const p of K.ps){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.min(1,(p.l-p.t)*3);const r=p.r*(p.grow?1+p.t*2:1);if(p.h)K.hjerte(p.x,p.y,r*1.6,p.c);else K.dot(p.x,p.y,r,p.c)}c.globalAlpha=1},
 hjerte(x,y,r,col){const c=K.c;c.fillStyle=col;c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*2,y-r*.4,x-r*.9,y-r*1.5,x,y-r*.5);c.bezierCurveTo(x+r*.9,y-r*1.5,x+r*2,y-r*.4,x,y+r);c.fill()},
 konfetti(){if(!calm&&Math.random()<.45)parts.push({x:R(0,W),y:-10,vx:R(-30,30),vy:H*.2,r:B*R(.04,.07),c:pick(COL),l:3.5,t:0,gr:20,rot:R(0,6),sq:1})},
 jig(t,amp=.14){const a=now-t;return a>0&&a<.9?Math.sin(a*22)*amp*(1-a/.9):0},
 // ting i baggrunden: {id,svg,at:()=>[x,y,w],ay,sway,layer,tap(t),over(t,a)}
 ting(o){const t=Object.assign({t:-99,ay:.5,layer:0,sway:0,n:0},o);K.things.push(t);return t},
 tegn(layer=0){for(const t of K.things)if(t.layer==layer){const[x,y,w,r]=t.at(t);t.x=x;t.y=y;t.w=w;if(x<-w||x>W+w||y<-H*.6||y>H*1.6){t.off=1;continue}t.off=0;const o=typeof t.svg=='string'?K.sp(t.id,t.svg,w):null,j=K.jig(t.t);t.h=o?o.h:t.hh?t.hh(t):w;t.under?.(t,now-t.t);if(o)K.dw(o,x,y,.5,t.ay,(r||0)+Math.sin(now*1.3+x)*t.sway,1+j,1-j);t.over?.(t,now-t.t)}},
 ramt(X,Y,m=1){for(let i=K.things.length;i--;){const t=K.things[i];if(t.off||t.x==null)continue;const cy=t.y+t.h*(.5-t.ay);if(Math.abs(t.x-X)<Math.max(24,t.w*.5*m)&&Math.abs(cy-Y)<Math.max(24,t.h*.5*m)){if(now-t.t>(t.cd||.5)){t.t=now;t.n++;t.tap(t)}return t}}return null},
 haand(x,y,al=1){const c=K.c;c.globalAlpha=al;K.dw(K.sp('hand',HAND,Math.min(W,H)*.13),x,y,.4,0);c.globalAlpha=1},
 om(ms,f){const n=K.n;setTimeout(()=>{if(cur&&!menu&&K.n==n)f()},ms)},
 // laver et spil af {start,frame,down,move,up,stop,layout,dbg}
 spil(o){let cv;const fit=()=>{if(!cv)return;K.q=Math.min(devicePixelRatio||1,2);cv.width=W*K.q;cv.height=H*K.q;K.cache={};o.layout?.()};
  return{layout:fit,enter(){K.n++;cv=document.createElement('canvas');cv.className='mroot';cv.style.cssText='width:100%;height:100%';game.insertBefore(cv,fx);K.c=cv.getContext('2d');K.ps=[];K.things=[];parts=[];fit();o.start()},
   leave(){K.n++;o.stop?.();cv?.remove();cv=null;K.cache={};K.ps=[];parts=[]},frame(dt){if(!cv)return;K.c.setTransform(K.q,0,0,K.q,0,0);o.frame(dt)},
   down(x,y,i){o.down(x,y,i)},move(x,y,i){o.move?.(x,y,i)},up(i){o.up?.(i)},get dbg(){return o.dbg?.()}}}
};
const SOL_T=t=>{[659,784,988,1319].forEach((f,i)=>note(f,i*.1));K.puff(t.x,t.y,12,['#ffdf4a','#ffb92e'],1)};
const SKY_T=t=>{FX.boing();for(let i=0;i<8;i++)note(R(1200,2200),.1+i*.13,.12,.1)};
const SKY_O=(t,a)=>{if(a<1.8&&Math.random()<.6)K.ps.push({x:t.x+R(-.35,.35)*t.w,y:t.y+t.w*.2,vx:0,vy:H*.3,g:H*.5,r:B*.045,c:'#5aa9f0',l:1,t:0})};
