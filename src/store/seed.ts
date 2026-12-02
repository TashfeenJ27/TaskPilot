import type { Board, Card, Label } from '../types';
import { localDateKey } from '../utils/date';

export const DEFAULT_LABELS: Label[] = [
  { id: 'lbl_feature', name: 'Feature', color: '#3659dc' },
  { id: 'lbl_bug', name: 'Bug', color: '#ef4444' },
  { id: 'lbl_design', name: 'Design', color: '#ec4899' },
  { id: 'lbl_research', name: 'Research', color: '#f59e0b' },
  { id: 'lbl_docs', name: 'Docs', color: '#10b981' },
  { id: 'lbl_infra', name: 'Infra', color: '#0ea5e9' },
];

function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return localDateKey(d);
}

/** Demo board shown on first visit so the app looks alive right away. */
export function createSeedBoard(): Board {
  const now = Date.now();
  const raw: Array<[string, string, Omit<Card, 'id' | 'createdAt'>]> = [
    ['backlog', 'c1', { title: 'Offline sync with service worker', description: 'Cache the app shell so the board loads without a network connection.', labelIds: ['lbl_feature', 'lbl_infra'], priority: 'medium' }],
    ['backlog', 'c2', { title: 'Profile large roadmap boards', description: 'Capture render and drag timings on a synthetic 500-task board. Use the results to prioritize release follow-ups.', labelIds: ['lbl_research', 'lbl_infra'], priority: 'low' }],
    ['backlog', 'c3', { title: 'Card cover images', description: 'Prototype treatment for design references and check how long titles wrap alongside the cover.', labelIds: ['lbl_design'], priority: 'low' }],
    ['todo', 'c4', { title: 'Keyboard shortcuts cheat sheet', description: 'Press `?` to open an overlay listing every shortcut.', labelIds: ['lbl_feature', 'lbl_docs'], priority: 'medium', dueDate: daysFromNow(5) }],
    ['todo', 'c5', { title: 'Fix card flicker on fast drag', description: 'Reproduce the Safari jump on a touch device and verify the final drop position after the fix.', labelIds: ['lbl_bug'], priority: 'high', dueDate: daysFromNow(-1) }],
    ['doing', 'c6', {
      title: 'Polish dark mode palette',
      description: 'Raise contrast of muted text and borders to meet WCAG AA.',
      labelIds: ['lbl_design'], priority: 'medium', dueDate: daysFromNow(2),
      checklist: [
        { id: 'palette-tokens', title: 'Update color tokens', completed: true },
        { id: 'palette-contrast', title: 'Check contrast in task cards', completed: false },
        { id: 'palette-focus', title: 'Review keyboard focus states', completed: false },
      ],
    }],
    ['doing', 'c7', {
      title: 'Export board as JSON',
      description: 'Verify a board can be backed up and restored in a fresh browser profile.',
      labelIds: ['lbl_feature', 'lbl_docs'], priority: 'high', dueDate: daysFromNow(1),
      checklist: [
        { id: 'export-file', title: 'Download the board file', completed: true },
        { id: 'export-restore', title: 'Restore the file in a clean profile', completed: false },
      ],
    }],
    ['done', 'c8', { title: 'Drag & drop between columns', description: 'Mouse, touch and keyboard support via dnd-kit.', labelIds: ['lbl_feature'], priority: 'high', dueDate: daysFromNow(-2) }],
    ['done', 'c9', { title: 'Set up CI and GitHub Pages', description: 'Typecheck, lint and test on every PR; deploy on merge.', labelIds: ['lbl_infra'], priority: 'medium' }],
  ];

  const columns: Board['columns'] = {
    backlog: { id: 'backlog', title: 'Backlog', cardIds: [] },
    todo: { id: 'todo', title: 'To Do', cardIds: [] },
    doing: { id: 'doing', title: 'In Progress', cardIds: [], status: 'in-progress', wipLimit: 3 },
    done: { id: 'done', title: 'Done', cardIds: [], status: 'completed' },
  };
  const cards: Board['cards'] = {};
  raw.forEach(([columnId, id, data], i) => {
    cards[id] = { ...data, id, createdAt: now - (raw.length - i) * 60_000 };
    columns[columnId].cardIds.push(id);
  });

  return {
    version: 1,
    title: 'Product Launch',
    columnOrder: ['backlog', 'todo', 'doing', 'done'],
    columns,
    cards,
    labels: DEFAULT_LABELS,
  };
}
