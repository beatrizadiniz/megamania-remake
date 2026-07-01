// =====================================================================
// MEGAMANIA REMAKE - Engine 8-bit
// =====================================================================

'use strict';

// =====================================================================
// CONFIGURAÇÕES GLOBAIS
// =====================================================================
const CFG = {
  W: 360,
  H: 560,
  SCALE: 2,           // escala dos sprites em pixels
  PLAYER_SPEED: 180,  // px/s
  BULLET_SPEED: 520,  // px/s
  ENEMY_BULLET_SPEED: 140,
  FIRE_RATE: 0.22,    // segundos entre disparos do jogador
  ENEMY_FIRE_CHANCE: 0.004, // chance por inimigo por frame
  ENERGY_DRAIN: 4.2,    // unidades de energia por segundo
  MAX_ENERGY: 100,
  MAX_LIVES: 3,
  ENEMY_COLS: 8,
  ENEMY_ROWS: 3,
  ENEMY_SPACING_X: 36,
  ENEMY_SPACING_Y: 34,
  ENEMY_TOP_MARGIN: 60,
  ENEMY_ZIGZAG_AMPLITUDE: 18,
  ENEMY_ZIGZAG_SPEED: 1.2,  // rad/s
  ENEMY_DESCENT_SPEED: 18,   // px/s base
  POINTS_PER_ENEMY: 100,
  BONUS_CLEAR_WAVE: 500,
};

// Nomes dos sprites por nível (ciclo de 5)
const WAVE_NAMES = ['Hamburgueres', 'Biscoitos', 'Ferros', 'Gravatas', 'Diamantes'];

