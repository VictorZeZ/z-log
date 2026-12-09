"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { getPathMatch, primaryNavLinks } from "@/lib/navigation";

function Navigation() {
  const pathname = usePathname();

  return (
    <div className="flex h-full items-center gap-6 text-sm">
      {primaryNavLinks.map((link) => {
        const match = getPathMatch(pathname, link.href);
        const active = match !== "none";
        const isCurrentPage = match === "exact";

        return (
          <Link
            key={link.href}
            href={isCurrentPage ? "#" : link.href}
            aria-disabled={isCurrentPage}
            aria-current={isCurrentPage ? "page" : active ? "true" : undefined}
            tabIndex={-1}
            className={clsx(
              "duration-200 outline-none",
              active && "text-indigo-zero",
              isCurrentPage && "pointer-events-none",
              !active && "text-foreground opacity-60 hover:opacity-100",
            )}
          >
            {link.title}
          </Link>
        );
      })}
    </div>
  );
}

export default Navigation;
