// A heading whose letters rise into place when it scrolls into view.
import { useEffect, useRef, useState } from 'react';

export default function Title({ id, text }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true), { threshold: 0.4 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  let i = 0;
  return (
    <h2 ref={ref} id={id} className={shown ? 'title is-shown' : 'title'} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="title__word" aria-hidden="true">
          {[...word].map((letter, n) => <span key={n} style={{ '--i': i++ }}>{letter}</span>)}
        </span>
      ))}
    </h2>
  );
}
