import { useEffect, useState } from "react";
import "./JoinMachine.css";

const orders = [
  { id: 101, name: "Alex", amount: 100, color: "var(--alex, #ffbd65)" },
  { id: 102, name: "Sarah", amount: 150, color: "var(--sarah, #a6d6ff)" },
  { id: 103, name: "James", amount: 200, color: "var(--james, #efb8d8)" },
];

function Ticket({ order, label, delay = 0, onPrint }) {
  return (
    <div onAnimationEnd={onPrint} className="jm-ticket" style={{ background: order.color, animationDelay: delay + "ms" }}>
      <span>#{order.id} {label}</span><b>${order.amount}</b>
    </div>
  );
}

function Press({ step }) {
  return (
    <svg viewBox="0 0 280 315" aria-hidden="true" stroke="currentColor" strokeWidth="5" fill="#fff4ce">
      <rect x="90" y="7" width="100" height="40" fill="#ff683e" />
      <rect x="10" y="30" width="260" height="270" rx="30" fill="#779eed" />
      <rect x="28" y="48" width="224" height="235" rx="12" />
      <g className="jm-gear" style={{ transform: "rotate(" + step * 140 + "deg)" }}>
        {Array.from({ length: 12 }, (_, i) =>
          <rect key={i} x="127" y="62" width="26" height="42" fill="currentColor" transform={`rotate(${i * 30} 140 150)`} />
        )}
        <circle cx="140" cy="150" r="68" fill="#ffbd65" />
        <path d="M140 85V215M75 150H205" />
      </g>
      <circle cx="140" cy="150" r="31" fill="#ff683e" />
      <circle cx="140" cy="150" r="10" />
      <text x="140" y="267" textAnchor="middle" stroke="none" fill="currentColor" fontSize="21" fontFamily="monospace" fontWeight="bold">LEFT JOIN</text>
      <rect x="1" y="292" width="278" height="20" rx="5" fill="currentColor" />
    </svg>
  );
}

function Challenge({ onSolved }) {
  const [message, setMessage] = useState("");
  function check(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (+data.get("rows") !== 4) setMessage("Trace Mia’s three matches, then check whether Leo still gets a row.");
    else if (+data.get("sum") !== 230) setMessage("Each of Mia’s printed rows carries the full $50. Add Leo’s amount once.");
    else if (+data.get("sales") !== 130) setMessage("Count payments by order ID. Mia paid just once.");
    else if (data.get("reason") !== "left") setMessage("Which table is on the left? Its orders survive even without a membership.");
    else {
      onSolved?.();
      setMessage("Correct. Four rows report $230, but only $130 changed hands. Leo’s $80 stays, with NULL for club.");
    }
  }
  return (
    <form className="jm-challenge" onSubmit={check} onChange={() => setMessage("")}>
      <h3>Reconcile the till · no press this time</h3>
      <p>Mia paid $50 once and belongs to three clubs. Leo paid $80 and belongs to none. Orders LEFT JOIN memberships. What will you report?</p>
      <div className="jm-fields">
        {["Rows out", "Joined sum ($)", "Actual revenue ($)"].map((label, i) =>
          <label key={label}>{label}<input required type="number" min="0" step="1" name={["rows","sum","sales"][i]} /></label>
        )}
      </div>
      <fieldset>
        <legend>What happens to Leo’s order, and why?</legend>
        {[
          ["skip", "It drops out because there’s no club to match."],
          ["left", "It stays because orders are on the left. Club is NULL."],
          ["zero", "It stays but the missing club reduces his payment to $0."]
        ].map(([value, text]) =>
          <label key={value}><input required type="radio" name="reason" value={value} /> {text}</label>
        )}
      </fieldset>
      <button type="submit" className="jm-next">Check my report</button>
      <div role="status">{message}</div>
    </form>
  );
}

