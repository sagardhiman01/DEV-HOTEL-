import { useState, useCallback, useRef, type ReactNode } from 'react';
import {
  ShortlistContext,
  type DeletedSnapshot,
  type ShortlistItem,
} from './shortlistCore';

const INITIAL_ITEMS: ShortlistItem[] = [
  {
    id: 'deluxe-ac',
    kind: 'Room',
    title: 'Deluxe AC Room',
    subtitle: 'Split inverter AC, King bed',
  },
  {
    id: 'd5',
    kind: 'Dish',
    title: 'Dev Family Thali',
    subtitle: 'Dev Café and Family Restaurant',
  },
];

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ShortlistItem[]>(INITIAL_ITEMS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastDeleted, setLastDeleted] = useState<DeletedSnapshot | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const clearUndoTimer = () => {
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  };

  const addItem = useCallback((item: ShortlistItem) => {
    setItems((prev) => {
      if (prev.some((existing) => existing.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.id === id);
      if (idx === -1) return prev;
      const removed = prev[idx];
      setLastDeleted({ item: removed, index: idx });
      clearUndoTimer();
      undoTimerRef.current = window.setTimeout(() => {
        setLastDeleted(null);
      }, 6000);
      return prev.filter((x) => x.id !== id);
    });
  }, []);

  const undoDelete = useCallback(() => {
    if (!lastDeleted) return;
    clearUndoTimer();
    const { item, index } = lastDeleted;
    setItems((prev) => {
      if (prev.some((x) => x.id === item.id)) return prev;
      const copy = [...prev];
      const targetIndex = Math.min(index, copy.length);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
    setLastDeleted(null);
  }, [lastDeleted]);

  const dismissUndo = useCallback(() => {
    clearUndoTimer();
    setLastDeleted(null);
  }, []);

  const reorderItems = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    setItems((prev) => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.length ||
        toIndex >= prev.length
      ) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  const hasItem = useCallback(
    (id: string) => items.some((x) => x.id === id),
    [items],
  );

  return (
    <ShortlistContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        removeItem,
        reorderItems,
        undoDelete,
        dismissUndo,
        lastDeleted,
        hasItem,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}
