export default function Home() {
  const faqs = [
    {
      q: 'Which calendars are supported?',
      a: 'TimeSync integrates with Google Calendar and Microsoft Outlook via OAuth, syncing availability across all connected team members in real time.',
    },
    {
      q: 'How does automatic rescheduling work?',
      a: 'When a conflict is detected, our algorithm scores every available slot across all timezones and proposes the highest-scoring alternative — no manual back-and-forth needed.',
    },
    {
      q: 'Is my calendar data secure?',
      a: 'We request read-only calendar scopes by default and never store event content — only free/busy blocks are analysed to find optimal slots.',
    },
  ]

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16 gap-20">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center flex flex-col items-center gap-6">
        <span className="text-xs font-semibold tracking-widest uppercase text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          Remote Team Coordination
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Stop losing hours to{' '}
          <span className="text-[#58a6ff]">timezone chaos</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          TimeSync analyses your team&apos;s calendars across every timezone, finds the perfect meeting window, and automatically reschedules conflicts — so you never play calendar Tetris again.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $8 / month
        </a>
        <p className="text-xs text-[#8b949e]">Cancel anytime &middot; 7-day free trial</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full" id="pricing">
        <div className="border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex items-center justify-between">
            <span className="text-white font-semibold text-lg">Pro Plan</span>
            <span className="text-[#58a6ff] text-xs font-semibold bg-[#58a6ff]/10 px-2 py-0.5 rounded-full">Most Popular</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-4xl font-bold text-white">$8</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              'Unlimited team members',
              'Google Calendar + Outlook sync',
              'Auto-reschedule on conflict',
              'Timezone overlap heatmap',
              'Slack & email notifications',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="mt-2 block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full flex flex-col gap-6" id="faq">
        <h2 className="text-2xl font-bold text-white text-center">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
