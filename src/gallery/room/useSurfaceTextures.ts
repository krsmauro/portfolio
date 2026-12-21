import { useTexture } from "@react-three/drei";
import { useLayoutEffect } from "react";
import { RepeatWrapping, SRGBColorSpace, type Texture } from "three";

// CC0 textures from Poly Haven, recompressed to WebP (see README, Credits).
const URLS = {
  floorColor: "/textures/floor-color.webp",
  floorNormal: "/textures/floor-normal.webp",
  floorRough: "/textures/floor-rough.webp",
  wallNormal: "/textures/wall-normal.webp",
  woodColor: "/textures/wood-color.webp",
  woodNormal: "/textures/wood-normal.webp",
  woodRough: "/textures/wood-rough.webp",
};

export type SurfaceTextures = Record<keyof typeof URLS, Texture>;

/**
 * Loads the floor and wood maps and the wall's relief (suspends until they arrive) and sets
 * them to tile. Color maps are sRGB; normal and roughness maps stay linear.
 */
export function useSurfaceTextures(): SurfaceTextures {
  const textures = useTexture(URLS) as SurfaceTextures;
  useLayoutEffect(() => {
    for (const [name, texture] of Object.entries(textures)) {
      texture.wrapS = RepeatWrapping;
      texture.wrapT = RepeatWrapping;
      texture.anisotropy = 8;
      if (name.endsWith("Color")) texture.colorSpace = SRGBColorSpace;
      texture.needsUpdate = true;
    }
  }, [textures]);
  return textures;
}
