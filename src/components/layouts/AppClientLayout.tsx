"use client";

import { AuthProvider } from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import BackgroundGradient from "../ui/background/BackgroundGradient";

interface AppClientLayoutProps {
  children: React.ReactNode;
}

const AppClientLayout = ({ children }: Readonly<AppClientLayoutProps>) => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <main className="flex flex-col justify-center items-center">
          <BackgroundGradient>{children}</BackgroundGradient>
        </main>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default AppClientLayout;
