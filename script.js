/*--------------------
Utils
--------------------*/
const mapRange = (a, b, c, d, e) => {
  return ((a - b) * (e - d)) / (c - b) + d;
};
const lerp = (v0, v1, t) => {
  return v0 * (1 - t) + v1 * t;
};
const random = (min, max) => min + Math.random() * (max - min);
const sin = t => Math.sin(t);
const cos = t => Math.cos(t);
const PI = Math.PI;
const TAO = PI * 2;
const LOOP = 4;

/*--------------------
Raf
--------------------*/
class Raf {
  constructor() {
    this.raf();
  }

  raf() {
    if (this.onRaf) {
      window.requestAnimationFrame(() => {
        const o = {};
        o.time = window.performance.now() / 1000;
        o.playhead = (o.time % LOOP) / LOOP;
        this.raf();
        this.onRaf(o);
      });
    }
  }
}

/*--------------------
Canvas
--------------------*/
class Canvas extends Raf {
  constructor(obj) {
    super();
    this.canvas = document.getElementById(obj.id);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    this.events();
  }

  resize() {
    this.dpr = window.devicePixelRatio;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.canvas.width = window.innerWidth * this.dpr;
    this.canvas.height = window.innerHeight * this.dpr;
    this.ctx = this.canvas.getContext('2d');
    this.ctx.scale(this.dpr, this.dpr);
  }

  events() {
    window.addEventListener('resize', this.resize);
  }

  clear() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  onRaf() {
    this.clear();
  }
}

/*--------------------
Swag
--------------------*/
class Swag extends Raf {
  constructor(obj) {
    super();
    Object.assign(this, obj);
    this.simplex = new SimplexNoise(this.letter);
    this.draw();
  }

  drawStroked(text, size, x, y, color, fill) {
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.font = `${size}px 'Patua One'`;
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = this.stroke;
    this.ctx.strokeText(text, x, y);
    this.ctx.fillStyle = fill;
    this.ctx.fillText(text, x, y);
  }

  draw(playhead, time) {
    for (let i = 0; i < this.steps; i++) {
      this.ctx.save();
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      const cull = sin(playhead * TAO) * 0.2;
      const maxRot = Math.PI * 0.2;

      let n = this.simplex.noise2D(
        i * 0.01,
        (i * 0.05 + time * this.direction) * 0.5
      );

      const dist = 1 - i / this.steps;
      const d = -0.5 + cos(dist * TAO) * 0.25;
      this.ctx.translate(x, y);

      this.ctx.rotate(n * d * maxRot);

      this.drawStroked(
        this.letter,
        0 + i * this.scale,
        i * this.x,
        i * this.y,
        'rgba(0, 0, 0, .7)',
        'white'
      );
      this.ctx.restore();
    }
  }

  onRaf({ playhead, time }) {
    this.draw(playhead, time);
  }
}

/*--------------------
Init
--------------------*/
const canvas = new Canvas({
  id: 'canvas'
});

const settings = {
  scale: 3,
  steps: 40,
  stroke: 4
};

new Swag({
  ctx: canvas.ctx,
  letter: 'S',
  direction: 1,
  steps: settings.steps,
  scale: settings.scale,
  stroke: settings.stroke,
  x: -4.5,
  y: 2
});

new Swag({
  ctx: canvas.ctx,
  letter: 'H',
  direction: 1,
  steps: settings.steps,
  scale: settings.scale,
  stroke: settings.stroke,
  x: 4.5,
  y: 2
});

new Swag({
  ctx: canvas.ctx,
  letter: 'A',
  direction: -1,
  steps: settings.steps,
  scale: settings.scale,
  stroke: settings.stroke,
  x: 3.5,
  y: -1.5
});

new Swag({
  ctx: canvas.ctx,
  letter: 'U',
  direction: -1,
  steps: settings.steps,
  scale: settings.scale,
  stroke: settings.stroke,
  x: -3.5,
  y: -1.5
});

new Swag({
  ctx: canvas.ctx,
  letter: 'P',
  direction: 1,
  steps: settings.steps,
  scale: settings.scale,
  stroke: settings.stroke,
  x: 0,
  y: -3.5
});
