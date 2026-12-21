// The planes of all five objects share a 2:1 projection. Their faces carry the evidence.
export function WorkflowArt({ index }: { index: number }) {
  const face = "var(--face)",
    edge = "var(--edge)",
    shade = "var(--shade)"
  const green = "var(--good)",
    orange = "var(--warning)"
  return (
    <svg
      className="etching"
      viewBox="0 0 120 96"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.5"
      fill={face}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 && (
        <>
          <path d="m18 32 69-24 12 6v44L30 83l-12-6Z" fill={shade} />
          <path d="M30 38 99 14v44L30 83Z" fill={edge} />
          <path d="M18 32 87 8l12 6-69 24Z" />
          <path d="m18 32 12 6v45" />
          <path d="m30 38 35 13 34-37M30 83l24-35m45 10L76 40" />
          <g className="lift">
            <path
              d="m47 42 6-2v-17L106 5l5 3v30L77 50 65 65V54l-12 4-6-3Z"
              fill={shade}
            />
            <path d="m58 26 53-18v30L78 50 65 65V54l-7 3Z" />
            <path d="m53 23 5 3v31M68 33l31-11M68 41l21-7" fill="none" />
          </g>
        </>
      )}
      {index === 1 && (
        <>
          <g transform="matrix(1 .36 0 1 8 -9)">
            <rect x="18" y="14" width="74" height="47" rx="5" fill={shade} />
            <rect x="12" y="20" width="74" height="47" rx="5" />
            <path d="M12 30h74v8H12Z" fill={shade} />
            <path d="M20 53h10m5 0h10m5 0h10M20 59h17" />
          </g>
          <g className="lift">
            {[0, 1, 2].map((n) => (
              <g transform={"translate(0 " + -n * 6 + ")"} key={n}>
                <path fill={edge} d="M64 76v6c0 12 44 12 44 0v-6" />
                <ellipse cx="86" cy="76" rx="22" ry="9" />
                <path
                  d="M69 82v5m4-4v5m4-4v5m4-4v5m4-5v5m4-5v5m4-6v5m4-6v5m4-6v5"
                  strokeWidth=".8"
                />
              </g>
            ))}
            <path d="M76 65h19m-13-4-6 4 6 4" fill="none" />
          </g>
        </>
      )}
      {index === 2 && (
        <>
          {[2, 1, 0].map((n) => (
            <g
              className={n === 0 ? "lift" : ""}
              transform={"translate(0 " + n * 16 + ")"}
              key={n}
            >
              <path d="M13 33v7l47 23 47-23v-7" fill={shade} />
              <path d="m60 56 47-23v7L60 63Z" fill={edge} />
              <path d="M13 33 60 10l47 23-47 23Z" />
              <path
                d="m27 33 32-16 8 4-32 16Zm15 7 19-9m-12 13 25-12"
                fill={edge}
              />
            </g>
          ))}
        </>
      )}
      {index === 3 && (
        <>
          <g transform="matrix(1 -.35 0 1 3 22)">
            <path
              d="M14 33h77v14a9 9 0 0 0 0 18v15H14V65a9 9 0 0 0 0-18Z"
              fill={shade}
            />
            <path d="M8 27h77v14a9 9 0 0 0 0 18v15H8V59a9 9 0 0 0 0-18Z" />
            <path d="M61 28v46" strokeDasharray="3 4" />
            <path d="M26 40h25m-25 8h17m-17 12h20M8 74l6 6m71-6 6 6m-6-53 6 6" />
          </g>
          <g className="lift" stroke={green} strokeWidth="2">
            <circle cx="86" cy="66" r="18" fill="var(--mint)" />
            <path d="m77 66 6 6 12-13" fill="none" strokeWidth="3" />
          </g>
        </>
      )}
      {index === 4 && (
        <>
          <path d="m18 29 65-20 13 6 6 52-67 21-17-8Z" fill={shade} />
          <path d="m18 29 65-20 13 6-65 20Z" />
          <path d="m31 35 65-20 6 52-67 21Z" fill={edge} />
          <g transform="matrix(1 -.32 .1 1 0 4)">
            <rect x="23" y="36" width="68" height="49" rx="2" />
            <path d="M23 49h68" />
            <path d="M34 40v-9m14 9v-9m15 9v-9m15 9v-9" strokeWidth="3" />
            {[32, 46, 60, 74].map((x) => (
              <path
                key={x}
                d={"M" + x + " 57h6v5h-6Zm0 12h6v5h-6Z"}
                fill={edge}
              />
            ))}
            <path
              d="M45 68h9v8h-9Z"
              fill="var(--accent-divergence)"
              stroke={orange}
            />
          </g>
          <g className="lift" stroke={orange} strokeWidth="2">
            <path fill="var(--peach)" d="m90 46 21 33H69Z" />
            <path d="M90 58v9m0 6v.2" strokeWidth="3" />
          </g>
        </>
      )}
    </svg>
  )
}
