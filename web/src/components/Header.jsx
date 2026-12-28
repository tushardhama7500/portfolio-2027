import { useEffect, useState } from 'react';
import { profile } from '../content.js';
import { LEVELS, useGame } from '../game.jsx';
import { Badge } from './Shapes.jsx';

export default function Header() {
  const { xp, level, earn } = useGame();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [menu, setMenu] = useState(false);
  const next = LEVELS[level];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* the toggle still works for this visit */
    }
  }, [theme]);

  const shuffle = () => {
    document.documentElement.style.setProperty('--hue', Math.floor(Math.random() * 360));
    earn('palette');
  };

  return (
    <header className="header">
      <a className="brand" href="#top">
        <Badge>{profile.initials}</Badge>
        <b>{profile.name}</b>
      </a>

      <div className="xp">
        <Badge color="var(--c2)" ink="#fff">{level}</Badge>
        <div>
          <p>
            <b>{xp}</b> XP
            <small>{next ? `${next.title} at ${next.xp} XP` : 'All levels unlocked'}</small>
          </p>
          <ol aria-label={`Level ${level} of ${LEVELS.length}`}>
            {LEVELS.map((l, i) => {
              const from = i ? LEVELS[i - 1].xp : 0;
              const fill = Math.min(Math.max((xp - from) / (l.xp - from), 0), 1);
              return <li key={l.id} style={{ '--fill': `${fill * 100}%` }} />;
            })}
          </ol>
        </div>
      </div>

      <div className="tools">
        <button type="button" className="dots" onClick={shuffle} aria-label="Shuffle the colour palette" title="Shuffle the palette">
          {[1, 2, 3, 4, 5].map((n) => <span key={n} style={{ background: `var(--c${n})` }} />)}
        </button>
        <button type="button" className="round shuffle" aria-label="Shuffle colours" onClick={shuffle}>⤨</button>
        <button type="button" className="round" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); earn('theme'); }}>
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button type="button" className="round" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        {menu && (
          <nav className="menu" aria-label="Sections">
            {[...LEVELS, { id: 'contact', title: 'Contact' }].map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)}>{l.title}</a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
          </nav>
        )}
      </div>
    </header>
  );
}
