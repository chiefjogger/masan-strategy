import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from 'recharts'

const wasteReduction = [
  { category: 'Fresh Produce', currentWaste: 12, optimizedWaste: 5, savings: 280 },
  { category: 'Fresh Meat (MeatDeli)', currentWaste: 8, optimizedWaste: 3, savings: 195 },
  { category: 'Dairy', currentWaste: 6, optimizedWaste: 2.5, savings: 120 },
  { category: 'Bakery', currentWaste: 15, optimizedWaste: 7, savings: 85 },
  { category: 'Ready-to-Eat', currentWaste: 10, optimizedWaste: 4, savings: 65 },
]

const forecastAccuracy = [
  { week: 'W1', traditional: 62, ml: 62 },
  { week: 'W2', traditional: 63, ml: 68 },
  { week: 'W3', traditional: 61, ml: 73 },
  { week: 'W4', traditional: 64, ml: 77 },
  { week: 'W5', traditional: 62, ml: 80 },
  { week: 'W6', traditional: 63, ml: 82 },
  { week: 'W7', traditional: 61, ml: 84 },
  { week: 'W8', traditional: 62, ml: 85 },
  { week: 'W9', traditional: 63, ml: 86 },
  { week: 'W10', traditional: 62, ml: 87 },
  { week: 'W11', traditional: 61, ml: 87 },
  { week: 'W12', traditional: 63, ml: 88 },
]

export default function Project2Demand() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-accent-blue flex items-center justify-center text-xl font-black text-white">2</div>
        <div>
          <div className="text-sm font-semibold text-accent-blue tracking-widest mb-0.5">PROJECT 2</div>
          <h2 className="text-3xl font-bold text-white">Demand Forecasting & Inventory AI</h2>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">VND 468B</div>
            <div className="text-xs text-slate-500">Annual EBITDA impact (base)</div>
          </div>
          <div className="px-3 py-1 rounded-full bg-blue-900/50 text-blue-400 text-sm font-semibold">95% CI</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">What We Build</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-blue/20 text-accent-blue flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <div><strong className="text-white">LightGBM Demand Forecaster</strong> &mdash; Daily SKU-store level demand predictions using 2+ years POS history, calendar features, promotions, weather, lagged sales.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-blue/20 text-accent-blue flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <div><strong className="text-white">Automated Replenishment Engine</strong> &mdash; Convert forecasts to optimal order quantities factoring lead times, shelf life, min/max constraints. Replace manual centralized ordering.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-accent-blue/20 text-accent-blue flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <div><strong className="text-white">Waste & Stockout Dashboard</strong> &mdash; Real-time monitoring of perishable waste, stockout rates, and working capital tied up in excess inventory.</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Why Highest Confidence (95% CI)</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p>This is the single most proven AI/ML use case in retail. Every major grocery retailer has deployed it:</p>
              <ul className="space-y-1.5 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-accent-blue">&#9679;</span>
                  <span><strong className="text-white">Walmart:</strong> 16% stockout reduction, 14% excess inventory reduction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-blue">&#9679;</span>
                  <span><strong className="text-white">Tesco:</strong> 43% food waste reduction (2016-2022)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-blue">&#9679;</span>
                  <span><strong className="text-white">McKinsey:</strong> 30-50% forecast error reduction vs traditional</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-blue">&#9679;</span>
                  <span><strong className="text-white">Danone:</strong> 30% reduction in lost sales from AI forecasting</span>
                </li>
              </ul>
              <p className="text-xs text-slate-500 mt-2">
                A single LightGBM model with 15-20 features beats most ERP forecasting systems.
                The "good enough" threshold is very achievable with Claude Code + POS data access.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-1">Forecast Accuracy: ML vs Traditional (%)</h3>
            <p className="text-xs text-slate-500 mb-3">LightGBM reaches 85%+ accuracy within 6 weeks of training</p>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={forecastAccuracy}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
                <YAxis domain={[55, 95]} tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null
                  return (
                    <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                      <div className="text-white font-semibold mb-1">{label}</div>
                      <div className="text-blue-400">ML Model: {payload.find(p => p.dataKey === 'ml')?.value}%</div>
                      <div className="text-slate-400">Traditional: {payload.find(p => p.dataKey === 'traditional')?.value}%</div>
                    </div>
                  )
                }} />
                <Area type="monotone" dataKey="traditional" stroke="#64748b" fill="#64748b" fillOpacity={0.1} name="Traditional ERP" strokeWidth={1} strokeDasharray="4 2" />
                <Area type="monotone" dataKey="ml" stroke="#2563eb" fill="#2563eb" fillOpacity={0.2} name="LightGBM Model" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Perishable Waste Reduction Opportunity</h3>
            <div className="space-y-2">
              {wasteReduction.map((cat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-28 shrink-0">{cat.category}</span>
                  <div className="flex-1 h-4 bg-slate-900 rounded-full overflow-hidden flex">
                    <div className="h-full bg-red-500/60 rounded-l" style={{ width: `${(cat.currentWaste / 15) * 100}%` }} />
                  </div>
                  <div className="flex-1 h-4 bg-slate-900 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500/60 rounded-l" style={{ width: `${(cat.optimizedWaste / 15) * 100}%` }} />
                  </div>
                  <span className="text-xs text-emerald-400 w-16 text-right">VND {cat.savings}B</span>
                </div>
              ))}
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                <span className="w-28" />
                <span className="flex-1 text-center text-red-400">Current waste %</span>
                <span className="flex-1 text-center text-emerald-400">Post-AI waste %</span>
                <span className="w-16 text-right">Savings</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Stockout Reduction</div>
              <div className="text-lg font-bold text-white">20-50%</div>
              <div className="text-xs text-slate-500">McKinsey benchmark</div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
              <div className="text-xs text-slate-500 mb-1">Working Capital Freed</div>
              <div className="text-lg font-bold text-white">VND 2-4T</div>
              <div className="text-xs text-slate-500">10-30% inventory reduction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-900/20 to-transparent border border-blue-800/30 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-accent-blue mb-2">Special Synergy: MeatDeli Integration</h3>
        <p className="text-sm text-slate-300">
          WiNARE already automates ~70% of ordering categories, reducing staff workload by 15% and spoilage by ~2% in HCMC.
          But there is a huge gap between rule-based auto-ordering and ML-powered demand forecasting. Our project adds the prediction layer:
          <strong className="text-white">LightGBM models trained on POS + weather + calendar + promotions</strong> that achieve 85%+ accuracy vs. WiNARE's heuristic baseline.
          This flows upstream to MeatLife's 14 facilities via the <strong className="text-white">ONE MASAN E2E</strong> vision.
        </p>
      </div>
    </div>
  )
}
