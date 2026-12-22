import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/** Shows a hand over things that can be clicked in the scene, and tells onHover when the pointer comes and goes. */
export function usePointerCursor(onHover?: (isOver: boolean) => void) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(
    () => () => {
      canvas.style.cursor = "";
    },
    [canvas],
  );
  return {
    onPointerOver: () => {
      canvas.style.cursor = "pointer";
      onHover?.(true);
    },
    onPointerOut: () => {
      canvas.style.cursor = "";
      onHover?.(false);
    },
  };
}