// =====================================================================
// SPRITES PIXEL ART (matrizes de cores, S=escala CFG.SCALE)
// Cada letra representa uma cor, '.' = transparente
// =====================================================================
const SPRITES = {
  // Nave do jogador - 13x11
  player: {
    w: 13, h: 11,
    frames: [[
      '....FFFFF....',
      '....FFFFF....',
      '...FFFFFFF...',
      '.FFFFFFFFFFF.',
      'FFFFFFFFFFFFF',
      'FAFAFAFAFAFAF',
      '.BBBBABBBB..',
      '..BBBABBBB..',
      '...BBB.BBB...',
      '....B...B....',
      '....B...B....',
    ]],
    colors: { F: '#00EEFF', A: '#FFFFFF', B: '#0066CC' },
  },

  // Hamburguer voador - 14x10
  burger: {
    w: 14, h: 10,
    frames: [
      [
        '.....BBBB.....',
        '...BBBBBBBB...',
        '..TTTTTTTTTT..',
        '.TTTTTTTTTTTT.',
        '.LLLLLLLLLLL..',
        '.MMMMMMMMMMM..',
        '.TTTTTTTTTTTT.',
        '..TTTTTTTTTT..',
        '...SSSSSSSS...',
        '.....SSSS.....',
      ],
      [
        '....BBBB......',
        '..BBBBBBBB....',
        '.TTTTTTTTTT...',
        'TTTTTTTTTTTT..',
        'LLLLLLLLLLL...',
        'MMMMMMMMMMM...',
        'TTTTTTTTTTTT..',
        '.TTTTTTTTTT...',
        '..SSSSSSSS....',
        '....SSSS......',
      ],
    ],
    colors: { B: '#CC6600', T: '#FFAA00', L: '#55CC00', M: '#AA4400', S: '#CC6600' },
  },

  // Biscoito - 14x10
  cookie: {
    w: 14, h: 10,
    frames: [
      [
        '....OOOOOO....',
        '..OOOOOOOOOO..',
        '.OOOO.OO.OOOO.',
        'OOOOOOOOOOOOOO',
        'OO.OOOOOOOO.OO',
        'OOOOOOOOOOOOOO',
        '.OOOO.OO.OOOO.',
        '..OOOOOOOOOO..',
        '....OOOOOO....',
        '...............',
      ],
      [
        '....OOOOOO....',
        '..OOOOOOOOOO..',
        '.OOO.OOOO.OOO.',
        'OOOOOOOOOOOOOO',
        'O.OOOOOOOOOO.O',
        'OOOOOOOOOOOOOO',
        '.OOO.OOOO.OOO.',
        '..OOOOOOOOOO..',
        '....OOOOOO....',
        '...............',
      ],
    ],
    colors: { O: '#D4A862', '.': null },
  },

  // Ferro de passar - 14x10
  iron: {
    w: 14, h: 10,
    frames: [
      [
        '..IIIIIIIIII..',
        '.IIIIIIIIIIII.',
        'IIIIIIIIIIIIII',
        'IIISSSSSSSSII.',
        'IIISSSSSSSSII.',
        'IIIIIIIIIIII..',
        'IIIIIIIIIIII..',
        '.SSSSSSSSSSSS.',
        '..SSSSSSSSSS..',
        '...............',
      ],
      [
        '..IIIIIIIIII..',
        '.IIIIIIIIIIII.',
        'IIIIIIIIIIIIII',
        'IIISSSSSSSIII.',
        'IIISSSSSSSIII.',
        'IIIIIIIIIIII..',
        'IIIIIIIIIIII..',
        '.SSSSSSSSSSSS.',
        '..SSSSSSSSSS..',
        '...............',
      ],
    ],
    colors: { I: '#AACCEE', S: '#667799' },
  },

  // Gravata borboleta - 14x10
  bowtie: {
    w: 14, h: 10,
    frames: [
      [
        'RRR.....RRR...',
        'RRRR...RRRRR..',
        '.RRRRRRRRRRR..',
        '..RRRRRRRRRR..',
        '...RRRRRRRR...',
        '..RRRRRRRRRR..',
        '.RRRRRRRRRRR..',
        'RRRR...RRRRR..',
        'RRR.....RRR...',
        '...............',
      ],
      [
        '.RRR...RRR....',
        '.RRRRR.RRRR...',
        '..RRRRRRRRRR..',
        '...RRRRRRRR...',
        '....RRRRRRR...',
        '...RRRRRRRR...',
        '..RRRRRRRRRR..',
        '.RRRRR.RRRR...',
        '.RRR...RRR....',
        '...............',
      ],
    ],
    colors: { R: '#EE2288' },
  },

  // Diamante - 14x10
  diamond: {
    w: 14, h: 10,
    frames: [
      [
        '.....DDDD.....',
        '...DDDDDDDD...',
        '..DDWWWWWWDD..',
        '.DDWWWWWWWWDD.',
        'DDWWWWWWWWWWDD',
        'DDDDDDDDDDDDDD',
        '.DDDDDDDDDDDD.',
        '..DDDDDDDDDD..',
        '...DDDDDDDD...',
        '.....DDDD.....',
      ],
      [
        '.....DDDD.....',
        '...DDDDDDDD...',
        '..DDDDWWWDDD..',
        '.DDDDWWWWWWDD.',
        'DDWWWWWWWWWWDD',
        'DDDDDDDDDDDDDD',
        '.DDDDDDDDDDDD.',
        '..DDDDDDDDDD..',
        '...DDDDDDDD...',
        '.....DDDD.....',
      ],
    ],
    colors: { D: '#44DDFF', W: '#AAFFFF' },
  },

  // Explosão - 12x12
  explosion: {
    w: 12, h: 12,
    frames: [
      [
        '....EEEE....',
        '..EEEEEEEE..',
        '.EEEYYEEEEE.',
        'EEEYYYEEEEE.',
        'EEEYYY.EEEE.',
        'EEEYYY.EEEEE',
        'EEEYYY.EEEEE',
        '.EEEEEEEEEEE',
        '..EEEEEEEEEE',
        '....EEEEEE..',
        '......EEE...',
        '...........',
      ],
      [
        '..EEEEEEEE..',
        '.EEEEEEEEEE.',
        'EEEYYEEEEEEE',
        'EEEYYYEEEEEE',
        'EEEYYY.EEEEE',
        'EEEYYY.EEEEE',
        'EEEYYY.EEEEE',
        '.EEEEEEEEEEE',
        '..EEEEEEEEEE',
        '....EEEEEE..',
        '....EEEE....',
        '...........',
      ],
    ],
    colors: { E: '#FF8800', Y: '#FFFF00' },
  },

  // Projétil do jogador - 2x8
  bullet: {
    w: 2, h: 8,
    frames: [[
      'CC',
      'CC',
      'WW',
      'WW',
      'WW',
      'WW',
      'CC',
      'CC',
    ]],
    colors: { C: '#00FFFF', W: '#FFFFFF' },
  },

  // Projétil inimigo - 3x8
  ebullet: {
    w: 3, h: 8,
    frames: [[
      '.R.',
      'RRR',
      'RRR',
      '.R.',
      '.R.',
      'RRR',
      'RRR',
      '.R.',
    ]],
    colors: { R: '#FF3300' },
  },

  // Boss 1: Hamburguer Gigante - 24x12
  boss_burger: {
    w: 24, h: 12,
    frames: [
      [
        '........BBBBBBBB........',
        '......BBBBBBBBBBBB......',
        '....TTTTTTTTTTTTTTTT....',
        '..TTTTTTTTTTTTTTTTTTTT..',
        '..LLLLLLLLLLLLLLLLLLLL..',
        '..MMMMMMMMMMMMMMMMMMMM..',
        '..MMMMMMMMMMMMMMMMMMMM..',
        '..TTTTTTTTTTTTTTTTTTTT..',
        '..TTTTTTTTTTTTTTTTTTTT..',
        '....SSSSSSSSSSSSSSSS....',
        '......SSSSSSSSSSSS......',
        '........SSSSSSSS........',
      ],
      [
        '.......BBBBBBBB.........',
        '.....BBBBBBBBBBBB.......',
        '...TTTTTTTTTTTTTTTT.....',
        '.TTTTTTTTTTTTTTTTTTTT...',
        '.LLLLLLLLLLLLLLLLLLLL...',
        '.MMMMMMMMMMMMMMMMMMMM...',
        '.MMMMMMMMMMMMMMMMMMMM...',
        '.TTTTTTTTTTTTTTTTTTTT...',
        '.TTTTTTTTTTTTTTTTTTTT...',
        '...SSSSSSSSSSSSSSSS.....',
        '.....SSSSSSSSSSSS.......',
        '.......SSSSSSSS.........',
      ],
    ],
    colors: { B: '#CC6600', T: '#FFAA00', L: '#55CC00', M: '#AA4400', S: '#CC6600' },
  },

  // Boss 2: Bolacha Monstro - 24x12
  boss_cookie: {
    w: 24, h: 12,
    frames: [
      [
        '........OOOOOOOO........',
        '......OOOOOOOOOOOO......',
        '....OOOO..OO..OOOOOO....',
        '..OOOOOOOOOOOOOOOOOOOO..',
        '..OOOO..OOOOOO..OOOOOO..',
        'OOOOOOOOOOOOOOOOOOOOOOOO',
        'OOOOOOOOOOOOOOOOOOOOOOOO',
        '..OOOOOOOO..OOOOOO..OO..',
        '..OOOOOOOOOOOOOOOOOOOO..',
        '....OOOOOO..OO..OOOO....',
        '......OOOOOOOOOOOO......',
        '........OOOOOOOO........',
      ],
      [
        '........OOOOOOOO........',
        '......OOOOOOOOOOOO......',
        '....OOOOO..OO..OOOOO....',
        '..OOOOOOOOOOOOOOOOOOOO..',
        '..OO..OOOOOO..OOOO..OO..',
        'OOOOOOOOOOOOOOOOOOOOOOOO',
        'OOOOOOOOOOOOOOOOOOOOOOOO',
        '..OO..OOOOOO..OOOO..OO..',
        '..OOOOOOOOOOOOOOOOOOOO..',
        '....OOOOO..OO..OOOOO....',
        '......OOOOOOOOOOOO......',
        '........OOOOOOOO........',
      ],
    ],
    colors: { O: '#D4A862' },
  },

  // Boss 3: Super Ferro - 24x12
  boss_iron: {
    w: 24, h: 12,
    frames: [
      [
        '....IIIIIIIIIIIIIIII....',
        '...IIIIIIIIIIIIIIIIII...',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..IIISSSSSSSSSSSSSSIIF..',
        '..IIISSSSSSSSSSSSSSIIF..',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..SSSSSSSSSSSSSSSSSSSS..',
        '..SSSSSSSSSSSSSSSSSSSS..',
        '...SSSSSSSSSSSSSSSSSS...',
        '....SSSSSSSSSSSSSSSS....',
        '........................',
      ],
      [
        '....IIIIIIIIIIIIIIII....',
        '...IIIIIIIIIIIIIIIIII...',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..IIISSSSSSSSSSSSSIIIF..',
        '..IIISSSSSSSSSSSSSIIIF..',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..IIIIIIIIIIIIIIIIIIII..',
        '..SSSSSSSSSSSSSSSSSSSS..',
        '..SSSSSSSSSSSSSSSSSSSS..',
        '...SSSSSSSSSSSSSSSSSS...',
        '....SSSSSSSSSSSSSSSS....',
        '........................',
      ],
    ],
    colors: { I: '#AACCEE', S: '#667799', F: '#FF3300' },
  },

  // Boss 4: Gravata Imperial - 24x12
  boss_bowtie: {
    w: 24, h: 12,
    frames: [
      [
        'RRRRRR............RRRRRR',
        'RRRRRRR..........RRRRRRR',
        '.RRRRRRR........RRRRRRR.',
        '..RRRRRRR......RRRRRRR..',
        '...RRRRRRRR..RRRRRRRR...',
        '....RRRRRRRRRRRRRRRR....',
        '.....RRRRRRRRRRRRRR.....',
        '....RRRRRRRRRRRRRRRR....',
        '...RRRRRRRR..RRRRRRRR...',
        '..RRRRRRR......RRRRRRR..',
        '.RRRRRRR........RRRRRRR.',
        'RRRRRR............RRRRRR',
      ],
      [
        '.RRRRRR..........RRRRRR.',
        '..RRRRRRR......RRRRRRR..',
        '...RRRRRRR....RRRRRRR...',
        '....RRRRRRR..RRRRRRR....',
        '.....RRRRRRRRRRRRRR.....',
        '......RRRRRRRRRRRR......',
        '......RRRRRRRRRRRR......',
        '.....RRRRRRRRRRRRRR.....',
        '....RRRRRRR..RRRRRRR....',
        '...RRRRRRR....RRRRRRR...',
        '..RRRRRRR......RRRRRRR..',
        '.RRRRRR..........RRRRRR.',
      ],
    ],
    colors: { R: '#EE2288' },
  },

  // Boss 5: Diamante Supremo - 24x12
  boss_diamond: {
    w: 24, h: 12,
    frames: [
      [
        '..........DDDD..........',
        '........DDDDDDDD........',
        '......DDDDDDDDDDDD......',
        '....DDDDWWWWWWWWDDDD....',
        '..DDDDWWWWWWWWWWWWDDDD..',
        'DDDDWWWWWWWWWWWWWWWWDDDD',
        'DDDDWWWWWWWWWWWWWWWWDDDD',
        '..DDDDWWWWWWWWWWWWDDDD..',
        '....DDDDWWWWWWWWDDDD....',
        '......DDDDDDDDDDDD......',
        '........DDDDDDDD........',
        '..........DDDD..........',
      ],
      [
        '..........DDDD..........',
        '........DDDDDDDD........',
        '......DDDDWWWWDDDD......',
        '....DDDDWWWWWWWWDDDD....',
        '..DDWWWWWWWWWWWWWWDD..',
        'DDWWWWWWWWWWWWWWWWWWWWDD',
        'DDWWWWWWWWWWWWWWWWWWWWDD',
        '..DDWWWWWWWWWWWWWWWWDD..',
        '....DDDDWWWWWWWWDDDD....',
        '......DDDDWWWWDDDD......',
        '........DDDDDDDD........',
        '..........DDDD..........',
      ],
    ],
    colors: { D: '#44DDFF', W: '#AAFFFF' },
  },
};

