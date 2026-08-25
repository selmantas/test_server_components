"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronRightIcon, ExternalLinkIcon } from "@/components/icons";
import type { SecondaryNavItem } from "@/lib/nav";

type NavListProps = {
  items: SecondaryNavItem[];
  /** Changing this replays the staggered entrance (used when the section switches). */
  staggerKey?: string;
  /** Index offset so the list can cascade after the blocks above it. */
  staggerOffset?: number;
};

/** sub-nav-list — node 322:18353. */
export function NavList({ items, staggerKey, staggerOffset = 0 }: NavListProps) {
  const pathname = usePathname();
  /** Manual open/close wins; otherwise the section owning the route starts open. */
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  const isExpanded = (href: string) => overrides[href] ?? pathname.startsWith(`${href}/`);
  const toggle = (href: string) => setOverrides((value) => ({ ...value, [href]: !isExpanded(href) }));

  return (
    <nav aria-label="Bölüm menüsü" className="flex w-full shrink-0 flex-col gap-4">
      {items.map((item, index) => {
        const active = pathname === item.href;
        const inSection = pathname.startsWith(`${item.href}/`);
        const isOpen = isExpanded(item.href);
        const Icon = item.icon;

        return (
          <div
            key={`${staggerKey ?? ""}${item.href}`}
            className="nav-item-in w-full"
            style={{ animationDelay: `${(index + staggerOffset) * 45}ms` }}
          >
            <div
              className={`group flex w-full items-center justify-between ${
                active
                  ? "h-[42px] overflow-hidden rounded-3xl bg-brand px-4 py-3"
                  : `rounded-3xl px-4 py-2.5 hover:bg-hairline ${inSection ? "bg-hairline" : ""}`
              }`}
            >
              <Link
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-current={active ? "page" : undefined}
                className="flex min-w-px flex-1 items-center gap-3"
              >
                <Icon
                  size={18}
                  className={`shrink-0 ${active ? "text-black" : "text-muted group-hover:text-brand-accent"}`}
                />
                <span
                  className={`truncate text-[14px] ${
                    active ? "font-semibold text-brand-strong" : "font-medium text-ink"
                  }`}
                >
                  {item.label}
                </span>
              </Link>

              {item.external ? (
                <ExternalLinkIcon size={14} className="shrink-0 text-subtle" />
              ) : item.children ? (
                <button
                  type="button"
                  onClick={() => toggle(item.href)}
                  aria-expanded={isOpen}
                  aria-label={`${item.label} alt menüsünü ${isOpen ? "kapat" : "aç"}`}
                  className="-mr-1 shrink-0 cursor-pointer rounded-md p-1 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-brand-accent"
                >
                  <ChevronRightIcon
                    size={14}
                    className={`transition-transform duration-200 ${active ? "text-black" : "text-subtle"} ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>
              ) : null}
            </div>

            {item.children && (
              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <ul className="overflow-hidden">
                  <div className="mt-2 ml-[30px] flex flex-col gap-1 border-l border-stroke pl-3">
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            tabIndex={isOpen ? undefined : -1}
                            aria-current={childActive ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2 text-[13px] hover:bg-hairline hover:text-brand-accent ${
                              childActive ? "font-semibold text-brand-accent" : "font-medium text-muted"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </div>
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
