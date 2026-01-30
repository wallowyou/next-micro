"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type AppInitializerProps = {
  children: ReactNode;
};

async function mockFetchAppStep(): Promise<{ step: string }> {
  // TODO: replace with real API call.
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { step: "installing" };
}

export function AppInitializer({ children }: AppInitializerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { step } = await mockFetchAppStep();

        if (cancelled) return;

        if (step !== "finished" && pathname !== "/install") {
          router.replace("/install");
          return;
        }

        setCanRender(true);
      } catch {
        // Ignore mock errors for now.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  if (pathname === "/install") {
    return <>{children}</>;
  }

  if (!canRender) {
    return null;
  }

  return <>{children}</>;
}
