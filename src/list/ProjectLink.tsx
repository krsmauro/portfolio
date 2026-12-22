type Props = {
  href: string;
};

/** The way to a project that runs on the web, naming where it is. */
export function ProjectLink({ href }: Props) {
  return (
    <p className="project-link">
      <a href={href} target="_blank" rel="noreferrer">
        Try it at {new URL(href).host}
      </a>
    </p>
  );
}
