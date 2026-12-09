"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { SheetClose } from "@/components/ui/sheet";
import { getPathMatch, primaryNavLinks } from "@/lib/navigation";

export function SheetNavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 text-sm font-medium">
      {primaryNavLinks.map((link) => {
        const match = getPathMatch(pathname, link.href);
        const active = match !== "none";
        const isCurrentPage = match === "exact";

        return (
          <SheetClose asChild key={link.href}>
            <Link
              href={isCurrentPage ? "#" : link.href}
              aria-disabled={isCurrentPage}
              aria-current={
                isCurrentPage ? "page" : active ? "true" : undefined
              }
              className={clsx(
                "rounded-md px-3 py-2 duration-200 outline-none",
                active
                  ? "text-slate-zero bg-slate-one"
                  : "text-foreground hover:bg-slate-one opacity-60 hover:opacity-100",
                isCurrentPage && "pointer-events-none",
              )}
            >
              {link.title}
            </Link>
          </SheetClose>
        );
      })}
    </nav>
  );
}
