export interface SelectedTableSnapshot {
  id: string;
  code: string;
  name: string;
  zoneLabel: string;
}

const SELECTED_TABLE_KEY = 'digidreams-selected-table-v1';
export const TABLE_SELECTION_EVENT = 'digidreams:table-selected';

export function loadSelectedTable(): SelectedTableSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SELECTED_TABLE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SelectedTableSnapshot>;
    if (parsed && typeof parsed.code === 'string' && typeof parsed.name === 'string') {
      return {
        id: parsed.id ?? parsed.code.toLowerCase(),
        code: parsed.code,
        name: parsed.name,
        zoneLabel: parsed.zoneLabel ?? '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSelectedTable(table: SelectedTableSnapshot | null) {
  if (typeof window === 'undefined') return;
  try {
    if (table) {
      window.localStorage.setItem(SELECTED_TABLE_KEY, JSON.stringify(table));
    } else {
      window.localStorage.removeItem(SELECTED_TABLE_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(
    new CustomEvent<SelectedTableSnapshot | null>(TABLE_SELECTION_EVENT, { detail: table })
  );
}
