'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PACKAGES } from '@/components/pricing/currency-constants'
import { trackFunnelEvent } from '@/lib/analytics'

const MIN = 20
const MAX = 800

const TYPES: [string, string][] = [
  ['web', 'Web application'],
  ['mobile', 'Mobile app'],
  ['both', 'Web and mobile'],
  ['ai', 'AI integration'],
  ['design', 'Design and UX'],
  ['transformation', 'Digital transformation'],
  ['other', 'Not sure yet / other'],
]
const BUDGETS: [string, string][] = [
  ['under-5k', 'Under $5k / ₹4L'],
  ['5k-15k', '$5k–$15k / ₹4L–₹12L'],
  ['15k-50k', '$15k–$50k / ₹12L–₹40L'],
  ['50k-plus', '$50k+ / ₹40L+'],
  ['undecided', 'Not sure yet'],
]
const TIMELINES: [string, string][] = [
  ['asap', 'ASAP / under 1 month'],
  ['1-3', '1–3 months'],
  ['3-6', '3–6 months'],
  ['6-plus', '6+ months'],
  ['exploring', 'Just exploring'],
]
const SOURCES: [string, string][] = [
  ['referral', 'Referral'],
  ['search', 'Search / Google'],
  ['linkedin', 'LinkedIn'],
  ['case-study', 'Case study / portfolio'],
  ['other', 'Other'],
]
const VALID_TYPES = new Set(TYPES.map(([v]) => v))

type Values = {
  name: string
  email: string
  company: string
  projectType: string
  budget: string
  timeline: string
  source: string
  message: string
  ref: string
}
const EMPTY: Values = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  timeline: '',
  source: '',
  message: '',
  ref: '',
}

/* Prefill from pricing links: ?package=, ?type=, ?currency=, ?ref= */
function prefill(sp: URLSearchParams): Partial<Values> {
  const packageId = sp.get('package')?.trim() || ''
  const type = sp.get('type')?.trim() || ''
  const currency = sp.get('currency')?.trim() || ''
  let projectType = ''
  let message = ''
  if (type === 'custom') {
    projectType = 'other'
    message = "I'm interested in a custom engagement outside the standard packages. Here's what I need:\n\n"
  }
  if (packageId) {
    const pkg = PACKAGES.find((p) => p.id === packageId)
    if (pkg) {
      projectType = projectType || 'web'
      message =
        `I'm interested in the ${pkg.name} package${currency ? ` (${currency})` : ''}.\n\n` +
        `Looking for: ${pkg.pages}, ${pkg.delivery}.\n\nAdditional details:\n`
    }
  }
  if (type && VALID_TYPES.has(type)) projectType = type
  return { projectType, message, ref: sp.get('ref')?.trim() || packageId || '' }
}

const rules: Record<string, (v: string) => string> = {
  name: (v) => (v.trim() ? '' : 'Enter your name.'),
  email: (v) => {
    const s = v.trim()
    if (!s) return 'Enter your email address.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? '' : 'Enter a valid email address, for example name@company.com.'
  },
  projectType: (v) => (v ? '' : 'Choose the kind of project.'),
  budget: (v) => (v ? '' : 'Choose a budget range, or "Not sure yet".'),
  timeline: (v) => (v ? '' : 'Choose a timeline, or "Just exploring".'),
  message: (v) => {
    const s = v.trim()
    if (!s) return 'Tell us about the product, the constraint and the deadline.'
    return s.length >= MIN ? '' : `Add a little more detail, at least ${MIN} characters.`
  },
}

