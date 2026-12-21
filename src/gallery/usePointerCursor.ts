import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/** Shows a hand over things that can be clicked in the scene. */
export function usePointerCursor() {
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
    },
    onPointerOut: () => {
      canvas.style.cursor = "";
    },
  };
}
