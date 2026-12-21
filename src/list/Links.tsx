import type { About } from "../content/types";

type Props = {
  links: About["links"];
};

/** LinkedIn and GitHub, as plain links. */
export function Links({ links }: Props) {
  return (
    <ul className="links">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
