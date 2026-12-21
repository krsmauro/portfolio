import type { Ref } from "react";
import { paintings } from "../content/paintings";
import { projects } from "../content/projects";
import { Intro } from "./Intro";
import { PaintingEntry } from "./PaintingEntry";
import { ProjectEntry } from "./ProjectEntry";

type Props = {
  isHidden: boolean;
  canEnterGallery: boolean;
  onEnterGallery: () => void;
  onPrefetchGallery: () => void;
  enterButtonRef: Ref<HTMLButtonElement>;
};

/** Every project and painting as plain HTML. It loads first and needs no WebGL. */
export function ListView({ isHidden, canEnterGallery, onEnterGallery, onPrefetchGallery, enterButtonRef }: Props) {
  return (
    <main className="list" hidden={isHidden}>
      <Intro
        canEnterGallery={canEnterGallery}
        onEnterGallery={onEnterGallery}
        onPrefetchGallery={onPrefetchGallery}
        enterButtonRef={enterButtonRef}
      />
      <section aria-labelledby="work">
        <h2 className="section-title" id="work">
          Work
        </h2>
        {projects.map((project, i) => (
          <ProjectEntry key={project.id} project={project} number={i + 1} />
        ))}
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
      <footer className="list-footer">
        <a href="https://github.com/krsmauro">github.com/krsmauro</a>
      </footer>
    </main>
  );
}
