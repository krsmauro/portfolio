import { type Ref, useRef } from "react";
import { about } from "../content/about";
import { bracelets } from "../content/bracelets";
import { jobs } from "../content/jobs";
import { paintings } from "../content/paintings";
import { Intro } from "./Intro";
import { JobEntry } from "./JobEntry";
import { Links } from "./Links";
import { PaintingEntry } from "./PaintingEntry";
import { ProjectEntry } from "./ProjectEntry";
import { Sections } from "./Sections";
import { useListReveal } from "./useListReveal";

type Props = {
  isHidden: boolean;
  canShowGallery: boolean;
  onOpenGallery: () => void;
  openButtonRef: Ref<HTMLButtonElement>;
};

/** Every job, the project and every painting as plain HTML. It needs no WebGL. */
export function ListView({ isHidden, canShowGallery, onOpenGallery, openButtonRef }: Props) {
  const root = useRef<HTMLElement>(null);
  useListReveal(root, isHidden);
  return (
    <main ref={root} className="list" hidden={isHidden}>
      <Intro canShowGallery={canShowGallery} onOpenGallery={onOpenGallery} openButtonRef={openButtonRef} />
      <section aria-labelledby="work">
        <h2 className="section-title" id="work">
          Work
        </h2>
        {jobs.map((job) => (
          <JobEntry key={job.id} job={job} />
        ))}
        <p className="education">{about.education}</p>
      </section>
      <section aria-labelledby="side-project">
        <h2 className="section-title" id="side-project">
          Side project
        </h2>
        <ProjectEntry project={bracelets} />
      </section>
      <section aria-labelledby="paintings">
        <h2 className="section-title" id="paintings">
          Paintings
        </h2>
        <ul className="paintings">
          {paintings.map((painting) => (
            <PaintingEntry key={painting.id} painting={painting} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="colophon" className="colophon">
        <h2 className="section-title" id="colophon">
          This site
        </h2>
        <Sections sections={about.sections} stack={about.stack} headingLevel={4} />
      </section>
      <footer className="list-footer">
        <Links links={about.links} />
      </footer>
    </main>
  );
}
