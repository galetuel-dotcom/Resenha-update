// Silas, o ovo invocado pelo Carioca: só anda e bate
(() => {
  const carrega = n => { const i = new Image(); i.src = `assets/anim/silas_${n}.webp?v=1`; return i; };
  const Q = {};
  ['parado_1', 'soco_1', 'dano_1', 'andar_1', 'andar_2', 'andar_3', 'andar_4'].forEach(n => Q[n] = carrega(n));
  const base = draw;
  draw = function (f) {
    if (f.n !== 'Silas' || !f.owner) return base(f);
    const t = performance.now();
    if (f._hp > f.hp) f._dano = t + 220;
    f._hp = f.hp;
    let q = 'parado_1';
    if (t < f._dano) q = 'dano_1';
    else if (t < f.bateu) q = 'soco_1';
    else if (f.andando) q = 'andar_' + (1 + Math.floor(t / 130) % 4);
    const img = Q[q];
    if (!img.naturalWidth) return;
    const e = 190 / 460, pe = 378; // altura na tela e linha do chão
    X.save();
    X.translate(f.x, pe);
    X.scale(f.face, 1);
    X.drawImage(img, -256 * e, -500 * e, 512 * e, 512 * e);
    X.restore();
    txt('Silas', f.x, pe - 198, 13, f.owner.me ? '#7f7' : '#f88');
  };
})();
