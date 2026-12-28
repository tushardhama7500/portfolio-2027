// A paragraph whose words fade in one after another when it comes into view.
import { useEffect, useRef, useState } from 'react';

export default function Words({ className = '', text }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true), { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <p ref={ref} className={`words ${shown ? 'is-shown ' : ''}${className}`}>
      {text.split(' ').map((word, i) => (
        <span key={i} style={{ '--i': i }}>{word} </span>
      ))}
    </p>
  );
}
