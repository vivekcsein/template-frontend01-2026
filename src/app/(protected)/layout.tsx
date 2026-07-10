"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { appConfig } from "@/packages/configs/config.app";

/**
 * Route guard for everything under (protected)/. Redirects to
 * /login once we're sure there's no session (isLoading false AND
 * not authenticated) — never redirects while the initial session
 * check is still in flight, or every protected page would flash
 * a login redirect on refresh.
 */
const ProtectedLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(appConfig.routes.signin);
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedLayout;
