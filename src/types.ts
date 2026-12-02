export type Priority = 'low' | 'medium' | 'high';
export type ColumnStatus = 'open' | 'in-progress' | 'completed';

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Card {
  id: string;
  title: string;
  description: string;
  labelIds: string[];
  priority: Priority;
  dueDate?: string; // ISO date, yyyy-mm-dd
  createdAt: number;
  checklist?: ChecklistItem[];
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
  wipLimit?: number;
  status?: ColumnStatus;
}

export interface Board {
  version: 1;
  title: string;
  columnOrder: string[];
  columns: Record<string, Column>;
  cards: Record<string, Card>;
  labels: Label[];
}

export interface Filters {
  query: string;
  labelIds: string[];
  priority: Priority | 'all';
}
