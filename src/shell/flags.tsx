import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  title?: string;
};

export function SE({ title, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 28 20"
      width="1em"
      height="1em"
      role="img"
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <rect
        width="28"
        height="20"
        fill="#006AA7"
      />
      <rect
        x="0"
        y="8"
        width="28"
        height="4"
        fill="#FECC00"
      />
      <rect
        x="8"
        y="0"
        width="4"
        height="20"
        fill="#FECC00"
      />
    </svg>
  );
}

/** For English: the applications' English is British. */
export function GB({ title, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 28 20"
      width="1em"
      height="1em"
      role="img"
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {/* Within an svg of its own, or the diagonals' ends would show outside the flag when it is drawn in a square */}
      <svg
        width="28"
        height="20"
      >
        <rect
          width="28"
          height="20"
          fill="#012169"
        />
        <path
          d="M0 0 28 20M28 0 0 20"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        {/* The red of the diagonals is not in the middle of the white: it turns with the arms */}
        <path
          d="M-.46.65 13.54 10.65M27.54-.65 13.54 9.35M28.46 19.35 14.46 9.35M.46 20.65 14.46 10.65"
          stroke="#C8102E"
          strokeWidth="1.4"
        />
        <path
          d="M14 0V20M0 10H28"
          stroke="#FFFFFF"
          strokeWidth="6.6"
        />
        <path
          d="M14 0V20M0 10H28"
          stroke="#C8102E"
          strokeWidth="4"
        />
      </svg>
    </svg>
  );
}
