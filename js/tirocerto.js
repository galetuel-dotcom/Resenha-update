// Animação do Tiro Certo: tiro, chute que derruba e Esquiva Max com aura
(() => {
  const NOMES = ['andar', 'correr', 'luta', 'pulo', 'esquiva', 'aandar', 'acorrer', 'aluta', 'apulo'];
  const Q = {};
  NOMES.forEach(n => { Q[n] = new Image(); Q[n].src = `assets/anim/tiro_${n}.webp?v=1`; });
  const ALTURA = 415, CHAO = 425, base = draw;
  draw = function (f) {
    if (f.n !== 'Tiro Certo' || f.owner || !Object.values(Q).every(i => i.naturalWidth)) return base(f);
    const t = performance.now(), luta = !!G, H = luta ? 250 : 130, e = H / ALTURA, pe = f.y + 8;
    const mexeu = Math.abs(f.x - (f._cx ?? f.x)) + Math.abs(f.y - (f._cy ?? f.y)) > .4;
    f._cx = f.x; f._cy = f.y;
    if (luta && f._chp > f.hp + .5) { f._cdano = t + 220; tremor = t + 180; faisca(f.x, f.y - 110, '#fd3', 14); }
    f._chp = f.hp;
    // a recarga "pula" pra cima no instante em que o golpe é usado
    const usou = k => { const c = f.cd?.[k] || 0, ant = f['_cd' + k] || 0; f['_cd' + k] = c; return c > ant + .5; };
    if (usou('tiro')) f._tiro = t + 450;
    if (usou('chute')) f._chute = t + 450;
    if (usou('reflexo')) f._esq = t + 640;
    const aura = luta && f.ref > 0, a = aura ? 'a' : '';
    const rapido = Math.hypot(f.vx || 0, f.vy || 0) > 150, ar = luta && f.y < 362;
    let folha = aura ? 'aandar' : 'esquiva', q = 0; // parado
    if (mexeu) {
      folha = a + (rapido ? 'correr' : 'andar');
      q = Math.floor(t / (rapido ? 100 : 140)) % 4;
    }
    if (ar) { folha = a + 'pulo'; q = (f.pz || 0) < 0 ? 1 : 2; f._pousou = t + 120; }
    else if (t < f._pousou) { folha = a + 'pulo'; q = 3; }
    if (t < f._esq) { folha = 'esquiva'; q = Math.min(3, Math.floor((640 - (f._esq - t)) / 160)); }
    if (t < f._tiro) { folha = a + 'luta'; q = f._tiro - t > 300 ? 0 : 1; }
    const chutando = t < f._chute;
    if (chutando) { folha = a + 'pulo'; q = 1; } // joelho erguido
    if (t < f._cdano) { folha = a + 'luta'; q = 2; }
    else if (t < f._cdano + 150 && !mexeu && !ar) { folha = a + 'luta'; q = 3; }

    const img = Q[folha], w = img.width / 4, h = img.height;
    if (luta) { X.fillStyle = '#0005'; X.beginPath(); X.ellipse(f.x, 378, 34, 7, 0, 0, 7); X.fill(); }
    X.save();
    X.translate(f.x, pe);
    X.globalAlpha = f.inv > 0 ? (f.me ? .35 : .05) : 1;
    X.scale(mexeu && !chutando && !(t < f._tiro) && Math.abs(f.vx) > 20 ? Math.sign(f.vx) : f.face, 1);
    if (f.down > 0) { X.translate(-H * .1, -18); X.rotate(-1.5); }
    if (chutando) { const k = Math.sin((1 - (f._chute - t) / 450) * Math.PI); X.translate(k * H * .18, -k * H * .06); X.rotate(-k * .3); }
    X.drawImage(img, q * w, 0, w, h, -w * e / 2, -CHAO * e, w * e, h * e);
    if (chutando) { X.strokeStyle = '#fffc'; X.lineWidth = 7; X.beginPath(); X.arc(H * .12, -H * .3, H * .2, -.9, .9); X.stroke(); }
    X.restore();
    if (luta && (!(f.inv > 0) || f.me)) {
      txt(f.n, f.x, pe - H - 8, 13, f.me ? '#7f7' : '#f88');
      if (f.stun > 0) txt('💫', f.x, pe - H - 26, 18);
    }
  };
})();
