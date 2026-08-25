"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryNav } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  const prefix = href.startsWith("/cloud") ? "/cloud" : href;
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * sidebar-primary — node 428:8270 (Opt-2): 72px icon rail.
 * Hovering (or tabbing into) the rail widens it over the content and reveals the labels.
 * Picking an item collapses it again, even though the pointer is still inside.
 */
export function PrimaryRail() {
  const pathname = usePathname();
  const [hovering, setHovering] = useState(false);
  /** Set on selection so the rail closes; cleared when the pointer leaves. */
  const [dismissed, setDismissed] = useState(false);
  const expanded = hovering && !dismissed;

  return (
    <div className="relative w-[72px] shrink-0 self-stretch">
      <nav
        aria-label="Ana menü"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false);
          setDismissed(false);
        }}
        className={`group absolute inset-y-0 left-0 z-30 flex flex-col gap-3 overflow-hidden border-r border-dashed border-line bg-white p-3 transition-[width,box-shadow] duration-300 ease-out has-[:focus-visible]:w-[248px] has-[:focus-visible]:shadow-[0_18px_40px_rgba(26,40,84,0.10)] ${
          expanded ? "w-[248px] shadow-[0_18px_40px_rgba(26,40,84,0.10)]" : "w-[72px]"
        }`}
      >
        {primaryNav.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setDismissed(true)}
              className={`flex h-12 shrink-0 items-center overflow-hidden transition-[width,background-color,color] duration-300 ease-out group-has-[:focus-visible]:w-[224px] ${
                expanded ? "w-[224px]" : "w-12"
              } ${
                active
                  ? "rounded-[40px] bg-brand text-black"
                  : "rounded-[40px] text-muted hover:bg-hairline hover:text-ink"
              }`}
            >
              <span className="flex size-12 shrink-0 items-center justify-center">
                <Icon size={20} />
              </span>
              <span
                className={`pr-4 whitespace-nowrap transition-opacity duration-200 group-has-[:focus-visible]:opacity-100 ${
                  expanded ? "opacity-100" : "opacity-0"
                } ${active ? "font-display text-[13px] font-semibold" : "text-[13px] font-medium"}`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
