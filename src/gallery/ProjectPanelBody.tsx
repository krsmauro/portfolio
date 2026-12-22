import type { Project } from "../content/types";
import { PROJECT_SHOTS_CREDIT } from "../list/ProjectEntry";
import { ProjectLink } from "../list/ProjectLink";
import { Sections } from "../list/Sections";
import { Shots } from "../list/Shots";

type Props = {
  project: Project;
  titleId: string;
};

/** A project in the side panel, in the order a job uses, with the way to try it before the details. */
export function ProjectPanelBody({ project, titleId }: Props) {
  return (
    <>
      <p className="kicker">Side project · {project.year}</p>
      <h2 id={titleId}>{project.name}</h2>
      <p className="panel-role">{project.medium}</p>
      <p>{project.summary}</p>
      <ProjectLink href={project.href} />
      <Sections sections={project.sections} stack={project.stack} headingLevel={3} />
      <Shots shots={project.shots} credit={PROJECT_SHOTS_CREDIT} />
    </>
  );
}
