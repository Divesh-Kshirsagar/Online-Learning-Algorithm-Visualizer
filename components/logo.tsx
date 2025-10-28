"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export function Logo({ width = 120, height = 40, className = "h-10 w-auto" }: LogoProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show dark logo by default during SSR to avoid flash
  if (!mounted) {
    return (
      <Image 
        src="/logo.svg" 
        alt="OALV Logo" 
        width={width} 
        height={height} 
        className={className}
        priority
      />
    );
  }

  return (
    <Image
      src={resolvedTheme === "light" ? "/logo-light.svg" : "/logo.svg"}
      alt="OALV Logo"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
