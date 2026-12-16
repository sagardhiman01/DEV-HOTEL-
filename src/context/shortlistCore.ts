import { createContext, useContext } from 'react';

export interface ShortlistItem {
  id: string;
  kind: 'Room' | 'Dish';
  title: string;
  subtitle: string;
}

export interface DeletedSnapshot {
  item: ShortlistItem;
  index: number;
}

export interface ShortlistContextValue {
  items: ShortlistItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: ShortlistItem) => void;
  removeItem: (id: string) => void;
  reorderItems: (fromIndex: number, toIndex: number) => void;
  undoDelete: () => void;
  dismissUndo: () => void;
  lastDeleted: DeletedSnapshot | null;
  hasItem: (id: string) => boolean;
}

export const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function useShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used inside ShortlistProvider');
  }
  return ctx;
}
