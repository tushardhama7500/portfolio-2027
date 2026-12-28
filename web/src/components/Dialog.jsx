import { useEffect, useRef } from 'react';

export default function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} className="dialog" aria-label={title} onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div>
        <button type="button" className="round dialog__close" aria-label="Close" onClick={() => ref.current.close()}>✕</button>
        <h3>{title}</h3>
        {children}
      </div>
    </dialog>
  );
}
