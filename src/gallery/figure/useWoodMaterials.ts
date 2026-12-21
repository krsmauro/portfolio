import { useEffect, useMemo } from "react";
import { MeshStandardMaterial } from "three";
import type { SurfaceTextures } from "../room/useSurfaceTextures";

/**
 * Pale beech for the carved parts, and a slightly darker, smoother finish for
 * the ball joints, which the hands have polished on a real mannequin.
 */
export function useWoodMaterials(textures: SurfaceTextures) {
  const materials = useMemo(() => {
    const common = { map: textures.woodColor, normalMap: textures.woodNormal, roughnessMap: textures.woodRough };
    return {
      wood: new MeshStandardMaterial({ ...common, color: "#f0d3ad", roughness: 0.62 }),
      joint: new MeshStandardMaterial({ ...common, color: "#d9b386", roughness: 0.45 }),
    };
  }, [textures]);
  useEffect(
    () => () => {
      materials.wood.dispose();
      materials.joint.dispose();
    },
    [materials],
  );
  return materials;
}
