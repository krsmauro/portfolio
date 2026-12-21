import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  onExit: () => void;
};

type State = { hasFailed: boolean };

/**
 * The 3D code arrives over the network, and WebGL can fail on some GPUs.
 * When either happens, say so and offer the list, instead of a blank screen.
 */
export class GalleryErrorBoundary extends Component<Props, State> {
  state: State = { hasFailed: false };

  static getDerivedStateFromError(): State {
    return { hasFailed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("gallery_failed", error);
  }

  render() {
    if (!this.state.hasFailed) return this.props.children;
    return (
      <div className="gallery-message" role="alert">
        <p>The gallery couldn't open on this device. Everything in it is also in the list.</p>
        <button type="button" className="button" onClick={this.props.onExit}>
          Back to the list
        </button>
      </div>
    );
  }
}
