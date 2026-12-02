import type { Board, Card, Column, ColumnStatus } from '../types';
import { getDueState } from './date';

export function getColumnStatus(column: Column): ColumnStatus {
  if (column.status) return column.status;
  const title = column.title.trim().toLowerCase();
  if (column.id === 'done' || ['done', 'completed', 'complete'].includes(title)) return 'completed';
  if (column.id === 'doing' || ['doing', 'in progress', 'in-progress'].includes(title)) return 'in-progress';
  return 'open';
}

export function isOverdue(card: Card, status: ColumnStatus, now = new Date()): boolean {
  return status !== 'completed' && Boolean(card.dueDate && getDueState(card.dueDate, now) === 'overdue');
}

export function getBoardStats(board: Board, now = new Date()) {
  const stats = { total: 0, completed: 0, inProgress: 0, overdue: 0, completion: 0 };
  for (const id of board.columnOrder) {
    const column = board.columns[id];
    const status = getColumnStatus(column);
    stats.total += column.cardIds.length;
    if (status === 'completed') stats.completed += column.cardIds.length;
    if (status === 'in-progress') stats.inProgress += column.cardIds.length;
    stats.overdue += column.cardIds.filter((cardId) => isOverdue(board.cards[cardId], status, now)).length;
  }
  stats.completion = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
  return stats;
}
