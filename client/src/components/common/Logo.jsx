import { Link } from "react-router-dom";
export default function Logo() {
  return (
    <Link className="logo" to="/">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill="var(--color-lime)" />
        <path
          d="M8 17l6 6L26 10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="10" cy="10" r="2.5" />
      </svg>
      FixFlow
    </Link>
  );
}
