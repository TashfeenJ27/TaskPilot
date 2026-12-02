import { describe, expect, it } from 'vitest';
import { boardReducer } from '../store/boardReducer';
import { createSeedBoard } from '../store/seed';
import { getBoardStats } from './stats';

const today = new Date(2026, 10, 12, 15);

describe('project statistics', () => {
  it('counts legacy columns by status rather than position and excludes completed tasks from overdue', () => {
    let board = createSeedBoard();
    for (const card of Object.values(board.cards)) delete card.dueDate;
    delete board.columns.done.status;
    delete board.columns.doing.status;
    board.cards.c5.dueDate = '2026-11-11';
    board.cards.c6.dueDate = '2026-11-12';
    board.cards.c8.dueDate = '2026-11-07';
    board.cards.c4.dueDate = '2026-02-30';
    board = boardReducer(board, { type: 'column/move', columnId: 'done', toIndex: 0 });

    expect(getBoardStats(board, today)).toEqual({ total: 9, completed: 2, inProgress: 2, overdue: 1, completion: 22 });
    board = boardReducer(board, { type: 'card/move', cardId: 'c5', toColumnId: 'done', toIndex: 0 });
    expect(getBoardStats(board, today)).toEqual({ total: 9, completed: 3, inProgress: 2, overdue: 0, completion: 33 });
    board = boardReducer(board, { type: 'column/setStatus', columnId: 'done', status: 'open' });
    expect(getBoardStats(board, today)).toEqual({ total: 9, completed: 0, inProgress: 2, overdue: 2, completion: 0 });
  });

  it('returns zero for an empty board', () => {
    const board = { ...createSeedBoard(), cards: {}, columns: {}, columnOrder: [] };
    expect(getBoardStats(board, today)).toEqual({ total: 0, completed: 0, inProgress: 0, overdue: 0, completion: 0 });
  });
});
