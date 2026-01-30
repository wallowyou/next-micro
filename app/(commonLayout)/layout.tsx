import type { ReactNode } from "react";
import { AppInitializer } from "./components/AppInitializer";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppInitializer>{children}</AppInitializer>;
}

