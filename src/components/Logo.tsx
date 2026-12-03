/**
 * The mark: a face as a four-piece jigsaw with one piece lifted out. Recognising
 * someone is a matter of fitting the parts together, and it can be practised.
 */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="8 -8 92 108"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask
          id="logo-tl"
          maskUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="140"
          height="140"
        >
          <rect x="0" y="0" width="48.8" height="48.8" fill="#fff" />
          <circle cx="31" cy="50" r="8.4" fill="#000" />
          <circle cx="50" cy="29" r="7" fill="#fff" />
        </mask>
        <mask
          id="logo-tr"
          maskUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="140"
          height="140"
        >
          <rect x="51.2" y="0" width="48.8" height="48.8" fill="#fff" />
          <circle cx="50" cy="29" r="8.4" fill="#000" />
          <circle cx="69" cy="50" r="7" fill="#fff" />
        </mask>
        <mask
          id="logo-bl"
          maskUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="140"
          height="140"
        >
          <rect x="0" y="51.2" width="48.8" height="48.8" fill="#fff" />
          <circle cx="50" cy="71" r="8.4" fill="#000" />
          <circle cx="31" cy="50" r="7" fill="#fff" />
        </mask>
        <mask
          id="logo-br"
          maskUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="140"
          height="140"
        >
          <rect x="51.2" y="51.2" width="48.8" height="48.8" fill="#fff" />
          <circle cx="69" cy="50" r="8.4" fill="#000" />
          <circle cx="50" cy="71" r="7" fill="#fff" />
        </mask>
      </defs>
      <g transform="translate(-4 3)">
        <ellipse
          cx="50"
          cy="50"
          rx="30"
          ry="42"
          fill="currentColor"
          mask="url(#logo-tl)"
        />
        <g transform="translate(9 -7) rotate(6 70 30)">
          <ellipse
            cx="50"
            cy="50"
            rx="30"
            ry="42"
            fill="var(--blue)"
            mask="url(#logo-tr)"
          />
        </g>
        <ellipse
          cx="50"
          cy="50"
          rx="30"
          ry="42"
          fill="currentColor"
          mask="url(#logo-bl)"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="30"
          ry="42"
          fill="currentColor"
          mask="url(#logo-br)"
        />
      </g>
    </svg>
  );
}