// =====================================================================
// MAPEAMENTO DE ONDAS PARA SPRITES
// =====================================================================
const WAVE_SPRITES = ['burger', 'cookie', 'iron', 'bowtie', 'diamond'];

// =====================================================================
// AUDIO ENGINE (Web Audio API - Síntese procedural)
// =====================================================================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.enabled = true;
    } catch (e) {
      this.enabled = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _gain(vol = 0.4, duration = 0.2) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    g.connect(this.ctx.destination);
    return g;
  }

  playLaser() {
    if (!this.enabled) return;
    const osc = this.ctx.createOscillator();
    const g = this._gain(0.3, 0.15);
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.12);
    osc.connect(g);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playExplosion() {
    if (!this.enabled) return;
    // Ruído branco filtrado = som de explosão 8-bit
    const bufSize = this.ctx.sampleRate * 0.25;
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 300;
    filter.Q.value = 0.5;

    const g = this._gain(0.6, 0.22);
    src.connect(filter);
    filter.connect(g);
    src.start();
    src.stop(this.ctx.currentTime + 0.25);
  }

  playLevelUp() {
    if (!this.enabled) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const t = this.ctx.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      g.connect(this.ctx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t);
      osc.connect(g);
      osc.start(t);
      osc.stop(t + 0.12);
    });
  }

  playGameOver() {
    if (!this.enabled) return;
    const notes = [400, 300, 200, 100];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const t = this.ctx.currentTime + i * 0.2;
      g.gain.setValueAtTime(0.4, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      g.connect(this.ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.connect(g);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  playDeath() {
    if (!this.enabled) return;
    const osc = this.ctx.createOscillator();
    const g = this._gain(0.5, 0.5);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.5);
    osc.connect(g);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }
}

// =====================================================================
// RENDERIZADOR DE SPRITE PIXEL ART
// =====================================================================
function drawSprite(ctx, spriteKey, frameIndex, x, y, scale, flipX = false) {
  const sprite = SPRITES[spriteKey];
  if (!sprite) return;
  const frame = sprite.frames[frameIndex % sprite.frames.length];
  const S = scale;
  ctx.save();
  if (flipX) {
    ctx.translate(x + sprite.w * S, y);
    ctx.scale(-1, 1);
    ctx.translate(-x, -y);
  }
  for (let row = 0; row < frame.length; row++) {
    for (let col = 0; col < frame[row].length; col++) {
      const ch = frame[row][col];
      if (ch === '.' || ch === ' ') continue;
      const color = sprite.colors[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x + col * S, y + row * S, S, S);
    }
  }
  ctx.restore();
}

// =====================================================================
// OBJECT POOLING - Reutilização de projéteis e partículas
// =====================================================================
class Pool {
  constructor(factory, size = 64) {
    this.pool = Array.from({ length: size }, factory);
    this.active = [];
  }
  get() {
    const obj = this.pool.pop() || this.pool[0];
    this.active.push(obj);
    return obj;
  }
  release(obj) {
    obj.alive = false;
    this.pool.push(obj);
    const idx = this.active.indexOf(obj);
    if (idx !== -1) this.active.splice(idx, 1);
  }
  update(dt) {
    for (let i = this.active.length - 1; i >= 0; i--) {
      const obj = this.active[i];
      obj.update(dt);
      if (!obj.alive) {
        this.pool.push(obj);
        this.active.splice(i, 1);
      }
    }
  }
  draw(ctx) {
    for (const obj of this.active) obj.draw(ctx);
  }
  clear() {
    for (const obj of this.active) {
      obj.alive = false;
      this.pool.push(obj);
    }
    this.active = [];
  }
}

// =====================================================================
// ENTIDADES
// =====================================================================

class Bullet {
  constructor() { this.reset(); }
  reset() { this.x = 0; this.y = 0; this.alive = false; }
  init(x, y) { this.x = x; this.y = y; this.alive = true; }
  update(dt) {
    if (!this.alive) return;
    this.y -= CFG.BULLET_SPEED * dt;
    if (this.y + 8 * CFG.SCALE < 0) this.alive = false;
  }
  draw(ctx) {
    if (!this.alive) return;
    drawSprite(ctx, 'bullet', 0, this.x, this.y, CFG.SCALE);
  }
  get bounds() {
    return { x: this.x, y: this.y, w: 2 * CFG.SCALE, h: 8 * CFG.SCALE };
  }
}

class EnemyBullet {
  constructor() { this.reset(); }
  reset() { this.x = 0; this.y = 0; this.vx = 0; this.alive = false; }
  init(x, y, vx = 0) { this.x = x; this.y = y; this.vx = vx; this.alive = true; }
  update(dt) {
    if (!this.alive) return;
    this.x += this.vx * dt;
    this.y += CFG.ENEMY_BULLET_SPEED * dt;
    if (this.y > CFG.H + 16 || this.x < -20 || this.x > CFG.W + 20) this.alive = false;
  }
  draw(ctx) {
    if (!this.alive) return;
    drawSprite(ctx, 'ebullet', 0, this.x, this.y, CFG.SCALE);
  }
  get bounds() {
    return { x: this.x, y: this.y, w: 3 * CFG.SCALE, h: 8 * CFG.SCALE };
  }
}

class Particle {
  constructor() { this.reset(); }
  reset() { this.x = 0; this.y = 0; this.vx = 0; this.vy = 0; this.life = 0; this.maxLife = 0; this.color = '#FFF'; this.size = 2; this.alive = false; }
  init(x, y, color) {
    this.x = x; this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = 30 + Math.random() * 80;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.maxLife = 0.4 + Math.random() * 0.3;
    this.life = this.maxLife;
    this.color = color;
    this.size = 2 + Math.floor(Math.random() * 3);
    this.alive = true;
  }
  update(dt) {
    if (!this.alive) return;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;
    if (this.life <= 0) this.alive = false;
  }
  draw(ctx) {
    if (!this.alive) return;
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = alpha;
    ctx.fillRect(this.x, this.y, this.size, this.size);
    ctx.globalAlpha = 1;
  }
}

class Player {
  constructor() {
    this.w = 13 * CFG.SCALE;
    this.h = 11 * CFG.SCALE;
    this.x = (CFG.W - this.w) / 2;
    this.y = CFG.H - this.h - 60;
    this.dx = 0;
    this.fireTimer = 0;
    this.invincible = 0;    // tempo de invencibilidade após morrer
    this.animFrame = 0;
    this.animTimer = 0;
  }

  reset() {
    this.x = (CFG.W - this.w) / 2;
    this.y = CFG.H - this.h - 60;
    this.invincible = 1.5;
  }

  update(dt, input) {
    this.dx = 0;
    if (input.left)  this.dx = -CFG.PLAYER_SPEED;
    if (input.right) this.dx =  CFG.PLAYER_SPEED;
    this.x += this.dx * dt;
    this.x = Math.max(0, Math.min(CFG.W - this.w, this.x));

    if (this.fireTimer > 0) this.fireTimer -= dt;
    if (this.invincible > 0) this.invincible -= dt;

    this.animTimer += dt;
    if (this.animTimer > 0.1) { this.animFrame ^= 1; this.animTimer = 0; }
  }

  tryFire(bulletPool, audio) {
    if (this.fireTimer > 0) return;
    this.fireTimer = CFG.FIRE_RATE;
    const b = bulletPool.get();
    b.init(this.x + this.w / 2 - CFG.SCALE, this.y - 8 * CFG.SCALE);
    audio.playLaser();
  }

  draw(ctx) {
    if (this.invincible > 0 && Math.floor(this.invincible * 10) % 2 === 0) return;
    drawSprite(ctx, 'player', 0, this.x, this.y, CFG.SCALE);
  }

  get bounds() {
    return { x: this.x + 2 * CFG.SCALE, y: this.y + 1 * CFG.SCALE, w: this.w - 4 * CFG.SCALE, h: this.h - 2 * CFG.SCALE };
  }
}

class EnemyGrid {
  constructor(wave, level) {
    this.wave = wave;
    this.spriteKey = WAVE_SPRITES[wave % WAVE_SPRITES.length];
    this.speedMult = 1 + (level - 1) * 0.22;
    this.zigzagT = 0;
    this.baseX = (CFG.W - CFG.ENEMY_COLS * CFG.ENEMY_SPACING_X) / 2;
    this.baseY = CFG.ENEMY_TOP_MARGIN;
    this.descent = 0;
    this.alive = [];
    this.animFrame = 0;
    this.animTimer = 0;
    this.direction = 1;  // 1 = direita, -1 = esquerda
    this.moveX = 0;
    this.moveTimer = 0;

    for (let r = 0; r < CFG.ENEMY_ROWS; r++) {
      for (let c = 0; c < CFG.ENEMY_COLS; c++) {
        this.alive.push(true);
      }
    }
    this.total = this.alive.filter(Boolean).length;
  }

  get count() { return this.alive.filter(Boolean).length; }
  get cleared() { return this.count === 0; }

  getPos(idx) {
    const col = idx % CFG.ENEMY_COLS;
    const row = Math.floor(idx / CFG.ENEMY_COLS);
    const zigzag = Math.sin(this.zigzagT + col * 0.6) * CFG.ENEMY_ZIGZAG_AMPLITUDE;
    return {
      x: this.baseX + col * CFG.ENEMY_SPACING_X + zigzag + this.moveX,
      y: this.baseY + row * CFG.ENEMY_SPACING_Y + this.descent,
    };
  }

  getBounds(idx) {
    const pos = this.getPos(idx);
    const sprite = SPRITES[this.spriteKey];
    return {
      x: pos.x + CFG.SCALE,
      y: pos.y + CFG.SCALE,
      w: sprite.w * CFG.SCALE - 2 * CFG.SCALE,
      h: sprite.h * CFG.SCALE - 2 * CFG.SCALE,
    };
  }

  update(dt, ebulletPool) {
    const speed = this.speedMult;
    this.zigzagT += CFG.ENEMY_ZIGZAG_SPEED * speed * dt;
    this.descent += CFG.ENEMY_DESCENT_SPEED * speed * dt;

    // Movimento lateral coletivo
    this.moveX += this.direction * 22 * speed * dt;
    this.moveTimer += dt;
    if (this.moveTimer > 1.5 / speed) {
      this.direction *= -1;
      this.moveTimer = 0;
    }

    // Animação
    this.animTimer += dt;
    if (this.animTimer > 0.25) { this.animFrame ^= 1; this.animTimer = 0; }

    // Disparo inimigo: aleatório, um por vez
    if (ebulletPool.active.length < 3) {
      const liveEnemies = this.alive.map((a, i) => a ? i : -1).filter(i => i !== -1);
      if (liveEnemies.length > 0 && Math.random() < CFG.ENEMY_FIRE_CHANCE * liveEnemies.length) {
        const idx = liveEnemies[Math.floor(Math.random() * liveEnemies.length)];
        const pos = this.getPos(idx);
        const sprite = SPRITES[this.spriteKey];
        const b = ebulletPool.get();
        b.init(pos.x + (sprite.w * CFG.SCALE) / 2, pos.y + sprite.h * CFG.SCALE);
      }
    }
  }

  draw(ctx) {
    const sprite = SPRITES[this.spriteKey];
    for (let i = 0; i < this.alive.length; i++) {
      if (!this.alive[i]) continue;
      const pos = this.getPos(i);
      drawSprite(ctx, this.spriteKey, this.animFrame, pos.x, pos.y, CFG.SCALE);
    }
  }

  kill(idx) {
    this.alive[idx] = false;
  }

  isAtBottom() {
    // Verifica se algum inimigo chegou perto demais do jogador
    for (let i = 0; i < this.alive.length; i++) {
      if (!this.alive[i]) continue;
      const pos = this.getPos(i);
      const sprite = SPRITES[this.spriteKey];
      if (pos.y + sprite.h * CFG.SCALE >= CFG.H - 80) return true;
    }
    return false;
  }
}

// =====================================================================
// ENTIDADE BOSS
// =====================================================================
class Boss {
  constructor(level) {
    this.level = level;
    // O boss surge a cada 5 níveis. Ex: Nível 5 (boss 0), Nível 10 (boss 1), etc.
    const bossIndex = Math.floor((level - 1) / 5) % 5;
    const bossSprites = ['boss_burger', 'boss_cookie', 'boss_iron', 'boss_bowtie', 'boss_diamond'];
    this.spriteKey = bossSprites[bossIndex];
    this.name = WAVE_NAMES[bossIndex] + " Gigante";

    // Dimensões lógicas
    this.w = 24 * CFG.SCALE;
    this.h = 12 * CFG.SCALE;

    // Posição inicial
    this.x = (CFG.W - this.w) / 2;
    this.y = CFG.ENEMY_TOP_MARGIN + 15;

    // Vida proporcional ao progresso
    const bossNumber = Math.ceil(level / 5);
    this.maxHp = 30 + bossNumber * 20; // Lvl 5: 50 HP, Lvl 10: 70 HP, etc.
    this.hp = this.maxHp;

    // Velocidade e movimentação
    this.vx = (65 + bossNumber * 15) * (Math.random() < 0.5 ? 1 : -1);
    this.zigzagT = 0;
    
    // Animação
    this.animFrame = 0;
    this.animTimer = 0;

    // Ataque
    this.shootTimer = 0;
    this.shootInterval = Math.max(0.6, 1.6 - bossNumber * 0.15); // Dispara mais rápido em níveis altos
    this.attackPattern = bossIndex;

    // Feedback de dano
    this.hitFlash = 0;
  }

  update(dt, ebulletPool, playerX, playerY) {
    // Animação do frame
    this.animTimer += dt;
    if (this.animTimer > 0.2) {
      this.animFrame ^= 1;
      this.animTimer = 0;
    }

    // Temporizador de flash
    if (this.hitFlash > 0) this.hitFlash -= dt;

    // Movimentação do Boss
    this.zigzagT += dt;
    this.x += this.vx * dt;

    // Limites horizontais e bounce
    if (this.x <= 10) {
      this.x = 10;
      this.vx = Math.abs(this.vx);
    } else if (this.x >= CFG.W - this.w - 10) {
      this.x = CFG.W - this.w - 10;
      this.vx = -Math.abs(this.vx);
    }

    // Movimentação Vertical complexa
    if (this.attackPattern === 1 || this.attackPattern === 3 || this.attackPattern === 4) {
      // Movimento de zigue-zague vertical (onda)
      this.y = CFG.ENEMY_TOP_MARGIN + 15 + Math.sin(this.zigzagT * 2.5) * 20;
    } else {
      // Pequena oscilação
      this.y = CFG.ENEMY_TOP_MARGIN + 15 + Math.sin(this.zigzagT) * 6;
    }

    // Disparos do Boss
    this.shootTimer += dt;
    if (this.shootTimer >= this.shootInterval) {
      this.shootTimer = 0;
      this.fire(ebulletPool, playerX);
    }
  }

  fire(ebulletPool, playerX) {
    const cx = this.x + this.w / 2;
    const cy = this.y + this.h;

    switch (this.attackPattern) {
      case 0: // Boss Burger: 2 tiros paralelos retos descendo
        this.fireAngle(ebulletPool, cx - 12, cy, 0);
        this.fireAngle(ebulletPool, cx + 12, cy, 0);
        break;

      case 1: // Boss Cookie: Tiro triplo espalhado
        this.fireAngle(ebulletPool, cx, cy, 0);
        this.fireAngle(ebulletPool, cx, cy, -0.3);
        this.fireAngle(ebulletPool, cx, cy, 0.3);
        break;

      case 2: // Boss Iron: Tiros teleguiados inclinados na direção do Player
        const dx = playerX - cx;
        const speedRatio = Math.max(-0.6, Math.min(0.6, dx / 150));
        this.fireAngle(ebulletPool, cx - 8, cy, speedRatio);
        this.fireAngle(ebulletPool, cx + 8, cy, speedRatio);
        break;

      case 3: // Boss Bowtie: Rajada espalhada de 4 tiros rápidos
        this.fireAngle(ebulletPool, cx, cy, -0.4);
        this.fireAngle(ebulletPool, cx, cy, -0.15);
        this.fireAngle(ebulletPool, cx, cy, 0.15);
        this.fireAngle(ebulletPool, cx, cy, 0.4);
        break;

      case 4: // Boss Diamond: Tiro estrela de 5 tiros espalhados em leque
        this.fireAngle(ebulletPool, cx, cy, -0.5);
        this.fireAngle(ebulletPool, cx, cy, -0.25);
        this.fireAngle(ebulletPool, cx, cy, 0);
        this.fireAngle(ebulletPool, cx, cy, 0.25);
        this.fireAngle(ebulletPool, cx, cy, 0.5);
        break;
    }
  }

  fireAngle(ebulletPool, x, y, dxRatio) {
    const b = ebulletPool.get();
    b.init(x, y, dxRatio * CFG.ENEMY_BULLET_SPEED);
  }

  takeDamage() {
    this.hp--;
    this.hitFlash = 0.08;
    return this.hp <= 0;
  }

  draw(ctx) {
    if (this.hitFlash > 0) {
      // Efeito de silhueta de alto brilho no flash
      ctx.save();
      ctx.filter = 'brightness(3.5) contrast(2)';
      drawSprite(ctx, this.spriteKey, this.animFrame, this.x, this.y, CFG.SCALE);
      ctx.restore();
    } else {
      drawSprite(ctx, this.spriteKey, this.animFrame, this.x, this.y, CFG.SCALE);
    }
  }

  get bounds() {
    return {
      x: this.x + 2 * CFG.SCALE,
      y: this.y + 1 * CFG.SCALE,
      w: this.w - 4 * CFG.SCALE,
      h: this.h - 2 * CFG.SCALE
    };
  }
}

// =====================================================================
// COLISÃO AABB
// =====================================================================
function aabb(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}

// =====================================================================
// SISTEMA DE INPUT
// =====================================================================
class InputManager {
  constructor(canvas) {
    this.left  = false;
    this.right = false;
    this.fire  = false;
    this._firePressed = false;
    this.anyKey = false;

    this.pausePressed = false;

    // Teclado
    window.addEventListener('keydown', e => {
      this.anyKey = true;
      if (e.code === 'ArrowLeft'  || e.code === 'KeyA') this.left  = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.right = true;
      if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'KeyX') {
        if (!this._firePressed) { this.fire = true; this._firePressed = true; }
      }
      if ((e.code === 'KeyP' || e.code === 'Escape') && !this.pausePressed) {
        this.pausePressed = true;
      }
      if (e.code === 'Space') e.preventDefault();
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'ArrowLeft'  || e.code === 'KeyA') this.left  = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.right = false;
      if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'KeyX') {
        this.fire = false; this._firePressed = false;
      }
      if (e.code === 'KeyP' || e.code === 'Escape') {
        this.pausePressed = false;
      }
    });

    // Botões móveis
    this._setupBtn('btn-left',  () => { this.anyKey = true; this.left  = true; },  () => this.left  = false);
    this._setupBtn('btn-right', () => { this.anyKey = true; this.right = true; }, () => this.right = false);
    this._setupBtn('btn-fire',  () => { this.anyKey = true; this.fire  = true; },  () => this.fire  = false);
    this._setupBtn('btn-pause', () => { this.pausePressed = true; },               () => this.pausePressed = false);

    // Toque na tela (alternativa = swipe esquerda/direita)
    let touchStartX = null;
    canvas.addEventListener('touchstart', e => {
      this.anyKey = true;
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    canvas.addEventListener('touchmove', e => {
      if (touchStartX === null) return;
      const dx = e.touches[0].clientX - touchStartX;
      this.left  = dx < -10;
      this.right = dx > 10;
    }, { passive: true });
    canvas.addEventListener('touchend', () => {
      touchStartX = null; this.left = false; this.right = false;
    }, { passive: true });
  }

  _setupBtn(id, onDown, onUp) {
    const btn = document.getElementById(id);
    if (!btn) return;
    const down = (e) => { e.preventDefault(); onDown(); btn.classList.add('pressed'); };
    const up   = (e) => { e.preventDefault(); onUp();   btn.classList.remove('pressed'); };
    btn.addEventListener('touchstart',  down, { passive: false });
    btn.addEventListener('touchend',    up,   { passive: false });
    btn.addEventListener('touchcancel', up,   { passive: false });
    btn.addEventListener('mousedown',   down);
    btn.addEventListener('mouseup',     up);
    btn.addEventListener('mouseleave',  up);
  }

  consumePause() {
    const p = this.pausePressed;
    this.pausePressed = false;
    return p;
  }

  consumeFire() {
    const f = this.fire;
    // fire se mantém true enquanto pressionado (disparo contínuo controlado pelo fireTimer)
    return f;
  }

  resetAnyKey() { this.anyKey = false; }
}

