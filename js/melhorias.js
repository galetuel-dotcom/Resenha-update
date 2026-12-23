const SPR={},FX=[];let tremor=0,tp=0;
function tinta(im,cor){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=cor;g.fillRect(0,0,c.width,c.height);return c}
Object.entries(RF_CHAR).forEach(([n,f])=>{const im=new Image();im.onload=()=>SPR[n]={a:im,esc:tinta(im,'#0007'),dano:tinta(im,'#f33b')};im.src='assets/lutadores/'+f+'?v=6'});
const draw0=draw,render0=render,bg0=bg;
function faisca(x,y,cor,n){for(let i=0;i<n;i++)FX.push({x,y,vx:Math.random()*300-150,vy:Math.random()*-220,v:.5,cor})}
draw=function(f){
const s=SPR[f.n];if(!s||(f.owner&&!f.c))return draw0(f);
const T=performance.now(),luta=!!G,H=luta?200:105,alt=s.a.height,w=s.a.width*H/alt;
if(luta&&f._hp>f.hp+.5){f._dano=T+200;tremor=T+180;faisca(f.x,f.y-110,'#fd3',14)}f._hp=f.hp;
const pe=f.y+8,ar=luta&&pe<355,anda=Math.abs(f.x-(f._x??f.x))+Math.abs(f.y-(f._y??f.y))>.4,ataca=f.atk>0;f._x=f.x;f._y=f.y;
if(ataca&&!f._a)f._chute=!f._chute;f._a=ataca;
const p=anda?Math.sin(T/90):0,c=anda?Math.cos(T/90):0;
let t1=anda?-p*.55:-.06,t2=anda?p*.55:.1,j1=Math.max(0,c)*.8,j2=Math.max(0,-c)*.8,incl=anda?.09:Math.sin(T/400)*.02;
if(ar){t1=.2;t2=.55;j1=.5;j2=.8;incl=.22}
if(ataca){incl=.16;t1=f._chute?-1.45:-.4;j1=f._chute?.1:.3;t2=.35;j2=.2}
if(f.stun>0)incl=Math.sin(T/60)*.15;
if(T<f._dano)incl=-.25;
if(luta){X.fillStyle='#0005';X.beginPath();X.ellipse(f.x,378,ar?20:34,7,0,0,7);X.fill();if(anda&&!ar&&Math.random()<.1)faisca(f.x,376,'#cbb8',1)}
X.save();X.translate(f.x,pe);
if(f.trans&&luta){const cs=f.n=='Samuel'?['#e01b2b','#16000a']:['#ffd84a','#4ac8ff'];for(let i=0;i<26;i++){const q=(T/700+i*.137)%1;X.globalAlpha=(1-q)*.75;ball(Math.sin(i*2.4+T/200)*(40-q*22),-q*H*1.15,9*(1-q)+2,cs[i&1])}}
X.globalAlpha=f.inv>0?(f.me?.35:.05):1;X.scale(f.face,1);
if(f.down>0){X.translate(-H*.1,-18);X.rotate(-1.5)}
if(f.roll>0){X.translate(0,-H/2);X.rotate(T/55);X.translate(0,H/2)}
const corpo=T<f._dano&&(T/50&1)?s.dano:s.a;
const faixa=(im,a,b,piv)=>X.drawImage(im,0,a*alt,im.width,(b-a)*alt,-w/2,(a-piv)*H,w,(b-a)*H);
const perna=(im,a,b)=>{X.save();X.translate(0,-.44*H);X.rotate(a);faixa(im,.55,.78,.56);X.translate(0,.2*H);X.rotate(b);faixa(im,.75,1,.76);X.restore()};
const saia=f.n=='Davi';
if(!saia){perna(s.esc,t2,j2);perna(corpo,t1,j1)}
if(ataca&&!f._chute){line(f.c[1],H*.07,[0,-.74*H,.16*H,-.69*H]);line(f.c[2],H*.048,[.16*H,-.69*H,.36*H,-.71*H]);ball(.38*H,-.71*H,H*.038,f.c[2])}
X.save();if(saia){X.rotate(incl*.5);faixa(corpo,0,1,1)}else{X.translate(0,-.44*H);X.rotate(incl);faixa(corpo,0,.58,.56)}X.restore();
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
