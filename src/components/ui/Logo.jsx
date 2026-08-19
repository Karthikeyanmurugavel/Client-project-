// The lime double-slash mark from the reference, redrawn as two parallelograms.
export default function Logo({ className = "", size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.5 4H19L13.5 28H6L11.5 4Z" fill="currentColor" />
      <path d="M23 4H30.5L25 28H17.5L23 4Z" fill="currentColor" />
    </svg>
  );
}
