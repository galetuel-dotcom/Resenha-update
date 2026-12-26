// Animação do Pedrin com quadros desenhados (normal e transformado no Louvor)
(() => {
  // folha: [quantidade de quadros, linha do chão em pixels]
  const INFO = {
    andar: [4, 413], correr: [4, 364], luta: [5, 479], pulo: [4, 341], rolar: [4, 316], trans: [5, 463],
    aandar: [4, 417], acorrer: [4, 370], aluta: [4, 393], apulo: [4, 332]
  };
  const Q = {};
  const golpe = new Image(); golpe.src = 'assets/anim/pedrin_agolpe.webp?v=1'; // violonada com aura
  Object.keys(INFO).forEach(n => { Q[n] = new Image(); Q[n].src = `assets/anim/pedrin_${n}.webp?v=2`; });
  const ALTURA = 400, TRANS = 1100, base = draw;
  draw = function (f) {
    if (f.n !== 'Pedrin' || f.owner || !Object.values(Q).every(i => i.naturalWidth)) return base(f);
    const t = performance.now(), luta = !!G, H = luta ? 250 : 130, e = H / ALTURA, pe = f.y + 8;
    const mexeu = Math.abs(f.x - (f._cx ?? f.x)) + Math.abs(f.y - (f._cy ?? f.y)) > .4;
    f._cx = f.x; f._cy = f.y;
    if (luta && f._chp > f.hp + .5) { f._cdano = t + 220; tremor = t + 180; faisca(f.x, f.y - 110, '#fd3', 14); }
    f._chp = f.hp;
    if (f.trans && !f._tr) f._tr = t + TRANS;
    const a = f.trans ? 'a' : '', rapido = Math.hypot(f.vx || 0, f.vy || 0) > 150, ar = luta && f.y < 362;
    let folha = a + 'luta', q = 0;
    if (mexeu) {
      folha = a + (rapido ? 'correr' : 'andar');
      q = Math.floor(t / (rapido ? 100 : 140)) % 4;
    }
    if (ar) { folha = a + 'pulo'; q = (f.pz || 0) < 0 ? 1 : 2; f._pousou = t + 120; }
    else if (t < f._pousou) { folha = a + 'pulo'; q = 3; }
    if (f.atk > 0) { // golpe: o normal tem o violão erguido antes do impacto
      folha = a + 'luta';
      q = a ? 1 : f.atk > .17 ? 1 : 2;
    }
    // transformado: ergue o violão, gira e bate no chão
    if (f.atk > 0 && !(f._atkAnt > 0) && f.trans) f._golpe = t + 420;
    f._atkAnt = f.atk;
    if (t < f._cdano) { folha = a + 'luta'; q = a ? 2 : 3; }
    else if (t < f._cdano + 150 && !mexeu && !(f.atk > 0) && !ar) { folha = a + 'luta'; q = a ? 3 : 4; }
    if (f.roll > 0) { folha = 'rolar'; q = Math.min(3, Math.floor((.8 - f.roll) / .2)); }
    if (t < f._tr) { folha = 'trans'; q = Math.min(4, Math.floor((TRANS - (f._tr - t)) / (TRANS / 5))); }

    let [colunas, chao] = INFO[folha], img = Q[folha];
    if (f.trans && t < f._golpe && !(t < f._cdano) && !(f.roll > 0) && !(t < f._tr) && golpe.naturalWidth) {
      img = golpe; colunas = 4; chao = 425; q = 1 + Math.min(2, Math.floor((420 - (f._golpe - t)) / 140));
    }
    const w = img.width / colunas, h = img.height;
    if (luta) { X.fillStyle = '#0005'; X.beginPath(); X.ellipse(f.x, 378, 36, 7, 0, 0, 7); X.fill(); }
    X.save();
    X.translate(f.x, pe);
    X.globalAlpha = f.inv > 0 ? (f.me ? .35 : .05) : 1;
    X.scale(mexeu && !(f.atk > 0) && Math.abs(f.vx) > 20 ? Math.sign(f.vx) : f.face, 1);
    if (f.down > 0) { X.translate(-H * .1, -18); X.rotate(-1.5); }
    // respiração quando parado
    if (!mexeu && !(f.atk > 0) && !(f.roll > 0) && !ar) { const s = Math.sin(t / 380) * .012; X.scale(1 - s, 1 + s); }
    X.drawImage(img, q * w, 0, w, h, -w * e / 2, -chao * e, w * e, h * e);
    X.restore();
    if (luta && (!(f.inv > 0) || f.me)) {
      txt(f.n, f.x, pe - H - 8, 13, f.me ? '#7f7' : '#f88');
      if (f.stun > 0) txt('💫', f.x, pe - H - 26, 18);
    }
  };
})();
