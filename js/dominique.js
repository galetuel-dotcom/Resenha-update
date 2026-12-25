// Animação da Dominique: sem evolução nem resenha off, luta com a bolsa e se esquiva
(() => {
  // folha: [quantidade de quadros, linha do chão em pixels]
  const INFO = { andar: [4, 418], correr: [4, 421], luta: [4, 411], pulo: [4, 366] };
  const Q = {};
  Object.keys(INFO).forEach(n => { Q[n] = new Image(); Q[n].src = `assets/anim/dominique_${n}.webp?v=1`; });
  const ALTURA = 425, base = draw;
  draw = function (f) {
    if (f.n !== 'Dominique' || f.owner || !Object.values(Q).every(i => i.naturalWidth)) return base(f);
    const t = performance.now(), luta = !!G, H = luta ? 250 : 130, e = H / ALTURA, pe = f.y + 8;
    const mexeu = Math.abs(f.x - (f._cx ?? f.x)) + Math.abs(f.y - (f._cy ?? f.y)) > .4;
    f._cx = f.x; f._cy = f.y;
    if (luta && f._chp > f.hp + .5) { f._cdano = t + 220; tremor = t + 180; faisca(f.x, f.y - 110, '#fd3', 14); }
    f._chp = f.hp;
    const rapido = Math.hypot(f.vx || 0, f.vy || 0) > 150, ar = luta && f.y < 362;
    const esquiva = f.safe > 0 && Math.abs(f.vx) > 100;
    let folha = 'luta', q = 0; // parada: guarda
    if (mexeu) {
      folha = rapido ? 'correr' : 'andar';
      q = Math.floor(t / (rapido ? 100 : 140)) % 4;
    }
    if (ar) { folha = 'pulo'; q = (f.pz || 0) < 0 ? 1 : 2; f._pousou = t + 120; }
    else if (t < f._pousou) { folha = 'pulo'; q = 3; }
    if (esquiva) { folha = 'pulo'; q = 0; } // abaixa e desliza pra trás
    else if (f.atk > 0) { folha = 'luta'; q = 1; } // bolsada
    if (t < f._cdano) { folha = 'luta'; q = 2; }
    else if (t < f._cdano + 150 && !mexeu && !(f.atk > 0) && !ar) { folha = 'luta'; q = 3; }

    const [colunas, chao] = INFO[folha], img = Q[folha], w = img.width / colunas, h = img.height;
    if (luta) { X.fillStyle = '#0005'; X.beginPath(); X.ellipse(f.x, 378, 34, 7, 0, 0, 7); X.fill(); }
    X.save();
    X.translate(f.x, pe);
    X.globalAlpha = f.inv > 0 ? (f.me ? .35 : .05) : 1;
    X.scale(mexeu && !esquiva && !(f.atk > 0) && Math.abs(f.vx) > 20 ? Math.sign(f.vx) : f.face, 1);
    if (f.down > 0) { X.translate(-H * .1, -18); X.rotate(-1.5); }
    if (!mexeu && !(f.atk > 0) && !ar) { const s = Math.sin(t / 380) * .012; X.scale(1 - s, 1 + s); }
    const desenha = (dx, al) => { X.save(); X.globalAlpha *= al; X.drawImage(img, q * w, 0, w, h, dx - w * e / 2, -chao * e, w * e, h * e); X.restore(); };
    if (esquiva) { desenha(44, .18); desenha(22, .32); } // rastro da esquiva
    desenha(0, 1);
    X.restore();
    if (luta && (!(f.inv > 0) || f.me)) {
      txt(f.n, f.x, pe - H - 8, 13, f.me ? '#7f7' : '#f88');
      if (f.stun > 0) txt('💫', f.x, pe - H - 26, 18);
    }
  };
})();
