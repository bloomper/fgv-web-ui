import type * as React from "react";
import { DOODLES } from "./spex-doodles.js";
import { type PropName, propPath, PROPS } from "./spex-props.js";

/** Everything a spex theme can draw: the props of the spex themes, and the doodles that were there before them. */
export type DrawingName = PropName | keyof typeof DOODLES;

export function isDrawing(name: string): name is DrawingName {
  return name in PROPS || name in DOODLES;
}

export function Drawing({ name, ...props }: { name: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
      {...props}
    >
      {name in PROPS ? <path d={propPath(name as PropName)} /> : DOODLES[name as keyof typeof DOODLES]}
    </svg>
  );
}
