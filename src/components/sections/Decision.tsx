import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  CircleHelp,
  TriangleAlert,
  ListChecks,
  FileCheck,
  Map,
  FolderOpen,
  FileSearch,
  CodeXml,
  SlidersHorizontal,
} from "lucide-react"
import { Spread } from "./Investigation"
import { useSequence } from "../../motion/useSequence"

const clock = [700, 950, 1100, 900, 0]
export function Explanation() {
  const { step, ref, control } = useSequence(clock)
  return (
    <Spread id="mechanism" ink>
      <div className="split">
        <div>
          <p className="kicker">One Request Across All Records</p>
          <h2>
            Gaps appear when nobody follows a request across the{" "}
            <em>whole workflow</em>.
          </h2>
          <p>
            Pick a ticket marked resolved. Which record would tell you whether
            the customer got what they asked for?
          </p>
          <p>
            The billing schedule shows whether the next charge is still due. The
            support dashboard only shows who closed the ticket.
          </p>
        </div>
        <div className="axis" ref={ref}>
          <div className="pair">
            <span className="kicker">C-184 · Shared Timeline</span>
            {control}
          </div>
          <div className="timeband">
            <i />
            <span>09:03</span>
            <span>57 minutes</span>
            <span>10:00</span>
          </div>
          {[
            ["Payments", "Was the refund accepted?", "09:02 · Accepted"],
            ["Support", "Was the ticket closed?", "09:03 · Closed"],
            ["Billing", "Did renewal stop by 10:00?", "10:05 · Still On"],
          ].map(([team, q, event], i) => (
            <div key={team} className="lane">
              <div>
                <strong>{team}</strong>
                <p>{q}</p>
              </div>
              <span data-shown={step > i}>{event}</span>
            </div>
          ))}
          <p data-shown={step === 4}>
            By the time the cutoff passed, the ticket had been closed for{" "}
            <strong>57 minutes</strong>.
          </p>
        </div>
      </div>
    </Spread>
  )
}
const verifyTimes = [650, 750, 800, 1100, 1000, 1000, 0]
export function Comparison() {
  const { ref, step, control } = useSequence(verifyTimes)
  return (
    <Spread id="verification">
      <div className="pair">
        <h2>
          “Done” has <em>two meanings</em>.
        </h2>
        {control}
      </div>
      <div ref={ref} className="track-pair">
        <div className="track">
          <h3>Reported</h3>
          {[
            "Request Read",
            "Refund Accepted",
            "Job Queued",
            "Ticket Closed",
          ].map((name, i) => (
            <div className={step > i ? "reached" : ""} key={name}>
              <span>{step > i && <Check />}</span>
              {name}
            </div>
          ))}
        </div>
        <div className="track crosscheck">
          <h3>Independent Check</h3>
          <div data-shown={step >= 5}>
            <span>10:00</span>Required by Cutoff
          </div>
          <div data-shown={step >= 5}>
            <span>Off</span>Expected Renewal
          </div>
          <div data-shown={step >= 6}>
            <span>On</span>Observed at 10:05
          </div>
          <div data-shown={step >= 6}>
            <span>
              <TriangleAlert />
            </span>
            Incomplete
          </div>
        </div>
      </div>
      <div className="outcomes">
        <p>
          <strong>
            <Clock3 /> Pending
          </strong>
          The refund still has time to settle.
        </p>
        <p>
          <strong>
            <CircleHelp /> Unknown
          </strong>
          A ledger outage would leave settlement unconfirmed.
        </p>
        <p>
          <strong className="source">
            <i className="terminal" /> Verified Complete
          </strong>
          Renewal off by cutoff and refund settled within the window.
        </p>
      </div>
      <h3 className="signature">
        Verification begins where <em>local success ends</em>.
      </h3>
    </Spread>
  )
}
export function Walkthrough() {
  return (
    <Spread id="method" ink>
      <div className="split">
        <h2>
          Follow <em>the outcome</em>.
        </h2>
        <div>
          <p>
            Was it safe to tell the customer their subscription was canceled?
            Trace C-184 from a support promise to a proposed repair, then
            inspect the evidence yourself.
          </p>
          <a className="text-link" href="/method">
            Explore How It Works <ArrowUpRight />
          </a>
        </div>
      </div>
    </Spread>
  )
}
const offers = [
  {
    label: "Paid Investigation",
    name: "Reliability Diagnostic",
    question: "Where did the outcome diverge?",
    items: [
      [
        FileCheck,
        "Completion Contract",
        "Required states, deadlines and exceptions.",
      ],
      [Map, "Evidence Map", "Events linked to authoritative records."],
      [
        FileSearch,
        "Findings",
        "Discrepancies, confirmed causes and proposed repairs.",
      ],
      [ListChecks, "Test Plan", "Starter cases for evaluating a repair."],
    ],
    limit: "Authorized read-only access. No production writes.",
  },
  {
    label: "Optional Implementation",
    name: "Fix-It Sprint",
    question: "How do we close the gap and keep it closed?",
    items: [
      [
        SlidersHorizontal,
        "Working Control",
        "An agreed safeguard at the point where your system acts.",
      ],
      [CodeXml, "Runnable Tests", "Repeatable checks for the agreed repair."],
      [
        FolderOpen,
        "Engineering Handoff",
        "Changes, test instructions and ownership.",
      ],
    ],
    limit: "Separately authorized. Your engineers review and merge.",
  },
] as const
export function EngagementPath() {
  return (
    <Spread id="engagement">
      <div className="offer-title">
        <h2>
          We’ll audit one workflow <br />
          and fix it <em>if you choose</em>.
        </h2>
        <p>
          Start with a fit conversation about one live workflow, its owner and
          the records you can share. Before paid work, agree in writing on fees,
          timing, access, exclusions and the decision you need to make.
        </p>
      </div>
      <div className="offers">
        {offers.map(({ name, label, question, items, limit }) => (
          <article key={name}>
            <div className="kicker">{label}</div>
            <h3>{name}</h3>
            <p>{question}</p>
            <div className="offer-items">
              {items.map(([Icon, title, desc]) => (
                <div key={title}>
                  <Icon />
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
            <strong className="boundary">{limit}</strong>
          </article>
        ))}
      </div>
      <div className="decision">
        <h3>After Diagnosis</h3>
        <p>
          Keep the files and stop, assign a repair internally, or commission a
          sprint. If you can already trace the discrepancy and test the repair,
          start there.
        </p>
        <a className="text-link" href="/method#scope">
          Review the Scope <ArrowUpRight />
        </a>
      </div>
    </Spread>
  )
}
export function Practitioner() {
  return (
    <Spread id="practitioner">
      <div className="split">
        <div>
          <p className="kicker">Founder &amp; Principal Practitioner</p>
          <h2>Mitchell Opatowsky</h2>
          <p>
            Mitchell leads the diagnostic personally. He works with the people
            responsible for the customer promise, then traces individual
            requests with your engineers to separate what the records establish
            from what still needs testing.
          </p>
          <a href="mailto:hello@galactos.io" className="text-link">
            Email Mitchell <ArrowRight />
          </a>
        </div>
        <aside className="margin-note">
          <p className="kicker">An Investigation Note · C-184</p>
          <h3>“Accepted” is a dangerous place to retry.</h3>
          <p>
            Missing confirmation could mean the refund succeeded and the
            response was lost. Read the ledger against the original payment
            before retrying. Reuse the request key to prevent a second credit.
          </p>
          <a className="text-link" href="/method#repair">
            Inspect the Illustrative Test Plan <ArrowUpRight />
          </a>
        </aside>
      </div>
    </Spread>
  )
}
