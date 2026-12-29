// Shared by ProjectDetails (runtime) and scripts/generate-project-pages.mjs (build).
export function getProjectMeta(project, website) {
  const siteUrl = website.replace(/\/$/, '');

  return {
    title: `${project.title} | Projects | Md. Sabbir Hossen`,
    description:
      project.overview.length > 160 ? `${project.overview.slice(0, 157)}...` : project.overview,
    url: `${siteUrl}/projects/${project.id}`,
    image: `${siteUrl}${project.screenshots?.[0] ?? '/og-image.png'}`,
  };
}
