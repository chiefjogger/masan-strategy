import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Area, AreaChart } from 'recharts'

const elasticityData = [
  { category: 'Instant Noodles', elasticity: -1.2, margin: 'High', opportunity: 'Moderate' },
  { category: 'Cooking Oil', elasticity: -0.8, margin: 'Low', opportunity: 'High' },
  { category: 'Fish Sauce', elasticity: -0.6, margin: 'High', opportunity: 'Very High' },
  { category: 'Snacks', elasticity: -1.5, margin: 'High', opportunity: 'Low' },
  { category: 'Beverages', elasticity: -1.8, margin: 'Med', opportunity: 'Low' },
  { category: 'Fresh Meat', elasticity: -0.9, margin: 'Low', opportunity: 'High' },
  { category: 'Dairy', elasticity: -1.1, margin: 'Med', opportunity: 'Moderate' },
  { category: 'Personal Care', elasticity: -0.7, margin: 'High', opportunity: 'Very High' },
]

const impactScenario = [
  { month: 'M1', baseline: 0, conservative: 15, base: 20, aggressive: 30 },
  { month: 'M2', baseline: 0, conservative: 35, base: 55, aggressive: 80 },
  { month: 'M3', baseline: 0, conservative: 55, base: 95, aggressive: 140 },
  { month: 'M4', baseline: 0, conservative: 75, base: 140, aggressive: 200 },
  { month: 'M5', baseline: 0, conservative: 90, base: 180, aggressive: 260 },
  { month: 'M6', baseline: 0, conservative: 110, base: 230, aggressive: 330 },
  { month: 'M7', baseline: 0, conservative: 130, base: 270, aggressive: 380 },
  { month: 'M8', baseline: 0, conservative: 145, base: 310, aggressive: 430 },
  { month: 'M9', baseline: 0, conservative: 155, base: 340, aggressive: 470 },
  { month: 'M10', baseline: 0, conservative: 165, base: 360, aggressive: 500 },
  { month: 'M11', baseline: 0, conservative: 175, base: 375, aggressive: 530 },
  { month: 'M12', baseline: 0, conservative: 185, base: 390, aggressive: 585 },
]

export default function Project1Pricing() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-masan-green flex items-center justify-center text-xl font-black text-white">1</div>
        <div>
          <div className="text-sm font-semibold text-masan-green tracking-widest mb-0.5">PROJECT 1</div>
          <h2 className="text-3xl font-bold text-white">Dynamic Pricing Engine</h2>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">VND 390B</div>
            <div className="text-xs text-slate-500">Annual EBITDA impact (base)</div>
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-900/50 text-emerald-400 text-sm font-semibold">92% CI</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* What & Why */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">What We Build</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-masan-green/20 text-masan-green flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <div><strong className="text-white">Price Elasticity Model</strong> &mdash; Log-log regression on 2+ years of POS data. Estimate per-SKU elasticity for top 500 SKUs across store clusters.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-masan-green/20 text-masan-green flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <div><strong className="text-white">Markdown Optimizer</strong> &mdash; Identify items where current clearance/markdown is leaving money on the table. Optimize discount depth & timing.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-masan-green/20 text-masan-green flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <div><strong className="text-white">Daily Price Recommendation Engine</strong> &mdash; Batch Python/SQL job generating optimal prices. Output CSV for category managers.</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Technical Approach</h3>
            <div className="font-mono text-xs text-slate-400 bg-slate-900 rounded-lg p-4 leading-relaxed">
              <div className="text-masan-green"># Price Elasticity Estimation</div>
              <div>log(Q) = a + b*log(P) + controls</div>
              <div className="text-slate-600 mt-1">where b = price elasticity coefficient</div>
              <div className="mt-3 text-masan-green"># Optimal Price</div>
              <div>P* = MC * e / (e + 1)</div>
              <div className="text-slate-600 mt-1">where e = elasticity, MC = marginal cost</div>
              <div className="mt-3 text-masan-green"># Stack: Python + SQL + Claude Code</div>
              <div>pandas, scikit-learn, LightGBM</div>
              <div>Daily batch against POS database</div>
              <div>No real-time infrastructure needed</div>
            </div>
          </div>
        </div>

        {/* Impact model */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-1">Cumulative EBITDA Impact (VND Bn)</h3>
            <p className="text-xs text-slate-500 mb-3">Phased rollout: 50 pilot stores M3 &rarr; full network M8</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={impactScenario}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null
                  return (
                    <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                      <div className="text-white font-semibold mb-1">{label}</div>
                      {payload.filter(p => p.dataKey !== 'baseline').map((p, i) => (
                        <div key={i} style={{ color: p.color }}>{p.name}: VND {p.value}B</div>
                      ))}
                    </div>
                  )
                }} />
                <Area type="monotone" dataKey="aggressive" stroke="#059669" fill="#059669" fillOpacity={0.1} name="Upside" strokeWidth={1} strokeDasharray="4 2" />
                <Area type="monotone" dataKey="base" stroke="#00614a" fill="#00614a" fillOpacity={0.2} name="Base Case" strokeWidth={2} />
                <Area type="monotone" dataKey="conservative" stroke="#c5a44e" fill="#c5a44e" fillOpacity={0.1} name="Conservative" strokeWidth={1} strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Revenue Base</div>
              <div className="text-lg font-bold text-white">VND 39T</div>
              <div className="text-xs text-slate-500">WCM FY2025</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Impact Range</div>
              <div className="text-lg font-bold text-white">0.5 - 1.5%</div>
              <div className="text-xs text-slate-500">of revenue to EBITDA</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Time to First Value</div>
              <div className="text-lg font-bold text-white">8 weeks</div>
              <div className="text-xs text-slate-500">Markdown opt first</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Benchmark</div>
              <div className="text-lg font-bold text-white">BCG: 2-5%</div>
              <div className="text-xs text-slate-500">margin improvement</div>
            </div>
          </div>
        </div>
      </div>

      {/* Elasticity opportunity map */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">Category Elasticity Opportunity Map</h3>
        <p className="text-xs text-slate-500 mb-3">Inelastic categories (|e| &lt; 1.0) = highest pricing power. Focus on Fish Sauce, Personal Care, Cooking Oil, Fresh Meat first.</p>
        <div className="grid grid-cols-8 gap-2">
          {elasticityData.map((cat, i) => {
            const isHighOpp = cat.opportunity === 'Very High' || cat.opportunity === 'High'
            return (
              <div key={i} className={`rounded-lg p-3 text-center border ${isHighOpp ? 'bg-masan-green/10 border-masan-green/30' : 'bg-slate-900/50 border-slate-700/50'}`}>
                <div className="text-xs font-semibold text-white mb-1">{cat.category}</div>
                <div className={`text-lg font-bold ${isHighOpp ? 'text-masan-green' : 'text-slate-400'}`}>
                  {cat.elasticity}
                </div>
                <div className="text-xs text-slate-500">Margin: {cat.margin}</div>
                <div className={`text-xs mt-1 ${isHighOpp ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {cat.opportunity}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
