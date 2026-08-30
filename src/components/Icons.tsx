type IconProps = {
  name: string;
  className?: string;
};

/** Hand-drawn industrial icon set — stroke-based, square geometry. */
export function Icon({ name, className = "w-6 h-6" }: IconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "square" as const,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "pallet":
      return (
        <svg {...common}>
          <path d="M4 10h16M4 14h16M6 14v4M12 14v4M18 14v4M4 18h16" />
          <path d="M7 10V6h4v4M13 10V4h4v6" />
        </svg>
      );
    case "box":
      return (
        <svg {...common}>
          <path d="M4 7l8-3 8 3v10l-8 3-8-3V7z" />
          <path d="M4 7l8 3 8-3M12 10v10M8 5.5l8 3" />
        </svg>
      );
    case "tag":
      return (
        <svg {...common}>
          <path d="M3 3h8l10 10-8 8L3 11V3z" />
          <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
          <path d="M13 13l3 3" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <path d="M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5z" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" />
          <path d="M5 19c3-5 7-9 11-11" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3z" />
          <path d="M19 3v3M19 3h-3M19 3l-2.5 2.5M5 18v3M5 18H2M5 18l2.5 2.5" />
        </svg>
      );
    case "doc":
      return (
        <svg {...common}>
          <path d="M6 2h9l4 4v16H6V2z" />
          <path d="M15 2v4h4M9 11h7M9 15h7M9 19h4" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M4 12.5l5.5 5.5L20 6.5" />
        </svg>
      );
    case "cross":
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M3 12h17M14 5.5L20.5 12 14 18.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M5 3h4l2 5-2.5 2a13 13 0 0 0 5.5 5.5L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 2l8 3v6c0 5.5-3.5 9-8 11-4.5-2-8-5.5-8-11V5l8-3z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M16.5 14.7c2.6.3 4.5 2.1 4.5 4.8" />
        </svg>
      );
    case "ruble":
      return (
        <svg {...common}>
          <path d="M8 20V4h6a4.5 4.5 0 0 1 0 9H8M6 16h7" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      );
    default:
      return null;
  }
}
