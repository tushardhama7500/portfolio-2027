import { skills } from '../content.js';
import Terminal from './Terminal.jsx';
import Title from './Title.jsx';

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
      <div className="toolbox">
        <dl className="panel skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd><ul className="tags">{s.items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
        <Terminal />
      </div>
    </section>
  );
}
