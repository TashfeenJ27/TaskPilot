import { beforeEach, describe, expect, it } from 'vitest';
import { createSeedBoard } from './seed';
import { STORAGE_KEY, isBoard, loadBoard, saveBoard } from './storage';

describe('storage', () => {
  beforeEach(() => localStorage.clear());

  it('round-trips a board through localStorage', () => {
    const board = createSeedBoard();
    saveBoard(board);
    expect(loadBoard()).toEqual(board);
  });

  it('returns null for missing or corrupt data', () => {
    expect(loadBoard()).toBeNull();
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadBoard()).toBeNull();
  });

  it('loads an original version 1 board without status or checklist fields', () => {
    const original = createSeedBoard();
    Object.values(original.columns).forEach((column) => delete column.status);
    Object.values(original.cards).forEach((card) => delete card.checklist);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(original));
    expect(loadBoard()).toEqual(original);
  });

  it('rejects invalid imported checklist completion values', () => {
    const board = createSeedBoard();
    const invalid = { ...board.cards.c1, checklist: [{ id: 'item', title: 'Review', completed: 'no' }] };
    expect(isBoard({ ...board, cards: { ...board.cards, c1: invalid } })).toBe(false);
  });

  it('rejects boards that reference unknown cards', () => {
    const board = createSeedBoard();
    board.columns.todo.cardIds.push('ghost');
    expect(isBoard(board)).toBe(false);
    expect(isBoard({ hello: 'world' })).toBe(false);
  });
});
