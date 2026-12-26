// O is a ring. Y is a three pointed star: "yll" is Albanian for star.
const RING = 'M100 0a100 100 0 1 0 0 200a100 100 0 1 0 0-200Zm0 56a44 44 0 1 1 0 88a44 44 0 1 1 0-88Z';

export function Ring({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={RING} />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 200" aria-hidden="true">
      <path fill="currentColor" d="M0 0 L110 40 L220 0 L152 100 L110 200 L68 100 Z" />
    </svg>
  );
}
