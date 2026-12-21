import { useEffect, useState } from "react";
import { SRGBColorSpace, VideoTexture } from "three";

/**
 * A muted, looping video as a texture. It starts downloading only once the
 * room is on screen, so it never holds up the loading bar. Until it plays (or
 * if the browser refuses to autoplay, as iOS Low Power Mode does) this
 * returns null and the caller shows the poster frame.
 */
export function useLoopingVideo(src: string): VideoTexture | null {
  const [texture, setTexture] = useState<VideoTexture | null>(null);

  useEffect(() => {
    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = src;
    const videoTexture = new VideoTexture(video);
    videoTexture.colorSpace = SRGBColorSpace;
    const showVideo = () => setTexture(videoTexture);
    video.addEventListener("playing", showVideo, { once: true });
    video.play().catch((error: unknown) => {
      // Expected when autoplay is blocked: the poster frame stays up. An
      // AbortError only means the cleanup below stopped it first.
      const name = error instanceof Error ? error.name : "unknown";
      if (name !== "AbortError") console.info("legalware_video_not_playing", name);
    });
    return () => {
      video.removeEventListener("playing", showVideo);
      video.pause();
      video.removeAttribute("src");
      video.load();
      videoTexture.dispose();
      setTexture(null);
    };
  }, [src]);

  return texture;
}
