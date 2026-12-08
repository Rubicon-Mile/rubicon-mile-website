import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type LegalPageProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <div className="container legal__inner">
          <p className="legal__updated">Updated {updated}</p>
          <h1>{title}</h1>
          <div className="legal__body">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