function Select({
  id,
  label,
  value,
  options,
  placeholder,
  error,
  optional,
  full,
  onChange,
  onBlur,
}: {
  id: string
  label: string
  value: string
  options: [string, string][]
  placeholder: string
  error?: string
  optional?: boolean
  full?: boolean
  onChange: (v: string) => void
  onBlur: () => void
}) {
  return (
    <div className={`field${full ? ' full' : ''}${error ? ' has-error' : ''}`}>
      <label className="mono" htmlFor={id}>
        {label} {optional && <span className="opt">Optional</span>}
      </label>
      <div className="select">
        <select
          className="control"
          id={id}
          name={id}
          value={value}
          aria-invalid={!!error}
          aria-describedby={`err-${id}`}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
        >
          <option value="">{placeholder}</option>
          {options.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </div>
      <p className="error" id={`err-${id}`}>
        {error}
      </p>
    </div>
  )
}

export function ContactForm() {
  const searchParams = useSearchParams()
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [summary, setSummary] = useState('')
  const [sending, setSending] = useState(false)
  const [sentName, setSentName] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const p = prefill(searchParams)
    setValues((prev) => (prev.projectType || prev.message || prev.ref ? prev : { ...prev, ...p }))
  }, [searchParams])

  useEffect(() => {
    if (sentName !== null) headingRef.current?.focus()
  }, [sentName])

  const check = (field: keyof Values, v = values[field]) => {
    const msg = rules[field]?.(v) ?? ''
    setErrors((e) => ({ ...e, [field]: msg }))
    return !msg
  }
  const set = (field: keyof Values, v: string) => {
    setValues((s) => ({ ...s, [field]: v }))
    if (errors[field]) check(field, v)
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const order: (keyof Values)[] = ['name', 'email', 'projectType', 'budget', 'timeline', 'message']
    const bad = order.filter((f) => !check(f))
    if (bad.length) {
      setSummary('Please fix the highlighted fields.')
      const id = bad[0] === 'message' ? 'message' : bad[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${id}"]`)?.focus()
      return
    }
    setSummary('')
    setSending(true)
    const meta = { projectType: values.projectType, budget: values.budget, timeline: values.timeline, ref: values.ref || undefined }
    trackFunnelEvent('contact_start', meta)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, name: values.name.trim(), email: values.email.trim(), message: values.message.trim() }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Failed to send message. Please email business@dimensitylabs.dev.')
      }
      trackFunnelEvent('contact_submit', meta)
      setSentName(values.name.trim().split(' ')[0])
      setValues(EMPTY)
      setErrors({})
    } catch (err) {
      setSummary(err instanceof Error ? err.message : 'Something went wrong. Please email business@dimensitylabs.dev.')
    } finally {
      setSending(false)
    }
  }

  const text = (
    field: keyof Values,
    label: string,
    opts: { type?: string; auto?: string; placeholder: string; optional?: boolean },
  ) => (
    <div className={`field${errors[field] ? ' has-error' : ''}`}>
      <label className="mono" htmlFor={field}>
        {label} {opts.optional && <span className="opt">Optional</span>}
      </label>
      <input
        className="control"
        id={field}
        name={field}
        type={opts.type ?? 'text'}
        autoComplete={opts.auto}
        placeholder={opts.placeholder}
        value={values[field]}
        aria-invalid={!!errors[field]}
        aria-describedby={`err-${field}`}
        onChange={(e) => set(field, e.target.value)}
        onBlur={() => check(field)}
      />
      <p className="error" id={`err-${field}`}>
        {errors[field]}
      </p>
    </div>
  )

  if (sentName !== null) {
    return (
      <div className="success is-shown" role="status">
        <svg viewBox="0 0 72 72" aria-hidden="true">
          <circle className="ring" cx="36" cy="36" r="30" />
          <path className="tick" d="M23 37l9 9 17-19" />
        </svg>
        <h2 tabIndex={-1} ref={headingRef}>
          Thanks, {sentName}.
        </h2>
        <p>
          We&apos;ve received your message and will get back to you within 1–2 business days. A confirmation is on its
          way to your inbox.
        </p>
        <div className="actions">
          <button className="btn btn-outline" type="button" onClick={() => setSentName(null)}>
            Send another
          </button>
          <Link className="link-underline" href="/">
            Back to home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        {text('name', 'Name', { auto: 'name', placeholder: 'Your name' })}
        {text('email', 'Email', { type: 'email', auto: 'email', placeholder: 'you@company.com' })}
        {text('company', 'Company', { auto: 'organization', placeholder: 'Company name', optional: true })}
        <Select
          id="projectType"
          label="Project type"
          value={values.projectType}
          options={TYPES}
          placeholder="Choose one"
          error={errors.projectType}
          onChange={(v) => set('projectType', v)}
          onBlur={() => check('projectType')}
        />
        <Select
          id="budget"
          label="Budget"
          value={values.budget}
          options={BUDGETS}
          placeholder="Select a range"
          error={errors.budget}
          onChange={(v) => set('budget', v)}
          onBlur={() => check('budget')}
        />
        <Select
          id="timeline"
          label="Timeline"
          value={values.timeline}
          options={TIMELINES}
          placeholder="Select a timeline"
          error={errors.timeline}
          onChange={(v) => set('timeline', v)}
          onBlur={() => check('timeline')}
        />
        <Select
          id="source"
          label="How did you hear about us?"
          value={values.source}
          options={SOURCES}
          placeholder="Select (optional)"
          optional
          full
          onChange={(v) => set('source', v)}
          onBlur={() => {}}
        />
        <div className={`field full${errors.message ? ' has-error' : ''}`}>
          <label className="mono" htmlFor="message">
            Project description
          </label>
          <textarea
            className="control"
            id="message"
            name="message"
            maxLength={MAX}
            placeholder="The product, the constraint, and the deadline."
            value={values.message}
            aria-invalid={!!errors.message}
            aria-describedby="err-message"
            onChange={(e) => set('message', e.target.value)}
            onBlur={() => check('message')}
          />
          <p className="error" id="err-message">
            {errors.message}
          </p>
          <span className="counter mono" aria-hidden="true">
            {values.message.length} / {MAX}
          </span>
        </div>
      </div>

      <div className="form-actions">
        <p className="form-summary" role="alert">
          {summary}
        </p>
        <button className="btn btn-solid" type="submit" disabled={sending} data-magnetic>
          {sending ? 'Sending…' : 'Send enquiry'} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  )
}
