interface MediaPlaceholderProps {
  width?: number;
  height?: number;
  className?: string;
}

export function MediaPlaceholder({
  width = 300,
  height = 300,
  className = '',
}: MediaPlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[1rem] border-2 border-dashed border-ink-950/15 bg-cream-100/50 ${className}`}
      style={{ width, height }}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink-500 mb-2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <p className="text-xs font-semibold text-ink-500 uppercase tracking-wider">
        Image not available
      </p>
    </div>
  );
}
