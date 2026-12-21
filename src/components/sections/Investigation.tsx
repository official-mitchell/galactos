import { type ReactNode } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BookOpen,
  Braces,
  Layers,
  Database,
  CircleCheck,
  Clock,
  TriangleAlert,
  Check,
  FileCheck,
  Map,
  NotebookText,
  ListChecks,
  CodeXml,
  Files,
  MessageSquare,
  RotateCcw,
  UserRoundCheck,
  Mail,
  Receipt,
  Calendar,
  ChartNoAxesCombined,
  GitBranch,
  BookOpenCheck,
  CreditCard,
} from "lucide-react"
import { storySectionProps } from "../../content/sections"
import { trackSignalActive } from "../../analytics/track"
import { useSequence } from "../../motion/useSequence"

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
      className={"chapter" + (ink ? " night" : "")}
      id={anchor}
      {...storySectionProps(anchor)}
    >
      <div className="measure">{children}</div>
    </section>
  )
}
const cases = [
  {
    name: "Refund and Cancel",
    question: "Did billing stop the next charge in time?",
    probes: [
      "Has the refund settled?",
      "Is the subscription active?",
      "Is another charge due?",
    ],
    request: "Cancel my subscription and refund my last payment.",
    deadline:
      "Renewal off by 10:00 · Refund settled within three business days",
    events: [
      "Intent Classified",
      "Policy Retrieved",
      "Refund Accepted",
      "Cancellation Queued",
    ],
    closed: "Support closed ticket C-184 at 09:03.",
    checks: [
      [
        "Payment Ledger",
        "Refund Pending",
        "Within the settlement window",
        "pending",
      ],
      [
        "Subscription Record",
        "Still Active",
        "Checked at 10:05, after cutoff",
        "failed",
      ],
      [
        "Billing Schedule",
        "Renewal Scheduled",
        "Next charge still on file",
        "failed",
      ],
    ],
    verdict: "Cancellation missed the cutoff.",
    consequence:
      "Support needs to reopen the ticket before the customer is charged again.",
    cause:
      "The closing rule may watch for queue acceptance even if the worker fails before writing to billing.",
    test: "Match the job ID to worker attempts and subscription writes. Check the effective date before attributing a worker failure.",
  },
  {
    name: "Lead Follow-Up",
    question: "Can the prospect actually book the demo?",
    probes: [
      "Is there an owner?",
      "Was the link delivered?",
      "Did a retry succeed?",
    ],
    request: "Assign my demo to a rep and send me a booking link.",
    deadline: "An assigned owner and a delivered link by the next business day",
    events: [
      "Demo Identified",
      "Routing Rule Found",
      "Owner Assigned",
      "Email Queued",
    ],
    closed: "The CRM closed the task when the email entered the queue.",
    checks: [
      ["CRM", "Owner Assigned", "The rep is on the account", "verified"],
      ["Mail Server", "Message Bounced", "Delivery was rejected", "failed"],
      [
        "Delivery Log",
        "No Replacement",
        "No delivery by the deadline",
        "failed",
      ],
    ],
    verdict: "The booking link never arrived.",
    consequence: "The rep must follow up before the prospect moves on.",
    cause: "The CRM rule may close on enqueue and ignore a later bounce.",
    test: "Join task and message IDs. Inspect the closure rule, delivery events, retries and alternate sends.",
  },
  {
    name: "Invoice Collection",
    question: "Did collections suppress the next reminder?",
    probes: [
      "Was payment applied?",
      "Was it in time?",
      "Did a reminder go out?",
    ],
    request: "Apply my payment and stop the reminder emails.",
    deadline:
      "Payment posted at 14:00 · Suppress reminders before the 15:00 run",
    events: [
      "Invoice Matched",
      "Account Found",
      "Payment Posted",
      "Sync Completed",
    ],
    closed: "Finance closed the case after a successful sync.",
    checks: [
      ["Ledger", "Zero Balance", "Payment posted at 14:00", "verified"],
      [
        "Run Schedule",
        "Cutoff Met",
        "Posting preceded the 15:00 run",
        "verified",
      ],
      ["Collections", "Reminder Sent", "Dispatched at 15:02", "failed"],
    ],
    verdict: "A paid customer got a reminder.",
    consequence:
      "Finance has to explain why the customer was asked to pay twice.",
    cause:
      "The batch may have used a list prepared before posting without checking the final balance.",
    test: "Align posting, snapshot, cutoff and dispatch times in one time zone. Rule out delayed events.",
  },
]
const systems = [
  [BrainCircuit, "Model"],
  [BookOpen, "Retrieval"],
  [Braces, "API"],
  [Layers, "Queue"],
  [Database, "System of Record"],
] as const
const timing = [800, 760, 760, 760, 1050, 1100, 850, 850, 900, 950, 850, 13500]
export function CaseStudy() {
  const { ref, step, cycle, select, control, readingProps } = useSequence(
    timing,
    cases.length,
    true,
  )
  const item = cases[cycle]
  return (
    <Spread id="case">
      <div className="lead-in">
        <h2>
          Every component can report success while the workflow still{" "}
          <em>fails</em>.
        </h2>
        <p>
          The gap becomes harder to see when work crosses models, retrieval,
          APIs, queues, automation, approvals, and the system of record.
        </p>
      </div>
      <div ref={ref} className="instrument" data-beat={step} {...readingProps}>
        <div className="switcher">
          <span className="kicker">Illustrative Cases</span>
          <div className="selectors">
            {cases.map((c, i) => (
              <button
                key={c.name}
                aria-pressed={cycle === i}
                onClick={() => {
                  select(i)
                  trackSignalActive(i + 1)
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
          {control}
        </div>
        <div className="case-body" key={cycle}>
          <div className="obligation">
            <h3>“{item.request}”</h3>
            <p>{item.deadline}</p>
          </div>
          <ol className="systems">
            {systems.map(([Icon, name], i) => {
              const reported = step > (i === 4 ? 5 : i)
              return (
                <li className={reported ? "read" : ""} key={name}>
                  <span className="machine">
                    <Icon />
                    {reported && <Check className="tick" />}
                  </span>
                  <b>{name}</b>
                  <span>
                    {reported
                      ? (item.events[i] ?? "Independent Read")
                      : i === 4
                        ? "Not Yet Read"
                        : "Awaiting Event"}
                  </span>
                </li>
              )
            })}
          </ol>
          <div className="closure" data-shown={step >= 5}>
            <CircleCheck />
            {item.closed}
          </div>
          <div className="check-title kicker">Check the Records</div>
          <div className="checks">
            {item.checks.map(([record, state, note, status], i) => {
              const read = step >= 6 + i
              const Icon =
                !read || status === "pending"
                  ? Clock
                  : status === "failed"
                    ? TriangleAlert
                    : CircleCheck
              return (
                <div key={record} className={read ? status : ""}>
                  <b>{record}</b>
                  <strong>
                    <Icon />
                    {read ? state : "Unread"}
                  </strong>
                  <p>{read ? note : item.probes[i]}</p>
                </div>
              )
            })}
          </div>
          <div className="interpretation">
            {step < 9 && (
              <div className="pending-question">
                <span className="kicker">The Question</span>
                <h3>{item.question}</h3>
              </div>
            )}
            <div className="verdict" data-shown={step >= 9}>
              <p className="kicker warn">Incomplete</p>
              <h3>{item.verdict}</h3>
              <p>{item.consequence}</p>
            </div>
            <div className="inquiry" data-shown={step >= 10}>
              <p>
                <strong>Possible Cause</strong>
                {item.cause}
              </p>
              <p>
                <strong>How to Check</strong>
                {item.test}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Spread>
  )
}

export const handoff = "/handoff/cancel-and-refund/"
const files = [
  [
    FileCheck,
    "completion-contract.yaml",
    <>
      What counts as <strong>done</strong>?
    </>,
    "Included",
    "Carried forward",
  ],
  [
    Map,
    "evidence-map.md",
    <>
      Which record <strong>proves each condition</strong>?
    </>,
    "Included",
    "Carried forward",
  ],
  [
    NotebookText,
    "findings.md",
    <>
      <strong>What broke</strong>, and what should we check first?
    </>,
    "Included",
    "Updated for agreed work",
  ],
  [
    ListChecks,
    "test-cases.json",
    <>
      What must <strong>keep passing</strong>?
    </>,
    "Starter cases",
    "Agreed expanded cases",
  ],
  [
    CodeXml,
    "test_workflow.py",
    <>
      Can engineering <strong>rerun the check</strong>?
    </>,
    "Outside scope",
    "Runnable checks for the agreed repair",
  ],
  [
    Files,
    "handoff-notes.md",
    <>
      <strong>What changed</strong>, and who owns it?
    </>,
    "Outside implementation scope",
    "Change and ownership notes",
  ],
] as const
export function Handoff() {
  return (
    <Spread id="deliverables" ink>
      <div className="lead-in">
        <h2>
          Plain files your engineers can <em>read</em>, <em>compare</em>, and{" "}
          <em>keep</em>.
        </h2>
        <p>
          The Reliability Diagnostic gets you started, the optional Fix-It
          Sprint adds runnable checks and a working control.
        </p>
      </div>
      <div className="inventory">
        <div className="file-table">
          <div className="file-head kicker">
            <span>File</span>
            <span>Reliability Diagnostic</span>
            <span>Optional Fix-It Sprint</span>
          </div>
          {files.map(([Icon, name, question, d, s]) => (
            <div key={name} className="file-line">
              <div>
                <Icon />
                <div>
                  <b>{name}</b>
                  <p>{question}</p>
                </div>
              </div>
              <span>
                <b>Reliability Diagnostic</b>
                {d}
              </span>
              <span>
                <b>Optional Fix-It Sprint</b>
                {s}
              </span>
            </div>
          ))}
        </div>
        <aside className="folio" id="section-artifacts">
          <div className="kicker">Worked Finding · C-184</div>
          <h3>The queue accepted the job. Did billing stop the renewal?</h3>
          <dl>
            {[
              ["09:02", "Queue", "Accepted"],
              ["10:00", "Cutoff", "Renewal must be off"],
              ["10:05", "Billing", "Still scheduled"],
            ].map(([time, name, state]) => (
              <div key={time}>
                <dt>
                  {time} · {name}
                </dt>
                <dd>{state}</dd>
              </div>
            ))}
          </dl>
          <p>
            <strong>Proposed Control</strong>Hold closure until billing confirms
            the change. Route missed cutoffs to Billing Operations.
          </p>
          <a href="/method#section-artifacts" className="text-link">
            Inspect the Sample Handoff <ArrowUpRight />
          </a>
        </aside>
      </div>
      <div className="scope-note">
        <p>
          The <strong>Reliability Diagnostic</strong> is a paid investigation of
          one workflow using agreed evidence. Findings include recommended
          owners and next steps.
        </p>
        <p>
          The optional <strong>Fix-It Sprint</strong> implements a working
          control at the agreed point in your system. Your engineers review the
          change.
        </p>
      </div>
      <div className="objection">
        <h3>
          “Our team and eval tools <em>already do this</em>”
        </h3>
        <p>
          Bring them. We use your traces to find the records that prove the
          business outcome. Someone still has to decide what verified completion
          means for your business and which record proves it.
        </p>
        <p>
          If your team already checks that condition reliably, start with the
          next unanswered question.
        </p>
      </div>
    </Spread>
  )
}
const signals = [
  [
    "Customers Come Back After “Resolved”",
    "Support reopens the same ticket.",
    "Did closure depend on a downstream change?",
    MessageSquare,
    RotateCcw,
  ],
  [
    "Your Team Still Checks Every Run",
    "The review queue grows with each automated action.",
    "Which checks need judgment, and which can a record settle?",
    Layers,
    UserRoundCheck,
  ],
  [
    "A Customer Receives Two Refunds",
    "Finance has to recover a duplicate credit.",
    "Did a retry repeat the payment?",
    GitBranch,
    CreditCard,
  ],
  [
    "A Paid Customer Gets a Reminder",
    "Collections asks for money already received.",
    "When did collections last read the balance?",
    Receipt,
    Mail,
  ],
  [
    "A Policy Changed. The Answers Didn’t.",
    "Reviewers keep correcting yesterday’s terms.",
    "Which version was effective when the agent answered?",
    Calendar,
    BookOpenCheck,
  ],
  [
    "You’re About to Expand the Rollout",
    "Usage is rising. Nobody knows how often the promise holds.",
    "Which verified outcomes and exceptions would warrant expansion?",
    ChartNoAxesCombined,
    Database,
  ],
] as const
export function RecognitionGrid() {
  return (
    <Spread id="recognition">
      <h2>
        When Your Workflow Is <em>Worth Checking</em>
      </h2>
      <div className="signals">
        {signals.map(([title, impact, question, Start, End]) => (
          <details key={title}>
            <summary>
              <span className="mini-flow">
                <Start />
                <ArrowRight />
                <End />
              </span>
              <span>
                <b>{title}</b>
                <span>{impact}</span>
              </span>
            </summary>
            <p>{question}</p>
          </details>
        ))}
      </div>
    </Spread>
  )
}
