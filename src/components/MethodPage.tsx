import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Check,
  Download,
  Clock,
  TriangleAlert,
  ShieldCheck,
  ScanSearch,
  Repeat2,
  History,
  FileQuestion,
  ClipboardCheck,
  MailX,
  BookOpen,
} from "lucide-react"
import { SiteHeader } from "./shell/SiteHeader"
import { FinalCta, SiteFooter } from "./sections/FinalCta"
import { ClockText, ClockTime } from "./ClockTime"
import { handoff } from "./sections/Investigation"
import { useSequence } from "../motion/useSequence"
import { WorkflowArt } from "./sections/WorkflowArt"

function Opening() {
  return (
    <section className="chapter dossier" id="case">
      <div className="measure">
        <a href="/#section-case" className="text-link">
          <ArrowLeft /> Back to the Cases
        </a>
        <div className="split">
          <div>
            <p className="kicker">How It Works · Illustrative Support Case</p>
            <h1>
              Support closed the ticket at <ClockTime value="09:03" />.{" "}
              <em>Was it safe</em> to tell the customer the subscription was
              canceled?
            </h1>
            <p>
              Follow one fictional request across support, payments and billing.
              The sample contains no client data. All times are local to the
              same billing system.
            </p>
          </div>
          <div className="snapshot">
            <div>
              <WorkflowArt index={0} />
              <div>
                <p className="kicker">
                  <ClockTime value="09:00" /> · Customer Request
                </p>
                <h3>
                  “Please cancel my subscription and refund my last payment.”
                </h3>
              </div>
            </div>
            <div>
              <WorkflowArt index={4} />
              <div>
                <p className="kicker">
                  <ClockTime value="10:05" /> · Billing Schedule
                </p>
                <h3 className="warn">Renewal Still Scheduled</h3>
              </div>
            </div>
            <p>
              <strong>No.</strong> The <ClockTime value="10:00" /> cancellation
              cutoff has passed. The refund is still within its
              three-business-day window.
            </p>
          </div>
        </div>
        <nav aria-label="Investigation chapters">
          {[
            ["#section-method", "Investigation"],
            ["#failure-modes", "Six Failure Modes"],
            ["#domains", "Other Workflows"],
            ["#section-artifacts", "Sample Handoff"],
            ["#scope", "Scope"],
          ].map(([href, label]) => (
            <a key={href} href={href}>
              {label}
              <ArrowDown />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
const steps = [
  [
    "Define Completion",
    "What did the customer have a right to expect?",
    "Renewal off by 10:00. No next charge. Refund settled within three business days.",
  ],
  [
    "Trace Execution",
    "What did each system do?",
    "09:02 · Refund accepted and cancellation queued. 09:03 · Support closed the ticket.",
  ],
  [
    "Verify Actual State",
    "Which facts can we check independently?",
    "10:05 · Billing and ledger read",
  ],
  [
    "Reconstruct Divergence",
    "Where did the report outrun the evidence?",
    "09:03 closed → 10:00 cutoff → 10:05 still active. The refund remains pending.",
  ],
  [
    "Confirm Causes",
    "What would establish the cause?",
    "Unconfirmed. Match the missing worker result to the billing write and its effective date.",
  ],
  [
    "Prioritize Repairs",
    "What should engineering test first?",
    "Proposed · Hold closure if renewal is still on. Test an accepted job with no write. Assign the exception to Billing Operations.",
  ],
]
const pacing = [3400, 3600, 3800, 4000, 4200, 0]
function Investigation() {
  const { ref, step, control, select } = useSequence(pacing)
  return (
    <section className="chapter night" id="section-method">
      <div className="measure">
        <div className="pair">
          <h2>
            Follow the <em>outcome</em>.
          </h2>
          {control}
        </div>
        <div className="guided" ref={ref}>
          <div className="questions">
            <div
              className="step-list"
              style={{ transform: "translateY(" + step * 100 + "%)" }}
              aria-hidden="true"
            />
            {steps.map(([label, q], i) => (
              <div key={label} className={i === step ? "now" : ""}>
                <b>0{i + 1}</b>
                <div>
                  <strong>{label}</strong>
                  <p>{q}</p>
                </div>
              </div>
            ))}
            {step < 5 && (
              <button className="text-link" onClick={() => select(0)}>
                Show All Evidence <ArrowDown />
              </button>
            )}
          </div>
          <ol className="ledger">
            {steps.map(([label, , text], i) => (
              <li key={label} data-active={step === i} data-known={step >= i}>
                <span className="kicker">
                  0{i + 1} · {label}
                </span>
                <p className="mobile-probe">{steps[i][1]}</p>
                <div data-shown={step >= i}>
                  <ClockText>{text}</ClockText>
                  {i === 2 && (
                    <div className="fields">
                      <span>
                        Subscription <b>Active</b>
                      </span>
                      <span>
                        Renewal <b>Scheduled</b>
                      </span>
                      <span>
                        Refund <b>Pending</b>
                      </span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
function Reasoning() {
  return (
    <section className="chapter">
      <div className="measure">
        <div className="split">
          <div>
            <p className="kicker">Cause Unconfirmed</p>
            <h2>
              What would change <em>the finding?</em>
            </h2>
            <p>
              The billing record conflicts with the closure. Before blaming a
              worker, check whether the displayed record was current and whether
              the agreement allowed a later effective date.
            </p>
          </div>
          <dl className="ruled">
            {[
              [
                "Worker Failure",
                "A committed billing write for the right subscription before 10:00 would rule out a missing write. Join the job ID to worker attempts and the commit.",
              ],
              [
                "Effective-Date Rule",
                "Compare the policy in effect at 09:00 with the scheduled termination. A requirement to disable renewal immediately rules out a permitted delay.",
              ],
              [
                "Stale Read",
                "Read the primary billing history with its revision and timestamp. An unbroken active state through 10:05 rules out a lagging display.",
              ],
            ].map(([label, detail]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <ClockText>{detail}</ClockText>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="depth">
          <h3>How Far Does the Evidence Reach?</h3>
          <ol>
            {[
              ["Conversation", "“Canceled” tells us what the agent said."],
              ["Component", "Queue acceptance proves receipt of the job."],
              [
                "Business State",
                "Billing history establishes whether renewal was disabled by 10:00.",
              ],
              [
                "Durability",
                "Check again after the billing run and the settlement window.",
              ],
              [
                "Judgment",
                "An authorized reviewer resolves a disputed policy exception. A ledger can only settle the payment question.",
              ],
            ].map(([label, desc]) => (
              <li key={label}>
                <strong>{label}</strong>
                <p>
                  <ClockText>{desc}</ClockText>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
const failures = [
  [
    "Intent and Authority",
    [
      [
        FileQuestion,
        "Definition",
        "What counts as done?",
        "Ticket closure stands in for cancellation.",
        "Require renewal off by the cutoff.",
      ],
      [
        ShieldCheck,
        "Authority",
        "Who can authorize it?",
        "An unverified requester triggers a refund.",
        "Check identity and permission before release.",
      ],
    ],
  ],
  [
    "Decision and Action",
    [
      [
        ScanSearch,
        "Judgment",
        "Which rule applies?",
        "The agent relies on an expired refund policy.",
        "Record the version effective at decision time.",
      ],
      [
        Repeat2,
        "Execution",
        "Did the action happen once?",
        "A retry issues a second refund.",
        "Enforce one credit per authorized request.",
      ],
    ],
  ],
  [
    "Durability and Assurance",
    [
      [
        Clock,
        "Follow-Through",
        "Did the change hold?",
        "Renewal remains enabled after the deadline.",
        "Recheck the schedule and assign exceptions.",
      ],
      [
        History,
        "Change and Visibility",
        "Would we catch a regression?",
        "A prompt edit silently drops the billing check.",
        "Retain evidence and rerun the missed-cutoff case.",
      ],
    ],
  ],
] as const
function FailureModes() {
  return (
    <section className="chapter classifications" id="failure-modes">
      <div className="measure">
        <h2>
          Six ways a finished workflow <em>isn’t finished</em>.
        </h2>
        {failures.map(([pair, items]) => (
          <div key={pair} className="failure-pair">
            <h3>{pair}</h3>
            {items.map(([Icon, label, q, issue, fix]) => (
              <div key={label}>
                <span className="kicker">
                  <Icon />
                  {label}
                </span>
                <strong>{q}</strong>
                <p>{issue}</p>
                <p>
                  <ShieldCheck />
                  {fix}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
function Domains() {
  return (
    <section id="domains" className="chapter">
      <div className="measure">
        <h2>
          This problem appears anywhere AI <em>crosses systems</em>.
        </h2>
        <div className="domains">
          <article>
            <h3>
              <MailX /> Revenue
            </h3>
            <p>
              A prospect asks for a demo. The CRM says “qualified and routed.”
            </p>
            <div className="mail-route">
              <span>
                CRM Owner<b>Assigned</b>
              </span>
              <ArrowRight />
              <span>
                Mail Server<b className="warn">Bounced</b>
              </span>
            </div>
            <p>
              <strong>The prospect still has no link.</strong> Require a named
              owner in the CRM and a delivery event by the next business day.
              Check for a replacement send before asking the rep to follow up.
            </p>
            <a href="#map" className="text-link">
              Map Events to Records <ArrowRight />
            </a>
          </article>
          <article>
            <h3>
              <BookOpen /> Knowledge
            </h3>
            <p>
              A support bot cites a return policy and promises a 30-day window.
            </p>
            <div className="versions">
              <span>
                Version 3 · Cited <s>30 days</s>
              </span>
              <span>
                Version 4 · Effective at Purchase <b>14 days</b>
              </span>
            </div>
            <p>
              <strong>The customer may miss the return window.</strong> Verify
              the source owner, effective date and product eligibility. Route an
              ambiguous holiday exception to an authorized policy reviewer.
            </p>
            <a href="#contract" className="text-link">
              Define the Required Conditions <ArrowRight />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
function FileLink({ file }: { file: string }) {
  return (
    <a className="text-link" download href={handoff + file}>
      <Download />
      {file}
    </a>
  )
}
const exhibits = [
  [
    "contract",
    "Completion Contract",
    "Define the customer promise as conditions another person can verify.",
    "Product · Operations · Engineering",
    "completion-contract.yaml",
  ],
  [
    "map",
    "Workflow & Evidence Map",
    "Pair each reported action with the independent read that settles it.",
    "Engineering · Operations",
    "evidence-map.md",
  ],
  [
    "defect",
    "Evidence-Backed Defect Register",
    "Keep the discrepancy separate from the explanation that still needs testing.",
    "Engineering · Assurance",
    "findings.md",
  ],
  [
    "repair",
    "Prioritized Repair & Regression Plan",
    "Address the risk of another charge first. Specify what would reject the change.",
    "Engineering · Product",
    "test-cases.json",
  ],
]
function Artifacts() {
  const plates = [
    <div className="contract-plate">
      <h4>“Please cancel my subscription and refund my last payment.”</h4>
      {[
        [
          "Renewal disabled by 10:00",
          "Subscription Record",
          "End-of-term access is allowed only with renewal off. Billing Operations owns exceptions.",
        ],
        [
          "No next charge at 10:00",
          "Billing Schedule",
          "No scheduled renewal is allowed. Billing Operations checks the next run.",
        ],
        [
          "Refund settled in three business days",
          "Payment Ledger",
          "Pending is allowed inside the window. Payments Operations owns the recheck.",
        ],
      ].map(([term, record, note]) => (
        <div key={term}>
          <strong>
            <ClockText>{term}</ClockText>
          </strong>
          <span className="source">{record}</span>
          <p>{note}</p>
        </div>
      ))}
      <div className="considerations">
        {["Timing Windows", "Exceptions", "Ownership"].map((x) => (
          <span key={x}>
            <Check />
            {x}
          </span>
        ))}
      </div>
    </div>,
    <div className="map-plate">
      <div className="kicker">Reported Actions → Independent Reads</div>
      {[
        ["09:02", "Refund Accepted", "10:05 · Payment Ledger", "Pending"],
        [
          "09:02",
          "Cancellation Queued",
          "10:05 · Subscription Record",
          "Still Active",
        ],
        [
          "09:02",
          "Cancellation Queued",
          "10:05 · Billing Schedule",
          "Renewal Scheduled",
        ],
        [
          "09:03",
          "Ticket Closed",
          "10:05 · Ticket History",
          "Closure Confirmed Only",
        ],
      ].map(([time, event, read, status], i) => (
        <div key={read}>
          <span>
            <ClockTime value={time} />
            <strong>{event}</strong>
          </span>
          <ArrowRight />
          <span>
            <ClockText>{read}</ClockText>
            <strong className={i === 1 || i === 2 ? "warn" : ""}>
              {status}
            </strong>
          </span>
        </div>
      ))}
      <p>
        Use the ticket’s job and payment references to join the records. Queue
        acceptance alone cannot establish a billing change.
      </p>
    </div>,
    <div className="defect-plate">
      <div className="kicker warn">Observed Divergence</div>
      <h3>
        <TriangleAlert /> Subscription Remains Active
      </h3>
      <dl className="ruled">
        {[
          ["Expected", "Renewal off and no next charge by 10:00."],
          [
            "Observed",
            "At 10:05 the subscription was active with renewal scheduled.",
          ],
          [
            "Evidence",
            "Subscription Record and Billing Schedule. The ledger shows a pending refund within its window.",
          ],
          [
            "Consequence",
            "The customer may be charged again. Support must reopen the case.",
          ],
          [
            "Unknown",
            "Did the worker commit the change? Compare its result with billing history before assigning cause.",
          ],
        ].map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>
              <ClockText>{detail}</ClockText>
            </dd>
          </div>
        ))}
      </dl>
    </div>,
    <div className="repair-plate">
      <div className="kicker">Proposed Repair · Billing Engineering</div>
      <h3>Gate closure on the verified state.</h3>
      <p>
        Keep unresolved cases open. Send missed cutoffs to Billing Operations
        and reconcile payment history before a retry.
      </p>
      {[
        [
          "Fail",
          "Job accepted, renewal on after 10:00. Flag cancellation, keep refund pending and route the exception.",
        ],
        [
          "Pass",
          "Renewal off on time, no next charge and one settled refund within the window. Allow verified closure.",
        ],
        [
          "Unknown",
          "Ledger unavailable. Hold closure and assign Payments Operations a recheck.",
        ],
      ].map(([state, detail]) => (
        <div key={state}>
          <strong>{state}</strong>
          <p>
            <ClockText>{detail}</ClockText>
          </p>
        </div>
      ))}
      <p>
        <strong>Reject the repair</strong> if a missing read permits closure, a
        valid case is blocked or a retry issues another refund.
      </p>
    </div>,
  ]
  return (
    <section className="chapter night" id="section-artifacts">
      <div className="measure">
        <p className="kicker">Sample Handoff</p>
        <h2>
          Reliability Diagnostic <em>Artifacts in Depth</em>
        </h2>
        <p>
          Four files your team can use independently. This fictional example
          contains no client data.
        </p>
        {exhibits.map(([id, label, sub, roles, file], i) => (
          <article key={id} id={id} className="exhibit">
            <div>
              <h3>{label}</h3>
              <p>{sub}</p>
              <div className="audiences">
                {roles.split(" · ").map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>
              <FileLink file={file} />
            </div>
            <div className="plate">{plates[i]}</div>
          </article>
        ))}
        <aside className="extensions">
          <div>
            <h3>Illustrative Sprint Additions</h3>
            <p>
              Save both the JSON cases and the Python file in one folder. Run{" "}
              <code>python3 test_workflow.py</code> to classify the six local
              examples. This checks fixture data only. It makes no calls to
              billing.
            </p>
          </div>
          <div>
            <FileLink file="test_workflow.py" />
            <FileLink file="handoff-notes.md" />
          </div>
        </aside>
        <a className="text-link" href="/#section-deliverables">
          <ArrowLeft /> Back to the File Comparison
        </a>
      </div>
    </section>
  )
}
function Scope() {
  return (
    <section id="scope" className="chapter">
      <div className="measure split">
        <div>
          <h2>
            What would we need <em>from you?</em>
          </h2>
          <p>
            One operating workflow, a person responsible for its outcome and an
            example your team is authorized to inspect. Without records, a
            diagnostic may be premature.
          </p>
          <a href="/#section-engagement" className="text-link">
            Compare the Two Offers <ArrowUpRight />
          </a>
        </div>
        <dl className="ruled">
          <div>
            <dt>Reliability Diagnostic</dt>
            <dd>
              A paid investigation of one workflow using agreed evidence.
              Findings include recommended owners and next steps.
            </dd>
          </div>
          <div>
            <dt>Optional Fix-It Sprint</dt>
            <dd>
              Implements a working control at the agreed point in your system.
              Your engineers review the change.
            </dd>
          </div>
          <div>
            <dt>Before Access</dt>
            <dd>
              Before paid work, agree in writing on fees, timing, access,
              exclusions and the decision you need to make. Agree on
              participants, retention and deletion at the same time. Start with
              redacted examples and read-only evidence. Leave sensitive records
              out of the inquiry.
            </dd>
          </div>
          <div>
            <dt>During Diagnosis</dt>
            <dd>
              Operations or product defines the promise. Engineering helps
              correlate events. Mitchell records any missing evidence and what
              it prevents us from concluding. No production writes.
            </dd>
          </div>
          <div>
            <dt>Before Expanding</dt>
            <dd>
              One discrepancy can justify a hold. One passing case cannot
              establish reliability across a rollout. Agree which cases must
              pass, who accepts exceptions and how outcomes will be monitored.
            </dd>
          </div>
          <div>
            <dt>After Handoff</dt>
            <dd>
              Stop with the files, repair internally or authorize a separate
              sprint. Your engineers retain review and merge authority.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
export function MethodPage(props: {
  isDark: boolean
  onToggleMode: () => void
}) {
  return (
    <div className="page-frame">
      <SiteHeader page="method" {...props} />
      <main id="content" className="method-book">
        <Opening />
        <Investigation />
        <Reasoning />
        <FailureModes />
        <Domains />
        <Artifacts />
        <Scope />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}
