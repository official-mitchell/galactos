import {
  ArrowDown,
  ArrowRight,
  CircleCheck,
  Diamond,
  ScanSearch,
} from "lucide-react"
import { trackContact, trackEvent } from "../../analytics/track"
import { homeCopy } from "../../content/copy"
import { storySectionProps } from "../../content/sections"

export function Hero() {
  return (
    <section
      id="section-hero"
      className="edition"
      {...storySectionProps("section-hero")}
    >
      <div className="spread opening">
        <h1>
          Your AI workflow <span>can say “done”</span> before the{" "}
          <em>real work</em> is done.
        </h1>
        <p className="deck">
          {homeCopy.hero.eyebrow}. {homeCopy.hero.lede}
        </p>
        <div className="choices">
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
          <a
            className="action outline-action"
            href="#section-deliverables"
            onClick={() =>
              trackEvent({ name: "nav_click", target: "section-deliverables" })
            }
          >
            See what your team receives
          </a>
        </div>
        <p>One workflow. A short fit conversation. No production changes.</p>
        <div className="byline">
          <span className="monogram">MO</span>
          <div>
            Run by Mitchell Opatowsky
            <br />
            <a href="#section-artifacts">About the practitioner</a>
          </div>
        </div>
        <aside className="receipt panel">
          <p>Cancel and refund · Illustrative case</p>
          <h3>What the workflow says</h3>
          <strong>
            <CircleCheck className="confirmed" />
            Done
          </strong>
          Every step reported success.
          <div className="probe">
            <span>
              <ScanSearch /> Check billing record
            </span>
          </div>
          <div className="discrepancy">
            <h3>What billing shows</h3>
            <strong>
              <Diamond />
              Still active
            </strong>
            The subscription is still active after the agreed cutoff.
          </div>
          <a href="#section-case">
            See every step of this case <ArrowDown />
          </a>
        </aside>
      </div>
    </section>
  )
}
