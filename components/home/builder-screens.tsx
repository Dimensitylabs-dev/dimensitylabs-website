/* Small animated product screens for the home page builder. Purely visual: nothing inside is clickable. */

function Bar({ title }: { title: string }) {
  return (
    <div className="bs-bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
    </div>
  )
}

export function BookingScreen() {
  const days = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16']
  const slots = ['7:00', '7:30', '8:00', '8:30', '9:00', '9:30']
  return (
    <div className="bs-window">
      <Bar title="cafeaurora.in/book" />
      <div className="bk">
        <div className="bk-head">
          <strong>Café Aurora</strong>
          <span>Table for 2</span>
        </div>
        <div className="bk-days">
          {days.map((d, n) => (
            <span key={d} className={n === 4 ? 'is-pick' : undefined}>
              <small>{d.split(' ')[0]}</small>
              {d.split(' ')[1]}
            </span>
          ))}
        </div>
        <div className="bk-slots">
          {slots.map((t, n) => (
            <span key={t} className={n === 2 ? 'is-pick' : n === 1 || n === 4 ? 'is-taken' : undefined}>
              {t} pm
            </span>
          ))}
        </div>
        <div className="bk-confirm">Confirm · Fri 16, 8:00 pm</div>
      </div>
      <div className="bs-toast">
        <b>✓</b> Booked. See you on Friday at 8:00 pm.
      </div>
    </div>
  )
}

export function AppScreen() {
  return (
    <div className="ph-wrap">
      <div className="ph">
        <div className="ph-status">
          <span>9:41</span>
          <i />
        </div>
        <div className="ph-notif">
          <b>A</b>
          <div>
            <strong>Order delivered</strong>
            <span>Enjoy your oat latte</span>
          </div>
        </div>
        <p className="ph-hi">
          <small>Good morning,</small>
          Riya
        </p>
        <div className="ph-card">
          <strong>Your order is on the way</strong>
          <span>Arriving in 6 min</span>
          <em />
        </div>
        <div className="ph-row">
          <i />
          <div>
            <strong>Oat latte</strong>
            <span>₹240</span>
          </div>
        </div>
        <div className="ph-row">
          <i />
          <div>
            <strong>Croissant</strong>
            <span>₹180</span>
          </div>
        </div>
        <div className="ph-tabs">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <ul className="ph-side">
        <li>iOS</li>
        <li>Android</li>
        <li>Push notifications</li>
      </ul>
    </div>
  )
}

export function AssistantScreen() {
  return (
    <div className="bs-window">
      <Bar title="Ask your documents" />
      <div className="ai">
        <div className="ai-q">What is our refund window?</div>
        <div className="ai-typing">
          <i />
          <i />
          <i />
        </div>
        <div className="ai-a">
          <p>
            Customers can ask for a refund within <b>30 days</b> of delivery, as long as the item is unused.
          </p>
          <div className="ai-cite">
            <span>[1] Refund policy.pdf · p. 4</span>
            <span>[2] Support FAQ</span>
          </div>
        </div>
        <div className="ai-guard">
          <i />
          Answered only from your files
        </div>
      </div>
    </div>
  )
}

export function WorkspaceScreen() {
  return (
    <div className="bs-window">
      <Bar title="Team hub · Sprint 14" />
      <div className="tm">
        <div className="tm-side">
          <i className="is-on" />
          <i />
          <i />
          <i />
        </div>
        <div className="tm-cols">
          <div className="tm-col">
            <h4>To do</h4>
            <div className="tm-card">Pricing page copy</div>
            <div className="tm-card">Onboarding emails</div>
          </div>
          <div className="tm-col">
            <h4>Doing</h4>
            <div className="tm-card tm-leave">Login flow</div>
            <div className="tm-card">API rate limits</div>
          </div>
          <div className="tm-col">
            <h4>Done</h4>
            <div className="tm-card tm-arrive">
              Login flow <b>✓</b>
            </div>
            <div className="tm-card">Dark mode</div>
          </div>
        </div>
      </div>
      <div className="bs-toast tm-chat">
        <b>AK</b> Login flow is live. Nice work, team!
      </div>
    </div>
  )
}
