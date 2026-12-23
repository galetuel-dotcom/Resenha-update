const SPR={},FX=[];let tremor=0,tp=0;
function tinta(im,cor){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=cor;g.fillRect(0,0,c.width,c.height);return c}
Object.entries(RF_CHAR).forEach(([n,f])=>{const im=new Image();im.onload=()=>SPR[n]={a:im,esc:tinta(im,'#0007'),dano:tinta(im,'#f33b')};im.src='assets/lutadores/'+f+'?v=8'});
['Karoline','Geovanna'].forEach(n=>{const im=new Image();im.onload=()=>SPR[n]={a:im,esc:tinta(im,'#0007'),dano:tinta(im,'#f33b')};im.src='assets/lutadores/'+n+'.webp?v=8'});
const draw0=draw,render0=render,bg0=bg;
function faisca(x,y,cor,n){for(let i=0;i<n;i++)FX.push({x,y,vx:Math.random()*300-150,vy:Math.random()*-220,v:.5,cor})}
draw=function(f){
const s=SPR[f.n];if(!s||(f.owner&&!f.c))return draw0(f);
const T=performance.now(),luta=!!G,alt=s.a.height,H=(luta?250:130)*(f.owner?0.7:1),w=s.a.width*H/alt;
if(luta&&f._hp>f.hp+.5){f._dano=T+200;tremor=T+180;faisca(f.x,f.y-110,'#fd3',14)}f._hp=f.hp;
const pe=f.y+8,ar=luta&&pe<355,anda=Math.abs(f.x-(f._x??f.x))+Math.abs(f.y-(f._y??f.y))>.4,ataca=f.atk>0;f._x=f.x;f._y=f.y;
if(ataca&&!f._a)f._chute=!f._chute;f._a=ataca;
const p=anda?Math.sin(T/90):0,c=anda?Math.cos(T/90):0;
let t1=anda?-p*.32:-.06,t2=anda?p*.32:.1,j1=Math.max(0,c)*.8,j2=Math.max(0,-c)*.8,incl=anda?.025:Math.sin(T/400)*.008;
if(ar){t1=.16;t2=.42;j1=.42;j2=.62;incl=.12}
if(ataca){incl=.16;t1=f._chute?-1.45:-.4;j1=f._chute?.1:.3;t2=.35;j2=.2}
if(f.stun>0)incl=Math.sin(T/60)*.08;
if(T<f._dano)incl=-.12;
if(luta){X.fillStyle='#0005';X.beginPath();X.ellipse(f.x,378,ar?20:34,7,0,0,7);X.fill();if(anda&&!ar&&Math.random()<.1)faisca(f.x,376,'#cbb8',1)}
X.save();X.translate(f.x,pe);
if(f.trans&&luta){const cs=f.n=='Samuel'?['#e01b2b','#16000a']:['#ffd84a','#4ac8ff'];for(let i=0;i<26;i++){const q=(T/700+i*.137)%1;X.globalAlpha=(1-q)*.75;ball(Math.sin(i*2.4+T/200)*(40-q*22),-q*H*1.15,9*(1-q)+2,cs[i&1])}}
X.globalAlpha=f.inv>0?(f.me?.35:.05):1;X.scale(f.face,1);
if(f.down>0){X.translate(-H*.1,-18);X.rotate(-1.5)}
if(f.roll>0){X.translate(0,-H/2);X.rotate(T/55);X.translate(0,H/2)}
const corpo=T<f._dano&&(T/50&1)?s.dano:s.a;
const faixa=(im,a,b,piv)=>X.drawImage(im,0,a*alt,im.width,(b-a)*alt,-w/2,(a-piv)*H,w,(b-a)*H);
const pu=ataca?Math.sin(Math.min(1,1-f.atk/.25)*Math.PI):0;
const legWarp=(im)=>{const iw=im.width,sc=w/iw,cM=iw*.5,N=24,ph=T/90,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 let sL=anda?Math.sin(ph)*.16*w:0,sR=anda?-Math.sin(ph)*.16*w:0;
 if(pu&&f._chute)sL-=pu*.35*w;
 for(let i=0;i<N;i++){const r0=.55+.45*i/N,r1=.55+.45*(i+1)/N,g=sm(.56,1,(r0+r1)/2),sy=r0*alt,sh=(r1-r0)*alt+1,dy=(r0-1)*H,hg=(r1-r0)*H+.6;
  X.drawImage(im,0,sy,cM,sh,-w/2+sL*g,dy,cM*sc,hg);
  X.drawImage(im,cM,sy,iw-cM,sh,-w/2+cM*sc+sR*g,dy,(iw-cM)*sc,hg)}};
const warpUp=(im,bot,piv)=>{const iw=im.width,sc=w/iw,cL=iw*.26,cR=iw*.74,N=30,ph=T/90,k=H/200,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const pun=ataca&&!f._chute?Math.sin(Math.min(1,1-f.atk/.25)*Math.PI):0,hurt=T<f._dano;
 let kL=anda?Math.sin(ph)*.18*w:Math.sin(T/520)*.04*w, kR=anda?-Math.sin(ph)*.18*w:-Math.sin(T/520)*.04*w;
 if(pun){kR+=pun*.6*w;kL-=pun*.12*w}
 if(hurt){kL+=Math.sin(T/35)*.1*w;kR-=Math.sin(T/35)*.1*w}
 if(ar){kL-=.06*w;kR+=.06*w}
 const bob=(anda?-Math.abs(Math.sin(ph))*2.2:Math.sin(T/420)*1.2)*k;
 for(let i=0;i<N;i++){const t0=bot*i/N,t1=bot*(i+1)/N,g=sm(.12,.5,(t0+t1)/2),sy=t0*alt,sh=(t1-t0)*alt+1,dy=(t0-piv)*H+bob,hg=(t1-t0)*H+.6;
  X.drawImage(im,0,sy,cL,sh,-w/2+kL*g,dy,cL*sc,hg);
  X.drawImage(im,cL-2,sy,cR-cL+4,sh,-w/2+(cL-2)*sc,dy,(cR-cL+4)*sc,hg);
  X.drawImage(im,cR,sy,iw-cR,sh,-w/2+cR*sc+kR*g,dy,(iw-cR)*sc,hg)}};
const perna=(im,a,b)=>{X.save();X.translate(0,-.44*H);X.rotate(a);faixa(im,.55,.78,.56);X.translate(0,.2*H);X.rotate(b);faixa(im,.75,1,.76);X.restore()};
const saia=f.n=='Davi';
if(!saia)legWarp(corpo);
if(ataca&&!f._chute){line(f.c[1],H*.07,[0,-.74*H,.16*H,-.69*H]);line(f.c[2],H*.048,[.16*H,-.69*H,.36*H,-.71*H]);ball(.38*H,-.71*H,H*.038,f.c[2])}
X.save();if(saia){X.rotate(incl*.5);warpUp(corpo,1,1)}else{X.translate(0,-.44*H);X.rotate(incl);warpUp(corpo,.58,.56)}X.restore();
if(ataca){X.strokeStyle='#fffb';X.lineWidth=5;X.beginPath();X.arc(.32*H,(f._chute?-.46:-.71)*H,22,-1.2,1.2);X.stroke()}
X.restore();
if(luta&&(!(f.inv>0)||f.me)){txt(f.gal?'Galetão':f.trans&&f.n=='Yago'?'OGAY':f.trans&&f.n=='Gleison'?'Cremosinho':f.n,f.x,pe-H-8,13,f.me?'#7f7':'#f88');if(f.stun>0)txt('💫',f.x,pe-H-26,18)}};
render=function(){const T=performance.now(),d=Math.min(.05,(T-tp)/1000);tp=T;X.save();if(T<tremor)X.translate(Math.random()*8-4,Math.random()*6-3);render0();
for(let i=FX.length;i--;){const q=FX[i];q.v-=d;if(q.v<0){FX.splice(i,1);continue}q.vy+=500*d;q.x+=q.vx*d;q.y+=q.vy*d;X.globalAlpha=Math.min(1,q.v*2);ball(q.x,q.y,3.5,q.cor)}X.restore()};
bg=function(m){bg0(m);const t=Date.now()/1000;X.save();
for(let i=0;i<28;i++){const a=i*97.3;
if(m=='Arena Final'){X.globalAlpha=.8;ball((a*3+Math.sin(t+i)*20+800)%800,450-(t*45+a)%380,1.5+i%3,i%2?'#ff7a1a':'#ffd23a')}
else if(/Favela|Noite/.test(m)){X.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));ball((a*5+Math.sin(t*.5+i)*30+800)%800,190+a%180+Math.cos(t+i)*9,1.8,'#dfff7a')}
else if(m=='Piscina'){X.globalAlpha=.4;X.fillStyle='#fff';X.fillRect((a*7+t*25)%840-20,372+i*2.7,16+8*Math.sin(t*3+i),2)}
else if(/Lab|Sala|Corredor/.test(m)){X.globalAlpha=.35;ball((a*5+t*8)%800,(a*3+t*(6+i%5))%350,1.5,'#fff')}
else if(i<14){X.save();X.translate((a*9+t*(30+i*3))%850-25,(a*2+t*(25+i%4*9))%420);X.rotate(t*2+i);X.fillStyle=i%3?'#6fae3a':'#d9a23b';X.beginPath();X.ellipse(0,0,6,3,0,0,7);X.fill();X.restore()}}
if(m=='Arena Final'){X.globalAlpha=.12+.1*Math.sin(t*3);X.fillStyle='#f22';X.beginPath();X.ellipse(400,372,350,55,0,0,7);X.fill()}
X.restore()};


