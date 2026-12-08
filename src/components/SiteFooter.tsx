import Link from "next/link";
import { Logo } from "@/components/Logo";

type SiteFooterProps = {
  photoCredit?: {
    href: string;
    name: string;
  };
  mapCredit?: {
    href: string;
    name: string;
  };
};

export function SiteFooter({ photoCredit, mapCredit }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link className="brand" href="/" aria-label="Rubicon Mile">
            <Logo className="brand__mark" />
            <span className="brand__name">rubicon mile</span>
          </Link>
          <p>
            Independent truck owners lease on under Rubicon’s carrier authority
            with dispatch support and itemized settlements.
          </p>
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
        </div>

        <nav className="site-footer__col" aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li>
              <Link href="/#board">The board</Link>
            </li>
            <li>
              <Link href="/#day">How it works</Link>
            </li>
            <li>
              <Link href="/#settlement">Settlement walkthrough</Link>
            </li>
            <li>
              <Link href="/#contact">Lease-on inquiry</Link>
            </li>
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Legal">
          <h2>Legal</h2>
          <ul>
            <li>
              <Link href="/terms">Terms and conditions</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy policy</Link>
            </li>
            <li>
              <Link href="/cookies">Cookie policy</Link>
            </li>
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2>Contact</h2>
          <ul>
            <li>Rubicon Mile Logistics LLC</li>
            <li>
              <a href="mailto:operations@rubiconmile.com">
                operations@rubiconmile.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© 2026 Rubicon Mile Logistics LLC. All rights reserved.</p>
        <p className="site-footer__credits">
          {photoCredit ? (
            <>
              Photographs:{" "}
              <a href={photoCredit.href} rel="noreferrer" target="_blank">
                {photoCredit.name}
              </a>
              .{" "}
            </>
          ) : null}
          {mapCredit ? (
            <>
              Map base:{" "}
              <a href={mapCredit.href} rel="noreferrer" target="_blank">
                {mapCredit.name}
              </a>
              .
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
