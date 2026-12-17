import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { INITIAL_TABLES, type CafeTable, type TableStatus, type TableZoneId } from '../data/tables';
import { loadSelectedTable, TABLE_SELECTION_EVENT } from '../utils/tableSelection';
import { LiveTablesContext } from './liveTablesStore';

const PEAK_SIMULATION_OVERRIDES: Record<string, { status: TableStatus; occupiedSeats: number }> = {
  '1': { status: 'occupied', occupiedSeats: 4 },
  '2': { status: 'occupied', occupiedSeats: 4 },
  '3': { status: 'occupied', occupiedSeats: 3 },
  '4': { status: 'occupied', occupiedSeats: 4 },
  '5': { status: 'occupied', occupiedSeats: 3 },
  '6': { status: 'booked', occupiedSeats: 0 },
  '7': { status: 'occupied', occupiedSeats: 4 },
  '8': { status: 'occupied', occupiedSeats: 4 },
  '9': { status: 'occupied', occupiedSeats: 6 },
  '10': { status: 'available', occupiedSeats: 0 },
  'Semi 01': { status: 'occupied', occupiedSeats: 3 },
  'Semi 02': { status: 'occupied', occupiedSeats: 4 },
  'Depan 01': { status: 'occupied', occupiedSeats: 2 },
  'Depan 02': { status: 'available', occupiedSeats: 0 },
  'Trotoar 01': { status: 'occupied', occupiedSeats: 3 },
  'Trotoar 02': { status: 'occupied', occupiedSeats: 4 },
  'Trotoar 03': { status: 'available', occupiedSeats: 0 },
};

export function LiveTablesProvider({ children }: { children: ReactNode }) {
  const [baseTables] = useState<CafeTable[]>(INITIAL_TABLES);
  const [activeZone, setActiveZone] = useState<TableZoneId>('all');
  const [selectedTableId, setSelectedTableId] = useState<string>(() => {
    const saved = loadSelectedTable()?.id;
    if (saved && INITIAL_TABLES.some((t) => t.id === saved)) return saved;
    return '1';
  });

  useEffect(() => {
    const onSync = () => {
      const saved = loadSelectedTable()?.id;
      if (saved && INITIAL_TABLES.some((t) => t.id === saved)) {
        setSelectedTableId(saved);
      }
    };
    window.addEventListener(TABLE_SELECTION_EVENT, onSync);
    return () => window.removeEventListener(TABLE_SELECTION_EVENT, onSync);
  }, []);
  const [simPeakMode, setSimPeakMode] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date>(() => new Date());
  const [isSyncing, setIsSyncing] = useState(false);

  const tables = useMemo<CafeTable[]>(() => {
    if (!simPeakMode) return baseTables;
    return baseTables.map((table) => {
      const override = PEAK_SIMULATION_OVERRIDES[table.id];
      return override ? { ...table, ...override } : table;
    });
  }, [baseTables, simPeakMode]);

  const filteredTables = useMemo(() => {
    if (activeZone === 'all') return tables;
    return tables.filter((t) => t.zone === activeZone);
  }, [tables, activeZone]);

  const selectedTable = useMemo(
    () => tables.find((t) => t.id === selectedTableId) ?? filteredTables[0] ?? tables[0],
    [tables, selectedTableId, filteredTables],
  );

  const stats = useMemo(() => {
    const total = tables.length;
    const available = tables.filter((t) => t.status === 'available').length;
    const occupied = tables.filter((t) => t.status === 'occupied').length;
    const booked = tables.filter((t) => t.status === 'booked').length;
    const totalSeats = tables.reduce((acc, t) => acc + t.capacity, 0);
    const availableSeats = tables.reduce(
      (acc, t) => acc + (t.status === 'available' ? t.capacity : Math.max(0, t.capacity - t.occupiedSeats)),
      0,
    );
    return { total, available, occupied, booked, totalSeats, availableSeats };
  }, [tables]);

  const syncTables = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    window.setTimeout(() => {
      setLastSyncedAt(new Date());
      setIsSyncing(false);
    }, 350);
  };

  return (
    <LiveTablesContext.Provider
      value={{
        tables,
        filteredTables,
        activeZone,
        setActiveZone,
        selectedTable,
        setSelectedTableId,
        simPeakMode,
        setSimPeakMode,
        stats,
        lastSyncedAt,
        isSyncing,
        syncTables,
      }}
    >
      {children}
    </LiveTablesContext.Provider>
  );
}
