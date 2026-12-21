import { useEffect, useState } from "react"
import {
  Bot,
  Plug,
  Database,
  MessagesSquare,
  ScanSearch,
  FileCheck,
  PenLine,
  Printer,
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  LockKeyhole,
  CodeXml,
  Check,
  Diamond,
  Users,
  Eye,
  Repeat2,
  Clock,
  Scale,
} from "lucide-react"
import { Spread } from "./Investigation"
import { homeCopy } from "../../content/copy"
import { trackMethodReplay } from "../../analytics/track"

export function Explanation() {
  return (
    <Spread id="mechanism">
      <h2>
        Why didn’t we <em>see this?</em>
      </h2>
      <p className="deck">
        Each team can be right about its part. The gap appears when nobody
        follows a request across the whole workflow.
      </p>
      <div className="panel blue">
        <h4>
          <ScanSearch /> One request, across all the records
        </h4>
        <div className="chain">
          <div>
            <Bot /> Model team<p>Intent correct</p>
          </div>
          <div>
            <MessagesSquare /> Support<p>Ticket closed</p>
          </div>
          <div>
            <Database /> Payments<p>Refund queued</p>
          </div>
          <div>
            <Users /> Customer<p>Still subscribed</p>
          </div>
        </div>
        <p>
          We connect those records using the same case ID and timing. Your team
          keeps ownership of each system.
        </p>
      </div>
      <div className="between">
        <div>
          <h3>When an outside answer helps</h3>Before a rollout, a customer
          review, or a board meeting, you need a finding others can check. If
          your own team can follow the records, start there.
        </div>
        <a href="#section-proof">Run the self-check ↓</a>
      </div>
    </Spread>
  )
}
export function Comparison() {
  return (
    <Spread id="verification">
      <h2>
        “Done” has <em>two meanings.</em>
      </h2>
      <p className="deck">
        Both start from the same reported steps. Only one tests the records that
        decide the outcome.
      </p>
      <div className="panel exhibit">
        <div className="chain">
          <div>
            <Bot /> Model responded
          </div>
          <div>
            <Plug /> API accepted
          </div>
          <div>
            <Database /> Job finished
          </div>
          <div>
            <MessagesSquare /> Case closed
          </div>
        </div>
        <div className="connector">Where the workflow’s own evidence ends</div>
        <div className="pair">
          <div className="panel">
            <h3>Reported completion</h3>The workflow reached its last step.
            Reading its own report again gives the same answer.
            <h4>
              <Check className="confirmed" /> The workflow says “done”
            </h4>
          </div>
          <div className="panel blue">
            <h3>Independent outcome check</h3>Read every required condition in
            its authoritative record. Keep missing evidence open.
            <h4>
              <Diamond /> Mismatch means incomplete
            </h4>
            <h4>
              <ScanSearch /> All conditions verified means complete
            </h4>
          </div>
        </div>
      </div>
      <h3>Six ways a finished workflow isn’t finished</h3>
      <div className="trio">
        {([
          [Users, "Definition", "What counts as done?"],
          [Scale, "Judgment", "Did it decide correctly?"],
          [Clock, "Follow-through", "Did it hold after the deadline?"],
          [LockKeyhole, "Authority", "Was the action allowed?"],
          [Repeat2, "Execution", "Did it happen once?"],
          [Eye, "Change and visibility", "Can we still prove it?"],
        ] as const).map(([Icon, title, q]) => (
          <div className="rule" key={title}>
            <Icon /> <b>{title}</b>
            <p>{q}</p>
          </div>
        ))}
      </div>
    </Spread>
  )
}

export function SelfCheck() {
  const [open, set] = useState(false)
  return (
    <Spread id="proof">
      <h2>
        Try this on <em>five cases.</em>
      </h2>
      <p className="deck">
        A spot check you can run with your own records. Keep all case data
        inside your team.
      </p>
      <div className="chain">
        <div>
          <FileCheck /> 1 · Pick five recent cases
          <p>Choose requests the workflow marked done.</p>
        </div>
        <div>
          <PenLine /> 2 · Define completion
          <p>Write down the conditions, proof source and deadline.</p>
        </div>
        <div>
          <Database /> 3 · Check the record
          <p>Read the actual state for each case at the agreed time.</p>
        </div>
      </div>
      <p>
        Five cases can expose a gap. They can’t establish a reliability rate.
      </p>
      <div className="choices">
        <button
          className="action outline-action"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          <FileCheck />
          {open ? "Close" : "Open"} the worksheet
        </button>
        <button
          className="action outline-action"
          onClick={() => window.print()}
        >
          <Printer /> Print worksheet
        </button>
      </div>
      <div className="worksheet panel" data-open={open}>
        <h3>Five-case worksheet</h3>
        <p>
          For each case, mark confirmed, pending, contradicted or unknown.
          Investigate any contradictions or missing evidence before expanding.
          Use anonymous labels only. Entries stay in this tab and clear on
          reload.
        </p>
        {[1, 2, 3, 4, 5].map((i) => (
          <div className="rule" key={i}>
            <b>Case {i}</b>
            {[
              "Required outcome and deadline",
              "Record checked and actual state",
              "Verdict and next action",
            ].map((label) => (
              <label key={label}>
                {label}
                <input aria-label={`Case ${i} · ${label}`} autoComplete="off" />
              </label>
            ))}
          </div>
        ))}
      </div>
    </Spread>
  )
}

