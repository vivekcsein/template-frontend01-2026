"use client";

import { AuthProvider } from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import BackgroundGradient from "../ui/background/BackgroundGradient";
import Footer from "./Footer";
import Header from "./Header";

interface AppClientLayoutProps {
  children: React.ReactNode;
}

const AppClientLayout = ({ children }: Readonly<AppClientLayoutProps>) => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Header />
        <BackgroundGradient>
          <main className="flex flex-col justify-center items-center">
            {children}
          </main>
        </BackgroundGradient>
        <Footer />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default AppClientLayout;
