export function DecorativeBorder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-px w-full bg-copper/20 ${className}`}
      role="presentation"
      aria-hidden="true"
    />
  );
}
