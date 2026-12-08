import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy · Rubicon Mile Logistics",
  description: "How Rubicon Mile Logistics handles personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="8 December 2026">
      <section>
        <h2>1. Scope</h2>
        <p>
          This policy explains how Rubicon Mile Logistics LLC collects and uses
          personal information through rubiconmile.com and related inquiry
          channels.
        </p>
      </section>
      <section>
        <h2>2. Information we collect</h2>
        <p>We may collect:</p>
        <ul>
          <li>Name and contact details (email or phone)</li>
          <li>Home base and preferred lanes</li>
          <li>Truck and trailer type</li>
          <li>Messages you send to Operations</li>
          <li>Basic technical data needed to run the site (see cookies)</li>
        </ul>
      </section>
      <section>
        <h2>3. Why we use it</h2>
        <p>We use this information to:</p>
        <ul>
          <li>Respond to lease-on inquiries</li>
          <li>Assess equipment and lane fit</li>
          <li>Prepare offer discussions and onboarding</li>
          <li>Operate and secure the website</li>
        </ul>
      </section>
      <section>
        <h2>4. Sharing</h2>
        <p>
          We do not sell personal information. We may share it with service
          providers who help us run email, hosting, or operations, and when law
          requires disclosure.
        </p>
      </section>
      <section>
        <h2>5. Retention</h2>
        <p>
          Inquiry records are kept as long as needed for the conversation,
          onboarding, and ordinary business records, then deleted or archived
          according to our internal schedule.
        </p>
      </section>
      <section>
        <h2>6. Your choices</h2>
        <p>
          You may ask to access, correct, or delete inquiry data we hold, or
          withdraw consent where processing is based on consent, by emailing{" "}
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
          .
        </p>
      </section>
      <section>
        <h2>7. Cookies</h2>
        <p>
          See our <a href="/cookies">cookie policy</a> for essential and optional
          cookies, and how to change your preference.
        </p>
      </section>
      <section>
        <h2>8. Contact</h2>
        <p>
          Privacy questions:{" "}
          <a href="mailto:operations@rubiconmile.com">
            operations@rubiconmile.com
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
