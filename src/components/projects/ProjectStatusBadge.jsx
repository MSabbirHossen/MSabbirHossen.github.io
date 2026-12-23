const statusStyles = {
  Completed: 'bg-accent-success/10 text-accent-success',
  'In Progress': 'bg-accent-warning/10 text-accent-warning',
  Planned: 'bg-accent-secondary/10 text-accent-secondary',
  Archived: 'border border-default bg-surface/70 text-muted',
};

export default function ProjectStatusBadge({ status }) {
  if (!status) return null;

  return (
    <span
      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
        statusStyles[status] ?? 'border border-default bg-surface/70 text-muted'
      }`}
    >
      {status}
    </span>
  );
}
