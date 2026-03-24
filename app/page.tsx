import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">G</span>
            </div>
            <span className="font-semibold text-slate-900 text-lg">Grant Scout</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900">How it works</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/search" className="text-sm text-slate-600 hover:text-slate-900">Sign in</Link>
            <Link href="/search" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">Start free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
          New: Federal funding tracker now live
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
          Find the right grants.<br />
          <span className="text-indigo-600">Fund your mission.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          AI-powered grant discovery for nonprofits, universities, and research organizations. Stop missing deadlines. Start finding funding that actually fits.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/search" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors w-full sm:w-auto">Find grants now →</Link>
          <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 font-medium px-8 py-4 text-lg">See how it works</a>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '2,400+', label: 'Active grants' },
            { value: '$180B', label: 'Funding tracked' },
            { value: '3 min', label: 'Avg. time to match' },
            { value: '94%', label: 'Match accuracy' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to win more grants</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">From discovery to application, Grant Scout handles the tedious parts so you can focus on your mission.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '🎯', title: 'Intelligent Matching', description: 'Our AI analyzes your organization profile and matches you with grants based on mission alignment, eligibility, and historical success rates.' },
            { icon: '⏰', title: 'Deadline Tracker', description: 'Never miss a deadline again. Get automated reminders 30, 14, and 7 days before each grant closes. Sync to your calendar.' },
            { icon: '✍️', title: 'Application Assistant', description: 'Generate tailored draft narratives for each grant using your org profile. Review, edit, and submit — in a fraction of the time.' },
          ].map((feature) => (
            <div key={feature.title} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Up and running in 3 minutes</h2>
            <p className="text-lg text-slate-500">No setup. No training. Just describe your organization and start discovering.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Describe your org', description: 'Enter your organization type, mission area, location, and budget. Takes 2 minutes.' },
              { step: '02', title: 'Get matched grants', description: 'Our AI scores thousands of active grants against your profile and surfaces the best fits.' },
              { step: '03', title: 'Track & apply', description: 'Save grants, track deadlines, and generate application drafts — all in one place.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/search" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors inline-block">Try it now — it is free</Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-slate-500">Start free. Upgrade when you need more.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { name: 'Free', price: '$0', period: 'forever', description: 'For individuals and small orgs just getting started.', features: ['5 grant searches/month', 'Basic match scoring', 'Email deadline alerts', 'Up to 10 saved grants'], cta: 'Get started', highlighted: false },
            { name: 'Pro', price: '$49', period: 'per month', description: 'For active grant seekers who need unlimited access.', features: ['Unlimited searches', 'Advanced AI matching', 'Application draft generator', 'Calendar sync', 'Priority support'], cta: 'Start 14-day trial', highlighted: true },
            { name: 'Team', price: '$199', period: 'per month', description: 'For grant teams and development offices.', features: ['Everything in Pro', 'Up to 10 users', 'Shared grant pipeline', 'Team notes & collaboration', 'API access', 'Dedicated CSM'], cta: 'Contact sales', highlighted: false },
          ].map((plan) => (
            <div key={plan.name} className={"rounded-2xl p-8 border " + (plan.highlighted ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 shadow-sm')}>
              <div className={"text-sm font-semibold mb-2 " + (plan.highlighted ? 'text-indigo-200' : 'text-indigo-600')}>{plan.name}</div>
              <div className={"text-4xl font-bold mb-1 " + (plan.highlighted ? 'text-white' : 'text-slate-900')}>{plan.price}</div>
              <div className={"text-sm mb-4 " + (plan.highlighted ? 'text-indigo-200' : 'text-slate-500')}>{plan.period}</div>
              <p className={"text-sm mb-6 leading-relaxed " + (plan.highlighted ? 'text-indigo-100' : 'text-slate-500')}>{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className={"text-sm flex items-start gap-2 " + (plan.highlighted ? 'text-indigo-100' : 'text-slate-600')}>
                    <span className={plan.highlighted ? 'text-indigo-300' : 'text-indigo-500'}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link href="/search" className={"block text-center font-semibold px-6 py-3 rounded-xl transition-colors text-sm " + (plan.highlighted ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-700')}>{plan.cta}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to find your next grant?</h2>
          <p className="text-indigo-200 text-lg mb-8">Join 1,200+ organizations already using Grant Scout to discover and win more funding.</p>
          <Link href="/search" className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold px-8 py-4 rounded-xl text-lg transition-colors inline-block">Start for free →</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center"><span className="text-white text-xs font-bold">G</span></div>
            <span className="font-semibold text-slate-900">Grant Scout</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 Grant Scout. Built by RichF Labs.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900">Privacy</a>
            <a href="#" className="hover:text-slate-900">Terms</a>
            <a href="#" className="hover:text-slate-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
