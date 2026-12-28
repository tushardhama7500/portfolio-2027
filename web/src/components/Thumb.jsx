// A tinted thumbnail. A wobbly window opens under the pointer and follows it,
// showing the picture in its real colours.
import { useEffect, useRef } from 'react';
import ProjectArt from './ProjectArt.jsx';

const POINTS = 72;

function blob(x, y, radius, time) {
  const points = Array.from({ length: POINTS }, (_, i) => {
    const a = (i / POINTS) * Math.PI * 2;
    const r = radius * (1 + 0.1 * Math.sin(a * 5 + time * 2.2) + 0.06 * Math.sin(a * 3 - time * 1.6) + 0.025 * Math.sin(a * 9 + time * 3));
    return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
}

export default function Thumb({ name, active, onEnter, onClick, children }) {
  const box = useRef(null);
  const color = useRef(null);
  const outline = useRef(null);
  // Position and size of the window: where it is now and where it is heading.
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0, hover: false, focus: false, frame: 0 });

  const animate = useRef(() => {
    const s = state.current;
    if (s.frame) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = (now) => {
      const el = box.current;
      const open = s.hover || s.focus;
      const target = open ? el.clientHeight * 0.68 : 0;
      const ease = still ? 1 : 0.13;
      s.r += (target - s.r) * ease;
      s.x += (s.tx - s.x) * ease;
      s.y += (s.ty - s.y) * ease;
      const visible = open || s.r > 1;
      const d = visible ? blob(s.x, s.y, s.r, still ? 0 : now / 1000) : '';
      color.current.style.clipPath = visible ? `path('${d}')` : 'inset(100%)';
      outline.current.setAttribute('d', d);
      // Keep going while the window is open, because its edge keeps moving.
      s.frame = visible && !still ? requestAnimationFrame(step) : 0;
    };
    s.frame = requestAnimationFrame(step);
  }).current;

  const aim = (event) => {
    const s = state.current;
    const rect = box.current.getBoundingClientRect();
    s.tx = event.clientX - rect.left;
    s.ty = event.clientY - rect.top;
  };

  const enter = (event) => {
    aim(event);
    const s = state.current;
    if (s.r < 1) Object.assign(s, { x: s.tx, y: s.ty });
    s.hover = true;
    onEnter();
    animate();
  };

  // Keyboard focus on the card opens the window in the middle.
  useEffect(() => {
    const s = state.current;
    s.focus = active;
    if (active && !s.hover) {
      const { clientWidth, clientHeight } = box.current;
      Object.assign(s, { tx: clientWidth / 2, ty: clientHeight / 2, x: clientWidth / 2, y: clientHeight / 2 });
    }
    animate();
  }, [active, animate]);

  useEffect(() => () => {
    cancelAnimationFrame(state.current.frame);
    state.current.frame = 0;
  }, []);

  return (
    <div ref={box} className="card__media thumb" onPointerEnter={enter} onClick={onClick}
      onPointerMove={(e) => { aim(e); animate(); }}
      onPointerLeave={() => { state.current.hover = false; animate(); }}
      onPointerCancel={() => { state.current.hover = false; animate(); }}>
      <div className="thumb__tint"><ProjectArt name={name} /></div>
      <div ref={color} className="thumb__color"><ProjectArt name={name} /></div>
      <svg className="thumb__outline" aria-hidden="true"><path ref={outline} /></svg>
      {children}
    </div>
  );
}
