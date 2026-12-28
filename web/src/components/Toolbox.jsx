import { skills } from '../content.js';
import Terminal from './Terminal.jsx';
import Title from './Title.jsx';

// Two groups of skills to each scrolling row.
const rows = [0, 2, 4].map((i) => skills.slice(i, i + 2).flatMap((group) => group.items));

// The list is repeated so the row can loop without a gap. Only the first copy is read aloud.
function Row({ items, reverse, color }) {
  return (
    <div className={reverse ? 'marquee marquee--reverse' : 'marquee'}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {items.map((item) => <li key={item}><i style={{ background: color }} />{item}</li>)}
        </ul>
      ))}
    </div>
  );
}

export default function Toolbox() {
  return (
    <section id="toolbox" className="level" aria-labelledby="toolbox-title">
      <div className="level__head">
        <div>
          <p className="kicker">Bonus round</p>
          <Title id="toolbox-title" text="Toolbox" />
        </div>
        <p className="level__note">The tools I use, and a terminal to ask about me.</p>
      </div>
      <div className="marquees">
        {rows.map((items, i) => <Row key={i} items={items} reverse={i === 1} color={`var(--c${i + 2})`} />)}
      </div>
      <Terminal />
    </section>
  );
}
