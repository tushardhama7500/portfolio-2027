import { LEVELS, QUESTS, useGame } from '../game.jsx';
import { Badge } from './Shapes.jsx';
import Title from './Title.jsx';
import Words from './Words.jsx';

export const COLORS = ['var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];

export default function Level({ number, kicker, note, onQuests, children }) {
  const { xp, level, revealed, reveal } = useGame();
  const info = LEVELS[number - 1];
  const locked = !revealed && level < number;
  const color = COLORS[number - 1];
  const ink = number === 1 ? '#fff' : 'var(--ink-on-bright)';

  return (
    <section id={info.id} className="level" aria-labelledby={`${info.id}-title`}>
      <div className="level__head">
        <div>
          <p className="level__kicker">
            <Badge color={color} ink={ink}>0{number}</Badge>
            Level 0{number} · {kicker}
          </p>
          <Title id={`${info.id}-title`} text={info.title} />
        </div>
        <Words className="level__note" text={note} />
      </div>

      <div className={locked ? 'level__body is-locked' : 'level__body'}>
        <div className="level__content" inert={locked}>{children}</div>
        {locked && (
          <div className="lock">
            <Badge color={color} ink={ink}>🔒</Badge>
            <p className="kicker">Level 0{number} · Locked</p>
            <h3>{info.title}</h3>
            <p>Earn <b>{info.xp - xp} XP</b> more to unlock this level.</p>
            <progress max={info.xp} value={xp} aria-label="Progress to this level" />
            <p className="kicker">{xp} / {info.xp} XP</p>
            <p className="hint">{info.hint}</p>
            <div className="row">
              <button type="button" className="btn btn--soft" onClick={onQuests}>How to earn XP</button>
              <button type="button" className="btn" onClick={reveal}>Reveal all levels</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function QuestLog() {
  const { done } = useGame();
  return (
    <ul className="quests">
      {QUESTS.map((q) => {
        const count = q.ids.filter((id) => done.has(id)).length;
        return (
          <li key={q.label} className={count === q.ids.length ? 'is-done' : ''}>
            <span>{q.label}</span>
            <small>{count}/{q.ids.length} · {q.xp} XP each</small>
          </li>
        );
      })}
    </ul>
  );
}
