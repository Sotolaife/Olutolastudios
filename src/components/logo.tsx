import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      width="200"
      height="40"
      aria-label="OLÚTỌ́LÁ Studios Logo"
      {...props}
    >
      <text
        x="10"
        y="30"
        fontFamily="'Montserrat', sans-serif"
        fontSize="24"
        fontWeight="800"
        fill="currentColor"
        className="fill-foreground"
      >
        OLÚTỌ́LÁ
        <tspan
          fontSize="12"
          fontWeight="400"
          fontFamily="'Poppins', sans-serif"
          className="fill-primary"
        >
          {" "}
          Studios
        </tspan>
      </text>
    </svg>
  );
}
