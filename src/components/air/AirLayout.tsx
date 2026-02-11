import { ReactNode } from "react";
import { AirNavbar } from "./AirNavbar";
import { AirFooter } from "./AirFooter";

interface AirLayoutProps {
  children: ReactNode;
}

export function AirLayout({ children }: AirLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <AirNavbar />
      <main className="flex-1 pt-16">{children}</main>
      <AirFooter />
    </div>
  );
}
