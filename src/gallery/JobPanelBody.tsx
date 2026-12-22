import type { Job } from "../content/types";
import { SHOTS_CREDIT } from "../list/JobEntry";
import { Sections } from "../list/Sections";
import { Shots } from "../list/Shots";

type Props = {
  job: Job;
  titleId: string;
};

/** A job in the side panel, in the same order for every job; screenshots, when there are any, come last. */
export function JobPanelBody({ job, titleId }: Props) {
  return (
    <>
      <p className="kicker">Work · {job.period}</p>
      <h2 id={titleId}>{job.company}</h2>
      <p className="panel-role">{job.role}</p>
      {job.via ? <p className="panel-via">{job.via}</p> : null}
      <p>{job.summary}</p>
      <Sections sections={job.sections} stack={job.stack} headingLevel={3} />
      {job.shots.length > 0 ? <Shots shots={job.shots} credit={SHOTS_CREDIT} /> : null}
    </>
  );
}
