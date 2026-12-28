import { createLucideIcon } from "lucide-react";

/** Lucide has no pistol; this is one in its style, for the western theme. */
export const Revolver = createLucideIcon("revolver", [
  ["path", { d: "M10 7H2v3h8", key: "barrel" }],
  ["rect", { x: "10", y: "6", width: "5", height: "5", rx: "1", key: "cylinder" }],
  ["path", { d: "M15 7h2l1.5-2", key: "hammer" }],
  ["path", { d: "M17 7c1 1 1.5 2.5 2 4l2.5 7.5h-4L15 11", key: "grip" }],
  ["path", { d: "M10.5 11c0 3.5 4 4 5.3 2", key: "guard" }],
]);
