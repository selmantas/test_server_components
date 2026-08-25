"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  const prefix = href.startsWith("/cloud") ? "/cloud" : href;
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** sidebar-primary — node 322:18307. */
export function PrimarySidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Ana menü"
      className="flex w-[102px] shrink-0 flex-col gap-3 self-stretch border-r border-dashed border-line p-3"
    >
      {primaryNav.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "flex h-[63px] w-full flex-col items-center gap-1.5 overflow-hidden rounded-2xl bg-brand px-4 py-3 text-black"
                : "flex w-full flex-col items-center gap-1.5 rounded-2xl px-1 py-3 text-muted hover:bg-hairline hover:text-ink active:bg-[#e8faf7] active:text-brand-strong"
            }
          >
            <Icon size={20} className="shrink-0" />
            <span
              className={
                active
                  ? "text-center font-display text-[11px] font-semibold whitespace-nowrap"
                  : "w-full text-center text-[11px] font-medium"
              }
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
