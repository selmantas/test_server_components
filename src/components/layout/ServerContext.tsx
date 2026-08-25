"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { servers } from "@/lib/nav";

type ServerContextValue = {
  server: string;
  setServer: (server: string) => void;
};

const ServerContext = createContext<ServerContextValue | null>(null);

export function ServerProvider({ children }: { children: React.ReactNode }) {
  const [server, setServer] = useState(servers[0]);
  const value = useMemo(() => ({ server, setServer }), [server]);
  return <ServerContext.Provider value={value}>{children}</ServerContext.Provider>;
}

export function useServer() {
  const context = useContext(ServerContext);
  if (!context) throw new Error("useServer must be used inside <ServerProvider>");
  return context;
}
