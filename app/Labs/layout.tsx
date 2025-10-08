import { ReactNode } from "react";
import TOC from "./TOC";

export default function LabsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="labs-layout mt-2 container-fluid">
      <h1>Labs</h1>
      <TOC />
      Welcome to the labs section!
      <br />
      <br />
      {children}
    </div>
  );
}
