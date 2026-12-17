import { createContext } from 'react';
import type { CafeTable, TableZoneId } from '../data/tables';

export interface LiveTablesStats {
  total: number;
  available: number;
  occupied: number;
  booked: number;
  totalSeats: number;
  availableSeats: number;
}

export interface LiveTablesContextValue {
  tables: CafeTable[];
  filteredTables: CafeTable[];
  activeZone: TableZoneId;
  setActiveZone: (zone: TableZoneId) => void;
  selectedTable: CafeTable;
  setSelectedTableId: (id: string) => void;
  simPeakMode: boolean;
  setSimPeakMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  stats: LiveTablesStats;
  lastSyncedAt: Date;
  isSyncing: boolean;
  syncTables: () => void;
}

export const LiveTablesContext = createContext<LiveTablesContextValue | null>(null);
