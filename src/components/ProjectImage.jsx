export default function ProjectImage({ project, className = "" }) {
  if (!project.image) {
    return (
      <div className={`${className} art-${project.tone}`} aria-hidden="true">
        <span className="art-index">PROJECT / ARTWORK</span>
        <span className="art-symbol">{project.icon}</span>
        <span className="art-caption">Screenshot coming soon</span>
        <span className="art-arrow">↗</span>
      </div>
    );
  }

  return (
    <div className={`${className} project-image art-${project.tone}`}>
      <img
        src={project.image}
        alt={`${project.title} application screenshot`}
        loading="lazy"
      />
      <span className="art-index">PROJECT / SCREENSHOT</span>
      <span className="art-arrow" aria-hidden="true">
        ↗
      </span>
    </div>
  );
}
