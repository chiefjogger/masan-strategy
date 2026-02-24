import { ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from 'recharts'

const gtOpportunity = [
  { segment: 'Tier 1 (High Value)', outlets: 40000, revenue: 15000, penetration: 35, color: '#7c3aed' },
  { segment: 'Tier 2 (Medium)', outlets: 120000, revenue: 6000, penetration: 20, color: '#2563eb' },
  { segment: 'Tier 3 (Small)', outlets: 240000, revenue: 4000, penetration: 12, color: '#64748b' },
]

const routeOptData = [
  { metric: 'Delivery Routes', current: 100, optimized: 72, unit: 'daily routes' },
  { metric: 'Fuel Cost', current: 100, optimized: 78, unit: '% of current' },
  { metric: 'Drops per Route', current: 12, optimized: 18, unit: 'outlets/route' },
  { metric: 'Coverage', current: 65, optimized: 85, unit: '% of serviceable' },
]

export default function Project4GT() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-chart-5 flex items-center justify-center text-xl font-black text-white">4</div>
        <div>
          <div className="text-sm font-semibold text-chart-5 tracking-widest mb-0.5">PROJECT 4</div>
          <h2 className="text-3xl font-bold text-white">General Trade Analytics Platform</h2>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">VND 375B</div>
            <div className="text-xs text-slate-500">Annual EBITDA impact (base)</div>
          </div>
          <div className="px-3 py-1 rounded-full bg-purple-900/50 text-purple-400 text-sm font-semibold">85% CI</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">What We Build</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-5/20 text-chart-5 flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <div><strong className="text-white">GT Outlet Scoring Model</strong> &mdash; Score 400K+ outlets on revenue potential, growth trajectory, order frequency, and product mix. Identify top 40K "Tier 1" outlets for premium service.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-5/20 text-chart-5 flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <div><strong className="text-white">Assortment Recommendation Engine</strong> &mdash; Data-driven SKU recommendations per outlet based on location demographics, peer outlet performance, and product affinity.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-5/20 text-chart-5 flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <div><strong className="text-white">Distribution Route Optimizer</strong> &mdash; OR-Tools VRP solver optimizing delivery routes across 16 DCs to minimize cost while maximizing coverage. 10-30% cost reduction benchmark.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-5/20 text-chart-5 flex items-center justify-center text-xs font-bold shrink-0">4</div>
                <div><strong className="text-white">Sell-Through Intelligence</strong> &mdash; Unprecedented visibility into GT sell-through data. Feeds upstream demand planning at MCH's 14 manufacturing facilities.</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/20 to-transparent border border-purple-800/30 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-chart-5 mb-2">Why GT is the Biggest Hidden Opportunity</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p>MCH completed nationwide rollout of <strong className="text-white">Direct Coverage</strong> in Sep 2025 &mdash; AI-powered QR codes per outlet, 1.5x more outlets served. But this created a temporary -1.1% revenue dip.</p>
              <p>The missing piece: the <strong className="text-white">analytics layer</strong> that scores outlets, optimizes assortment per location, and routes delivery. This is where a strategist + Claude Code creates massive value on top of the infrastructure MCH already built.</p>
              <p className="text-xs text-slate-500">Every 1pp increase in GT penetration of Masan products = ~VND 250B incremental revenue.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">GT Outlet Tiering Model</h3>
            <p className="text-xs text-slate-500 mb-3">Segmenting 400K outlets by value &mdash; focus resources on top tiers</p>
            <div className="space-y-3">
              {gtOpportunity.map((tier, i) => (
                <div key={i} className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                      <span className="text-sm font-semibold text-white">{tier.segment}</span>
                    </div>
                    <span className="text-xs text-slate-500">{(tier.outlets / 1000).toFixed(0)}K outlets</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${tier.penetration}%`, backgroundColor: tier.color }} />
                    </div>
                    <span className="text-xs text-slate-400 w-24 text-right">Penetration: {tier.penetration}%</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Revenue potential: VND {(tier.revenue / 1000).toFixed(0)}T | Target: {tier.penetration + 15}% penetration
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Route Optimization Impact</h3>
            <div className="space-y-2">
              {routeOptData.map((r, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-28 shrink-0">{r.metric}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500/40 rounded-full" style={{ width: `${r.current}%` }} />
                    </div>
                    <span className="text-xs text-red-400 w-8 text-right">{r.current}</span>
                  </div>
                  <span className="text-slate-600">&rarr;</span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500/60 rounded-full" style={{ width: `${r.optimized}%` }} />
                    </div>
                    <span className="text-xs text-emerald-400 w-8 text-right">{r.optimized}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">E2E Data Flow: GT Analytics Feeding the Masan Ecosystem</h3>
        <div className="flex items-center justify-between gap-2">
          {[
            { label: '400K GT Outlets', sub: 'Order data, sell-through', icon: '🏪' },
            { label: 'Analytics Platform', sub: 'Scoring, routing, assortment', icon: '🧠' },
            { label: '16 Distribution Centers', sub: 'Optimized logistics', icon: '🏭' },
            { label: '14 MCH Factories', sub: 'Demand-driven production', icon: '⚙️' },
            { label: 'Financial Products', sub: 'Working capital for GT', icon: '🏦' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3 text-center flex-1">
                <div className="text-2xl mb-1">{step.icon}</div>
                <div className="text-xs font-semibold text-white">{step.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{step.sub}</div>
              </div>
              {i < 4 && <span className="text-slate-600 text-lg shrink-0">&rarr;</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
