import Header from "@/components/Header";
import type { ReactNode } from "react";

const styles = {
  page: "min-h-screen bg-page font-sans text-text-primary",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <Header />
      {children}
    </div>
  );
}
