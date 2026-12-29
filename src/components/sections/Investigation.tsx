import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react"
import {
  ArrowRight,
  ChevronDown,
  FileSearch,
  Search,
  ShieldCheck,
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
import { isOverText, useStationaryClick } from "../../motion/useStationaryClick"
import { ClockText } from "../ClockTime"

export function Spread({
  id,
  children,
  ink = false,
  sectionProps,
}: {
  id: string
  children: ReactNode
  ink?: boolean
  sectionProps?: ComponentPropsWithoutRef<"section">
}) {
  const anchor = "section-" + id
  return (
    <section
      className={"chapter" + (ink ? " night" : "")}
      id={anchor}
      {...storySectionProps(anchor)}
      {...sectionProps}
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
    requirements: [
      "Renewal off by 10:00",
      "Refund settled within three business days",
    ],
    events: [
      "Intent Classified",
      "Policy Retrieved",
      "Refund Accepted",
      "Cancellation Queued",
    ],
    closed: "Support closed the ticket at 09:03.",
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
    requirements: [
      "An assigned owner",
      "Booking link delivered by the next business day",
    ],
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
    requirements: [
      "Payment applied to the invoice",
      "Reminders suppressed before the 15:00 run",
    ],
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
const timing = [
  850, 1100, 950, 1100, 1150, 1150, 1150, 1150, 1200, 1250, 1350, 15000,
]
export function CaseStudy() {
  const { ref, step, cycle, select, enabled, paused, togglePaused, run } =
    useSequence(timing, true)
  const { pointerProps, isStationaryClick } = useStationaryClick()
  const item = cases[cycle]
  return (
    <Spread
      id="case"
      sectionProps={{
        ...pointerProps,
        onClick: (event) => {
          if (
            !enabled ||
            event.detail === 0 ||
            !isStationaryClick(event) ||
            (event.target as Element).closest("button, a, summary, input") ||
            isOverText(event.clientX, event.clientY)
          )
            return
          togglePaused()
        },
      }}
    >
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
      <div
        ref={ref}
        className="instrument"
        data-beat={step}
        data-paused={enabled && paused}
        role="group"
        aria-label="Illustrative cases"
        aria-description={
          enabled
            ? `Animation ${
                paused ? "paused" : "playing"
              }. Press Space to toggle playback.`
            : undefined
        }
        tabIndex={enabled ? 0 : undefined}
        onKeyDown={(event) => {
          if (
            !enabled ||
            event.target !== event.currentTarget ||
            event.key !== " " ||
            event.repeat
          )
            return
          event.preventDefault()
          togglePaused()
        }}
      >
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
        </div>
        <div className="case-body" key={run}>
          <div className="obligation" data-shown={step >= 1}>
            <h3>{item.request}</h3>
          </div>
          <div className="case-question" data-shown={step >= 2}>
            <p className="case-question-text">{item.question}</p>
            <ul className="requirements" aria-label="Completion requirements">
              {item.requirements.map((requirement, i) => {
                const Icon = i === 0 ? FileCheck : Clock
                return (
                  <li key={requirement}>
                    <Icon />{" "}
                    <span>
                      <ClockText>{requirement}</ClockText>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
          <div data-shown={step >= 3}>
            <h3 className="case-label">Verified Completion</h3>
            <div className="checks">
              {item.checks.map(([record, state, note, status], i) => {
                const read = step >= 3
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
                    <p>
                      <ClockText>{read ? note : item.probes[i]}</ClockText>
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
          <h3 className="case-label workflow-label" data-shown={step >= 4}>
            The Workflow
          </h3>
          <ol className="systems" data-shown={step >= 4}>
            {systems.map(([Icon, name], i) => {
              const reported = step >= 4 + i
              return (
                <li className={reported ? "read" : ""} key={name}>
                  <span className="machine" data-shown={reported}>
                    <Icon />
                    {reported && <Check className="tick" />}
                  </span>
                  <b data-shown={reported}>{name}</b>
                  <span data-shown={reported}>
                    {item.events[i] ?? "Independent Read"}
                  </span>
                </li>
              )
            })}
          </ol>
          <div className="closure" data-shown={step >= 9}>
            <CircleCheck />
            <span>
              <ClockText>{item.closed}</ClockText>
            </span>
          </div>
          <div className="interpretation">
            <h3 className="case-label" data-shown={step >= 10}>
              Post-Mortem Analysis
            </h3>
            <div className="verdict" data-shown={step >= 10}>
              <p className="kicker warn">Incomplete</p>
              <h4>{item.verdict}</h4>
              <p>{item.consequence}</p>
            </div>
            <div className="inquiry" data-shown={step >= 11}>
              <div>
                <Search />
                <p>
                  <strong>Possible Cause</strong>
                  {item.cause}
                </p>
              </div>
              <div>
                <FileSearch />
                <p>
                  <strong>How to Check</strong>
                  {item.test}
                </p>
              </div>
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
const handoffTiming = [1200, 1550, 0]
function HandoffCheck() {
  const { ref, step } = useSequence(handoffTiming)
  return (
    <div className="handoff-check" ref={ref}>
      <ol aria-label="Example handoff check">
        {([
          [Layers, "Queue accepts request"],
          [ShieldCheck, "Check the downstream record"],
          [
            UserRoundCheck,
            "Keep open and route to an owner if the record disagrees",
          ],
        ] as const).map(([Icon, label], i) => (
          <li key={label} data-shown={step >= i}>
            <Icon /> {label}
          </li>
        ))}
      </ol>
    </div>
  )
}
export function Handoff() {
  return (
    <Spread id="deliverables" ink>
      <div className="lead-in">
        <h2>
          Plain files your engineers can <em>read</em>, <em>compare</em>, and{" "}
          <em>keep</em>.
        </h2>
        <p>
          The <strong>Reliability Diagnostic</strong> gets you started. The
          optional <strong>Fix-It Sprint</strong> adds runnable checks and a
          working control.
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
          <h3>Your queue accepted the request.</h3>
          <p className="folio-subtitle">Does your agent handoff work?</p>
          <HandoffCheck />
          <a href="/method#section-artifacts" className="action">
            Inspect the Sample Handoff <ArrowRight />
          </a>
        </aside>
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
const signalTiming = signals.map(() => 4200)

export function RecognitionGrid() {
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const { pointerProps, isStationaryClick } = useStationaryClick()
  const { ref, step, enabled } = useSequence(
    signalTiming,
    true,
    hovering || focused || selected !== null,
  )
  const open = selected ?? (enabled ? step : -1)

  return (
    <Spread id="recognition">
      <h2>
        When Your Workflow Is <em>Worth Checking</em>
      </h2>
      <div
        className="signals"
        ref={ref}
        {...pointerProps}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false)
          setSelected((current) => (current === -1 ? null : current))
        }}
        onFocus={(event) =>
          setFocused((event.target as Element).matches(":focus-visible"))
        }
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false)
            setSelected((current) => (current === -1 ? null : current))
          }
        }}
      >
        {signals.map(([title, impact, question, Start, End], index) => (
          <details key={title} open={open === index}>
            <summary
              onClick={(event) => {
                event.preventDefault()
                if (!isStationaryClick(event)) return
                setSelected(open === index ? -1 : index)
              }}
            >
              <span className="mini-flow">
                <Start />
                <ArrowRight />
                <End />
              </span>
              <span>
                <b>{title}</b>
                <span>{impact}</span>
              </span>
              <ChevronDown className="signal-toggle" aria-hidden="true" />
            </summary>
            <p>{question}</p>
          </details>
        ))}
      </div>
    </Spread>
  )
}
