import type { Board } from '../types';

export const STORAGE_KEY = 'flowboard:board:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function isChecklist(value: unknown): boolean {
  return Array.isArray(value) && value.every((item: unknown) =>
    isRecord(item) && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.completed === 'boolean',
  ) && new Set(value.map((item) => item.id)).size === value.length;
}

/** Validates the shape of an unknown value well enough to safely render it. */
export function isBoard(value: unknown): value is Board {
  if (!isRecord(value)) return false;
  const b = value;
  if (b.version !== 1 || typeof b.title !== 'string') return false;
  const { columns, cards, labels } = b;
  if (!Array.isArray(b.columnOrder) || !isRecord(columns) || !isRecord(cards) || !Array.isArray(labels)) return false;
  if (!labels.every((label: unknown) => isRecord(label) && typeof label.id === 'string' &&
    typeof label.name === 'string' && typeof label.color === 'string')) return false;
  if (!Object.entries(cards).every(([id, card]) => isRecord(card) &&
    card.id === id && typeof card.title === 'string' && typeof card.description === 'string' &&
    typeof card.createdAt === 'number' && typeof card.priority === 'string' && ['low', 'medium', 'high'].includes(card.priority) &&
    Array.isArray(card.labelIds) && card.labelIds.every((label) => typeof label === 'string') &&
    (card.dueDate === undefined || typeof card.dueDate === 'string') &&
    (card.checklist === undefined || isChecklist(card.checklist)))) return false;
  const usedCards = new Set<string>();
  if (new Set(b.columnOrder).size !== b.columnOrder.length) return false;
  return b.columnOrder.every((id) => {
    if (typeof id !== 'string' || !Object.hasOwn(columns, id)) return false;
    const col = columns[id];
    return isRecord(col) && col.id === id && typeof col.title === 'string' &&
      (col.status === undefined || (typeof col.status === 'string' && ['open', 'in-progress', 'completed'].includes(col.status))) &&
      (col.wipLimit === undefined || typeof col.wipLimit === 'number') &&
      Array.isArray(col.cardIds) && col.cardIds.every((cid) => {
        if (typeof cid !== 'string' || !Object.hasOwn(cards, cid) || usedCards.has(cid)) return false;
        usedCards.add(cid);
        return true;
      });
  });
}

export function loadBoard(): Board | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isBoard(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveBoard(board: Board): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch {
    // Storage may be full or unavailable (private mode). The app keeps working in memory.
  }
}
