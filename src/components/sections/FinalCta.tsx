import { useRef, useState, useEffect } from "react"
import { ArrowRight, Copy } from "lucide-react"
import { trackContact } from "../../analytics/track"
import { CANONICAL_DEFINITION } from "../../content/copy"
import { storySectionProps } from "../../content/sections"
import { BrandMark } from "../shell/BrandMark"

const CONTACT_EMAIL = "hello@galactos.io"
const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT ||
  "https://galactos-form.opatowsky77.workers.dev"

const examples = [
  [
    "Cancellation and Refund",
    "Zendesk, an AI support agent, Stripe Billing",
    "Our agent closes cancellation tickets, but support still checks Stripe to make sure the next charge is gone.",
  ],
  [
    "Demo Follow-Up",
    "HubSpot, Zapier, Gmail, Calendly",
    "The CRM marks demo requests handled when the email queues. We don’t know which prospects actually get the booking link.",
  ],
  [
    "Paid Invoice Reminders",
    "QuickBooks, Make, SendGrid",
    "Our collections assistant sometimes emails customers who have already paid. We want to know when the reminder list was last checked.",
  ],
  [
    "Employee Offboarding",
    "Jira Service Management, Okta, Google Workspace",
    "Our assistant closes offboarding requests. IT still checks each account because access sometimes remains active.",
  ],
  [
    "Policy Answers",
    "Intercom, a retrieval assistant, Confluence",
    "Our bot cites the refund policy, but reviewers keep finding answers based on an older version after a policy change.",
  ],
]
function Examples() {
  const [index, setIndex] = useState(0)
  return (
    <div className="example-note">
      <label htmlFor="example" className="kicker">
        Example Message
      </label>
      <select
        id="example"
        value={index}
        onChange={(e) => setIndex(Number(e.target.value))}
      >
        {examples.map(([title], i) => (
          <option value={i} key={title}>
            {title}
          </option>
        ))}
      </select>
      <p>{examples[index][1]}</p>
      <blockquote>“{examples[index][2]}”</blockquote>
    </div>
  )
}
function Referral() {
  const [message, setMessage] = useState("")
  const [url, setUrl] = useState("/method#section-artifacts")
  useEffect(
    () => setUrl(new URL("/method#section-artifacts", location.href).href),
    [],
  )
  const note =
    "Galactos investigates one AI workflow when the system says it finished but people still have to check the result. Mitchell can help your team trace a specific example and decide what to test or fix."
  return (
    <details className="referral">
      <summary>Introduce a Team</summary>
      <p>
        {note} <a href={url}>Sample Handoff</a>
      </p>
      <button
        className="text-link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(note + " " + url)
            setMessage("Introduction copied.")
          } catch {
            setMessage(
              "Copy the introduction above and this link manually. " + url,
            )
          }
        }}
      >
        <Copy /> Copy Introduction
      </button>
      <p role="status">{message}</p>
    </details>
  )
}
export function FinalCta() {
  const [formOpen, setFormOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [email, setEmail] = useState("")
  const [workflow, setWorkflow] = useState("")
  const [distrust, setDistrust] = useState("")
  const [emailErr, setEmailErr] = useState("")
  const [sending, setSending] = useState(false)
  const [sendFailed, setSendFailed] = useState(false)
  const [trap, setTrap] = useState("")
  const formOpened = useRef(false)

  function noteFormFocus() {
    if (formOpened.current) return
    formOpened.current = true
    trackContact("form_open")
  }

  function validateEmail(v: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    if (!validateEmail(email)) {
      setEmailErr("Please enter a valid email address.")
      document.getElementById("f-email")?.focus()
      return
    }
    setEmailErr("")
    setSendFailed(false)
    setSending(true)
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          workflow,
          distrust,
          company_website: trap,
        }),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true)
        throw new Error("Form was not accepted")
      trackContact("form_sent")
      setSubmitted(true)
    } catch {
      trackContact("form_failed")
      setSendFailed(true)
    } finally {
      setSending(false)
    }
  }

  const trigger = useRef<HTMLAnchorElement>(null)
  const form = useRef<HTMLFormElement>(null)
  function focusInquiry() {
    form.current?.scrollIntoView({ behavior: "instant", block: "start" })
    document.getElementById("f-name")?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!formOpen || submitted) return
    // Wait for the form to mount, and let the browser finish restoring the fragment on refresh.
    const frame = requestAnimationFrame(focusInquiry)
    window.addEventListener("load",focusInquiry,{once:true})
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("load",focusInquiry)
    }
  },[formOpen,submitted])
  useEffect(() => {
    function sync() {
      setFormOpen(location.hash === "#section-cta")
    }
    function repeat(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#section-cta"]') &&
        location.hash === "#section-cta"
      )
        requestAnimationFrame(focusInquiry)
    }
    sync()
    window.addEventListener("hashchange", sync)
    document.addEventListener("click", repeat)
    return () => {
      window.removeEventListener("hashchange", sync)
      document.removeEventListener("click", repeat)
    }
  }, [])
  function cancel() {
    history.replaceState(null, "", location.pathname + location.search)
    setFormOpen(false)
    requestAnimationFrame(() => trigger.current?.focus())
  }
  return (
    <section
      id="section-cta"
      className="chapter night"
      {...storySectionProps("section-cta")}
    >
      <div className="measure split">
        <div>
          <h2>
            Have a workflow you don’t <em>completely trust?</em>
          </h2>
          <p>
            What starts the work, which tools touch it, and what still makes you
            check?
          </p>
          <p>
            Mitchell will read your note and reply with any questions before
            suggesting a conversation.
          </p>
          {!formOpen && !submitted && (
            <a
              ref={trigger}
              href="#section-cta"
              className="action form-trigger"
              role="button"
              onKeyDown={(e) => {
                if (e.key === " ") {
                  e.preventDefault()
                  e.currentTarget.click()
                }
              }}
            >
              Describe Your Workflow <ArrowRight />
            </a>
          )}
          <a className="email" href={"mailto:" + CONTACT_EMAIL}>
            Prefer email? {CONTACT_EMAIL}
          </a>
          <Referral />
        </div>
        {submitted ? (
          <h3
            role="status"
            tabIndex={-1}
            ref={(el) => {
              el?.focus()
            }}
          >
            Thank you. Mitchell will read your note.
          </h3>
        ) : !formOpen ? (
          <Examples />
        ) : (
          <form
            ref={form}
            id="inquiry"
            onSubmit={handleSubmit}
            onFocus={noteFormFocus}
            noValidate
          >
            <h3>Describe Your Workflow</h3>
            <p>Leave out credentials, private traces and customer records.</p>
            <div hidden>
              <label>
                Company website
                <input
                  name="company_website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </label>
            </div>
            <div className="contact-pair">
              <label>
                Name
                <input
                  id="f-name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                Company
                <input
                  id="f-company"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </label>
            </div>
            <label>
              Email (required)
              <input
                id="f-email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={!!emailErr}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailErr("")
                }}
              />
            </label>
            {emailErr && <p role="alert">{emailErr}</p>}
            <label>
              What starts the workflow and which tools are involved?
              <textarea
                id="f-workflow"
                rows={3}
                maxLength={2000}
                value={workflow}
                onChange={(e) => setWorkflow(e.target.value)}
              />
            </label>
            <label>
              What still makes you check?
              <textarea
                id="f-distrust"
                rows={2}
                maxLength={2000}
                value={distrust}
                onChange={(e) => setDistrust(e.target.value)}
              />
            </label>
            {sendFailed && (
              <p role="alert">
                Your message did not send. Try again or email {CONTACT_EMAIL}.
              </p>
            )}
            <div className="pair">
              <button type="submit" className="action" disabled={sending}>
                {sending ? "Sending…" : "Send"}
                <ArrowRight />
              </button>
              <button
                type="button"
                className="text-link"
                disabled={sending}
                onClick={cancel}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
export function SiteFooter() {
  return (
    <footer className="night">
      <div className="measure">
        <div className="pair">
          <a className="identity" href="/">
            <BrandMark tone="on-dark" height={28} />
            Galactos
          </a>
          <a href="/method">How It Works</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
        <p>{CANONICAL_DEFINITION}</p>
        <p>© {new Date().getFullYear()} Galactos</p>
      </div>
    </footer>
  )
}
