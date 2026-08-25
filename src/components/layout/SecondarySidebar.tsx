"use client";

import { NavList } from "@/components/layout/NavList";
import { ServerSelector } from "@/components/layout/ServerSelector";
import { cloudSection, type Section } from "@/lib/nav";

/**
 * sidebar-secondary — node 322:18346.
 * Opt-1 always shows the Cloud menu; Opt-2 passes the section picked in the left rail.
 */
export function SecondarySidebar({ section = cloudSection }: { section?: Section }) {
  return (
    <aside className="flex w-[274px] shrink-0 flex-col items-center gap-5 self-stretch overflow-visible border-r border-dashed border-line px-5 py-3">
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
