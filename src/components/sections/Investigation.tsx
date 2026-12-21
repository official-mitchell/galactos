import { useRef, useState, type ReactNode } from "react"
import {
  Bot,
  Plug,
  Database,
  MessagesSquare,
  RotateCcw,
  ArrowRight,
  Check,
  FileCheck,
  Map,
  NotebookText,
  ListChecks,
  CodeXml,
  BookOpen,
  UserRoundCheck,
  Undo2,
  Copy,
  CircleCheck,
  Diamond,
  Clock3,
} from "lucide-react"
import { storySectionProps } from "../../content/sections"
import { trackSignalActive } from "../../analytics/track"

export function Spread({
  id,
  children,
  ink = false,
}: {
  id: string
  children: ReactNode
  ink?: boolean
}) {
  const anchor = "section-" + id
  return (
    <section
      className={"edition" + (ink ? " ink" : "")}
      id={anchor}
      {...storySectionProps(anchor)}
    >
      <div className="spread">{children}</div>
    </section>
  )
}

const cases = [
  {
    name: "Refund and cancel",
    title: "A customer asked to cancel and get a refund.",
    intent: "Stop future charges and return the last payment.",
    steps: [
      "Intent identified",
      "Refund accepted",
      "Job queued",
      "Ticket closed",
    ],
    checks: [
      ["Payment ledger", "Refund pending", "Still inside the refund window."],
      [
        "Billing",
        "Still active",
        "The cutoff passed. Another charge is scheduled.",
      ],
      [
        "Support system",
        "Ticket closed",
        "The support record matches the report.",
      ],
    ],
    cost: "The customer may be billed again. Support has to reopen the case.",
  },
  {
    name: "Lead follow-up",
    title: "A prospect asked for a demo.",
    intent:
      "Assign an owner and deliver a booking link by the next business day.",
    steps: [
      "Request classified",
      "CRM accepted",
      "Email queued",
      "Task closed",
    ],
    checks: [
      ["CRM", "Owner assigned", "The account has an owner."],
      ["Mail server", "Link bounced", "The deadline passed without delivery."],
      ["Task log", "Task closed", "The task closed when the email was queued."],
    ],
    cost: "Sales sees a completed task while the prospect is still waiting.",
  },
  {
    name: "Invoice collection",
    title: "A customer paid an overdue invoice.",
    intent:
      "Apply the payment and stop reminders before the next collection run.",
    steps: [
      "Payment matched",
      "Update accepted",
      "Sync finished",
      "Case closed",
    ],
    checks: [
      ["Ledger", "Payment posted", "The balance is zero."],
      [
        "Collections",
        "Reminder sent",
        "A notice went out after the payment posted.",
      ],
      ["Case history", "Case closed", "The payment case was marked resolved."],
    ],
    cost: "Finance has to explain a collection notice for an invoice already paid.",
  },
]
const systems = [Bot, Plug, Database, MessagesSquare]
export function CaseStudy() {
  const [index, select] = useState(0)
  const [run, replay] = useState(0)
  const item = cases[index]
  return (
    <Spread id="case">
      <h2>
        Every component can report success while the workflow still{" "}
        <em>fails.</em>
      </h2>
      <p className="deck">
        Follow one request across systems. Compare what each step reported with
        the records that decide the outcome.
      </p>
      <div className="choices">
        {cases.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <article tabIndex={-1} key={index + "-" + run} className="panel exhibit">
        <p>Illustrative case · 0{index + 1}</p>
        <h3>{item.title}</h3>
        <p>{item.intent}</p>
        <div className="between">
          <b>What each step reported</b>
          <span className="success">
            <CircleCheck /> Workflow reported done
          </span>
        </div>
        <div className="chain">
          {item.steps.map((step, i) => {
            const Icon = systems[i]
            return (
              <div key={step}>
                <Icon /> {step}
              </div>
            )
          })}
        </div>
        <div className="connector">Check the records ↓</div>
        <div className="trio">
          {item.checks.map(([source, state, detail], i) => {
            const pending = i === 0 && index === 0
            const Icon = i === 1 ? Diamond : pending ? Clock3 : CircleCheck
            return (
              <div key={source} className={i === 1 ? "discrepancy" : "panel"}>
                {source}
                <h4>
                  <Icon className={i === 1 || pending ? "" : "confirmed"} />
                  {state}
                </h4>
                {detail}
              </div>
            )
          })}
        </div>
        <div className="between">
          <div aria-live="polite">
            <h3>Not complete.</h3>
            {item.cost}
          </div>
          <button
            className="action outline-action"
            onClick={() => {
              replay(run + 1)
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLElement>("#section-case article")
                  ?.focus(),
              )
            }}
          >
            <RotateCcw /> Replay the trace
          </button>
        </div>
      </article>
    </Spread>
  )
}

