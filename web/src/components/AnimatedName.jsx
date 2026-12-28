// Letters rise in one by one, then hop when the pointer passes over them.
export default function AnimatedName({ name }) {
  let index = 0;
  return (
    <h1 className="name" aria-label={name}>
      {name.split(' ').map((word, w) => (
        <span key={word} className={w ? 'name__word name__word--accent' : 'name__word'} aria-hidden="true">
          {[...word].map((letter, i) => (
            <span key={i} className="name__slot" style={{ '--i': index++ }}>
              <span className="name__letter">{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
