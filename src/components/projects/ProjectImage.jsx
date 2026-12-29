import ProjectScreenshot from './ProjectScreenshot';

export default function ProjectImage({ project, priority = false }) {
  const { images, screenshots, title, category } = project;

  if (!images && !screenshots?.length) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-default/60 surface flex items-center justify-center text-muted text-sm">
        <span>{title} preview</span>
      </div>
    );
  }

  return (
    <div className="group/img relative overflow-hidden rounded-xl border border-default/60 surface">
      <ProjectScreenshot
        project={project}
        alt={`${title} - ${category} application preview`}
        loading={priority ? 'eager' : 'lazy'}
        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
        className="aspect-video w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
      />

      {/* Subtle bottom gradient for contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/img:opacity-100"
        aria-hidden="true"
      />
    </div>
  );
}
