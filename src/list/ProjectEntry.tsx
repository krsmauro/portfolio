import type { Project } from "../content/types";
import { ProjectLink } from "./ProjectLink";
import { Sections } from "./Sections";
import { Shots } from "./Shots";

type Props = {
  project: Project;
};

export const PROJECT_SHOTS_CREDIT = "Screenshots from bracelets.maurokraus.com.";

/** A project of Mauro's own in the list, laid out like a job: a small picture, the year, what it is and how it's built. */
export function ProjectEntry({ project }: Props) {
  const titleId = `project-${project.id}`;
  return (
    <article className="entry" aria-labelledby={titleId}>
      <div className={`entry-logo ${project.logo.ground}`} aria-hidden="true">
        <img src={project.logo.src} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="entry-body">
        <p className="kicker">{project.year}</p>
        <h3 className="entry-title" id={titleId}>
          {project.name}
        </h3>
        <p className="entry-role">{project.medium}</p>
        <p>{project.summary}</p>
        <ProjectLink href={project.href} />
        <Sections sections={project.sections} stack={project.stack} headingLevel={4} />
        <details className="entry-shots">
          <summary>Screenshots ({project.shots.length})</summary>
          <Shots shots={project.shots} credit={PROJECT_SHOTS_CREDIT} />
        </details>
      </div>
    </article>
  );
}
