/** True when this browser can draw WebGL. The gallery needs it; the list doesn't. */
export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    // Browsers allow few contexts at once; give this test one back.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    // Some privacy settings throw instead of returning null. Either way: no WebGL.
    return false;
  }
}
