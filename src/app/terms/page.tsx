import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions · Rubicon Mile Logistics",
  description: "Website terms for Rubicon Mile Logistics.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions" updated="8 December 2026">
      <section>
        <h2>1. Who we are</h2>
        <p>
          This website is operated by Rubicon Mile Logistics LLC (“Rubicon,”
          “we,” “us”). Contact:{" "}
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
          .
        </p>
      </section>
      <section>
        <h2>2. What this site is for</h2>
        <p>
          The site describes lease-on opportunities for independent truck
          owners and collects inquiry details so Operations can follow up. It
          does not create a lease, carrier agreement, or employment relationship
          by itself.
        </p>
      </section>
      <section>
        <h2>3. Inquiries</h2>
        <p>
          When you send an inquiry, you confirm the information is accurate to
          the best of your knowledge. We may contact you by email or phone about
          equipment fit, lanes, and proposed terms.
        </p>
      </section>
      <section>
        <h2>4. No guarantee of acceptance</h2>
        <p>
          Submitting an inquiry does not guarantee that your truck, driver, or
          lanes will qualify, or that we will offer a lease. Any offer is subject
          to underwriting, paperwork, and written agreement.
        </p>
      </section>
      <section>
        <h2>5. Site content</h2>
        <p>
          Copy, examples, and walkthroughs are informational. Fee schedules and
          deductions are confirmed in writing during offer review, not solely by
          this website.
        </p>
      </section>
      <section>
        <h2>6. Acceptable use</h2>
        <p>
          Do not misuse the site, attempt unauthorized access, or submit content
          that is unlawful, misleading, or infringes others’ rights.
        </p>
      </section>
      <section>
        <h2>7. Liability</h2>
        <p>
          The site is provided as available. To the extent allowed by law, we
          are not liable for indirect or consequential loss arising from use of
          the site. Nothing here limits rights you cannot waive under applicable
          law.
        </p>
      </section>
      <section>
        <h2>8. Changes</h2>
        <p>
          We may update these terms. The “Updated” date above shows the latest
          version. Continued use after changes means you accept the revised
          terms.
        </p>
      </section>
      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about these terms:{" "}
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
