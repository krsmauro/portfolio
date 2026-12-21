import type { Project } from "../content/types";

type Props = {
  project: Project;
  /** 3 inside the gallery's panel (title is h2), 4 in the list (title is h3). */
  headingLevel: 3 | 4;
};

/** What was built, the decisions, the hardest part and the stack. Empty parts are left out. */
export function ProjectDetails({ project, headingLevel }: Props) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  return (
    <div className="details">
      <section>
        <Heading>What I built</Heading>
        <ul>
          {project.built.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      {project.decisions.length > 0 ? (
        <section>
          <Heading>Decisions</Heading>
          <ul>
            {project.decisions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {project.hardest ? (
        <section>
          <Heading>Hardest part</Heading>
          <p>{project.hardest}</p>
        </section>
      ) : null}
      <section>
        <Heading>Stack</Heading>
        <p>{project.stack.join(" · ")}</p>
      </section>
    </div>
  );
}
