import { FaCalendarAlt, FaClock, FaUser } from 'react-icons/fa';

export default function ProjectMeta({ project }) {
  const { year, role, duration } = project;

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      {year && (
        <span className="flex items-center gap-2 text-secondary">
          <FaCalendarAlt aria-hidden="true" />
          {year}
        </span>
      )}

      {role && (
        <span className="flex items-center gap-2 text-secondary">
          <FaUser aria-hidden="true" />
          {role}
        </span>
      )}

      {duration && (
        <span className="flex items-center gap-2 text-secondary">
          <FaClock aria-hidden="true" />
          {duration}
        </span>
      )}
    </div>
  );
}
