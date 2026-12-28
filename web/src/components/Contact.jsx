import { useState } from 'react';
import { profile, socials } from '../content.js';
import { LEVELS, MAX_XP, QUESTS, useGame } from '../game.jsx';
import Dialog from './Dialog.jsx';
import { wavy } from './Shapes.jsx';

export default function Contact({ onQuests }) {
  const { xp, level, done, reset } = useGame();
  const [copied, setCopied] = useState(false);
  const [writing, setWriting] = useState(false);
  // A mailto: link alone does nothing on computers without an email app, so offer webmail too.
  const to = encodeURIComponent(profile.email);
  const composers = [
    { label: 'Gmail', url: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}` },
    { label: 'Outlook', url: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}` },
    { label: 'Email app on this device', url: `mailto:${profile.email}` },
  ];
  const quests = QUESTS.flatMap((q) => q.ids);
  const [user, domain] = profile.email.split('@');
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <section id="contact" className="level contact" aria-labelledby="contact-title">
      <div className="level__head">
        <div>
          <p className="kicker">Game over?</p>
          <h2 id="contact-title">Let’s build<br />together</h2>
        </div>
        <p className="level__note">Backend systems in Python and Go, and AI task evaluation. Tell me about your project.</p>
      </div>
      <div className="contact__grid">
        <div className="mail">
          <p className="kicker">Say hello</p>
          <p className="mail__address">{user}<wbr />@{domain}</p>
          <div className="row">
            <button type="button" className="btn btn--bright" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy my email'}</button>
            <button type="button" className="btn btn--ink" onClick={() => setWriting(true)}>Write an email</button>
          </div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path d={wavy(40, 6, 11)} fill="var(--c4)" stroke="var(--ink-on-bright)" strokeWidth="4" />
          </svg>
        </div>
        <div>
          <ul className="list">
            {[...socials, { label: 'Resume', url: profile.resume, handle: 'PDF' }].map((s) => (
              <li key={s.label}>
                <a className="linkrow" href={s.url} target="_blank" rel="noreferrer">
                  <b>{s.label}</b>
                  <small>{s.handle}</small>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="panel run">
            <p className="kicker">Your run</p>
            <p className="coins__total">{xp}<small> / {MAX_XP} XP</small></p>
            <progress max={MAX_XP} value={xp} aria-label="Total progress" />
            <dl>
              <div><dt>Level</dt><dd>{level} / {LEVELS.length}</dd></div>
              <div><dt>Quests</dt><dd>{done.size} / {quests.length}</dd></div>
              <div><dt>Status</dt><dd>{done.size === quests.length ? 'Completed' : 'Playing'}</dd></div>
            </dl>
            <div className="row">
              <button type="button" className="btn btn--soft" onClick={onQuests}>Quest log</button>
              <button type="button" className="btn" onClick={reset}>Reset progress</button>
            </div>
          </div>
        </div>
      </div>
      {writing && (
        <Dialog title="Write an email" onClose={() => setWriting(false)}>
          <p className="muted">To {profile.email}</p>
          <ul className="list">
            {composers.map((c) => (
              <li key={c.label}>
                <a className="linkrow" href={c.url} target={c.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <b>{c.label}</b>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Dialog>
      )}
    </section>
  );
}
