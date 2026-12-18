import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { useLocation } from "wouter";

export function MainLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const isHome = location === "/";
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <main className={`flex-grow ${isHome ? "pt-0" : "pt-[72px]"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
