import { ArrowRight, ArrowUpRight } from "lucide-react"
import { trackContact, trackEvent } from "../../analytics/track"
import { storySectionProps } from "../../content/sections"
import { useSequence } from "../../motion/useSequence"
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
  ["10:05", "Next Charge Still Scheduled", "Billing Record"],
]
const pacing = [1150, 1050, 1050, 1450, 800, 0]
export function Hero() {
  const { ref, step, control, running, ready } = useSequence(pacing)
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
            Describe your workflow <ArrowRight />
          </a>
          <a className="action secondary" href="/method#section-artifacts">
            See what your team receives <ArrowUpRight />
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
        >
          <div className="story-caption">
            <span>
              Illustrative Workflow <b>·</b> C-184
            </span>
            {control}
          </div>
          <ol className="ribbon">
            {moments.map(([time, label, detail], i) => (
              <li
                key={label}
                className={step >= i ? "arrived" : ""}
                data-current={step === i}
              >
                {i === 4 && <span className="cutoff">10:00 Cutoff</span>}
                <div className="art">
                  <WorkflowArt index={i} />
                  {i < 4 && (
                    <span className="wire">
                      <i />
                    </span>
                  )}
                </div>
                <div className="moment">
                  <time>{time}</time>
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
                  <span>
                    {i === 0
                      ? detail
                      : step < i
                        ? i === 4
                          ? "Read After Cutoff"
                          : "Awaiting Event"
                        : detail}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <p className="consequence" data-shown={step === 5}>
            The customer may be <em>charged again</em>.
          </p>
        </div>
      </div>
    </section>
  )
}
