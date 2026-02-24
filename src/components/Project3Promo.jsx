import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const segmentData = [
  { name: 'Champions', value: 8, color: '#00614a', size: '~900K', spend: 'VND 3.2M/mo', strategy: 'Exclusive early access, premium bundles' },
  { name: 'Loyal', value: 15, color: '#059669', size: '~1.7M', spend: 'VND 2.1M/mo', strategy: 'Reward programs, cross-category nudges' },
  { name: 'Potential', value: 22, color: '#2563eb', size: '~2.4M', spend: 'VND 1.4M/mo', strategy: 'Frequency-building offers, basket expansion' },
  { name: 'At Risk', value: 18, color: '#c5a44e', size: '~2.0M', spend: 'VND 0.9M/mo', strategy: 'Win-back campaigns, lapsed reactivation' },
  { name: 'New', value: 25, color: '#7c3aed', size: '~2.8M', spend: 'VND 0.6M/mo', strategy: 'Welcome journeys, trial incentives' },
  { name: 'Dormant', value: 12, color: '#64748b', size: '~1.3M', spend: 'VND 0.1M/mo', strategy: 'Re-engagement or sunset' },
]

const promoROI = [
  { type: 'Mass Promo\n(current)', roi: 0.8, color: '#64748b' },
  { type: 'Segment-\nTargeted', roi: 2.5, color: '#2563eb' },
  { type: 'Individual\nPersonalized', roi: 4.2, color: '#00614a' },
  { type: 'Trigger-\nBased', roi: 5.5, color: '#c5a44e' },
]

export default function Project3Promo() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-accent-gold flex items-center justify-center text-xl font-black text-white">3</div>
        <div>
          <div className="text-sm font-semibold text-accent-gold tracking-widest mb-0.5">PROJECT 3</div>
          <h2 className="text-3xl font-bold text-white">Personalized Promotion Engine</h2>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">VND 273B</div>
            <div className="text-xs text-slate-500">Annual EBITDA impact (base)</div>
          </div>
          <div className="px-3 py-1 rounded-full bg-yellow-900/50 text-yellow-400 text-sm font-semibold">90% CI</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">What We Build</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-gold/20 text-accent-gold flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <div><strong className="text-white">RFM Customer Segmentation</strong> &mdash; Cluster 11M+ WiN members into actionable segments using Recency, Frequency, Monetary analysis on transaction history.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-gold/20 text-accent-gold flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <div><strong className="text-white">Propensity-to-Buy Models</strong> &mdash; Logistic regression / GBM predicting which customers respond to which offers. Train on historical promotion data.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-gold/20 text-accent-gold flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <div><strong className="text-white">Market Basket Intelligence</strong> &mdash; Association rules mining to identify cross-sell bundles. Power "Frequently Bought Together" recommendations.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-gold/20 text-accent-gold flex items-center justify-center text-xs font-bold shrink-0">4</div>
                <div><strong className="text-white">Campaign Optimizer</strong> &mdash; Automated weekly generation of targeted customer lists + recommended offers per segment. Output feeds WiN app and SMS channels.</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-1">Promotion ROI: Mass vs Personalized</h3>
            <p className="text-xs text-slate-500 mb-3">BCG/Kroger benchmarks show 3-5x ROI uplift from personalization</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={promoROI} margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="type" tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} interval={0} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: 'ROI (x)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  return (
                    <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                      <span className="text-white">{payload[0].value}x ROI</span>
                    </div>
                  )
                }} />
                <Bar dataKey="roi" radius={[4, 4, 0, 0]} barSize={36}>
                  {promoROI.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-1">WiN Member Segmentation Model</h3>
            <p className="text-xs text-slate-500 mb-3">Estimated distribution of 11M current members by RFM segment</p>
            <div className="flex gap-4">
              <ResponsiveContainer width="40%" height={200}>
                <PieChart>
                  <Pie data={segmentData} cx="50%" cy="50%" innerRadius={40} outerRadius={75} dataKey="value" stroke="none">
                    {segmentData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const d = payload[0].payload
                    return (
                      <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                        <div className="text-white font-semibold">{d.name} ({d.value}%)</div>
                        <div className="text-slate-400">Size: {d.size}</div>
                        <div className="text-slate-400">Avg spend: {d.spend}</div>
                      </div>
                    )
                  }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-1.5">
                {segmentData.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="text-white font-medium w-18 shrink-0">{s.name}</span>
                    <span className="text-slate-500">{s.size}</span>
                    <span className="text-slate-400 ml-auto">{s.spend}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-900/20 to-transparent border border-yellow-800/30 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-accent-gold mb-2">Masan Ecosystem Advantage</h3>
            <p className="text-sm text-slate-300 mb-3">
              Unlike BHX or Co.opmart, Masan cross-promotes across its entire vertically-integrated portfolio:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { brand: 'Chin-Su', action: 'Premium upsell to fish sauce buyers' },
                { brand: 'Omachi', action: 'Bundle with WinMart fresh ingredients' },
                { brand: 'MeatDeli', action: 'Freshness-triggered promotions' },
                { brand: 'Phuc Long', action: 'Loyalty points cross-redemption' },
                { brand: 'Wake-Up 247', action: 'Morning routine basket bundles' },
                { brand: 'Techcombank', action: 'Financial product cross-sell' },
              ].map((b, i) => (
                <div key={i} className="bg-slate-900/50 rounded p-2 border border-slate-700/50">
                  <span className="text-white font-semibold">{b.brand}:</span> <span className="text-slate-400">{b.action}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">WiN Members</div>
              <div className="text-lg font-bold text-white">11M+</div>
              <div className="text-xs text-slate-500">55% of WCM sales</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Target 2026</div>
              <div className="text-lg font-bold text-white">30M</div>
              <div className="text-xs text-slate-500">3x current base</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
