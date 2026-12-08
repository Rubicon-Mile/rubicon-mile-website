import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie policy · Rubicon Mile Logistics",
  description: "How Rubicon Mile Logistics uses cookies on this site.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie policy" updated="8 December 2026">
      <section>
        <h2>1. What cookies are</h2>
        <p>
          Cookies are small text files stored on your device. They help a site
          remember choices and keep basic functions working.
        </p>
      </section>
      <section>
        <h2>2. Cookies we use</h2>
        <ul>
          <li>
            <strong>Essential</strong> — required for security, load balancing,
            and remembering your cookie choice (`rm-cookie-consent`).
          </li>
          <li>
            <strong>Optional analytics</strong> — only if you choose “Accept
            all.” These help us understand which pages are useful. We do not
            enable optional analytics until you accept.
          </li>
        </ul>
      </section>
      <section>
        <h2>3. Your choices</h2>
        <p>
          On first visit you can choose essential only or accept all. To change
          later, clear site data for this domain in your browser, reload the
          site, and pick again from the banner.
        </p>
      </section>
      <section>
        <h2>4. More detail</h2>
        <p>
          Personal data handling is described in our{" "}
          <a href="/privacy">privacy policy</a>. Questions:{" "}
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
