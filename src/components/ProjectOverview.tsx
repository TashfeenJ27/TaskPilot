import type { getBoardStats } from '../utils/stats';

export function ProjectOverview({ stats }: { stats: ReturnType<typeof getBoardStats> }) {
  return (
    <dl className="project-stats">
      <div><dt>Total tasks</dt><dd>{stats.total}</dd></div>
      <div data-tone="green"><dt>Completed</dt><dd>{stats.completed}</dd></div>
      <div data-tone="blue"><dt>In progress</dt><dd>{stats.inProgress}</dd></div>
      <div data-tone="red"><dt>Overdue</dt><dd>{stats.overdue}</dd></div>
      <div className="project-stats__completion">
        <dt>Completion</dt>
        <dd>{stats.completion}%</dd>
        <progress aria-label="Project completion" value={stats.completion} max={100} />
      </div>
    </dl>
  );
}
