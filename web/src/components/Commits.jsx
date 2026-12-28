import { useState } from 'react';
import { byMonth, languagesOf, sum, yearsOf } from '../activity.js';
import { useGame } from '../game.jsx';
import YearBar from './YearBar.jsx';

const color = (i) => `var(--c${(i % 6) + 1})`;

// A stack of coins drawn as SVG: one coin per commit.
function Stack({ counts, languages, per }) {
  const coins = languages.flatMap((lang, i) => Array.from({ length: Math.ceil((counts[lang] || 0) / per) }, () => color(i)));
  const height = coins.length * 9 + 22;
  return (
    <svg viewBox={`0 0 80 ${height}`} style={{ height: `${height / 16}rem` }} aria-hidden="true">
      {coins.map((fill, n) => {
        const y = height - 14 - n * 9;
        return (
          <g key={n} className="coin" style={{ animationDelay: `${n * 25}ms` }}>
            <path d={`M4 ${y - 7}v7a36 11 0 0 0 72 0v-7z`} fill={fill} />
            <path d={`M4 ${y - 7}v7a36 11 0 0 0 72 0v-7z`} fill="#000" opacity=".3" />
            <ellipse cx="40" cy={y - 7} rx="36" ry="11" fill={fill} />
            {n === coins.length - 1 && <ellipse cx="40" cy={y - 7} rx="22" ry="6" fill="none" stroke="#00000040" strokeWidth="2" />}
          </g>
        );
      })}
    </svg>
  );
}

export default function Commits({ activity }) {
  const { earn } = useGame();
  const [picked, setPicked] = useState(null);
  const [table, setTable] = useState(false);
  const [hover, setHover] = useState(null);
  const { data, failed } = activity;
  if (!data) return <p className="muted">{failed ? 'Commit data is unavailable right now.' : 'Loading from GitHub…'}</p>;

  const { months, live } = data;
  const years = yearsOf(months);
  const year = picked ?? years.at(-1);
  const languages = languagesOf(months);
  const all = year === 'all';

  // One year shows its twelve months. "All years" shows one stack per year.
  const columns = all
    ? years.map((y) => {
        const rows = byMonth(months, y);
        const counts = {};
        languages.forEach((l) => { counts[l] = rows.reduce((n, r) => n + (r.counts[l] || 0), 0); });
        return { label: y, counts, total: sum(counts) };
      })
    : byMonth(months, year);

  const total = columns.reduce((n, c) => n + c.total, 0);
  const best = columns.reduce((a, b) => (b.total > a.total ? b : a));
  const active = columns.filter((c) => c.total).length;
  const previous = all ? 0 : byMonth(months, String(Number(year) - 1)).reduce((n, c) => n + c.total, 0);
  const change = previous ? Math.round(((total - previous) / previous) * 100) : null;
  const per = Math.max(1, Math.ceil(Math.max(...columns.map((c) => c.total)) / 24));
  const shown = columns.find((c) => c.label === hover);

  const choose = (y) => {
    setPicked(y);
    setHover(null);
    earn(`commits:${y}`);
  };

  return (
    <>
      <p className={live ? 'source source--live' : 'source'}>{live ? 'Live data · GitHub API' : 'Saved copy · GitHub unreachable'}</p>
      <YearBar years={years} year={year} onYear={choose} table={table} onTable={() => setTable(!table)} />
      <dl className="stats">
        <div><dt>Commits</dt><dd>{total}</dd></div>
        <div><dt>{all ? 'Active years' : 'Active months'}</dt><dd>{active}</dd></div>
        <div><dt>{all ? 'Best year' : 'Best month'}</dt><dd>{best.label}</dd><dd className="stats__note">{best.total} commits</dd></div>
        <div>
          <dt>{all ? 'Languages' : `vs ${year - 1}`}</dt>
          <dd>{all ? languages.length : change === null ? 'New' : `${change > 0 ? '+' : ''}${change}%`}</dd>
        </div>
      </dl>

      <div className="panel chart">
        {table ? (
          <table>
            <thead><tr><th scope="col">{all ? 'Year' : 'Month'}</th>{languages.map((l) => <th key={l} scope="col">{l}</th>)}<th scope="col">Total</th></tr></thead>
            <tbody>
              {columns.map((c) => (
                <tr key={c.label}><th scope="row">{c.label}</th>{languages.map((l) => <td key={l}>{c.counts[l] || 0}</td>)}<td>{c.total}</td></tr>
              ))}
            </tbody>
          </table>
        ) : (
          <>
            <div className="chart__head">
              <p className="kicker"><span className="coin-key" /> 1 coin = {per === 1 ? '1 commit' : `up to ${per} commits`}</p>
              <p className="muted" aria-live="polite">
                {shown ? `${shown.label}: ${shown.total} commits${shown.total ? ` · ${Object.entries(shown.counts).filter(([, n]) => n).map(([l, n]) => `${l} ${n}`).join(', ')}` : ''}` : 'Hover or focus a stack for its details'}
              </p>
            </div>
            <div className="chart__stacks">
              {columns.map((c) => (
                <button key={`${year}-${c.label}`} type="button" aria-label={`${c.label}: ${c.total} commits`}
                  onPointerEnter={() => { setHover(c.label); if (c.total) earn('stack'); }}
                  onFocus={() => { setHover(c.label); if (c.total) earn('stack'); }}>
                  <Stack counts={c.counts} languages={languages} per={per} />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
