import { useEffect, useState } from 'react';

export function useApi(path) {
  const [state, setState] = useState({ data: null, failed: false });
  useEffect(() => {
    const controller = new AbortController();
    fetch(path, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => setState({ data, failed: false }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, failed: true });
      });
    return () => controller.abort();
  }, [path]);
  return state;
}
