import type { SVGProps } from "react";

export default function Heart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <path d="M16 28C6 21 3 16 3 11a6.5 6.5 0 0 1 13-2 6.500 6.500 0 0 1 13 2c0 5-3 10-13 17z" />
    </svg>
  );
}
