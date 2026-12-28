import { useState } from 'react';
import { projects } from '../content.js';
import { useGame } from '../game.jsx';
import Dialog from './Dialog.jsx';
import ProjectArt from './ProjectArt.jsx';
import { Badge } from './Shapes.jsx';
import Thumb from './Thumb.jsx';

function Card({ project, wide, onOpen }) {
  const { done, earn } = useGame();
  const [focused, setFocused] = useState(false);
  const [burst, setBurst] = useState(false);

  const hover = () => {
    const id = `hover:${project.name}`;
    if (done.has(id)) return;
    earn(id);
    setBurst(true);
  };

  return (
    <article className={wide ? 'card card--wide' : 'card'}>
      {burst && (
        <span className="burst" aria-hidden="true" onAnimationEnd={() => setBurst(false)}>
          <Badge>+10xp</Badge>
          <small>Hover project thumbnails</small>
        </span>
      )}
      <Thumb name={project.name} active={focused} onEnter={hover} onClick={onOpen}>
        {wide && <span className="tag">✦ Featured</span>}
      </Thumb>
      <div className="card__body">
        <p className="card__year">{project.year}</p>
        <h3>{project.name}</h3>
        <p className="muted">{project.kind}</p>
        <ul className="tags">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <button type="button" className="card__open" onClick={onOpen}
          onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)} onBlur={() => setFocused(false)}>
          Case study<span className="sr-only">: {project.name}</span> <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const { earn } = useGame();
  const [open, setOpen] = useState(null);
  const show = (project) => {
    setOpen(project);
    earn(`case:${project.name}`);
  };

  return (
    <>
      <div className="grid">
        {projects.map((p, i) => <Card key={p.name} project={p} wide={i < 2} onOpen={() => show(p)} />)}
      </div>
      {open && (
        <Dialog title={open.name} onClose={() => setOpen(null)}>
          <div className="dialog__art"><ProjectArt name={open.name} /></div>
          <p className="kicker">{open.kind} · {open.year}</p>
          <p>{open.description}</p>
          <ul className="tags">{open.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="row">
            <a className="btn btn--soft" href={open.repo} target="_blank" rel="noreferrer">Code ↗</a>
            {open.demo && <a className="btn" href={open.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
          </div>
        </Dialog>
      )}
    </>
  );
}
