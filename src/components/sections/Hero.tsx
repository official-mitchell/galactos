import { ArrowRight } from "lucide-react"
import { trackContact, trackEvent } from "../../analytics/track"
import { storySectionProps } from "../../content/sections"
import { useSequence } from "../../motion/useSequence"
import { ClockTime } from "../ClockTime"
import { WorkflowArt } from "./WorkflowArt"

const moments = [
  [
    "09:00",
    "Customer Request",
    "“Please cancel my subscription and refund my last payment.”",
  ],
  ["09:02", "Refund Accepted", "Payment API"],
  ["09:02", "Cancellation Queued", "Billing Queue"],
  ["09:03", "Ticket Closed", "Support Desk"],
  ["10:05", "Billing Record", "Payment Remains"],
]
const pacing = [1150, 1050, 1050, 1450, 800, 0]
export function Hero() {
  const { ref, step, control, running, ready, inMotion } = useSequence(pacing)
  return (
    <section
      id="section-hero"
      className="chapter"
      {...storySectionProps("section-hero")}
    >
      <div className="measure intro">
        <p className="kicker qualifier">For teams already running AI agents</p>
        <h1>
          Your AI workflow can say “done” <br />
          before the <em>real work</em> is done.
        </h1>
        <p className="deck">
          Galactos checks one critical workflow, verifies whether it produces
          its intended outcome, and shows your engineers what to test and fix.
        </p>
        <div className="pair">
          <a
            className="action"
            href="#section-cta"
            onClick={() => {
              trackContact("hero_cta")
              trackEvent({ name: "nav_click", target: "section-cta" })
            }}
          >
            Describe your workflow
          </a>
          <a className="action secondary" href="/method#section-artifacts">
            See what your team receives <ArrowRight />
          </a>
        </div>
        <p className="credit">
          Run by <a href="#section-practitioner">Mitchell Opatowsky</a>
        </p>
        <div
          className="story"
          data-ready={ready}
          ref={ref}
          data-running={running}
          data-flowing={inMotion && step === 5}
        >
          <div className="story-caption">
            <h2>When the workflow breaks</h2>
            {control}
          </div>
          <ol className="ribbon">
            {moments.map(([time, label, detail], i) => (
              <li
                key={label}
                className={step >= i ? "arrived" : ""}
                data-current={step === i}
              >
                {i === 4 && (
                  <span className="cutoff">
                    <ClockTime value="10:00" /> Cutoff
                  </span>
                )}
                <div className="art">
                  <WorkflowArt index={i} />
                  {i < 3 && (
                    <span className="wire" aria-hidden="true">
                      <i />
                    </span>
                  )}
                </div>
                <div className="moment">
                  <ClockTime value={time} />
                  <strong>
                    {step < i
                      ? [
                          "",
                          "Refund Request",
                          "Cancellation Job",
                          "Support Ticket",
                          "Billing Record",
                        ][i]
                      : label}
                  </strong>
                  {i === 0 ? (
                    <blockquote className="request-quote">{detail}</blockquote>
                  ) : (
                    <span className={i === 4 ? "billing-outcome" : undefined}>
                      {step >= i
                        ? detail
                        : i === 4
                          ? "Read After Cutoff"
                          : "Awaiting Event"}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="consequence" data-shown={step === 5}>
            Your agents promised it would work, <em>it didn’t</em>.
          </p>
        </div>
      </div>
    </section>
  )
}
