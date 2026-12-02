import { useState } from 'react';
import type { Board, Card } from '../types';
import { localDateKey } from '../utils/date';
import { getColumnStatus, isOverdue } from '../utils/stats';

interface Props {
  board: Board;
  visibleCards: Record<string, Card[]>;
  onOpen: (id: string) => void;
}

export function CalendarView({ board, visibleCards, onOpen }: Props) {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const today = localDateKey(new Date());
  const dates = new Map<string, { card: Card; columnId: string }[]>();
  for (const columnId of board.columnOrder) {
    for (const card of visibleCards[columnId]) {
      if (!card.dueDate) continue;
      const tasks = dates.get(card.dueDate) ?? [];
      tasks.push({ card, columnId });
      dates.set(card.dueDate, tasks);
    }
  }

  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const days = Array.from({ length: dayCount }, (_, index) => new Date(year, monthIndex, index + 1));
  const monthLabel = month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const weekdays = Array.from({ length: 7 }, (_, index) =>
    new Date(2024, 0, 7 + index).toLocaleDateString(undefined, { weekday: 'short' }),
  );
  const hasTasks = days.some((day) => dates.has(localDateKey(day)));

  return (
    <main className="calendar" aria-label="Task calendar">
      <div className="calendar__header">
        <h2 aria-live="polite">{monthLabel}</h2>
        <div className="calendar__controls">
          <button type="button" className="btn btn--ghost" onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}>Previous</button>
          <button type="button" className="btn btn--ghost" onClick={() => {
            const now = new Date();
            setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
          }}>Today</button>
          <button type="button" className="btn btn--ghost" onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}>Next</button>
        </div>
      </div>
      {!hasTasks && <p className="calendar__empty">No scheduled tasks this month.</p>}
      <div className="calendar__grid">
        {weekdays.map((weekday) => <span key={weekday} className="calendar__weekday">{weekday}</span>)}
        {days.map((day, index) => {
          const date = localDateKey(day);
          const tasks = dates.get(date) ?? [];
          return (
            <section
              className="calendar__day"
              key={date}
              style={index === 0 ? { gridColumnStart: day.getDay() + 1 } : undefined}
              aria-label={day.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            >
              <time dateTime={date} aria-current={date === today ? 'date' : undefined}>{day.getDate()}</time>
              <span className="calendar__day-label">{day.toLocaleDateString(undefined, { weekday: 'short' })}</span>
              {tasks.map(({ card, columnId }) => {
                const column = board.columns[columnId];
                const overdue = isOverdue(card, getColumnStatus(column));
                return (
                  <button className="calendar__task" type="button" key={card.id} onClick={() => onOpen(card.id)} data-overdue={overdue}>
                    <span>{card.title}</span>
                    <small>{overdue ? 'Overdue' : column.title}</small>
                  </button>
                );
              })}
            </section>
          );
        })}
      </div>
    </main>
  );
}
