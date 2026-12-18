import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { useLocation } from "wouter";

export function MainLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const isHome = location === "/";
  const isService = [
    "/services",
    "/migrant-welfare",
    "/rights-representation",
    "/education-scholarships",
    "/social-welfare-relief",
    "/economic-innovation-grants",
    "/global-diaspora-network",
    "/healthcare-infrastructure",
    "/women-empowerment-artisans",
    "/youth-sports-development",
    "/clean-water-sanitation",
  ].includes(location);
  return (
    <div className={`flex min-h-screen flex-col relative ${isService ? "service-route" : ""}`} data-service-route={isService ? "true" : undefined}>
      <Navbar />
      <main className={`flex-grow ${isHome ? "pt-0" : "pt-[72px]"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
