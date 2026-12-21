import type { About } from "../content/types";
import { Links } from "../list/Links";
import { Sections } from "../list/Sections";

type Props = {
  about: About;
  titleId: string;
};

/** Who Mauro is, then how this room was made. */
export function AboutPanelBody({ about, titleId }: Props) {
  return (
    <>
      <p className="kicker">About</p>
      <h2 id={titleId}>{about.name}</h2>
      <p className="panel-role">{about.headline}</p>
      <p>{about.lede}</p>
      <p>{about.education}</p>
      <Links links={about.links} />
      <Sections sections={about.sections} stack={about.stack} headingLevel={3} />
    </>
  );
}
