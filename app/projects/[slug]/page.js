import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../../data/projects";
import ProjectGallery from "./ProjectGallery";
import "./project.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const project = projects.find((item) => item.slug === params.slug);

  return project
    ? { title: `${project.title} | Oscar Deb`, description: project.summary }
    : { title: "Project | Oscar Deb" };
}

function renderOverview(overview, links) {
  let position = 0;
  const content = [];

  links.forEach((link) => {
    const linkStart = overview.indexOf(link.text, position);
    if (linkStart === -1) {
      throw new Error(`Overview link text not found: ${link.text}`);
    }

    content.push(overview.slice(position, linkStart));
    content.push(
      <a
        className="project-page__overview-link"
        href={link.url}
        key={link.url}
        target="_blank"
        rel="noreferrer"
      >
        {link.text}
      </a>
    );
    position = linkStart + link.text.length;
  });

  content.push(overview.slice(position));
  return content;
}

export default function ProjectPage({ params }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="project-page container 
    ">
    {/* section*/}
      <Link className="project-page__back" href="/#work-title">
        <FiArrowLeft aria-hidden="true" />
        <span>Back to projects</span>
      </Link>

      <header className="project-page__header">
        <p className="project-page__eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="project-page__summary">{project.summary}</p>
      </header>

      <ProjectGallery
        images={project.gallery || [{ src: project.image, alt: project.alt }]}
        title={project.title}
        category={project.category}
        summary={project.summary}
      />

      <div className="project-page__content">
        <section className="project-page__overview">
          <p className="project-page__eyebrow">Project overview</p>
          <h2>{project.overviewHeading}</h2>
          <p>{renderOverview(project.overview, project.overviewLinks)}</p>
          {project.sources?.length > 0 && (
            <div className="project-page__sources">
              {project.sources.map((source) => (
                <a
                  className="project-page__repository"
                  href={source.url}
                  key={`${source.label}-${source.url}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {source.label} <FiArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </section>

        <aside className="project-page__details">
          <div>
            <h2>Key work</h2>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Tools & technologies</h2>
            <ul className="project-page__technology-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}