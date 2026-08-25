"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShellChat } from "@/components/layout/ChatWidget";
import { Navbar } from "@/components/layout/Navbar";
import { PrimaryRail } from "@/components/layout/PrimaryRail";
import { PrimarySidebar } from "@/components/layout/PrimarySidebar";
import { SecondarySidebar } from "@/components/layout/SecondarySidebar";
import { UnifiedSidebar } from "@/components/layout/UnifiedSidebar";
import { ServerProvider } from "@/components/layout/ServerContext";
import { VariantSwitcher } from "@/components/layout/VariantSwitcher";
import { useLayoutVariant } from "@/lib/layoutVariant";
import { sectionForPath } from "@/lib/nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const variant = useLayoutVariant();
  const section = sectionForPath(pathname);
  /** Opt-1 keeps the rail for Cloud only; Opt-2 opens it for whichever section has a menu. */
  const showServerRail = variant === "opt1" ? pathname.startsWith("/cloud") : section.items.length > 0;
  /**
   * The Opt-2 wrapper has to clip while it animates open, but once it has settled the
   * clipping would cut off the server dropdown, so it is released afterwards.
   */
  const [railSettled, setRailSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setRailSettled(showServerRail), showServerRail ? 320 : 0);
    return () => window.clearTimeout(timer);
  }, [showServerRail]);

  return (
    <ServerProvider>
      <div className="flex min-h-screen w-full flex-col items-center bg-white">
        <Navbar />
        {/* body-split — node 322:18306 (Opt-1) / 428:7805 (Opt-2) */}
        <div className="flex min-h-0 w-full flex-1 items-stretch">
          {variant === "opt3" ? (
            /* Opt-3 — a single sidebar; the section dropdown replaces the left rail. */
            <UnifiedSidebar />
          ) : (
            <>
              {variant === "opt1" ? <PrimarySidebar /> : <PrimaryRail />}

          {variant === "opt1" ? (
            showServerRail && <SecondarySidebar />
          ) : (
            /* Opt-2: the server rail slides open when Cloud is selected and closes for the rest. */
            <div
              className={`shrink-0 self-stretch transition-[width] duration-300 ease-out ${
                railSettled ? "overflow-visible" : "overflow-hidden"
              } ${showServerRail ? "w-[274px]" : "w-0"}`}
              inert={showServerRail ? undefined : true}
              aria-hidden={showServerRail ? undefined : true}
            >
              <div
                className={`flex h-full w-[274px] transition-[transform,opacity] duration-300 ease-out ${
                  showServerRail ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
              >
                <SecondarySidebar section={section} />
              </div>
            </div>
          )}

            </>
          )}

          <main className="flex min-w-px flex-1 flex-col">{children}</main>
        </div>
        <AppShellChat />
        <VariantSwitcher />
      </div>
    </ServerProvider>
  );
}
