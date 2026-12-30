import type * as React from "react";
import type { ApplicationId } from "./applications.js";
import { SPEX_DETAILS } from "./spex-details.generated.js";
import { SIGNATURES, THEME_DOODLES } from "./spex-doodles.js";
import { Drawing } from "./spex-drawings.js";
import { type SceneName, SCENES } from "./spex-scenes.js";
import type { SpexThemeName } from "./themes.js";

/*
 * What the spex themes draw: loaded by spex-decor.tsx, spex-picker.tsx and the theme button when a spex theme is on or
 * about to be chosen, so that the drawings are not in every page's script.
 */

export function ThemeDecor({ theme }: { theme: SpexThemeName }) {
  return THEME_DOODLES[theme].map((doodle, index) => (
    <Drawing
      key={index}
      name={doodle}
      data-doodle={index + 1}
    />
  ));
}

/** Where the spex' other three drawings go, and then its own mark; the odd places are on phones too. */
const PLACES = [1, 5, 3, 6];

export function SpexDecorOf({ id }: { id: string }) {
  const [, props, scene] = SPEX_DETAILS[id] ?? ["", "", "none"];
  const [mark, ...others] = props.split(" ");
  const paths = scene === "none" ? null : SCENES[scene as SceneName];

  return (
    <>
      {paths && (
        <svg
          data-spex-scene={scene}
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          focusable="false"
        >
          <path d={paths[0]} />
          <path d={paths[1]} />
        </svg>
      )}
      {mark &&
        [...others, mark].map((name, index) => (
          <Drawing
            key={index}
            name={name}
            data-doodle={PLACES[index]}
          />
        ))}
    </>
  );
}

export function Signature({ application, spex }: { application: ApplicationId; spex?: string }) {
  return spex ? (
    <SpexMark id={spex} />
  ) : (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {SIGNATURES[application]}
    </svg>
  );
}

/** A spex' own mark, the first of its drawings. */
export function SpexMark({ id, ...props }: { id: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <Drawing
      name={SPEX_DETAILS[id]?.[1].split(" ")[0] ?? "star"}
      {...props}
    />
  );
}

/** A spex' title; only its own theme's name, so not translated. */
export function SpexTitle({ id }: { id: string }) {
  return SPEX_DETAILS[id]?.[0];
}
