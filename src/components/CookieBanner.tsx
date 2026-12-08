"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "rm-cookie-consent";

type Consent = "accepted" | "essential" | null;

export function CookieBanner() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "essential") {
      setConsent(stored);
    }
    setReady(true);
  }, []);

  function save(value: Exclude<Consent, null>) {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  }

  if (!ready || consent) {
    return null;
  }

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <div className="cookie-banner__inner">
        <p>
          We use essential cookies to run this site. Optional cookies help us
          understand visits. Read the{" "}
          <Link href="/cookies">cookie policy</Link>.
        </p>
        <div className="cookie-banner__actions">
          <button className="btn" type="button" onClick={() => save("essential")}>
            Essential only
          </button>
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => save("accepted")}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
