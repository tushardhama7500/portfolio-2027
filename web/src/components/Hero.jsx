import { useState } from 'react';
import { profile } from '../content.js';
import { LEVELS, useGame } from '../game.jsx';
import AnimatedName from './AnimatedName.jsx';
import { Badge, Rings } from './Shapes.jsx';

export default function Hero() {
  const { done, level, revealed, earn } = useGame();
  const started = done.has('start');
  const [value, setValue] = useState(0);
  const progress = started ? 100 : value;

  const slide = (next) => {
    setValue(next);
    if (next >= 96) {
      earn('start');
      setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 250);
    }
  };
  const release = () => !started && value < 96 && setValue(0);

  return (
    <div id="top" className="hero">
      <Rings progress={progress} />
      <p className="pill-dark">{profile.role} · Python · Go · AI evaluation</p>
      <AnimatedName name={profile.name} />
      <p className="hero__intro">{profile.intro} This portfolio is a game: every interaction earns XP and unlocks the next level.</p>

      <div className={started ? 'slider is-done' : 'slider'} style={{ '--p': progress / 100 }}>
        <span className="slider__text">{started ? 'Game on ✓' : 'Slide to start →'}</span>
        <Badge className="slider__knob">→</Badge>
        <input type="range" min="0" max="100" value={progress} disabled={started} aria-label="Slide to start"
          onChange={(e) => slide(Number(e.target.value))} onPointerUp={release} onBlur={release} />
      </div>
      <p className="hint">Drag the knob to the end, or use the arrow keys</p>

      <ul className="chips">
        {LEVELS.map((l, i) => {
          const open = revealed || level > i;
          return (
            <li key={l.id}>
              <a href={`#${l.id}`}>
                <i>0{i + 1}</i>
                <b>{l.title}</b>
                <small>{open ? 'Open' : `${l.xp} XP`}</small>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
