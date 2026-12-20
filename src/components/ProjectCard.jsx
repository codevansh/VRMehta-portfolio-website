import { Link } from "react-router-dom";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card${project.featured ? " is-featured" : ""}`}
      style={{ "--card-order": index }}
    >
      <Link
        className={`project-art art-${project.tone}`}
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.title} details`}
      >
        <ProjectImage project={project} className="project-art-image" />
      </Link>
      <div className="project-body">
        <div className="project-meta">
          <p className="project-category">{project.category}</p>
          {project.featured && <span className="featured-label">Featured</span>}
        </div>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>
            View project details <span>↗</span>
          </Link>
          <span
            className={`status-label status-${project.status.toLowerCase().replaceAll(" ", "-")}`}
          >
            {project.status}
          </span>
        </div>
      </div>
    </article>
  );
}
