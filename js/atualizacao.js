// Atualização: layout no estilo da tela inicial, seleção em carrossel, infinito e IA
(function(){
const fonte=document.createElement('link');fonte.rel='stylesheet';
fonte.href='https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,500;1,800;1,900&display=swap';
document.head.appendChild(fonte);
const SEL='#ui#ui:not(.menu-screen)',X_=':not(#quit):not(#btns button)';
const css=document.createElement('style');
css.textContent=`
@font-face{font-family:Knewave;src:url(assets/grafite.ttf)}
${SEL}{font-family:Kanit,system-ui,sans-serif;background:
 linear-gradient(135deg,#ffd13d 0 3%,#1463c9 3% 6%,transparent 6% 94%,#1463c9 94% 97%,#ffd13d 97%),
 linear-gradient(180deg,rgba(20,99,201,.82),rgba(9,32,72,.9)),
 url('./assets/cenarios/IFCE.jpg') center/cover}
${SEL} h1{font:400 clamp(30px,5vw,46px) Knewave,Impact,cursive!important;transform:rotate(-2deg);text-transform:uppercase;text-shadow:3px 3px 0 #d3161c,6px 6px 0 #07152b!important;animation:none;margin:6px}
${SEL} button${X_}{font-family:Kanit,system-ui,sans-serif!important}
${SEL} button.seta${X_}{flex:none;width:56px;height:56px;padding:0!important;font-size:30px!important;border-radius:50%!important}
#ui:has(.carrossel){display:flex;flex-direction:column;min-height:0!important;height:100%;padding:8px!important;overflow:hidden}
#ui .carrossel{flex:1;min-height:0;display:flex;flex-direction:column}
.car-meio{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:12px}
.ficha{height:100%;width:min(820px,100%);display:grid;grid-template-columns:42% 1fr;background:#0a2148ee;border:3px solid #ffd13d;border-radius:18px;box-shadow:0 0 0 3px #1463c9,0 10px 30px #0009;overflow:hidden;text-align:left}
.retrato{min-height:0;background:linear-gradient(160deg,#4db4ff,#1463c9 60%,#0a2148);display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.retrato img{width:100%;height:100%;object-fit:contain;object-position:bottom}
.dados{min-height:0;overflow:auto;padding:8px 14px}
.dados h2{margin:0;font:400 2em Knewave,Impact,cursive;text-transform:uppercase;text-shadow:2px 2px 0 #d3161c}
.dados p{margin:2px 0 8px;color:#ffe28a}
.dados li{list-style:none;margin:0 0 5px;padding:3px 10px;background:#ffffff14;border-left:4px solid #ffd13d;border-radius:6px;font-size:1em;line-height:1.25}
.dados ul{margin:0;padding:0}
.car-pe{display:flex;justify-content:center;align-items:center;gap:10px}
.car-pe button{min-width:170px}
@media(orientation:portrait){#ui .dados{touch-action:pan-x}}`;
document.head.appendChild(css);

const FICHA={
'Yago':['Ala versátil','Técnica e improviso','Tranquilo, leal, calculista e decidido em quadra.'],
'Renatin':['Lutador técnico','Controle e contra-ataque','Competitivo, estratégico, zoeiro e parceiro de todas as resenhas.'],
'Pedrin':['Líder, estratégico','Controle, suporte e motivação','Comunicativo, carismático e referência para o time.'],
'Carioca':['Lutador versátil','Dibrador, corpo a corpo','Extrovertido, resenheiro, confiante e sempre pronto pra zoar.'],
'Otávio':['Pressão e força bruta','Agressivo, imprevisível e resistente','Brincalhão, carismático e sempre aparece com uma resenha.'],
'Danilo Nobre':['Estratégico, líder de equipe','Experiente, calculista e resistente','Articulador, firme nas ideias e sempre defendendo o que acredita.'],
'Vinícius':['Equilíbrio, tático','Versátil, técnico e consistente','Extrovertido, leal e sempre troca ideia com o time.'],
'JP Duarte':['Equilíbrio, versátil','Técnico, adaptável e resistente','Competitivo, confiante e sempre pronto pra resenha.'],
'Capudão':['Controle e suporte','Inteligente, preciso e cauteloso','Analítico, calculista e sempre um passo à frente.'],
'Tiro Certo':['Atirador de precisão','Técnico, calculista e letal','Focado, frio e decisivo. Não erra o alvo.'],
'Samuel':['Estratégico, suporte','Técnico, versátil e inteligente','Calmo, observador e sempre analisa o jogo antes de agir.'],
'Saulo':['Tático, controle','Estratégico, calmo e consistente','Observador, focado e sempre objetivo no jogo.'],
'Finin':['Atacante, finalizador','Rápido, habilidoso e ousado','Confiante, provocador e sempre competitivo no x1.'],
'Pindoretama':['Estrategista, suporte','Inteligente, versátil e reagente','Comunicativa, esperta e sempre pronta para o jogo.'],
'Dominique':['Suporte, estratégica','Equilíbrio e trabalho em equipe','Alegre, inteligente e sempre motivando o grupo.'],
'Sofia Steiger':['Meia-campista','Técnica e controle de jogo','Competitiva, determinada e sempre focada em evoluir.'],
'Gleison':['Suporte, estratégico','Controle e versatilidade','Tranquilo, confiante e sempre com a visão do jogo.'],
'Julião':['Atacante','Força e precisão','Competitivo, confiante e direto.'],
'Nicolas':['Estrategista','Técnico e versátil','Calmo, inteligente e sempre com um plano.'],
'Ruanzinho':['Meio-campista','Equilíbrio e inteligência','Competitivo, parceiro e sempre concentrado no jogo.'],
'Davi':['Lutador versátil','Força e resistência','Alegre, zoeiro, carismático e imprevisível.']};
let atual=0;
pick=function(go,hist){
 if(hist)return go();
 const nomes=Object.keys(C);
 const d=screen('<h1>Escolha o seu personagem</h1>',[]);d.className='carrossel';
 d.innerHTML='<div class="car-meio"><button class="seta" aria-label="Anterior">‹</button><div class="ficha"><div class="retrato"><img></div><div class="dados"></div></div><button class="seta" aria-label="Próximo">›</button></div><div class="car-pe"><button class="ok"></button><button class="volta">Voltar</button><span></span></div>';
 const q=s=>d.querySelector(s),img=q('img');
 function mostra(){
  const n=nomes[atual],arq=RF_CHAR[n];
  // usa a arte de frente; se não existir, cai no retrato antigo
  img.onerror=()=>{img.onerror=null;img.src='assets/personagens/'+arq};
  const f=FICHA[n];
  img.src='assets/personagens/'+arq.replace('.webp','_frente.webp')+'?v=3';img.alt=n;
  q('.dados').innerHTML=`<h2>${n}</h2>${f?`<p><b>Função:</b> ${f[0]}<br><b>Estilo:</b> ${f[1]}<br><b>Personalidade:</b> ${f[2]}</p>`:''}<p>${C[n][7]?`Evolução: ${C[n][7]} · Especial: ${U[n][0]} ${U[n][1]}`:n=='Dominique'?'Arma: bolsa 👜 · Sem evolução':'Arma: revólver dourado · Sem evolução'}</p><ul>${(n=='Dominique'?['soco','esq']:n=='Tiro Certo'?['chute',...C[n][6]]:C[n][6]).map(k=>`<li><b>${n=='Dominique'&&k=='soco'?'Bolsada':S[k][0]}</b>: ${n=='Dominique'?(k=='soco'?'bate com a bolsa':'desvia do golpe'):S[k][2]} (recarga ${S[k][1]}s)</li>`).join('')}</ul>`;
  const x=q('.dados');let z=15;x.style.fontSize=z+'px';while(x.scrollHeight>x.clientHeight&&z>10)x.style.fontSize=--z+'px';
 q('.ok').textContent='Lutar com '+n;
  q('.car-pe span').textContent=(atual+1)+' / '+nomes.length;
 }
 const [ant,prox]=d.querySelectorAll('.seta'),anda=p=>{atual=(atual+p+nomes.length)%nomes.length;mostra()};
 ant.onclick=()=>anda(-1);prox.onclick=()=>anda(1);
 q('.ok').onclick=()=>go(nomes[atual]);q('.volta').onclick=modos;
 mostra();
};

// Infinito: todos os adversários, um por um; cada volta fica mais difícil
inf=function(n,i=0){
 const lista=Object.keys(C).filter(x=>x!=n),volta=Math.floor(i/lista.length),pos=i%lista.length,rival=lista[pos];
 fight(n,rival,map(),volta?3:pos<6?1:pos<13?2:3,venceu=>{
  if(!venceu)return end(`Caiu na luta ${i+1} (recorde: ${save.recorde||0} vitórias)`,()=>inf(n));
  save.recorde=Math.max(save.recorde||0,i+1);if(pos==lista.length-1)ach('inf');put();
  end(pos==lista.length-1?`Volta ${volta+1} completa! Agora fica mais difícil`:`Luta ${i+1} vencida`,()=>inf(n,i+1));
 });
 G.ia=i/6;
 const b=F[1],forca=1+volta*.25+pos*.01;
 b.max*=forca;b.hp=b.sh=b.max;b.dm*=1+volta*.15;
};
// 1v1: a dificuldade escolhida também define a esperteza
duel=function(n,df){fight(n,one(pool[df].filter(x=>x!=n)),map(),df,w=>end(w?'Vitória!':'Derrota',()=>duel(n,df)));G.ia=[0,0,1,3][df]};

// IA extra do adversário (não age no modo história, que não define G.ia)
const passo=step;
step=function(d){
 passo(d);
 if(!G||!G.ia)return;
 const [eu,b]=F,n=Math.min(G.ia,6);
 if(b.hp<=0||b.stun>0)return;
 for(const k in b.cd)b.cd[k]-=d*n*.08; // recarrega mais rápido
 const dist=Math.hypot(eu.x-b.x,eu.y-b.y),pode=k=>b.sk.includes(k)&&!(b.cd[k]>0),chance=r=>Math.random()<d*r*n;
 for(const k of['soco','chute'])if(dist<75&&pode(k)&&chance(1.2))use(b,k);
 if(pode('esq')&&B.some(t=>t.f!=b&&Math.hypot(t.x-b.x,t.y-b.y+40)<90)&&chance(1.5))use(b,'esq');
 if(b.hp<b.max*.5){for(const k of['cura','trai'])if(pode(k)&&chance(2))use(b,k);if(n>=2)trans(b)}
 if(dist>140){const tiros=b.sk.filter(k=>['ak','bola','corte','sec','rima','basquete','textao','biblia','girassol','meleca','tiro','ult'].includes(k)&&pode(k));if(tiros.length&&chance(.35))use(b,tiros[Math.random()*tiros.length|0])}
 if(dist>75&&!(eu.inv>0))b.x+=Math.sign(eu.x-b.x)*n*8*d;
};
})();
