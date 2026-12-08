'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const IDEAS = [
  { name: 'Booking website', title: 'Book a table', parts: ['Gallery', 'Availability', 'Enquiries'], note: 'A fast site where guests see free slots and book in two taps.' },
  { name: 'Mobile app', title: 'Your app', parts: ['iOS', 'Android', 'Notifications'], note: 'One product on both platforms, with messages that bring people back.' },
  { name: 'AI assistant', title: 'Ask your documents', parts: ['Your documents', 'Cited answers', 'Guardrails'], note: 'Answers from your own files, with sources shown and limits you set.' },
  { name: 'Team workspace', title: 'Team hub', parts: ['Boards', 'Chat', 'Documents'], note: 'Tasks, talk and files in one place instead of five tools.' },
]

/* Home page toy: pick what you want built and watch a small product put itself together. */
export function ProductBuilder() {
  const [i, setI] = useState(0)
  const idea = IDEAS[i]
  const stageRef = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  const [on, setOn] = useState(false)

  // Start building when the card scrolls into view, then rebuild every few seconds while it stays visible.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(timer)
        setOn(e.isIntersecting)
        if (e.isIntersecting) {
          setRun((r) => r + 1)
          timer = window.setInterval(() => setRun((r) => r + 1), 6500)
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  return (
    <section className="wrap" aria-labelledby="builder-title">
      <div className="builder" data-reveal ref={stageRef}>
        <div className="builder-copy">
          <p className="mono builder-kicker">Try it</p>
          <h2 id="builder-title">What would you like built?</h2>
          <div className="builder-pick" role="group" aria-label="Choose a product">
            {IDEAS.map((x, n) => (
              <button key={x.name} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                {x.name}
              </button>
            ))}
          </div>
          <p className="builder-note" aria-live="polite">
            {idea.note}
          </p>
        </div>

        <div className={`builder-stage${on ? ' is-on' : ''}`} key={`${i}-${run}`} aria-hidden="true">
          <div className="bs-bar">
            <i />
            <i />
            <i />
            <span>{idea.title}</span>
          </div>
          <div className="bs-body">
            {idea.parts.map((p, n) => (
              <div key={p} className="bs-part" style={{ ['--n' as string]: n }}>
                <b>{n + 1}</b>
                <span>{p}</span>
                <em />
              </div>
            ))}
          </div>
          <div className="bs-done">Ready to launch</div>
        </div>

        <Link className="builder-cta" href="/services">
          See how we build it <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
