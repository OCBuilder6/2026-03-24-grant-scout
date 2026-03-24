'use client'
import { useState } from 'react'
import Link from 'next/link'

interface Grant {
  id: string
  name: string
  funder: string
  amount_min: number
  amount_max: number
  deadline: string
  category: string[]
  match_score: number
  description: string
  eligibility: string
}

const ORG_TYPES = ['Nonprofit (501c3)', 'University / Research Institution', 'Research Organization', 'NGO / International', 'Government Agency', 'Social Enterprise']
const FOCUS_AREAS = ['Health & Medicine', 'Education', 'Arts & Culture', 'Environment & Climate', 'Science & Technology', 'Social Services', 'Economic Development', 'Human Rights']
const BUDGET_RANGES = ['Under $100K', '$100K–$500K', '$500K–$2M', '$2M–$10M', 'Over $10M']
const US_STATES = ['National (any state)', 'California', 'New York', 'Texas', 'Florida', 'Illinois', 'Pennsylvania', 'Ohio', 'Georgia', 'Massachusetts', 'Washington']

export default function SearchPage() {
  const [form, setForm] = useState({ orgName: '', orgType: '', focusArea: '', state: '', budget: '' })
  const [grants, setGrants] = useState<Grant[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/grants', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      setGrants(data.grants || [])
      setSearched(true)
    } finally {
      setLoading(false)
    }
  }

  const formatAmount = (min: number, max: number) => {
    const fmt = (n: number) => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`
    return `${fmt(min)} – ${fmt(max)}`
  }

  const scoreColor = (score: number) => {
    if (score >= 85) return 'bg-emerald-100 text-emerald-700'
    if (score >= 70) return 'bg-indigo-100 text-indigo-700'
    return 'bg-slate-100 text-slate-600'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center"><span className="text-white text-sm font-bold">G</span></div>
            <span className="font-semibold text-slate-900 text-lg">Grant Scout</span>
          </Link>
          <span className="text-sm text-slate-500">Grant Discovery</span>
        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Organization Profile</h2>
              <p className="text-sm text-slate-500 mb-6">Tell us about your organization to find matching grants.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Organization Name</label>
                  <input type="text" placeholder="e.g. Sunrise Education Fund" value={form.orgName} onChange={e => setForm({...form, orgName: e.target.value})} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Organization Type *</label>
                  <select required value={form.orgType} onChange={e => setForm({...form, orgType: e.target.value})} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select type...</option>
                    {ORG_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary Focus Area *</label>
                  <select required value={form.focusArea} onChange={e => setForm({...form, focusArea: e.target.value})} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select area...</option>
                    {FOCUS_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary State</label>
                  <select value={form.state} onChange={e => setForm({...form, state: e.target.value})} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select state...</option>
                    {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Annual Budget</label>
                  <select value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select range...</option>
                    {BUDGET_RANGES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                  {loading ? 'Searching grants...' : 'Find matching grants →'}
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2">
            {!searched && !loading && (
              <div className="text-center py-24">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Ready to discover grants</h3>
                <p className="text-slate-500">Fill in your organization profile and click search to find matching grants.</p>
              </div>
            )}
            {loading && (
              <div className="text-center py-24">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-slate-600 font-medium">Analyzing 2,400+ grants...</p>
                <p className="text-slate-400 text-sm mt-1">Scoring against your profile</p>
              </div>
            )}
            {searched && !loading && grants.length === 0 && (
              <div className="text-center py-24">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No grants found</h3>
                <p className="text-slate-500">Try adjusting your profile criteria.</p>
              </div>
            )}
            {searched && !loading && grants.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-slate-900">{grants.length} grants matched</h2>
                  <span className="text-sm text-slate-500">Sorted by match score</span>
                </div>
                <div className="space-y-4">
                  {grants.map((grant) => (
                    <div key={grant.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-base leading-snug">{grant.name}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{grant.funder}</p>
                        </div>
                        <span className={"flex-shrink-0 text-sm font-bold px-3 py-1 rounded-full " + scoreColor(grant.match_score)}>{grant.match_score}% match</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-4 leading-relaxed">{grant.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {grant.category.map(cat => <span key={cat} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{cat}</span>)}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-6 text-sm">
                          <div><span className="text-slate-400">Amount:</span><span className="text-slate-900 font-medium ml-1">{formatAmount(grant.amount_min, grant.amount_max)}</span></div>
                          <div><span className="text-slate-400">Deadline:</span><span className="text-slate-900 font-medium ml-1">{grant.deadline}</span></div>
                        </div>
                        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium border border-indigo-200 hover:border-indigo-300 px-4 py-1.5 rounded-lg transition-colors">Save & track →</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
