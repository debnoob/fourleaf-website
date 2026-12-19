import type { Leaf } from "./site";

/** Shared, mutable state read every frame by the WebGL clover renderer. */
export const clover: {
  active: Leaf;
  heroLeaf: Leaf;
  menuLeaf: Leaf;
  menuOpen: boolean;
  closing: boolean;
  intro: number;
  version: number;
} = {
  active: -1,
  heroLeaf: -1,
  menuLeaf: "all",
  menuOpen: false,
  closing: false,
  intro: 0,
  version: 0,
};

/** Ask the renderer to re-scan `[data-clover]` anchors. */
export const refreshCloverAnchors = () => {
  clover.version++;
};
