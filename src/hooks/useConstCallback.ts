import { useRef, useState } from 'react';

/** https://stackoverflow.com/questions/65890278/why-cant-usecallback-always-return-the-same-ref */
export function useConstCallback<
  T extends ((...args: any[]) => unknown) | undefined | null
>(callback: NonNullable<T>): T {
  const callbackRef = useRef<NonNullable<T>>(callback || null);
  // callbackRef.current = callback;
  return useState(
    () =>
      (...args: any[]) =>
        callbackRef.current(...args)
  )[0] as T;
}
