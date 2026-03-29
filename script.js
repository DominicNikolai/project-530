const c = b.getContext('2d');
const MAX = 960;

let time = 0;
let frame = 0;
let timeNextFrame = 0;

const vines = [
  {
    x: 0,
    y: 0,
    a: 8,
    ai: 1,
    w: 8,
    p: [],
    l: MAX
  }
];

const update = () => {
  requestAnimationFrame(update);

  const currentTime = performance.now() / 1000;

  while (time < currentTime) {
    while (time < timeNextFrame) {
      time += 1 / 160;
    }
    frame++;
    timeNextFrame += 1 / 60;
  }

  for (const v of vines) {
    const dx = (Math.cos(v.a) * v.w) / 2;
    const dy = (Math.sin(v.a) * v.w) / 2;

    v.x += dx;
    v.y += dy;
    v.a += v.ai / v.w / 0.8;

    v.p.splice(0, v.p.length - 200);
    v.p.push({ x: v.x, y: v.y, dx, dy });

    if (frame % 8 === 0) {
      v.ai = Math.random() - 0.5;
    }
  }

  const H = innerHeight;
  const W = ((H * innerWidth) / innerHeight) | 0;

  if (b.height !== H) b.height = H;
  if (b.width !== W) b.width = W;

  c.save();

  c.globalCompositeOperation = 'destination-out';
  c.fillStyle = 'rgba(0,0,0,.0015)';
  c.fillRect(0, 0, W, H);

  c.globalCompositeOperation = 'source-over';
  c.translate(W / 2, H / 2);

  for (const v of vines) {
    if (v.w === 8) {
      c.translate(-v.x, -v.y);
    }

    const l = v.p.length - 1;

    c.beginPath();
    c.strokeStyle = `hsl(${v.a * 100},100%,${
      trigger.checked ? 50 : ~~(timeNextFrame * 10) % 2 ? 50 : 100
    }%)`;

    for (let i = l; i >= 0; i--) {
      const p = v.p[i];
      if (!p) continue;
      c.lineTo(p.x, p.y);
    }

    c.stroke();
  }

  c.restore();
};

window.addEventListener('load', update);
