// A tiny terminal that answers questions about me.
import { useEffect, useRef, useState } from 'react';
import { profile, projects, skills, socials, terminalAnswers } from '../content.js';
import { useGame } from '../game.jsx';

const COMMANDS = {
  whoami: () => terminalAnswers.whoami,
  stack: () => skills.map((s) => `${s.group}: ${s.items.join(', ')}`),
  projects: () => projects.map((p) => `${p.name} - ${p.kind}`),
  ai: () => terminalAnswers.ai,
  contact: () => [profile.email, ...socials.map((s) => `${s.label}: ${s.url}`)],
  help: () => [`Commands: ${Object.keys(COMMANDS).join(', ')}, clear`],
};

// Prints an answer a few characters at a time.
function Typed({ lines, onGrow }) {
  const text = lines.join('\n');
  const [count, setCount] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0,
  );
  useEffect(() => {
    onGrow();
    if (count >= text.length) return undefined;
    const timer = setTimeout(() => setCount((c) => c + 3), 16);
    return () => clearTimeout(timer);
  }, [count, text, onGrow]);
  return <pre>{text.slice(0, count)}</pre>;
}

export default function Terminal() {
  const { earn } = useGame();
  const [history, setHistory] = useState(() => [{ id: 0, command: 'whoami', lines: COMMANDS.whoami() }]);
  const [value, setValue] = useState('');
  const nextId = useRef(1);
  const screen = useRef(null);
  const scroll = useRef(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }).current;

  const run = (input) => {
    const command = input.trim().toLowerCase();
    if (!command) return;
    setValue('');
    earn(`term:${command}`);
    if (command === 'clear') {
      setHistory([]);
      return;
    }
    const lines = Object.hasOwn(COMMANDS, command)
      ? COMMANDS[command]()
      : [`Unknown command: ${command}. Try "help".`];
    const id = nextId.current++;
    setHistory((h) => [...h, { id, command, lines }]);
  };

  return (
    <div className="term">
      <div className="term__bar">
        <span /><span /><span />
        <p>ask me anything (well, almost)</p>
      </div>
      <div className="term__screen" ref={screen} role="log" tabIndex={0} aria-label="Terminal output">
        {history.map((entry) => (
          <div key={entry.id}>
            <p className="term__prompt">$ {entry.command}</p>
            <Typed lines={entry.lines} onGrow={scroll} />
          </div>
        ))}
      </div>
      <form className="term__input" onSubmit={(e) => { e.preventDefault(); run(value); }}>
        <label htmlFor="term-input">$</label>
        <input
          id="term-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="type help and press Enter"
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
      <div className="term__chips">
        {Object.keys(COMMANDS).map((command) => (
          <button key={command} type="button" onClick={() => run(command)}>{command}</button>
        ))}
      </div>
    </div>
  );
}