const observations = [
  [
    "Completion contract",
    "Cancel by the cutoff. Settle the refund within the agreed window.",
    "Both conditions required",
  ],
  [
    "Execution trace",
    "The model interpreted the request. The API accepted it. The queue ran and the ticket closed.",
    "Four steps reported success",
  ],
  [
    "Evidence map",
    "Billing still shows an active plan after the cutoff. The ledger shows a pending refund inside its window.",
    "Still active",
  ],
  [
    "Findings",
    "The ticket closed when the job finished, before anyone checked the billing record.",
    "Closure preceded verification",
  ],
  [
    "Cause check",
    "Replay with a delayed billing update. Check whether closure depends on the job status alone.",
    "Hypothesis awaiting a test",
  ],
  [
    "Test plan",
    "Block closure until billing confirms cancellation and the ledger shows settlement. Test delays, retries and missing evidence.",
    "Retest before rollout",
  ],
]
export function Walkthrough() {
  const [step, set] = useState(0)
  const [playing, play] = useState(false)
  const [paused, pause] = useState(false)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step === 5) play(false)
      else set(step + 1)
    }, 5200)
    return () => clearTimeout(timer)
  }, [playing, step])
  function choose(i: number) {
    play(false)
    pause(false)
    set(i)
  }
  const [title, question] = homeCopy.method.steps[step]
  const [file, description, result] = observations[step]
  return (
    <Spread id="method" ink>
      <h2>
        Follow the <em>outcome.</em>
      </h2>
      <p className="deck">
        Six steps on one illustrative case. Each adds evidence to the same
        record.
      </p>
      <div className="timeline">
        {homeCopy.method.steps.map(([name], i) => (
          <button
            key={name}
            aria-pressed={step === i}
            onClick={() => choose(i)}
          >
            <span>{i + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <div className="viewer" aria-live="polite">
        <div key={step}>
          <h3>
            {step + 1} · {title}
          </h3>
          <p>{question}</p>
          <div>
            <FileCheck /> {file}
            <p>{description}</p>
          </div>
          <div>
            <ScanSearch /> {result}
          </div>
        </div>
      </div>
      <div className="choices">
        <button disabled={!step} onClick={() => choose(step - 1)}>
          <ArrowLeft /> Previous
        </button>
        <button disabled={step === 5} onClick={() => choose(step + 1)}>
          Next <ArrowRight />
        </button>
        <button
          onClick={() => {
            if (!playing && !paused) {
              set(0)
              trackMethodReplay()
            }
            pause(playing)
            play(!playing)
          }}
        >
          {playing ? (
            <>
              <Pause /> Pause
            </>
          ) : (
            <>
              <Play /> {paused ? "Resume" : "Play all six"}
            </>
          )}
        </button>
        <a href="/method">Read the method →</a>
      </div>
    </Spread>
  )
}

export function EngagementPath() {
  return (
    <Spread id="engagement">
      <h2>
        Investigate one workflow. Repair it <em>if you choose.</em>
      </h2>
      <div className="panel exhibit">
        <div className="chain">
          <div>
            <MessagesSquare /> Fit conversation
            <p>Which outcome matters? What can you inspect?</p>
          </div>
          <div>
            <PenLine /> Written scope
            <p>
              Agree on fees, timing, access and data handling before work
              starts.
            </p>
          </div>
          <div className="blue">
            <ScanSearch /> Reliability Diagnostic
            <p>
              Get a completion contract, evidence map, findings and starter test
              plan. No production changes.
            </p>
          </div>
        </div>
        <div className="connector">Your decision after the diagnostic</div>
        <div className="trio">
          <div className="panel">
            <h4>
              <Check /> Conclude
            </h4>
            A review may find no material gap in the cases examined. Missing
            evidence stays unverified.
          </div>
          <div className="panel">
            <h4>
              <Users /> Repair in-house
            </h4>
            Your team uses the findings and test plan to make and verify its
            changes.
          </div>
          <div className="panel">
            <h4>
              <CodeXml /> Optional Fix-It Sprint
            </h4>
            Separately authorize a working control, runnable tests and handoff.
            Your team reviews and merges.
          </div>
        </div>
      </div>
      <div className="choices">
        <a className="action" href="#section-cta">
          Discuss a workflow <ArrowRight />
        </a>
        <p>
          Security audits, ongoing monitoring and certification are outside
          scope.
        </p>
      </div>
    </Spread>
  )
}
export function Practitioner() {
  return (
    <Spread id="artifacts">
      <div className="byline">
        <span className="monogram">MO</span>
        <div>
          <h2>
            Who does the <em>work.</em>
          </h2>
          <h3>Mitchell Opatowsky</h3>
          <p>Founder and principal practitioner</p>
          <p>
            Mitchell runs each diagnostic personally. He agrees the scope with
            you, reads the evidence with your engineers and handles any
            implementation you separately authorize.
          </p>
          <p>
            Examples on this page are illustrative. They describe no client
            results.
          </p>
          <a href="mailto:hello@galactos.io">Email Mitchell →</a>
        </div>
      </div>
    </Spread>
  )
}
