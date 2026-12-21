import type { Project } from "../content/types";
import { ProjectDetails } from "./ProjectDetails";

type Props = {
  project: Project;
  number: number;
};

export function ProjectEntry({ project, number }: Props) {
  const titleId = `project-${project.id}`;
  return (
    <article className="entry" aria-labelledby={titleId}>
      <p className="entry-number" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </p>
      <div className="entry-body">
        <p className="kicker">{project.role}</p>
        <h3 className="entry-title" id={titleId}>
          {project.title}
        </h3>
        <p>{project.summary}</p>
        <ProjectDetails project={project} headingLevel={4} />
      </div>
    </article>
  );
}
