import { useEffect, useRef, useState } from 'react';
import { timeline } from '../content.js';
import { useGame } from '../game.jsx';
import Clip from './Clip.jsx';
import Dialog from './Dialog.jsx';
import { wavy } from './Shapes.jsx';

const chapters = [...new Set(timeline.map((t) => t.year))];

// The coloured bands behind the cards. They slide as the timeline moves.
function wave(y, height, phase) {
  const points = Array.from({ length: 121 }, (_, i) => `${i * 20} ${(y + height * Math.sin(i / 4.5 + phase)).toFixed(1)}`);
  return `M${points.join('L')}L2400 400L0 400Z`;
}

export default function Timeline() {
  const { earn } = useGame();
  const track = useRef(null);
  const drag = useRef(null);
  // True while the visitor scrolls by hand. A button press picks the card itself,
  // so the smooth scroll that follows must not change the choice.
  const byHand = useRef(true);
  const [index, setIndex] = useState(0);
  const [scroll, setScroll] = useState(0);
  // Visitors who prefer reduced motion start paused and can press play.
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(null);
  const current = timeline[index].year;

  // Videos only run while the strip is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  const goTo = (i) => {
    const next = Math.min(Math.max(i, 0), timeline.length - 1);
    const card = track.current.children[next];
    track.current.scrollTo({ left: card.offsetLeft - track.current.children[0].offsetLeft, behavior: 'smooth' });
    byHand.current = false;
    setIndex(next);
    earn(`year:${timeline[next].year}`);
  };

  const onScroll = () => {
    const el = track.current;
    const max = el.scrollWidth - el.clientWidth;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const next = el.scrollLeft >= max - 4 ? timeline.length - 1 : Math.round(el.scrollLeft / step);
    setScroll(max > 0 ? el.scrollLeft / max : 0);
    if (!byHand.current) return;
    setIndex(next);
    if (el.scrollLeft > 0) earn(`year:${timeline[next].year}`);
  };

  // Mouse users can drag the strip; touch devices scroll it natively.
  const down = (e) => {
    byHand.current = true;
    if (e.pointerType === 'mouse') drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const move = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    track.current.scrollLeft = drag.current.left - dx;
  };
  const up = () => setTimeout(() => { drag.current = null; }, 0);
  const show = (item) => {
    if (drag.current?.moved) return;
    setOpen(item);
    earn(`card:${item.title}`);
  };

  return (
    <div className="timeline">
      <div className="tabs">
        {chapters.map((year) => {
          const inYear = timeline.filter((t) => t.year === year);
          return (
            <button key={year} type="button" className="tab" aria-pressed={current === year}
              onClick={() => goTo(timeline.findIndex((t) => t.year === year))}>
              <b>{year}</b>
              <span aria-label={`${inYear.length} cards`}>
                {inYear.map((t) => <i key={t.title} className={t === timeline[index] ? 'is-on' : ''} />)}
              </span>
            </button>
          );
        })}
        <div className="tabs__nav">
          <p><b>{String(index + 1).padStart(2, '0')}</b> / {timeline.length}</p>
          <button type="button" className="round" aria-label="Previous card" disabled={index === 0} onClick={() => goTo(index - 1)}>←</button>
          <button type="button" className="round" aria-label="Next card" disabled={index === timeline.length - 1} onClick={() => goTo(index + 1)}>→</button>
        </div>
      </div>

      <div className="stage">
        <div className="stage__scene" aria-hidden="true" style={{ '--s': scroll }}>
          <svg className="waves" viewBox="0 0 2400 400" preserveAspectRatio="none">
            {[1, 2, 3, 4, 5].map((n) => (
              <path key={n} d={wave(30 + n * 58, 18, n * 0.9)} fill={`var(--c${n})`} stroke="var(--ink-on-bright)" strokeWidth="7" />
            ))}
          </svg>
          <svg className="stage__burst" viewBox="0 0 100 100"><path d={wavy(40, 7, 11)} fill="var(--c1)" stroke="var(--ink-on-bright)" strokeWidth="4" /></svg>
          <svg className="stage__burst stage__burst--right" viewBox="0 0 100 100"><path d={wavy(40, 7, 13)} fill="var(--c2)" stroke="var(--ink-on-bright)" strokeWidth="4" /></svg>
          <p className="stage__year">{current}</p>
        </div>

        <ul className="track" ref={track} onScroll={onScroll} onWheel={() => { byHand.current = true; }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
          {timeline.map((item, i) => {
            const on = i === index;
            return (
              <li key={item.title} className={on ? (playing ? 'clip is-on is-playing' : 'clip is-on') : 'clip'}>
                <div className="clip__media" onClick={() => show(item)}>
                  <Clip name={item.clip} play={on && playing && visible && !open} />
                  <button type="button" className="clip__play" aria-label={`${on && playing ? 'Pause' : 'Play'} ${item.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (on) setPlaying(!playing);
                      else goTo(i);
                    }}>
                    {on && playing ? '■' : '▶'}
                  </button>
                </div>
                <div className="clip__text">
                  <p className="kicker">{item.year} · {item.kind}</p>
                  <h3><button type="button" onClick={() => show(item)}>{item.title}</button></h3>
                  <p className="muted">{item.summary}</p>
                  {item.stack && <ul className="tags">{item.stack.slice(0, 3).map((s) => <li key={s}>{s}</li>)}</ul>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="scrub">
        <div aria-hidden="true"><span style={{ width: `${Math.max(scroll * 100, 6)}%` }} /></div>
        <p className="kicker">← Drag, swipe or shift + scroll →</p>
      </div>

      {open && (
        <Dialog title={open.title} onClose={() => setOpen(null)}>
          <div className="dialog__art"><Clip name={open.clip} play controls /></div>
          <p className="kicker">{open.kind} · {open.when}</p>
          <p>{open.summary}</p>
          {open.points && <ul className="points">{open.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          {open.stack && <ul className="tags">{open.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
          {open.url && <div className="row"><a className="btn" href={open.url} target="_blank" rel="noreferrer">Read it ↗</a></div>}
        </Dialog>
      )}
    </div>
  );
}
