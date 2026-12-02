import type { CSSProperties } from 'react';
import type { Card, ColumnStatus, Label } from '../types';
import { formatDueDate, getDueState } from '../utils/date';
import { CalendarIcon, TextIcon } from './Icons';

interface Props {
  card: Card;
  labels: Label[];
  overlay?: boolean;
  status?: ColumnStatus;
}

const PRIORITY_TEXT = { low: 'Low', medium: 'Medium', high: 'High' } as const;

/** Pure presentational card, shared by the sortable card and the drag overlay. */
export function CardView({ card, labels, overlay, status = 'open' }: Props) {
  const cardLabels = card.labelIds
    .map((id) => labels.find((l) => l.id === id))
    .filter((l): l is Label => Boolean(l));
  const checked = card.checklist?.filter((item) => item.completed).length ?? 0;
  const checklistTotal = card.checklist?.length ?? 0;
  const dueState = card.dueDate && status !== 'completed' ? getDueState(card.dueDate) : 'later';

  return (
    <div className={`card${overlay ? ' card--overlay' : ''}`} data-priority={card.priority}>
      {cardLabels.length > 0 && (
        <div className="card__labels">
          {cardLabels.map((label) => (
            <span key={label.id} className="label-pill" style={{ '--label': label.color } as CSSProperties}>
              {label.name}
            </span>
          ))}
        </div>
      )}
      <p className="card__title">{card.title}</p>
      {checklistTotal > 0 && (
        <div className="card__checklist">
          <progress aria-label="Checklist progress" value={checked} max={checklistTotal} />
          <span>{checked}/{checklistTotal}</span>
        </div>
      )}
      <div className="card__meta">
        <span className={`priority priority--${card.priority}`} title={`${PRIORITY_TEXT[card.priority]} priority`}>
          <span className="priority__dot" />
          {PRIORITY_TEXT[card.priority]}
        </span>
        {card.dueDate && (
          <span className={`due due--${dueState}`} title={`Due ${card.dueDate}`}>
            <CalendarIcon size={13} />
            {dueState === 'overdue' && 'Overdue · '}
            {formatDueDate(card.dueDate)}
          </span>
        )}
        {card.description && (
          <span className="card__has-desc" title="Has description">
            <TextIcon size={13} />
          </span>
        )}
      </div>
    </div>
  );
}
