import { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import "./styles.css";
export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="d-flex" id="wd-kambaz">
      <div>
        <KambazNavigation />
      </div>
      <div className="flex-fill ps-3 wd-main-content-offset">{children}</div>
    </div>
  );
}