const files = [
  [
    "Completion Contract",
    "What counts as done?",
    FileCheck,
    "completion-contract.yaml",
    "done_when:\n  - subscription canceled\n  - refund succeeded\n\nif_unknown: keep_pending\nescalate_to: billing_ops",
  ],
  [
    "Evidence Map",
    "Which record proves each condition?",
    Map,
    "evidence-map.md",
    "Subscription → billing\nRefund → payment ledger\nTicket → support history\n\nA closed ticket only proves that the ticket closed.",
  ],
  [
    "Findings",
    "Where did the outcome diverge?",
    NotebookText,
    "findings.md",
    "Reported: complete\nBilling: still active\nRefund: pending\n\nCheck billing before closing the case.",
  ],
  [
    "Test Plan",
    "Which cases should you run?",
    ListChecks,
    "test-cases.json",
    "Active subscription → incomplete\nPending refund → wait\nBoth confirmed → complete",
  ],
  [
    "Runnable checks",
    "How can engineering repeat the check?",
    CodeXml,
    "test_workflow.py",
    "Run the example locally with Python. Compare each fixture with its expected outcome.",
  ],
  [
    "Handoff notes",
    "Who owns the next step?",
    BookOpen,
    "handoff-notes.md",
    "Review the contract with billing operations. Agree on escalation and test ownership.",
  ],
] as const
export function Handoff() {
  const [selected, set] = useState(0)
  const preview = useRef<HTMLElement>(null)
  const [name, , Icon, file, body] = files[selected]
  return (
    <Spread id="deliverables">
      <h2>
        Plain files your engineers can <em>read, compare, and keep.</em>
      </h2>
      <p className="deck">
        The Reliability Diagnostic stands on its own. An optional Fix-It Sprint
        adds runnable checks and a working control.
      </p>
      <div className="split">
        <div>
          <div className="file-row">
            <b>File</b>
            <b>Diagnostic</b>
            <b>Sprint</b>
          </div>
          {files.map(([title, question, Glyph], i) => (
            <button
              key={title}
              className="file-row"
              aria-pressed={i === selected}
              onClick={() => {
                set(i)
                if (window.matchMedia("(max-width:850px)").matches)
                  preview.current?.focus()
              }}
            >
              <span>
                <Glyph /> {title}
                <small>{question}</small>
              </span>
              <span>
                {i < 3 ? (
                  <>
                    <Check /> Included
                  </>
                ) : i === 3 ? (
                  "Starter set"
                ) : (
                  "—"
                )}
              </span>
              <span>
                {i < 3
                  ? "Included"
                  : i === 3
                    ? "Expanded"
                    : i === 4
                      ? "Scoped"
                      : "Included"}
              </span>
            </button>
          ))}
        </div>
        <aside
          ref={preview}
          tabIndex={-1}
          className="sample"
          aria-live="polite"
        >
          <div key={name}>
            <Icon /> {name}
            <pre>{body}</pre>
            <p>Illustrative excerpt · adapted for readability</p>
            <a href={"/handoff/cancel-and-refund/" + file}>
              Open {file} <ArrowRight />
            </a>
          </div>
        </aside>
      </div>
      <div className="between">
        <div>
          <h3>Already have evals and observability?</h3>
          <p>
            Bring them. We use your traces to find the records that prove the
            business outcome.
          </p>
        </div>
        <a className="action outline-action" href="/handoff/cancel-and-refund/">
          Explore the sample handoff <ArrowRight />
        </a>
      </div>
    </Spread>
  )
}

const signals = [
  [
    "Engineering",
    Plug,
    "200 OK",
    "Old value",
    "A tool call succeeds while the state is unchanged.",
    "The API accepted a cancellation. Billing still shows an active plan.",
  ],
  [
    "Engineering",
    RotateCcw,
    "Retry",
    "Refund × 2",
    "A retry repeats an action or drops one.",
    "The first transfer settled after a timeout. The retry issued a second payment.",
  ],
  [
    "Engineering · Product",
    ListChecks,
    "Evals pass",
    "Cases fail",
    "Evals pass while production outcomes differ.",
    "The model selects the right tool. A stale account ID sends the update to the wrong record.",
  ],
  [
    "Operations",
    Bot,
    "Automated",
    "Rechecked",
    "People recheck the AI’s work by hand.",
    "An analyst compares every closed case with the ledger before releasing the batch.",
  ],
  [
    "Support · CX",
    MessagesSquare,
    "Resolved",
    "Reopened",
    "Customers come back after a ticket closes.",
    "The replacement order exists, but the warehouse never received it.",
  ],
  [
    "Product · Founder",
    Database,
    "Adoption",
    "Outcome?",
    "You need evidence before expanding.",
    "Usage doubled. Nobody can tell how many requests reached the promised outcome.",
  ],
] as const
function Bars({ values }: { values: number[] }) {
  return (
    <svg className="bars" viewBox="0 0 68 28" aria-hidden="true">
      {values.map((h, i) => (
        <rect
          key={i}
          x={5 + 21 * i}
          y={28 - h}
          width="14"
          height={h}
          rx="2"
          fill="currentColor"
        />
      ))}
    </svg>
  )
}
const outcomes = [Database, Copy, Diamond, UserRoundCheck, Undo2, Diamond]
export function RecognitionGrid() {
  return (
    <Spread id="recognition">
      <h2>
        When this is worth <em>checking.</em>
      </h2>
      <p className="deck">
        Start with a signal your team recognizes. Each one gives you a question
        to investigate.
      </p>
      <div className="trio signals">
        {signals.map(([role, Icon, start, end, title, detail], i) => {
          const Outcome = outcomes[i]
          return (
            <article className="panel" key={title}>
              <p>{role}</p>
              <div className="mini">
                <span>
                  {i === 2 || i === 5 ? (
                    <Bars values={i === 2 ? [27, 27, 27] : [9, 17, 27]} />
                  ) : (
                    <Icon />
                  )}
                  {start}
                </span>
                <ArrowRight />
                <span>
                  {i === 2 ? <Bars values={[27, 17, 9]} /> : <Outcome />}
                  {end}
                </span>
              </div>
              <h4>{title}</h4>
              <details
                onToggle={(e) => {
                  if (e.currentTarget.open) trackSignalActive(i + 1)
                }}
              >
                <summary>Example</summary>
                {detail}
              </details>
            </article>
          )
        })}
      </div>
      <div className="pair">
        <div>
          <h3>Worth checking when</h3>You have real cases, a consequence if they
          go wrong, and records to check across systems.
        </div>
        <div>
          <h3>Probably not a fit if</h3>You’re still prototyping, need model
          tuning alone, or can already verify every outcome.
        </div>
      </div>
    </Spread>
  )
}
