// The portfolio is a small game: interactions earn XP and XP unlocks levels.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { projects, timeline } from './content.js';

export const LEVELS = [
  { id: 'projects', title: 'Projects', xp: 100, hint: 'Slide the control at the top all the way to start the game.' },
  { id: 'timeline', title: 'Timeline', xp: 240, hint: 'Hover the project cards, open case studies and play with the palette.' },
  { id: 'commits', title: 'Commits', xp: 400, hint: 'Travel through the timeline and open its cards.' },
  { id: 'open-source', title: 'Open source', xp: 600, hint: 'Flip through the years of commits and hover the coin stacks.' },
];

const years = [...new Set(timeline.map((item) => item.year))];

// Every quest can be completed once. The XP of each is listed here.
export const QUESTS = [
  { label: 'Slide to start', xp: 100, ids: ['start'] },
  { label: 'Hover a project card', xp: 10, ids: projects.map((p) => `hover:${p.name}`) },
  { label: 'Open a case study', xp: 40, ids: projects.map((p) => `case:${p.name}`) },
  { label: 'Shuffle the palette', xp: 20, ids: ['palette'] },
  { label: 'Switch the theme', xp: 20, ids: ['theme'] },
  { label: 'Visit a chapter of the timeline', xp: 40, ids: years.map((y) => `year:${y}`) },
  { label: 'Open a timeline card', xp: 20, ids: timeline.map((t) => `card:${t.title}`) },
  { label: 'Explore a year of commits', xp: 20, ids: ['2023', '2024', '2025', '2026', 'all'].map((y) => `commits:${y}`) },
  { label: 'Inspect a coin stack', xp: 20, ids: ['stack'] },
  { label: 'Filter by language', xp: 20, ids: ['filter'] },
  { label: 'Run a terminal command', xp: 20, ids: ['whoami', 'stack', 'projects', 'ai', 'contact', 'help'].map((c) => `term:${c}`) },
];

const VALUES = new Map(QUESTS.flatMap((q) => q.ids.map((id) => [id, q.xp])));
export const MAX_XP = [...VALUES.values()].reduce((a, b) => a + b, 0);
const KEY = 'portfolio-run';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return { done: saved.done.filter((id) => VALUES.has(id)), revealed: Boolean(saved.revealed) };
  } catch {
    return { done: [], revealed: false };
  }
}

const Game = createContext(null);
export const useGame = () => useContext(Game);

export function GameProvider({ children }) {
  const [run, setRun] = useState(load);
  const [toast, setToast] = useState(null);
  const done = useRef(new Set(run.done));
  const [unlocked, setUnlocked] = useState(null);
  const reached = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(run));
    } catch {
      /* without storage the run just isn't remembered */
    }
  }, [run]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 1400);
    return () => clearTimeout(timer);
  }, [toast]);

  const earn = useCallback((id) => {
    if (!VALUES.has(id) || done.current.has(id)) return;
    done.current.add(id);
    setRun((r) => ({ ...r, done: [...done.current] }));
    setToast({ id, xp: VALUES.get(id) });
  }, []);

  const reveal = useCallback(() => setRun((r) => ({ ...r, revealed: true })), []);
  const reset = useCallback(() => {
    done.current.clear();
    setRun({ done: [], revealed: false });
    scrollTo({ top: 0 });
  }, []);

  // Announce a level the moment its XP is reached (not when a saved run is restored).
  useEffect(() => {
    const xp = run.done.reduce((sum, id) => sum + VALUES.get(id), 0);
    const level = LEVELS.filter((l) => xp >= l.xp).length;
    if (reached.current !== null && level > reached.current) setUnlocked(level);
    reached.current = level;
  }, [run]);

  useEffect(() => {
    if (!unlocked) return undefined;
    const timer = setTimeout(() => setUnlocked(null), 3500);
    return () => clearTimeout(timer);
  }, [unlocked]);

  const value = useMemo(() => {
    const xp = run.done.reduce((sum, id) => sum + VALUES.get(id), 0);
    return {
      xp,
      done: new Set(run.done),
      revealed: run.revealed,
      level: LEVELS.filter((l) => xp >= l.xp).length,
      earn,
      reveal,
      reset,
    };
  }, [run, earn, reveal, reset]);

  return (
    <Game.Provider value={value}>
      {children}
      <div className="toast" role="status">{toast && <span key={toast.id}>+{toast.xp} XP</span>}</div>
      <div className="levelup" role="status">
        {unlocked && (
          <a key={unlocked} href={`#${LEVELS[unlocked - 1].id}`} style={{ '--level': `var(--c${unlocked + 1})` }}>
            <small>Level 0{unlocked} unlocked</small>
            <b>{LEVELS[unlocked - 1].title}</b>
            <span>Jump there →</span>
          </a>
        )}
      </div>
    </Game.Provider>
  );
}
