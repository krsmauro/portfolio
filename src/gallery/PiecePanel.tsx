import { useEffect, useId, useRef, type CSSProperties } from "react";
import { PANEL } from "./logic/panel";
import { PaintingPanelBody } from "./PaintingPanelBody";
import type { PieceContent } from "./pieces";
import { ProjectPanelBody } from "./ProjectPanelBody";
import "./panel.css";

type Props = {
  content: PieceContent;
  /** Must keep the same identity between renders, or the dialog reopens. */
  onClose: () => void;
};

// The camera frames the work in the space this panel leaves free (see PANEL).
const panelSize = {
  "--panel-width": `${PANEL.sideWidth}px`,
  "--panel-height": `${PANEL.bottomFraction * 100}dvh`,
} as CSSProperties;

/**
 * The case study or painting label, in a native modal dialog: it traps focus,
 * closes with Escape, and gives focus back to where it was.
 */
export function PiecePanel({ content, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    // The close event arrives a task later. A dialog that is open again by
    // then (StrictMode runs this effect twice) was not closed by the visitor.
    const handleClose = () => {
      if (!element.open) onClose();
    };
    element.addEventListener("close", handleClose);
    element.showModal();
    return () => {
      element.removeEventListener("close", handleClose);
      element.close();
    };
  }, [onClose]);

  return (
    <dialog ref={dialog} className="panel" aria-labelledby={titleId} style={panelSize}>
      <button type="button" className="panel-close" onClick={() => dialog.current?.close()}>
        Close
      </button>
      {content.kind === "project" ? (
        <ProjectPanelBody project={content.project} number={content.number} titleId={titleId} />
      ) : (
        <PaintingPanelBody painting={content.painting} titleId={titleId} />
      )}
    </dialog>
  );
}
