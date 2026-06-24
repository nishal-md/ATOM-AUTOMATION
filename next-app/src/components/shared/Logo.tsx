import Link from "next/link";
import React from "react";
import { AtomLogo } from "./AtomLogo";

interface LogoProps {
  iconOnly?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
}

export const Logo: React.FC<LogoProps> = ({ iconOnly = false, size = "md", href = "/" }) => {
  const iconSizes = {
    sm: 28,  // Dashboard size
    md: 32,  // Navbar size
    lg: 48,  // Auth page size
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-lg md:text-xl",
    lg: "text-2xl",
  };

  const height = iconSizes[size];

  const content = (
    <div className="flex items-center gap-3 select-none">
      <AtomLogo size={height} className="text-[#010203]" />
      {!iconOnly && (
        <span className={`font-wordmark font-bold tracking-tight text-[#010203] ${textSizes[size]}`}>
          Atom Automation
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center">
        {content}
      </Link>
    );
  }

  return content;
};
export default Logo;
