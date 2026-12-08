export function SettlementCard() {
  return (
    <article className="entry settlement-card" aria-label="Sample settlement notebook">
      <header className="entry__head">
        <span>Settlement walkthrough</span>
        <time className="num" dateTime="Fri">
          Fri after loads
        </time>
      </header>
      <div className="notebook entry__body">
        <div className="entry__row">
          <span>Carrier fee</span>
          <span className="fill num">rate</span>
        </div>
        <div className="entry__row">
          <span>Dispatch</span>
          <span className="fill num">line</span>
        </div>
        <div className="entry__row">
          <span>Insurance</span>
          <span className="fill num">share</span>
        </div>
        <div className="entry__row entry__row--total">
          <span>Net to you</span>
          <span className="num">before you sign</span>
        </div>
      </div>
      <footer className="entry__foot">
        <span className="chip chip--green">Terms clear</span>
      </footer>
    </article>
  );
}
