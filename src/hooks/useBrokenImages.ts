import { useCallback, useState } from 'react';

export function useBrokenImages() {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const markBroken = useCallback((key: string) => {
    setBroken((p) => (p[key] ? p : { ...p, [key]: true }));
  }, []);

  const isBroken = useCallback((key: string) => !!broken[key], [broken]);

  return { isBroken, markBroken };
}
