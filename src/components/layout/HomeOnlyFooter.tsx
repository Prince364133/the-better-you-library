"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Renders the full site Footer exclusively on the Home route ("/"),
 * keeping inner library, bundle, checkout, and guide pages clutter-free.
 */
export function HomeOnlyFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname !== "/") {
    return null;
  }
  return <>{children}</>;
}