export default function JoinMachine({ onProgress, onSolved } = {}) {
  const [step, setStep] = useState(0);
  const [alternate, setAlternate] = useState(false);
  const [prediction, predict] = useState(null);
  const [printing, setPrinting] = useState(false);
  const fed = step + Number(printing);
  function finish() {
    setPrinting(false);
    setStep(fed);
  }
  useEffect(() => {
    if (!printing) return;
    // Settle even if a stylesheet or a motion preference cancels the print.
    const fallback = setTimeout(() => {
      setStep(fed);
      setPrinting(false);
    }, 1100);
    return () => clearTimeout(fallback);
  }, [printing, fed]);
  const clubs = alternate ? [["Gold"], ["Gold"], []] : [["Gold", "Silver"], ["Gold"], ["Bronze"]];
  const output = orders.slice(0, fed).flatMap((order, i) =>
    (clubs[i].length ? clubs[i] : ["NULL"]).map((club, j) => ({ order, club, delay: j * 260 }))
  );
  const visible = printing ? output.filter(row => row.order !== orders[step]) : output;
  const total = visible.reduce((sum, row) => sum + row.order.amount, 0);
  useEffect(() => {
    onProgress?.({ step, alternate, total, rows: visible.length, prediction });
  }, [onProgress, step, alternate, total, visible.length, prediction]);
  const done = step === orders.length;
  const feedback = alternate ? [
    "Alex now has one membership. James has none. Will his order disappear?",
    "One match for Alex. His $100 appears once.",
    "Two orders, two rows. Predict what the press will do with James.",
    "James still counts. LEFT JOIN keeps the order and fills the missing club with NULL. All $450 is here. Press Tab or continue below to reconcile the till.",
  ] : [
    "Alex has Gold and Silver memberships. How many rows will one $100 sale produce?",
    "Two labels, one payment. Both rows carry order 101, so the report already counts an extra $100.",
    "Sarah adds one row. Look at the order numbers. How many sales have we processed?",
    "Three sales became four rows. The shop took $450. Sum the orders before joining memberships to avoid counting Alex twice. Choose Try no match to test a missing club.",
  ];
  function restart(changeCase) {
    setPrinting(false);
    predict(null);
    setStep(0);
    if (changeCase) setAlternate(!alternate);
  }
  const locked = printing || prediction === null;
  function feed() {
    if (locked) return;
    if (done) return restart(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStep(step + 1);
    else setPrinting(true);
  }
  return (
    <section className="jm" aria-label="The Join Machine">
      <div className="jm-top"><span>DataSpark</span><span>SQL / {alternate ? "02 · No match" : "01 · Two matches"}</span></div>
      <h2>The Join Machine</h2>
      <p>One ticket per sale. The press matches each buyer to their club records.</p>
      <fieldset className="jm-guess" disabled={fed > 0}>
        <legend>{alternate ? "James has no club. How many rows will #103 print?" : "Alex has Gold and Silver. How many rows will #101 print?"}</legend>
        {[0, 1, 2].map(n => <label key={n}>
          <input type="radio" name={alternate ? "james" : "alex"} checked={prediction === n} onChange={() => predict(n)} /> {n}
        </label>)}
        {step >= (alternate ? 3 : 1) && <strong>You predicted {prediction} · Printed {alternate ? 1 : 2}</strong>}
      </fieldset>
      <div className="jm-bed">
        <div><strong>Orders in · $450</strong>
          {orders.map((order, i) => <div key={order.id} className={i < fed ? "jm-fed" : ""}>
            <Ticket order={order} label={order.name} />
          </div>)}
        </div>
        <Press step={fed} />
        <div className="jm-output"><strong>Rows out · ${total}</strong>
          {output.map(({ order, club, delay }, index) =>
            <Ticket key={order.id + club} onPrint={printing && index === output.length - 1 ? finish : undefined}
              order={order} label={club} delay={delay} />
          )}
        </div>
      </div>
      <div className="jm-controls">
        <button type="button" disabled={!fed && prediction === null} onClick={() => restart(false)}>↺ Reset</button>
        <div role="status" aria-atomic="true">
          <b>{step} of 3 orders · {visible.length} {visible.length === 1 ? "row" : "rows"} · ${total}</b>
          <div>{feedback[step]}</div>
        </div>
        <button className="jm-next" type="button" aria-disabled={locked} onClick={feed} onKeyDown={e => { if (e.repeat && ["Enter", " "].includes(e.key)) e.preventDefault(); }}>
          {done ? (alternate ? "Try two matches" : "Try no match") : "Feed " + orders[step].name} →
        </button>
      </div>
      {step > 0 && !alternate && <p>Which two tickets came from the same payment? Follow <b>#101</b> through the press.</p>}
      {alternate && done && <Challenge onSolved={onSolved} />}
      <details><summary>See the SQL behind the press</summary>
        <pre>{`SELECT o.order_id, m.club, o.amount
FROM orders AS o
LEFT JOIN memberships AS m
  ON o.buyer_id = m.buyer_id;`}</pre>
        <p>For sales revenue, use <code>SELECT SUM(amount) FROM orders;</code> Two different orders can have the same price, so summing distinct prices can lose real sales.</p>
      </details>
    </section>
  );
}
