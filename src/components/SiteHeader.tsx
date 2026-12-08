import Link from "next/link";
import { Logo } from "@/components/Logo";

const NAV_LINKS = [
  { href: "/#board", label: "The board" },
  { href: "/#day", label: "How it works" },
  { href: "/#faq", label: "Questions" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" href="/" aria-label="Rubicon Mile">
          <Logo className="brand__mark" />
          <span className="brand__name">rubicon mile</span>
        </Link>

        <nav className="site-nav site-nav--desktop" aria-label="Page">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="btn btn--primary" href="/#contact">
            Talk to us
          </Link>
        </nav>

        <details className="site-nav-mobile">
          <summary aria-label="Open menu">Menu</summary>
          <nav className="site-nav-mobile__panel" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link className="btn btn--primary" href="/#contact">
              Talk to us about leasing on
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