// === UPDATE VISUAL E CONTROLES (preserva menus e mecânicas existentes) ===
(function(){
  const style=document.createElement('style');
  style.textContent=`
    html,body{overscroll-behavior:none;touch-action:pan-x pan-y}
    #root{background:radial-gradient(ellipse at 50% 0%,#18304a 0%,#0b1220 48%,#080b13 100%);color:#f4f7ff;font-family:system-ui,-apple-system,sans-serif}
    #ui{min-height:100%;box-sizing:border-box;padding:clamp(14px,3vw,34px);background:radial-gradient(circle at 15% 15%,#1c456044,transparent 32%),radial-gradient(circle at 85% 85%,#8b2e3b22,transparent 35%)}
    #ui h1{font-family:Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif;letter-spacing:1.5px;color:#f4f8ff;text-shadow:0 3px 0 #15283e,0 0 22px #42c7ff88;margin:12px 8px 20px}
    #ui button{background:linear-gradient(145deg,#203c58,#142338);border:1px solid #65c8ed;border-bottom:3px solid #287b9f;border-radius:14px;color:#f7fbff;box-shadow:0 7px 18px #0006,inset 0 1px #ffffff20;padding:11px 15px;font-weight:800;letter-spacing:.2px}
    #ui button:hover{background:linear-gradient(145deg,#2c5879,#19334e);border-color:#a1e8ff;box-shadow:0 0 20px #42c7ff55,0 8px 20px #0007}
    #ui button:focus-visible,#btns button:focus-visible,#quit:focus-visible{outline:3px solid #ffe28a;outline-offset:3px}
    #ui .grid button{background-color:#14243a;border:2px solid #4b9ec4;box-shadow:0 5px 16px #0007}
    #ui .two{gap:10px;padding:8px}
    #ui .col{padding:18px;max-width:820px;margin:12px auto;background:linear-gradient(145deg,#172b43dd,#0d1828ee);border:1px solid #4d9fc066;border-radius:22px;box-shadow:0 18px 48px #0008,inset 0 1px #ffffff12}
    #game{background:linear-gradient(180deg,#0a1320aa,#060a12aa)}
    #joy{background:radial-gradient(circle at 35% 30%,#42627b,#12283d 72%);border:2px solid #a1dfff;box-shadow:0 5px 22px #0009,inset 0 0 18px #8adfff33}
    #knob{background:linear-gradient(145deg,#9cecff,#278bb9);box-shadow:0 3px 12px #0008,inset 0 1px #fff9}
    #btns button{background:radial-gradient(circle at 35% 25%,#385875,#12243a 75%);border:2px solid #9bdcf2;box-shadow:0 4px 15px #0009,0 0 12px #4acaff33;color:#fff}
    #quit{background:#17283c;border:1px solid #9bdcf2;border-radius:12px;box-shadow:0 4px 14px #0008}
    canvas{touch-action:none}
    @media(orientation:portrait){#ui{padding:10px}}
  `;
  document.head.appendChild(style);
  // Evita zoom por duplo toque/duplo clique sem bloquear os comandos do jogo.
  let lastTouch=0;
  document.addEventListener('touchend',e=>{
    const now=Date.now();
    if(now-lastTouch<320)e.preventDefault();
    lastTouch=now;
  },{capture:true,passive:false});
  document.addEventListener('dblclick',e=>e.preventDefault(),{capture:true});
  ['gesturestart','gesturechange','gestureend'].forEach(type=>document.addEventListener(type,e=>e.preventDefault(),{passive:false}));
  document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
  const vp=document.querySelector('meta[name="viewport"]');
  if(vp)vp.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');
  // Aura flamejante em camadas durante transformação, sem alterar dano ou duração da habilidade.
  const drawAuraBase=draw;
  draw=function(f){
    if(f.trans&&G){
      const t=performance.now()/1000,cor=f.n==='Samuel'?'#ff385c':'#ffd45a',cor2=f.n==='Samuel'?'#a90035':'#ff6a24';
      X.save();X.globalCompositeOperation='screen';
      for(let i=0;i<18;i++){
        const a=i*Math.PI*2/18+t*1.8,rad=31+Math.sin(t*5+i)*5;
        const x=f.x+Math.cos(a)*rad,y=f.y-95+Math.sin(a)*rad*.65;
        X.globalAlpha=.20+.18*(.5+.5*Math.sin(t*7+i));
        X.fillStyle=i%2?cor:cor2;X.shadowColor=X.fillStyle;X.shadowBlur=18;
        X.beginPath();X.moveTo(x-5,y+17);X.quadraticCurveTo(x-13,y-4,x+Math.sin(t*4+i)*7,y-27-Math.sin(t*6+i)*8);X.quadraticCurveTo(x+12,y-8,x+5,y+17);X.closePath();X.fill();
      }
      X.restore();
    }
    drawAuraBase(f);
  };
})();
