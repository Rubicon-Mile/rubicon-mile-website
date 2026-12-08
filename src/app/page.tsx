import { LeaseInquiryForm } from "@/components/LeaseInquiryForm";
import { SettlementCard } from "@/components/SettlementCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { UsaMap, USA_MAP_CREDIT } from "@/components/UsaMap";

const ROAD_PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg/1280px-Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg",
  srcSet:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg/960px-Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg/1280px-Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg/1920px-Snostskali_Valley%2C_Mountain_road%2C_Khevi%2C_Georgia.jpg 1920w",
  alt: "Empty road running into a steep green valley under big clouds",
  creditHref:
    "https://commons.wikimedia.org/wiki/File:Snostskali_Valley,_Mountain_road,_Khevi,_Georgia.jpg",
  creditName: "Vyacheslav Argenberg",
};

const FAQ_ITEMS = [
  {
    question: "Do I keep my truck if I lease on?",
    answer:
      "Yes. You remain the owner of your truck. Leasing on means you haul under Rubicon’s carrier authority. We handle authority-side support; you keep the asset.",
  },
  {
    question: "What equipment do you work with?",
    answer:
      "Tractors and box trucks are welcome. Trailer type is optional on the inquiry. In the first call we confirm whether your setup and preferred lanes are a fit before any paperwork.",
  },
  {
    question: "When do I see fees and deductions?",
    answer:
      "During offer review we walk through dispatch, insurance responsibilities, carrier fee, factoring if used, and pay timing. The same line items appear again on each itemized settlement before you rely on the numbers.",
  },
  {
    question: "Can I compare Rubicon to a settlement I already ran?",
    answer:
      "Yes. Bring a recent settlement. We use the loads you already ran and show how that same week would settle under Rubicon’s proposed terms, including when payment would be due.",
  },
  {
    question: "What happens after I send an inquiry?",
    answer:
      "Operations reviews your home base, equipment, and lanes, then follows up to talk fit. If both sides agree, we complete the lease and onboarding paperwork before you haul under Rubicon’s authority.",
  },
  {
    question: "Is submitting the form a signed lease?",
    answer:
      "No. The form opens an email draft to operations@rubiconmile.com so we can start the conversation. A lease only exists after qualification and written agreement on terms.",
  },
] as const;

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="hero">
          <div className="hero__wash" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <h1>Lease on with Rubicon Mile.</h1>
              <p className="lead">
                Own your truck? Haul under our authority with dispatch support,
                paperwork help, and clear settlements.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#contact">
                  Talk to us
                </a>
                <a className="btn" href="#settlement">
                  See settlement
                </a>
              </div>
              <p className="hero__meta">Keep your truck. Lease on under Rubicon.</p>
            </div>
            <div className="hero__stage">
              <div className="hero__map-panel">
                <UsaMap className="usa-map hero__usa-map" showPins />
                <ul className="hero-pins" aria-hidden="true">
                  <li className="hero-pin hero-pin--a">
                    <span className="hero-pin__time">Mon</span> Dispatch
                  </li>
                  <li className="hero-pin hero-pin--b">
                    <span className="hero-pin__time">Wed</span> Paperwork
                  </li>
                  <li className="hero-pin hero-pin--c">
                    <span className="hero-pin__time">Fri</span> Settlement
                  </li>
                </ul>
              </div>
              <article className="hero-card" aria-label="Sample load on the board">
                <header className="hero-card__head">
                  <div className="hero-card__title">
                    <span className="hero-card__dot" aria-hidden="true" />
                    <span>Load</span>
                  </div>
                  <time dateTime="2026-10-08">Thu 8 Oct</time>
                  <p className="hero-card__time num">07:40</p>
                </header>
                <div className="hero-card__body notebook">
                  <div className="hero-card__row">
                    <span>Lane</span>
                    <span className="num">PHX → CLT</span>
                  </div>
                  <div className="hero-card__row">
                    <span>Equipment</span>
                    <span className="num">Tractor</span>
                  </div>
                  <div className="hero-card__row">
                    <span>Miles</span>
                    <span className="num">1,980</span>
                  </div>
                  <div className="hero-card__row">
                    <span>Status</span>
                    <span className="num">On the board</span>
                  </div>
                </div>
                <footer className="hero-card__foot">
                  <span className="chip chip--green">In settlement</span>
                </footer>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="board" aria-labelledby="board-heading">
          <div className="container">
            <div className="section__head">
              <h2 id="board-heading">Your week on the board.</h2>
              <p className="lead">
                Dispatch, paperwork, and settlement pinned on the lane board.
              </p>
            </div>
            <div className="board">
              <div className="board__map">
                <UsaMap className="usa-map" showPins />
              </div>
              <div className="board__list">
                <article className="board__item">
                  <span className="board__glyph" aria-hidden="true" />
                  <div>
                    <h3>Dispatch support</h3>
                    <p>Lanes matched to your equipment and home base.</p>
                  </div>
                </article>
                <article className="board__item">
                  <span
                    className="board__glyph board__glyph--diamond"
                    aria-hidden="true"
                  />
                  <div>
                    <h3>Broker paperwork</h3>
                    <p>Help with the packets brokers ask for.</p>
                  </div>
                </article>
                <article className="board__item">
                  <span
                    className="board__glyph board__glyph--triangle"
                    aria-hidden="true"
                  />
                  <div>
                    <h3>Itemized settlements</h3>
                    <p>Fee, dispatch, insurance, factoring: listed clearly.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="day" aria-labelledby="day-heading">
          <div className="container">
            <div className="section__head">
              <h2 id="day-heading">How leasing on works.</h2>
              <p className="lead">Three stops to hauling under Rubicon.</p>
            </div>
            <ol className="daylog">
              <li className="daylog__row">
                <h3>Tell us what you run.</h3>
                <p>Home base, equipment, preferred lanes.</p>
              </li>
              <li className="daylog__row">
                <h3>Review the offer.</h3>
                <p>Dispatch, insurance, deductions, pay timing.</p>
              </li>
              <li className="daylog__row">
                <h3>Complete onboarding.</h3>
                <p>Qualify, agree, finish the lease, then haul.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="fit" aria-labelledby="fit-heading">
          <div className="container fit">
            <figure className="fit__photo">
              <div
                className="photo"
                data-slot="road"
                data-alt="Replace with Rubicon tractor-trailer on the road"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ROAD_PHOTO.src}
                  srcSet={ROAD_PHOTO.srcSet}
                  sizes="(min-width: 60rem) 40vw, 100vw"
                  width={4912}
                  height={3264}
                  alt={ROAD_PHOTO.alt}
                  style={{ objectPosition: "50% 60%" }}
                />
              </div>
              <figcaption className="caption">
                Road stand-in. Swap for Rubicon equipment when you have it.
              </figcaption>
            </figure>
            <div>
              <div className="section__head" style={{ marginBottom: 0 }}>
                <h2 id="fit-heading">Built for owner-operators.</h2>
                <p className="lead">
                  Independent truck owners who want authority, dispatch help,
                  and clear settlements. Tractors and box trucks welcome.
                </p>
              </div>
              <div className="seg" aria-label="Equipment we talk through">
                <label>Tractor</label>
                <label>Box truck</label>
                <label>Trailer optional</label>
                <label>Preferred lanes</label>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section settlement-section"
          id="settlement"
          aria-labelledby="settlement-heading"
        >
          <div className="container">
            <div className="section__head">
              <h2 id="settlement-heading">See how a settlement would work.</h2>
              <p className="lead">
                Bring a recent settlement. We walk that week under proposed
                terms before you sign: carrier fee, dispatch, insurance,
                factoring, and pay timing.
              </p>
            </div>
            <div className="settlement-layout">
              <SettlementCard />
              <div className="sheet">
                <h3 className="sheet__title">What we review together</h3>
                <div className="sheet__lines">
                  <div className="sheet__line">
                    <span>Your loads that week</span>
                    <span className="num">records</span>
                  </div>
                  <div className="sheet__line">
                    <span>Carrier fee and dispatch</span>
                    <span className="num">itemized</span>
                  </div>
                  <div className="sheet__line">
                    <span>Insurance and factoring</span>
                    <span className="num">if used</span>
                  </div>
                  <div className="sheet__line">
                    <span>Payment timing</span>
                    <span className="num">in review</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-heading">
          <div className="container faq-section">
            <div className="section__head">
              <h2 id="faq-heading">Straight answers.</h2>
              <p className="lead">
                Common questions from owner-operators before leasing on with
                Rubicon.
              </p>
            </div>
            <div className="faq">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="faq__item">
                  <summary>
                    <span className="faq__question">{item.question}</span>
                  </summary>
                  <div className="answer">
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="terms" aria-labelledby="terms-heading">
          <div className="container">
            <div className="section__head">
              <h2 id="terms-heading">Review the terms before you sign.</h2>
              <p className="lead">
                Dispatch, insurance responsibilities, fees, and payment timing,
                walked through so you can decide if leasing on fits your truck.
              </p>
            </div>
            <a className="btn" href="#contact">
              Talk to us about leasing on
            </a>
          </div>
        </section>

        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="section__head contact__intro">
              <h2 id="contact-heading">Talk to us about leasing on.</h2>
              <p className="direct">
                Or email{" "}
                <a href="mailto:operations@rubiconmile.com">
                  operations@rubiconmile.com
                </a>
              </p>
            </div>
            <LeaseInquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter
        photoCredit={{
          href: ROAD_PHOTO.creditHref,
          name: ROAD_PHOTO.creditName,
        }}
        mapCredit={{
          href: USA_MAP_CREDIT.href,
          name: USA_MAP_CREDIT.name,
        }}
      />
    </>
  );
}
