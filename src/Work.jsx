import { useRef } from 'react';
import { ProjectArt, projects } from './projects.jsx';

function ProjectCard({ project }) {
  const Card = project.url ? 'a' : 'article';
  const titleId = `project-title-${project.slug}`;
  const descriptionId = `project-description-${project.slug}`;

  return (
    <Card
      {...(project.url ? { href: project.url, target: '_blank', rel: 'noreferrer' } : { tabIndex: 0 })}
      className="project-card"
      id={`project-${project.slug}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <div className="project-title"><h3 id={titleId}>{project.title}</h3></div>
      <ProjectArt project={project} />
      <div className="project-details">
        <p className="project-category">{project.category}</p>
        <p className="project-description" id={descriptionId}>{project.description}</p>
        {project.url && <span className="project-link">Visit game website ↗</span>}
      </div>
    </Card>
  );
}

export default function Work() {
  const cursor = useRef(null);

  function hideCursor(event) {
    delete event.currentTarget.dataset.workCursor;
  }

  function moveCursor(event) {
    if (event.pointerType !== 'mouse' || !event.target.closest('.project-card')) {
      hideCursor(event);
      return;
    }

    const marker = cursor.current;
    marker.style.setProperty('--cursor-x', `${event.clientX}px`);
    marker.style.setProperty('--cursor-y', `${event.clientY}px`);
    marker.toggleAttribute('data-flip-x', event.clientX > document.documentElement.clientWidth - 100);
    marker.toggleAttribute('data-flip-y', event.clientY > window.innerHeight - 48);
    event.currentTarget.dataset.workCursor = 'active';
  }

  return (
    <section
      className="work section"
      id="work"
      aria-labelledby="work-title"
      onPointerMove={moveCursor}
      onPointerLeave={hideCursor}
      onPointerCancel={hideCursor}
    >
      <div className="work-inner container">
        <div className="section-heading work-heading">
          <h2 id="work-title">Latest work</h2>
          <a
            className="work-all"
            href="https://sophiyashrestha.notion.site/Sophiya-Shrestha-3bc719b2f8c980a3a584e24f3705af6c"
            target="_blank"
            rel="noreferrer"
          >
            View all projects
            <svg className="project-arrow-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M6 18 18 6M8 6h10v10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <div className="project-list">
          {projects.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
      <div ref={cursor} className="work-cursor" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M1 1l6 19 4.2-7.4 8.2-2.2L1 1Z" />
        </svg>
        <span>Sophiya</span>
      </div>
    </section>
  );
}
