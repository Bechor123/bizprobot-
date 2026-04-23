export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ReceptionistAI logo"
    >
      {/* phone handset */}
      <path
        d="M8.5 5.5c-1.2 0-2.2.5-2.9 1.4-.7.9-1 2-.6 3 1.4 4.1 3.8 7.8 7 10.9 3.1 3.2 6.8 5.6 10.9 7 1 .4 2.1.1 3-.6.9-.7 1.4-1.7 1.4-2.9v-3.1c0-1-.7-1.9-1.7-2.1l-3.5-.8c-.9-.2-1.8.1-2.3.8l-1.1 1.3c-2.4-1.5-4.4-3.5-5.9-5.9l1.3-1.1c.7-.5 1-1.4.8-2.3l-.8-3.5C13.6 6.7 12.7 6 11.7 6H8.5z"
        fill="currentColor"
      />
      {/* AI spark */}
      <g transform="translate(21 3)">
        <path
          d="M4 0 L5 3 L8 4 L5 5 L4 8 L3 5 L0 4 L3 3 Z"
          fill="hsl(24 95% 53%)"
        />
      </g>
    </svg>
  );
}
