export type DueState = 'overdue' | 'today' | 'soon' | 'later';

export function localDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${String(date.getFullYear()).padStart(4, '0')}-${month}-${day}`;
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function parseDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00`);
  return localDateKey(date) === value ? date : undefined;
}

export function getDueState(dueDate: string, now = new Date()): DueState {
  const due = parseDate(dueDate);
  if (!due) return 'later';
  const diffDays = Math.round((due.getTime() - startOfDay(now)) / 86_400_000);
  if (diffDays < 0) return 'overdue';
  if (diffDays === 0) return 'today';
  if (diffDays <= 2) return 'soon';
  return 'later';
}

export function formatDueDate(dueDate: string, now = new Date()): string {
  const state = getDueState(dueDate, now);
  if (state === 'today') return 'Today';
  const date = parseDate(dueDate);
  if (!date) return 'Invalid date';
  const sameYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) });
}
