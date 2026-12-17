import { createContext, useContext } from 'react';

export const RevealImmediateContext = createContext<boolean>(false);

export function useRevealImmediate() {
  return useContext(RevealImmediateContext);
}
