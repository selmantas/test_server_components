"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { NavList } from "@/components/layout/NavList";
import { ServerSelector } from "@/components/layout/ServerSelector";
import { sectionForPath, sections } from "@/lib/nav";

/**
 * Opt-3 — node 428:8321: one 274px sidebar.
 * The dropdown on top switches the module, and the menu underneath is rebuilt
 * with a short downward cascade.
 */
export function UnifiedSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const section = sectionForPath(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const SectionIcon = section.icon;

  return (
    <aside className="flex w-[274px] shrink-0 flex-col items-center gap-5 self-stretch overflow-visible border-r border-dashed border-line px-5 py-3">
      {/* dropdown-button — node 428:8770 */}
      <div ref={ref} className="relative w-full shrink-0">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label="Bölüm seç"
          className={`flex h-[38px] w-full cursor-pointer items-center justify-between rounded-[31px] border bg-white p-1 hover:border-brand-accent focus-visible:outline-2 focus-visible:outline-brand-accent ${
            open ? "border-brand-accent" : "border-stroke"
          }`}
        >
          <span className="flex min-w-px flex-1 items-center gap-1.5">
            <span className="flex size-[30px] shrink-0 items-center justify-center overflow-hidden rounded-[25px] bg-brand text-black">
              <SectionIcon size={12.5} />
            </span>
            <span className="truncate text-left text-[13px] font-medium text-ink">{section.label}</span>
          </span>
          <ChevronDownIcon
            size={14}
            /* 4px button padding + 10px = the 14px inset the server dropdown below uses. */
            className={`mr-2.5 shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <ul
            role="listbox"
            className="absolute top-[calc(100%+6px)] right-0 left-0 z-40 max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain rounded-2xl border border-stroke bg-white p-1 shadow-[0_12px_28px_rgba(26,40,84,0.12)]"
          >
            {sections.map((item) => {
              const ItemIcon = item.icon;
              const selected = item.prefix === section.prefix;
              return (
                <li key={item.prefix}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setOpen(false);
                      if (!selected) router.push(item.href);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-[25px] px-2 py-2 text-left hover:bg-hairline ${
                      selected ? "text-brand-accent" : "text-ink"
                    }`}
                  >
                    <span
                      className={`flex size-[30px] shrink-0 items-center justify-center rounded-[25px] ${
                        selected ? "bg-brand text-black" : "bg-hairline text-muted"
                      }`}
                    >
                      <ItemIcon size={12.5} />
                    </span>
                    <span className="truncate text-[13px] font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {section.serverScoped && (
        <div key={`${section.prefix}-server`} className="nav-item-in w-full shrink-0">
          <ServerSelector />
        </div>
      )}

      <NavList
        key={section.prefix}
        items={section.items}
        staggerKey={section.prefix}
        staggerOffset={section.serverScoped ? 1 : 0}
      />
    </aside>
  );
}
