import { useContext } from 'react';
import { LiveTablesContext } from '../context/liveTablesStore';

export function useLiveTables() {
  const ctx = useContext(LiveTablesContext);
  if (!ctx) {
    throw new Error('useLiveTables must be used inside LiveTablesProvider');
  }
  return ctx;
}
