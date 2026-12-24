// Animação do Carioca com quadros desenhados (andar, correr e golpe)
(() => {
  const carrega = n => { const i = new Image(); i.src = `assets/anim/carioca_${n}.webp?v=1`; return i; };
  const andar = carrega('andar'), correr = carrega('correr'), base = draw;
  const ALTURA = 510; // altura do boneco em pé, em pixels da folha
  draw = function (f) {
    if (f.n !== 'Carioca' || !andar.naturalWidth || !correr.naturalWidth) return base(f);
    const t = performance.now(), luta = !!G, H = luta ? 250 : 130;
    const mexeu = Math.abs(f.x - (f._cx ?? f.x)) + Math.abs(f.y - (f._cy ?? f.y)) > .4;
    f._cx = f.x; f._cy = f.y;
    if (luta && f._chp > f.hp + .5) { f._cdano = t + 200; tremor = t + 180; faisca(f.x, f.y - 110, '#fd3', 14); }
    f._chp = f.hp;
    const rapido = Math.hypot(f.vx || 0, f.vy || 0) > 150;
    let folha = andar, q = 0;
    if (mexeu) { folha = rapido ? correr : andar; q = rapido ? 1 + Math.floor(t / 100) % 3 : Math.floor(t / 130) % 4; }
    if (f.atk > 0) { folha = correr; q = 2; }
    const w = folha.width / 4, h = folha.height, e = H / ALTURA, pe = f.y + 8;
    if (luta) { X.fillStyle = '#0005'; X.beginPath(); X.ellipse(f.x, 378, 34, 7, 0, 0, 7); X.fill(); }
    X.save(); X.translate(f.x, pe);
    X.globalAlpha = f.inv > 0 ? (f.me ? .35 : .05) : 1;
    X.scale(f.face, 1);
    if (f.down > 0) { X.translate(-H * .1, -18); X.rotate(-1.5); }
    if (f.roll > 0) { X.translate(0, -H / 2); X.rotate(t / 55); X.translate(0, H / 2); }
    if (t < f._cdano) X.rotate(-.12);
    const k = f.atk > 0 ? Math.min(1, Math.max(0, 1 - f.atk / .25)) : 0;
    const pu = f.atk > 0 ? (k < .25 ? -k * 2 : Math.sin((k - .25) / .75 * Math.PI)) : 0;
    const salto = mexeu ? Math.abs(Math.sin(t / (rapido ? 75 : 105))) : 0;
    const estica = mexeu ? (salto - .5) * .04 : Math.sin(t / 380) * .015;
    X.translate(pu * H * .16, -salto * H * .035);
    X.rotate(pu * .14);
    X.scale(1 - estica, 1 + estica);
    const desenha = (dx, al) => { X.save(); X.globalAlpha *= al; X.drawImage(folha, q * w, 0, w, h, dx - w * e / 2, -h * e, w * e, h * e); X.restore(); };
    if (rapido || pu > .3) { desenha(-44, .18); desenha(-22, .32); }
    desenha(0, 1);
    if (pu > .3) { X.strokeStyle = '#fffc'; X.lineWidth = 6; X.beginPath(); X.arc(H * .22, -H * .62, H * .12, -1.1, 1.1); X.stroke(); }
    X.restore();
    if (luta && (!(f.inv > 0) || f.me)) {
      txt(f.n, f.x, pe - H - 8, 13, f.me ? '#7f7' : '#f88');
      if (f.stun > 0) txt('💫', f.x, pe - H - 26, 18);
    }
  };
})();
