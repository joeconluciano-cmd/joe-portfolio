/** Crescent moon with a small star: the site's mark (also used as favicon). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        d="M19.5 4.5A12 12 0 1 0 27.5 22 9.5 9.5 0 0 1 19.5 4.5Z"
        fill="currentColor"
      />
      <path
        d="M24 5l.9 2.6 2.6.9-2.6.9L24 12l-.9-2.6-2.6-.9 2.6-.9Z"
        fill="var(--gold)"
      />
    </svg>
  );
}
