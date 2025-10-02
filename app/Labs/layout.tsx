import { ReactNode } from "react";
import TOC from "./TOC";

export default function LabsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="labs-layout mt-2">
      <TOC />
      {children}
    </div>
  );
}
