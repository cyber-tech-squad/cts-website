import "./home-theme.css";
import type { ReactNode } from "react";

export function HomeShell({ children }: { children: ReactNode }) {
  return <div className="cts-home">{children}</div>;
}
