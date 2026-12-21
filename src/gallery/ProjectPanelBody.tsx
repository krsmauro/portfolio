import type { Project } from "../content/types";
import { ProjectDetails } from "../list/ProjectDetails";

type Props = {
  project: Project;
  number: number;
  titleId: string;
};

export function ProjectPanelBody({ project, number, titleId }: Props) {
  return (
    <>
      <p className="kicker">Project {String(number).padStart(2, "0")}</p>
      <h2 id={titleId}>{project.title}</h2>
      <p className="panel-role">{project.role}</p>
      <p>{project.summary}</p>
      <ProjectDetails project={project} headingLevel={3} />
    </>
  );
}