// =====================================================================
// ESTADOS DO JOGO
// =====================================================================
const STATE = {
  PAUSED:     'PAUSED',
  MENU:       'MENU',
  PLAYING:    'PLAYING',
  TRANSITION: 'TRANSITION',
  PLAYER_DEAD:'PLAYER_DEAD',
  GAME_OVER:  'GAME_OVER',
};

// =====================================================================
// ENGINE PRINCIPAL
// =====================================================================
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx    = this.canvas.getContext('2d');
    this.audio  = new AudioEngine();
    this.input  = new InputManager(this.canvas);

    this.state      = STATE.MENU;
    this.prevState  = STATE.MENU;
    this.score      = 0;
    this.hiScore    = parseInt(localStorage.getItem('megamania_hi') || '0', 10);
    this.lives      = CFG.MAX_LIVES;
    this.energy     = CFG.MAX_ENERGY;
    this.level      = 1;
    this.wave       = 0;

    this.player     = new Player();
    this.enemies    = null;
    this.boss       = null;

    this.bullets     = new Pool(() => new Bullet(),      64);
    this.ebullets    = new Pool(() => new EnemyBullet(), 32);
    this.particles   = new Pool(() => new Particle(),    128);

    this.stateTimer  = 0;
    this.flashTimer  = 0;
    this.blink       = false;
    this.blinkTimer  = 0;

    // Detecção de touch para mostrar controles mobile
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (hasTouch) {
      const mc = document.getElementById('mobile-controls');
      if (mc) mc.classList.add('visible');
    }

    this._resize();
    window.addEventListener('resize', () => this._resize());

    // Iniciar áudio no primeiro clique/toque (requisito do browser)
    const startAudio = () => {
      this.audio.init();
      this.audio.resume();
    };
    window.addEventListener('pointerdown', startAudio, { once: true });
    window.addEventListener('keydown', startAudio, { once: true });

    this.lastTime = null;
    requestAnimationFrame(ts => this._loop(ts));
  }

  _resize() {
    const wrap = document.getElementById('game-wrapper');
    const ww = wrap.clientWidth;
    const wh = wrap.clientHeight;
    const mobileControls = document.getElementById('mobile-controls');
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const ctrlH = (hasTouch && mobileControls) ? mobileControls.clientHeight || 88 : 0;

    const availH = wh - ctrlH;
    const scaleX = ww / CFG.W;
    const scaleY = availH / CFG.H;
    const scale  = Math.min(scaleX, scaleY);

    this.canvas.style.width  = Math.floor(CFG.W * scale) + 'px';
    this.canvas.style.height = Math.floor(CFG.H * scale) + 'px';
  }

  _loop(ts) {
    if (this.lastTime === null) this.lastTime = ts;
    const dt = Math.min((ts - this.lastTime) / 1000, 0.05);
    this.lastTime = ts;

    this._update(dt);
    this._draw();

    requestAnimationFrame(ts2 => this._loop(ts2));
  }

  _startGame() {
    this.score  = 0;
    this.lives  = CFG.MAX_LIVES;
    this.energy = CFG.MAX_ENERGY;
    this.level  = 1;
    this.wave   = 0;
    this.player.reset();
    this._spawnEnemies();
    this.bullets.clear();
    this.ebullets.clear();
    this.particles.clear();
    this.state  = STATE.PLAYING;
    this.input.resetAnyKey();
  }

  _spawnEnemies() {
    if (this.level % 5 === 0) {
      this.boss = new Boss(this.level);
      this.enemies = null;
    } else {
      this.boss = null;
      this.enemies = new EnemyGrid(this.wave % 5, this.level);
    }
    this.ebullets.clear();
    this.bullets.clear();
  }

  _update(dt) {
    this.blinkTimer += dt;
    if (this.blinkTimer > 0.4) { this.blink = !this.blink; this.blinkTimer = 0; }

    // Toggle pausa em qualquer estado ativo de jogo
    if (this.input.consumePause()) {
      if (this.state === STATE.PLAYING) {
        this.prevState = STATE.PLAYING;
        this.state = STATE.PAUSED;
      } else if (this.state === STATE.PAUSED) {
        this.state = this.prevState;
      }
    }

    switch (this.state) {
      case STATE.MENU:
        if (this.input.anyKey) {
          this.audio.init(); this.audio.resume();
          this._startGame();
        }
        break;

      case STATE.PAUSED:
        // Jogo congelado — nada é atualizado
        break;

      case STATE.PLAYING:
        this._updatePlaying(dt);
        break;

      case STATE.TRANSITION:
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.wave++;
          this.level++;
          this.energy = CFG.MAX_ENERGY;
          this.player.reset();
          this._spawnEnemies();
          this.state = STATE.PLAYING;
        }
        break;

      case STATE.PLAYER_DEAD:
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          if (this.lives <= 0) {
            this.audio.playGameOver();
            if (this.score > this.hiScore) {
              this.hiScore = this.score;
              localStorage.setItem('megamania_hi', this.hiScore);
            }
            this.state = STATE.GAME_OVER;
          } else {
            this.player.reset();
            this.bullets.clear();
            this.ebullets.clear();
            this.state = STATE.PLAYING;
          }
        }
        break;

      case STATE.GAME_OVER:
        this.stateTimer -= dt;
        if (this.stateTimer <= 0 && this.input.anyKey) {
          this.state = STATE.MENU;
          this.input.resetAnyKey();
        }
        break;
    }
  }

  _updatePlaying(dt) {
    // Barra de energia drena constantemente
    this.energy -= CFG.ENERGY_DRAIN * dt;
    if (this.energy <= 0) {
      this.energy = 0;
      this._playerDie();
      return;
    }

    // Jogador
    this.player.update(dt, this.input);
    if (this.input.consumeFire()) {
      this.player.tryFire(this.bullets, this.audio);
    }

    // Inimigos comuns
    if (this.enemies) {
      this.enemies.update(dt, this.ebullets);

      // Inimigos chegaram no fundo → matar jogador
      if (this.enemies.isAtBottom()) {
        this._playerDie();
        return;
      }
    }

    // Boss
    if (this.boss) {
      this.boss.update(dt, this.ebullets, this.player.x + this.player.w / 2, this.player.y);
    }

    // Projéteis do jogador
    this.bullets.update(dt);
    // Projéteis inimigos
    this.ebullets.update(dt);
    // Partículas
    this.particles.update(dt);

    // Colisões: bala do jogador × inimigos
    if (this.enemies) {
      for (const b of [...this.bullets.active]) {
        for (let i = 0; i < this.enemies.alive.length; i++) {
          if (!this.enemies.alive[i]) continue;
          if (aabb(b.bounds, this.enemies.getBounds(i))) {
            this.bullets.release(b);
            this.enemies.kill(i);
            this.score += CFG.POINTS_PER_ENEMY;
            // Explosão
            const pos = this.enemies.getPos(i);
            const spr = SPRITES[this.enemies.spriteKey];
            const cx = pos.x + (spr.w * CFG.SCALE) / 2;
            const cy = pos.y + (spr.h * CFG.SCALE) / 2;
            this._spawnExplosion(cx, cy);
            this.audio.playExplosion();
            break;
          }
        }
      }
    }

    // Colisões: bala do jogador × Boss
    if (this.boss) {
      for (const b of [...this.bullets.active]) {
        if (aabb(b.bounds, this.boss.bounds)) {
          this.bullets.release(b);
          const killed = this.boss.takeDamage();
          // faíscas na colisão
          this._spawnExplosion(b.x, b.y, 4);
          this.audio.playExplosion();

          if (killed) {
            this.score += CFG.BONUS_CLEAR_WAVE * 4; // Bônus gigante de Boss
            this._spawnExplosion(this.boss.x + this.boss.w / 2, this.boss.y + this.boss.h / 2, 40);
            this.audio.playExplosion();
            setTimeout(() => this.audio.playExplosion(), 100);
            setTimeout(() => this.audio.playExplosion(), 200);
            this.boss = null;
            this.energy = Math.min(CFG.MAX_ENERGY, this.energy + CFG.MAX_ENERGY); // regenera energia
            this.audio.playLevelUp();
            this.state = STATE.TRANSITION;
            this.stateTimer = 2.5;
          }
          break;
        }
      }
    }

    // Colisões: bala inimiga × jogador
    if (this.player.invincible <= 0) {
      const pb = this.player.bounds;
      for (const b of [...this.ebullets.active]) {
        if (aabb(b.bounds, pb)) {
          this.ebullets.release(b);
          this._playerDie();
          return;
        }
      }

      // Colisão direta: inimigo × jogador
      if (this.enemies) {
        for (let i = 0; i < this.enemies.alive.length; i++) {
          if (!this.enemies.alive[i]) continue;
          if (aabb(this.enemies.getBounds(i), pb)) {
            this._playerDie();
            return;
          }
        }
      }

      // Colisão direta: Boss × jogador
      if (this.boss && aabb(this.boss.bounds, pb)) {
        this._playerDie();
        return;
      }
    }

    // Fase limpa?
    if (this.enemies && this.enemies.cleared) {
      this.score += CFG.BONUS_CLEAR_WAVE;
      this.energy = Math.min(CFG.MAX_ENERGY, this.energy + CFG.MAX_ENERGY); // regenera energia
      this.audio.playLevelUp();
      this.state = STATE.TRANSITION;
      this.stateTimer = 2.5;
    }
  }

  _playerDie() {
    this.lives--;
    this._spawnExplosion(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, 20);
    this.audio.playDeath();
    this.state = STATE.PLAYER_DEAD;
    this.stateTimer = 1.8;
    this.energy = CFG.MAX_ENERGY;
  }

  _spawnExplosion(cx, cy, count = 12) {
    const colors = ['#FF8800', '#FFFF00', '#FF3300', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      const p = this.particles.get();
      p.init(cx, cy, colors[Math.floor(Math.random() * colors.length)]);
    }
  }

  // =====================================================================
  // RENDERIZAÇÃO
  // =====================================================================
  _draw() {
    const ctx = this.ctx;
    const W = CFG.W, H = CFG.H;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#000010';
    ctx.fillRect(0, 0, W, H);

    // Estrelas de fundo (estáticas – desenhadas rápido)
    this._drawStars();

    switch (this.state) {
      case STATE.MENU:        this._drawMenu(ctx, W, H); break;
      case STATE.PLAYING:     this._drawGame(ctx, W, H); break;
      case STATE.PAUSED:      this._drawGame(ctx, W, H); this._drawPause(ctx, W, H); break;
      case STATE.TRANSITION:  this._drawGame(ctx, W, H); this._drawTransition(ctx, W, H); break;
      case STATE.PLAYER_DEAD: this._drawGame(ctx, W, H); break;
      case STATE.GAME_OVER:   this._drawGame(ctx, W, H); this._drawGameOver(ctx, W, H); break;
    }
  }

  _drawStars() {
    // Gerador pseudo-aleatório determinístico para estrelas estáticas
    if (!this._stars) {
      this._stars = [];
      let seed = 42;
      for (let i = 0; i < 60; i++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const x = seed % CFG.W;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const y = seed % CFG.H;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const b = 80 + (seed % 120);
        this._stars.push({ x, y, b });
      }
    }
    const ctx = this.ctx;
    for (const s of this._stars) {
      ctx.fillStyle = `rgb(${s.b},${s.b},${s.b})`;
      ctx.fillRect(s.x, s.y, 1, 1);
    }
  }

  _drawGame(ctx, W, H) {
    // HUD superior - score
    ctx.fillStyle = '#00FFFF';
    ctx.font = '8px "Press Start 2P"';
    ctx.textAlign = 'left';
    ctx.fillText(`SCORE ${String(this.score).padStart(6, '0')}`, 8, 18);
    ctx.textAlign = 'right';
    ctx.fillText(`HI ${String(this.hiScore).padStart(6, '0')}`, W - 8, 18);

    // Vidas
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FF88FF';
    for (let i = 0; i < this.lives; i++) {
      // Mini nave como ícone de vida
      const lx = 8 + i * 22;
      const ly = 28;
      ctx.fillStyle = '#00EEFF';
      ctx.fillRect(lx + 5, ly, 6, 4);
      ctx.fillRect(lx + 3, ly + 3, 10, 3);
      ctx.fillRect(lx, ly + 5, 16, 3);
    }

    // Nível / Chefe
    ctx.font = '7px "Press Start 2P"';
    ctx.textAlign = 'center';
    if (this.level % 5 === 0) {
      ctx.fillStyle = '#FF0055';
      ctx.fillText(`CONFRONTO CHEFE!`, W / 2, 18);
    } else {
      ctx.fillStyle = '#FFCC00';
      ctx.fillText(`${WAVE_NAMES[this.wave % 5].toUpperCase()} LVL ${this.level}`, W / 2, 18);
    }

    // Separador topo
    ctx.fillStyle = '#003366';
    ctx.fillRect(0, 24, W, 1);

    // Separador base
    ctx.fillStyle = '#003366';
    ctx.fillRect(0, H - 38, W, 1);

    // Barra de energia
    const barW = W - 80;
    const barH = 10;
    const barX = 40;
    const barY = H - 22;
    ctx.fillStyle = '#001133';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    // Cor dinâmica conforme a energia
    const ratio = this.energy / CFG.MAX_ENERGY;
    const barColor = ratio > 0.5 ? '#00FF66' : ratio > 0.25 ? '#FFCC00' : '#FF3300';
    ctx.fillStyle = barColor;
    ctx.fillRect(barX, barY, Math.floor(barW * ratio), barH);
    // Texto ENERGY
    ctx.fillStyle = '#AACCFF';
    ctx.font = '6px "Press Start 2P"';
    ctx.textAlign = 'left';
    ctx.fillText('NRG', 6, barY + 8);
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.ceil(this.energy)}%`, W - 6, barY + 8);

    // Partículas
    this.particles.draw(ctx);

    // Inimigos comuns
    if (this.enemies) this.enemies.draw(ctx);

    // Boss
    if (this.boss) {
      this.boss.draw(ctx);

      // Barra de Vida do Boss
      const bossBarW = W - 120;
      const bossBarH = 6;
      const bossBarX = 60;
      const bossBarY = 32;

      ctx.fillStyle = '#220000';
      ctx.fillRect(bossBarX - 1, bossBarY - 1, bossBarW + 2, bossBarH + 2);

      const bossRatio = this.boss.hp / this.boss.maxHp;
      ctx.fillStyle = '#FF0055'; // Vermelho vibrante
      ctx.fillRect(bossBarX, bossBarY, Math.floor(bossBarW * bossRatio), bossBarH);

      ctx.fillStyle = '#FF88AA';
      ctx.font = '5px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText(this.boss.name.toUpperCase(), W / 2, bossBarY - 3);
    }

    // Projéteis
    this.bullets.draw(ctx);
    this.ebullets.draw(ctx);

    // Jogador
    if (this.state !== STATE.PLAYER_DEAD || Math.floor(this.stateTimer * 10) % 2 === 0) {
      this.player.draw(ctx);
    }
  }

  _drawMenu(ctx, W, H) {
    // Título
    ctx.font = '16px "Press Start 2P"';
    ctx.textAlign = 'center';

    // Sombra brilhante
    ctx.shadowColor = '#00FFFF';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#00FFFF';
    ctx.fillText('MEGA', W / 2, H / 2 - 60);
    ctx.fillStyle = '#FF00CC';
    ctx.shadowColor = '#FF00CC';
    ctx.fillText('MANIA', W / 2, H / 2 - 38);
    ctx.shadowBlur = 0;

    ctx.font = '7px "Press Start 2P"';
    ctx.fillStyle = '#FFFF88';
    ctx.fillText('REMAKE 8-BIT EDITION', W / 2, H / 2 - 14);

    // Preview de sprite do menu
    const previewKey = WAVE_SPRITES[Math.floor(Date.now() / 1500) % WAVE_SPRITES.length];
    const spr = SPRITES[previewKey];
    const frame = Math.floor(Date.now() / 400) % spr.frames.length;
    drawSprite(ctx, previewKey, frame, W / 2 - (spr.w * CFG.SCALE) / 2, H / 2 + 10, CFG.SCALE);

    // Instrução piscar
    if (this.blink) {
      ctx.font = '7px "Press Start 2P"';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText('PRESS ANY KEY TO START', W / 2, H / 2 + 80);
    }

    // Controles
    ctx.font = '6px "Press Start 2P"';
    ctx.fillStyle = '#8888AA';
    ctx.fillText('A/D ou ◀▶ = MOVER', W / 2, H / 2 + 104);
    ctx.fillText('ESPAÇO/Z ou 🔥 = ATIRAR', W / 2, H / 2 + 118);

    // HI Score
    ctx.fillStyle = '#FFAA00';
    ctx.font = '7px "Press Start 2P"';
    ctx.fillText(`HI SCORE  ${String(this.hiScore).padStart(6, '0')}`, W / 2, H - 24);
  }

  _drawTransition(ctx, W, H) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, W, H);

    ctx.font = '12px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#00FFCC';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#00FFCC';
    ctx.fillText('ONDA DESTRUÍDA!', W / 2, H / 2 - 20);
    ctx.shadowBlur = 0;

    ctx.font = '7px "Press Start 2P"';
    ctx.fillStyle = '#FFFF00';
    ctx.fillText(`+${CFG.BONUS_CLEAR_WAVE} PONTOS`, W / 2, H / 2 + 6);

    ctx.fillStyle = '#AAFFAA';
    ctx.font = '7px "Press Start 2P"';
    ctx.fillText('ENERGIA RESTAURADA!', W / 2, H / 2 + 24);

    const nextLevel = this.level + 1;
    const isNextBoss = nextLevel % 5 === 0;
    ctx.fillStyle = isNextBoss ? '#FF0055' : '#88AAFF';
    if (isNextBoss) {
      ctx.fillText('ALERTA: INVASÃO DE CHEFE!', W / 2, H / 2 + 44);
    } else {
      const nextWave = (this.wave + 1) % 5;
      ctx.fillText(`PRÓXIMA ONDA: ${WAVE_NAMES[nextWave].toUpperCase()}`, W / 2, H / 2 + 44);
    }
  }

  _drawPause(ctx, W, H) {
    ctx.fillStyle = 'rgba(0, 0, 20, 0.72)';
    ctx.fillRect(0, 0, W, H);

    ctx.font = '16px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#FFCC00';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#FFCC00';
    ctx.fillText('PAUSA', W / 2, H / 2 - 24);
    ctx.shadowBlur = 0;

    if (this.blink) {
      ctx.font = '7px "Press Start 2P"';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('P / ESC PARA CONTINUAR', W / 2, H / 2 + 10);
    }

    ctx.font = '6px "Press Start 2P"';
    ctx.fillStyle = '#8888AA';
    ctx.fillText('ou botão ⏸ no mobile', W / 2, H / 2 + 30);
  }

  _drawGameOver(ctx, W, H) {
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, W, H);

    ctx.font = '14px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#FF3300';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#FF3300';
    ctx.fillText('GAME OVER', W / 2, H / 2 - 30);
    ctx.shadowBlur = 0;

    ctx.font = '8px "Press Start 2P"';
    ctx.fillStyle = '#FFFF00';
    ctx.fillText(`SCORE  ${String(this.score).padStart(6, '0')}`, W / 2, H / 2 + 0);

    if (this.score >= this.hiScore && this.score > 0) {
      ctx.fillStyle = '#FF88FF';
      ctx.fillText('NOVO HI SCORE!', W / 2, H / 2 + 22);
    }

    if (this.blink) {
      ctx.font = '7px "Press Start 2P"';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('PRESSIONE QUALQUER TECLA', W / 2, H / 2 + 50);
    }
  }
}

// =====================================================================
// INICIALIZAÇÃO
// =====================================================================
window.addEventListener('DOMContentLoaded', () => {
  new Game();
});
