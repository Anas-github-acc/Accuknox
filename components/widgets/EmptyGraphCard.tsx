"use client";

export function EmptyGraphCard({ message = "No Graph data available!" }: { message?: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2.5 py-6 text-center">
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        className="text-ink-3/70"
        aria-hidden
      >
        <path
          d="M8 38H40"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="10"
          y="25"
          width="5"
          height="13"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="18"
          y="20"
          width="5"
          height="18"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="26"
          y="15"
          width="5"
          height="23"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="34"
          y="11"
          width="5"
          height="27"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M11 19L19 13L27 17L37 8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-[13px] font-medium text-ink-2">{message}</p>
    </div>
  );
}
