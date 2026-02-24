import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { PROJECT_IMPACTS } from '../data/constants'

const impactData = PROJECT_IMPACTS.map(p => ({
  name: p.shortName,
  low: Math.round(p.revenueBase * p.impactLow),
  mid: Math.round(p.revenueBase * p.impactMid),
  high: Math.round(p.revenueBase * p.impactHigh),
  color: p.color,
  confidence: p.confidence,
  weeks: p.timeToValue,
}))

const totalMid = impactData.reduce((s, d) => s + d.mid, 0)
const totalHigh = impactData.reduce((s, d) => s + d.high, 0)

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm">
      <div className="font-semibold text-white mb-1">{d.name}</div>
      <div className="text-slate-400">Range: VND {d.low}B - {d.high}B</div>
      <div className="text-emerald-400">Base Case: VND {d.mid}B</div>
      <div className="text-slate-400">Confidence: {Math.round(d.confidence * 100)}%</div>
      <div className="text-slate-400">Time to value: {d.weeks} weeks</div>
    </div>
  )
}

export default function ExecutiveSummary() {
  return (
    <div>
      <div className="mb-8">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">EXECUTIVE SUMMARY</div>
        <h2 className="text-3xl font-bold text-white">Five Projects, One Director, VND 1.8T+ EBITDA Impact</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Left: Thesis */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-3">Core Thesis</h3>
            <p className="text-slate-300 leading-relaxed text-sm mb-4">
              Masan sits on a data goldmine: <strong className="text-white">4,597 stores</strong> generating millions of daily transactions,
              <strong className="text-white"> 11M+ WiN loyalty members</strong> (55% of sales), and distribution to <strong className="text-white">400K+ GT outlets</strong>.
              WiNARE covers ~70% of categories, but the advanced analytics layer &mdash; pricing, personalization, GT intelligence &mdash; is barely started.
            </p>
            <p className="text-slate-300 leading-relaxed text-sm">
              A single strategist with <strong className="text-emerald-400">Claude Code + database access</strong> can build production-grade
              ML models (LightGBM, log-log regression, RFM clustering) that outperform most enterprise solutions &mdash;
              no 50-person engineering team required. McKinsey benchmarks show these interventions drive
              <strong className="text-white"> 3-8% of revenue</strong> to EBITDA for CPG/retail.
            </p>
          </div>

          <div className="bg-gradient-to-r from-masan-green/20 to-emerald-900/20 border border-masan-green/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-masan-green mb-3">Why These 5 Projects</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-masan-green mt-0.5">01</span>
                <span>Directly aligned to OGSM's Digital 4P pillars and 20% growth target</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-masan-green mt-0.5">02</span>
                <span>Executable by 1 person with DB access + Claude Code (no infra team needed)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-masan-green mt-0.5">03</span>
                <span>Batch processing only &mdash; daily/weekly SQL + Python runs, no real-time systems</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-masan-green mt-0.5">04</span>
                <span>Proven benchmarks from Walmart, Kroger, Tesco at 90%+ confidence intervals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-masan-green mt-0.5">05</span>
                <span>Complementary to (not duplicating) existing Trusting Social / WINARE capabilities</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Impact chart */}
        <div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-full">
            <h3 className="text-lg font-semibold text-white mb-1">Annual EBITDA Impact by Project (VND Bn)</h3>
            <p className="text-xs text-slate-500 mb-4">Base case scenario | WCM FY2025 revenue baseline for Projects 1-3</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#e2e8f0', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="mid" radius={[0, 4, 4, 0]} barSize={24}>
                  {impactData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-700">
              <div className="text-sm text-slate-400">
                Total Base Case: <span className="text-white font-bold text-lg">VND {totalMid.toLocaleString()}B</span>
              </div>
              <div className="text-sm text-slate-400">
                Upside: <span className="text-emerald-400 font-semibold">VND {totalHigh.toLocaleString()}B</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-5 gap-3">
        {PROJECT_IMPACTS.map((p) => (
          <div key={p.id} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: p.color }}>
              {p.id}
            </div>
            <div className="text-xs font-semibold text-white mb-1">{p.shortName}</div>
            <div className="text-lg font-bold text-white">{Math.round(p.revenueBase * p.impactMid)}B</div>
            <div className="text-xs text-slate-500">VND / year</div>
            <div className="mt-2 text-xs px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-400 inline-block">
              {Math.round(p.confidence * 100)}% CI
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
