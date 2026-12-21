import type { Section } from "../content/types";

type Props = {
  sections: Section[];
  /** Left out when empty. */
  stack: string[];
  /** 3 inside the gallery's panel (title is h2), 4 in the list (title is h3). */
  headingLevel: 3 | 4;
};

/** The titled lists of a job or of the about text, then the stack. */
export function Sections({ sections, stack, headingLevel }: Props) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  return (
    <div className="details">
      {sections.map((section) => (
        <section key={section.heading}>
          <Heading>{section.heading}</Heading>
          <ul>
            {section.items.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
      {stack.length > 0 ? (
        <section>
          <Heading>Stack</Heading>
          <p>{stack.join(" · ")}</p>
        </section>
      ) : null}
    </div>
  );
}
