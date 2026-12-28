import { useState } from 'react';
import { byMonth, languagesOf, yearsOf } from '../activity.js';
import { projects } from '../content.js';
import { useGame } from '../game.jsx';
import { useApi } from '../hooks.js';
import YearBar from './YearBar.jsx';

const format = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const color = (i) => `var(--c${(i % 6) + 1})`;

// Twelve rays, one per month. Every dot is a commit, coloured by language.
function Radial({ rows, languages, visible, month, onMonth }) {
  const busiest = Math.max(1, ...rows.map((r) => r.total));
  const per = Math.max(1, Math.ceil(busiest / 45));
  const total = rows.reduce((n, r) => n + visible.reduce((m, l) => m + (r.counts[l] || 0), 0), 0);
  return (
    <svg className="radial" viewBox="-200 -200 400 400" role="group" aria-label="Commits by month">
      <circle r="52" className="radial__ring" />
      <circle r="160" className="radial__ring" />
      {rows.map((row, i) => {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const dots = languages.flatMap((lang, l) => (visible.includes(lang)
          ? Array.from({ length: Math.ceil((row.counts[lang] || 0) / per) }, () => color(l))
          : []));
        return (
          <g key={row.label} className={month === null || month === i ? 'ray' : 'ray is-dim'} tabIndex="0"
            role="button" aria-label={`${row.label}: ${row.total} commits`}
            onPointerEnter={() => onMonth(i)} onPointerLeave={() => onMonth(null)}
            onFocus={() => onMonth(i)} onBlur={() => onMonth(null)}>
            <path d="M52 -15L160 -44L160 44L52 15Z" fill="transparent" transform={`rotate(${(angle * 180) / Math.PI})`} />
            {dots.map((fill, n) => {
              // Dots fill the ray three across, moving outwards.
              const radius = 64 + Math.floor(n / 3) * 11;
              const side = ((n % 3) - 1) * 11;
              return (
                <circle key={n} className="dot" r="4.8" fill={fill} style={{ animationDelay: `${n * 20}ms` }}
                  cx={radius * Math.cos(angle) - side * Math.sin(angle)}
                  cy={radius * Math.sin(angle) + side * Math.cos(angle)} />
              );
            })}
            <text x={180 * Math.cos(angle)} y={180 * Math.sin(angle) + 3}>{row.label.toUpperCase()}</text>
          </g>
        );
      })}
      <text className="radial__total" y="5">{total}</text>
      <text className="radial__unit" y="22">COMMITS</text>
    </svg>
  );
}

export default function OpenSource({ activity }) {
  const { earn } = useGame();
  const articles = useApi('/api/articles');
  const [picked, setPicked] = useState(null);
  const [hidden, setHidden] = useState([]);
  const [month, setMonth] = useState(null);
  const [table, setTable] = useState(false);
  const { data, failed } = activity;

  let chart = <p className="muted">{failed ? 'Commit data is unavailable right now.' : 'Loading from GitHub…'}</p>;
  if (data) {
    const years = yearsOf(data.months);
    const year = picked ?? years.at(-1);
    const languages = languagesOf(data.months);
    const visible = languages.filter((l) => !hidden.includes(l));
    const rows = byMonth(data.months, year);
    const count = (lang, list) => list.reduce((n, r) => n + (r.counts[lang] || 0), 0);
    const scope = month === null ? rows : [rows[month]];
    const max = Math.max(1, ...languages.map((l) => count(l, scope)));

    chart = (
      <>
        <YearBar years={years} year={year} onYear={(y) => { setPicked(y); setMonth(null); earn(`commits:${y}`); }}
          table={table} onTable={() => setTable(!table)} />
        <div className="filters">
          {languages.map((l, i) => (
            <button key={l} type="button" className="filter" aria-pressed={!hidden.includes(l)}
              style={{ '--chip': color(i), '--ink': i % 6 < 2 || i % 6 === 5 ? '#fff' : '#141414' }}
              onClick={() => {
                setHidden(hidden.includes(l) ? hidden.filter((h) => h !== l) : [...hidden, l]);
                earn('filter');
              }}>
              {l} <b>{count(l, rows)}</b>
            </button>
          ))}
        </div>
        {table ? (
          <div className="panel chart">
            <table>
              <thead><tr><th scope="col">Month</th>{visible.map((l) => <th key={l} scope="col">{l}</th>)}</tr></thead>
              <tbody>{rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th>{visible.map((l) => <td key={l}>{r.counts[l] || 0}</td>)}</tr>)}</tbody>
            </table>
          </div>
        ) : (
          <div className="columns">
            <Radial rows={rows} languages={languages} visible={visible} month={month} onMonth={setMonth} />
            <div>
              <div className="panel details">
                <h3>{year === 'all' ? 'All years' : year} · {month === null ? 'all months' : rows[month].label}</h3>
                <ul>
                  {languages.map((l, i) => (
                    <li key={l}>
                      <span>{l}</span>
                      <b>{count(l, scope)}</b>
                      <i><i style={{ width: `${(count(l, scope) / max) * 100}%`, background: color(i) }} /></i>
                    </li>
                  ))}
                </ul>
                <p className="hint">Point at a ray, or tab through the months.</p>
              </div>
              <p className="kicker">Featured repositories · @tushardhama7500</p>
              <ul className="list">
                {projects.slice(0, 2).map((p) => (
                  <li key={p.name}>
                    <a className="repo" href={p.repo} target="_blank" rel="noreferrer">
                      <b>{p.name}</b>
                      <span className="muted">{p.description}</span>
                      <small>{p.stack[0]}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      {chart}
      <p className="kicker writing">Writing on Medium</p>
      {!articles.data && <p className="muted">{articles.failed ? 'Articles are unavailable right now.' : 'Loading…'}</p>}
      <ul className="list">
        {articles.data?.articles.map((a) => (
          <li key={a.url}>
            <a className="linkrow" href={a.url} target="_blank" rel="noreferrer">
              <b>{a.title}</b>
              <small>{format.format(new Date(a.date))}</small>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
