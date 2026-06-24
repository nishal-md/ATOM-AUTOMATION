import React from "react";

interface AtomLogoProps {
  className?: string;
  size?: number;
}

export const AtomLogo: React.FC<AtomLogoProps> = ({ className = "text-[#010203]", size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Central Nucleus */}
      <circle cx="50" cy="50" r="9" fill="currentColor" />

      {/* Orbit Rings (Three crossing ellipses) */}
      <ellipse
        cx="50"
        cy="50"
        rx="16"
        ry="42"
        transform="rotate(-40 50 50)"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="16"
        ry="42"
        transform="rotate(40 50 50)"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="16"
        ry="42"
        transform="rotate(80 50 50)"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Electron 1 (Top-Left) with short curved tail */}
      <path
        d="M 33 40 C 26 30, 31 22, 42 22"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="42" cy="22" r="4.5" fill="currentColor" />

      {/* Electron 2 (Bottom-Left) with short curved tail */}
      <path
        d="M 48 72 C 44 79, 32 79, 30 70"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="30" cy="70" r="4.5" fill="currentColor" />

      {/* Electron 3 (Right) with short curved tail */}
      <path
        d="M 64 42 C 72 42, 78 48, 77 56"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="77" cy="56" r="4.5" fill="currentColor" />
    </svg>
  );
};
export default AtomLogo;
