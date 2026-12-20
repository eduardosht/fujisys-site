import type { ReactNode } from "react";

export default function BirthlyLayout({ children }: { children: ReactNode }) {
  return <div className="birthly-theme">{children}</div>;
}
