// Dots in the photo's own colours that gather into a portrait and scatter around the pointer.
import { useEffect, useRef } from 'react';

const W = 495;
const H = 425;
const GAP = 5;
const shade = (value) => Math.min(255, Math.round(value / 20) * 20);

// Read the cut-out photo off screen and keep a dot wherever the person is.
function sample(image) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.drawImage(image, 0, 0, W, H);
  const { data } = g.getImageData(0, 0, W, H);
  const points = [];
  for (let y = GAP / 2; y < H; y += GAP) {
    for (let x = GAP / 2; x < W; x += GAP) {
      const i = (Math.floor(y) * W + Math.floor(x)) * 4;
      if (data[i + 3] < 160) continue;
      // Dots thin out towards the bottom so the shoulders fade away.
      const fade = Math.min(1, (H - y) / 90);
      points.push({ x, y, size: 1.2 + 1.7 * fade, color: `rgb(${shade(data[i])} ${shade(data[i + 1])} ${shade(data[i + 2])})` });
    }
  }
  return points.sort((a, b) => a.color.localeCompare(b.color));
}

export default function Particles({ src, label, progress }) {
  const ref = useRef(null);
  const slide = useRef(progress);
  slide.current = progress;

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    g.scale(ratio, ratio);

    const pointer = { x: -999, y: -999 };
    let dots = [];
    let frame = 0;
    let visible = false;
    let cancelled = false;

    const draw = (now) => {
      g.clearRect(0, 0, W, H);
      // The slider blows the portrait apart, and they come back together at the end.
      const burst = Math.sin((slide.current / 100) * Math.PI) * 1.4;
      let color = '';
      g.beginPath();
      dots.forEach((d) => {
        if (!still) {
          const homeX = d.hx + (d.hx - W / 2) * burst + Math.sin(now / 700 + d.phase) * 0.6;
          const homeY = d.hy + (d.hy - H / 2) * burst + Math.cos(now / 900 + d.phase) * 0.6;
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < 70) {
            d.vx += (dx / distance) * (70 - distance) * 0.05;
            d.vy += (dy / distance) * (70 - distance) * 0.05;
          }
          d.vx = (d.vx + (homeX - d.x) * 0.025) * 0.86;
          d.vy = (d.vy + (homeY - d.y) * 0.025) * 0.86;
          d.x += d.vx;
          d.y += d.vy;
        }
        // Dots are sorted by colour: fill the batch when the colour changes.
        if (d.color !== color) {
          g.fill();
          g.beginPath();
          g.fillStyle = color = d.color;
        }
        g.moveTo(d.x + d.size, d.y);
        g.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      });
      g.fill();
    };

    const tick = (now) => {
      draw(now);
      frame = visible && !still ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame && dots.length) frame = requestAnimationFrame(tick);
    };

    const move = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * W;
      pointer.y = ((event.clientY - box.top) / box.height) * H;
    };
    const leave = () => { pointer.x = -999; pointer.y = -999; };

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      dots = sample(image).map((point) => ({
        ...point,
        hx: point.x,
        hy: point.y,
        x: still ? point.x : Math.random() * W,
        y: still ? point.y : Math.random() * H,
        vx: 0,
        vy: 0,
        phase: Math.random() * Math.PI * 2,
      }));
      draw(0);
      view.observe(canvas);
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerleave', leave);
    };
    image.src = src;

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      view.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [src]);

  return <canvas ref={ref} className="particles" role="img" aria-label={label} />;
}
