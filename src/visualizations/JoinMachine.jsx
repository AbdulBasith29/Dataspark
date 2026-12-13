import { useState } from "react";
import "./JoinMachine.css";

const orders = [
  { id: 101, name: "Alex", amount: 100, color: "#ffbd65" },
  { id: 102, name: "Sarah", amount: 150, color: "#a6d6ff" },
  { id: 103, name: "James", amount: 200, color: "#efb8d8" },
];

function Ticket({ order, label, delay = 0 }) {
  return (
    <div className="jm-ticket" style={{ background: order.color, animationDelay: delay + "ms" }}>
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

export default function JoinMachine() {
  const [step, setStep] = useState(0);
  const [alternate, setAlternate] = useState(false);
  const clubs = alternate ? [["Gold"], ["Gold"], []] : [["Gold", "Silver"], ["Gold"], ["Bronze"]];
  const output = orders.slice(0, step).flatMap((order, i) =>
    (clubs[i].length ? clubs[i] : ["NULL"]).map((club, j) => ({ order, club, delay: j * 260 }))
  );
  const total = output.reduce((sum, row) => sum + row.order.amount, 0);
  const done = step === orders.length;
  const feedback = alternate ? [
    "Alex now has one membership. James has none. Will his order disappear?",
    "One match for Alex. His $100 appears once.",
    "Two orders, two rows. Predict what the press will do with James.",
    "James still counts. LEFT JOIN keeps the order and fills the missing club with NULL. All $450 is here.",
  ] : [
    "Alex has Gold and Silver memberships. How many rows will one $100 sale produce?",
    "Two labels, one payment. Both rows carry order 101, so the report already counts an extra $100.",
    "Sarah adds one row. Look at the order numbers. How many sales have we processed?",
    "Three sales became four rows. The shop took $450. Sum the orders before joining memberships to avoid counting Alex twice.",
  ];
  function restart(changeCase) {
    setStep(0);
    if (changeCase) setAlternate(!alternate);
  }
  return (
    <section className="jm" aria-label="The Join Machine">
      <div className="jm-top"><span>✳ DataSpark</span><span>SQL / {alternate ? "02 · No match" : "01 · Two matches"}</span></div>
      <h2>The Join Machine</h2>
      <p>One ticket per sale. The press matches each buyer to their club records.</p>
      <div className="jm-bed">
        <div><strong>Orders in · $450</strong>
          {orders.map((order, i) => <div key={order.id} className={i < step ? "jm-fed" : ""}>
            <Ticket order={order} label={order.name} />
          </div>)}
        </div>
        <Press step={step} />
        <div className="jm-output"><strong>Rows out · ${total}</strong>
          {output.map(({ order, club, delay }) =>
            <Ticket key={order.id + club} order={order} label={club} delay={delay} />
          )}
        </div>
      </div>
      <div className="jm-controls">
        <button type="button" disabled={!step} onClick={() => restart(false)}>↺ Reset</button>
        <div role="status" aria-atomic="true">
          <b>{step} of 3 orders · {output.length} rows · ${total}</b>
          <div>{feedback[step]}</div>
        </div>
        <button className="jm-next" type="button" onClick={() => done ? restart(true) : setStep(step + 1)}>
          {done ? (alternate ? "Try two matches" : "Try no match") : "Feed " + orders[step].name} →
        </button>
      </div>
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
