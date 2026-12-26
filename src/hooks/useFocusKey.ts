import { useCallback, useState } from 'react';

export function useFocusKey<T extends string | number = string>() {
  const [focused, setFocused] = useState<T | null>(null);
  const isFocused = useCallback((key: T) => focused === key, [focused]);
  const bind = useCallback((key: T) => ({
    onFocus: () => setFocused(key),
    onBlur: () => setFocused((f) => (f === key ? null : f)),
  }), []);
  return { focused, setFocused, isFocused, bind };
}
