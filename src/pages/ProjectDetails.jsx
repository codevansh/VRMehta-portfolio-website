import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { projects } from '../data/projects'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <>
    <Navbar />
    <main className="not-found section-shell">
      <p className="eyebrow">PROJECT NOT FOUND</p>
      <h1>That page wandered off.</h1>
      <p>The project may have moved or the link may be incomplete.</p>
      <Link className="button button-dark" to="/#projects">Back to projects <span>↗</span></Link>
    </main>
  </>
  return <>
    <Navbar />
    <main className="detail-page">
      <div className="detail-top section-shell">
        <Link className="back-link" to="/#projects">← Back to projects</Link>
        <p className="eyebrow">
          <span className="eyebrow-line" />{project.category.toUpperCase()}
        </p>
        <h1>{project.title}
          <span>.</span>
        </h1>
        <p className="detail-lede">{project.description}</p>
        <div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      </div>
      <div className={`detail-banner art-${project.tone}`}>
        <span className="art-index">PROJECT / VANSH MEHTA</span>
        <span className="art-symbol">{project.icon}</span>
        <span className="art-caption">{project.eyebrow}</span>
        <span className="art-arrow">↗</span>
      </div><div className="detail-content section-shell"><div className="detail-overview"><p className="eyebrow">THE PROJECT</p><h2>{project.overview}</h2><a className="button button-dark" href="https://github.com/" target="_blank" rel="noreferrer">Explore on GitHub <span>↗</span></a></div><div className="detail-sections"><article><p className="eyebrow">01 / THE CHALLENGE</p><h3>Problem statement</h3><p>{project.problem}</p></article><article><p className="eyebrow">02 / THE INTENTION</p><h3>Objectives</h3><ul>{project.objectives.map(item => <li key={item}>{item}</li>)}</ul></article><article><p className="eyebrow">03 / THE BUILD</p><h3>Implementation &amp; key features</h3><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul><div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></article><article><p className="eyebrow">04 / MY ROLE</p><h3>My contribution</h3><p>{project.contribution}</p></article></div></div><div className="detail-end section-shell"><Link className="button button-light" to="/#projects">← Back to all projects</Link><a className="text-link" href="https://github.com/" target="_blank" rel="noreferrer">GitHub repository <span>↗</span></a></div></main><footer className="detail-footer"><span>VANSH MEHTA</span><span>MADE WITH CURIOSITY · © {new Date().getFullYear()}</span></footer>
  </>
}
