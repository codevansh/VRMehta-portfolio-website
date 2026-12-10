import { Link } from 'react-router-dom'

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card" style={{ '--card-order': index }}>
      <Link className={`project-art art-${project.tone}`} to={`/projects/${project.slug}`} aria-label={`View ${project.title} details`}>
        <span className="art-index">PROJECT / {String(index + 1).padStart(2, '0')}</span>
        <span className="art-symbol">{project.icon}</span>
        <span className="art-caption">{project.eyebrow}</span>
        <span className="art-arrow">↗</span>
      </Link>
      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-row">
          {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <div className="project-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>
            View details <span>↗</span>
          </Link>
          <a className="icon-link" href="https://github.com/" target="_blank" rel="noreferrer" aria-label={`Find ${project.title} on GitHub`}>
            GH ↗
          </a>
        </div>
      </div>
    </article>
  )
}
