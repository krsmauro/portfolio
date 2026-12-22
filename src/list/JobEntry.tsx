import type { Job } from "../content/types";
import { Sections } from "./Sections";
import { Shots } from "./Shots";

type Props = {
  job: Job;
};

export const SHOTS_CREDIT = "Screenshots from legalware.ai, with demo data.";

/** One job in the list: its logo, dates, role, what was done there and the stack. Screenshots fold away. */
export function JobEntry({ job }: Props) {
  const titleId = `job-${job.id}`;
  return (
    <article className="entry" aria-labelledby={titleId}>
      <div className={`entry-logo ${job.logo?.ground ?? "none"}`} aria-hidden="true">
        {job.logo ? <img src={job.logo.src} alt="" loading="lazy" decoding="async" /> : null}
      </div>
      <div className="entry-body">
        <p className="kicker">{job.period}</p>
        <h3 className="entry-title" id={titleId}>
          {job.company}
        </h3>
        <p className="entry-role">{job.role}</p>
        {job.via ? <p className="entry-via">{job.via}</p> : null}
        <p>{job.summary}</p>
        <Sections sections={job.sections} stack={job.stack} headingLevel={4} />
        {job.shots.length > 0 ? (
          <details className="entry-shots">
            <summary>Screenshots ({job.shots.length})</summary>
            <Shots shots={job.shots} credit={SHOTS_CREDIT} />
          </details>
        ) : null}
      </div>
    </article>
  );
}
