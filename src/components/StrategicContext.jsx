import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { REVENUE_TRAJECTORY, STORE_EXPANSION, MEMBERSHIP_GROWTH } from '../data/constants'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm">
      <div className="font-semibold text-white mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>{p.name}: VND {p.value?.toLocaleString()}B</div>
      ))}
    </div>
  )
}

export default function StrategicContext() {
  return (
    <div>
      <div className="mb-6">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">STRATEGIC CONTEXT</div>
        <h2 className="text-3xl font-bold text-white">Masan's 2026 OGSM: Phase 2 Acceleration</h2>
      </div>

      {/* OGSM Framework */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-b from-masan-green/20 to-transparent border border-masan-green/30 rounded-xl p-5">
          <div className="text-xs font-semibold text-masan-green tracking-widest mb-2">OBJECTIVE</div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Modernize Vietnam's consumer retail market via Digital 4P platform.
            Become <strong className="text-white">Top 5 market cap in Vietnam (~$10B)</strong>
          </p>
          <div className="mt-3 text-xs text-slate-500">VND 180K/share target</div>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <div className="text-xs font-semibold text-accent-gold tracking-widest mb-2">GOALS (FY2026)</div>
          <ul className="space-y-1.5 text-sm text-slate-300">
            <li>20% revenue growth</li>
            <li>20% ROE</li>
            <li>30M WiN members</li>
            <li>50% wallet share</li>
            <li>90% FCF productivity</li>
          </ul>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <div className="text-xs font-semibold text-accent-blue tracking-widest mb-2">STRATEGIES</div>
          <ul className="space-y-1.5 text-sm text-slate-300">
            <li>Retail Supreme (GT)</li>
            <li>ONE MASAN E2E</li>
            <li>Digital 4P Platform</li>
            <li>Network expansion</li>
            <li>Supply chain -20% cost</li>
          </ul>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <div className="text-xs font-semibold text-accent-red tracking-widest mb-2">MEASURES (2030)</div>
          <ul className="space-y-1.5 text-sm text-slate-300">
            <li>Revenue ~VND 250T ($10B)</li>
            <li>NPAT ~VND 37.5T ($1.5B)</li>
            <li>30K physical touchpoints</li>
            <li>50M members</li>
            <li>Top 3 SEA market cap</li>
          </ul>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue trajectory */}
        <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Revenue Trajectory (VND Bn)</h3>
          <p className="text-xs text-slate-500 mb-3">Group | WinCommerce | Masan Consumer</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_TRAJECTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="msn" stroke="#00614a" fill="#00614a" fillOpacity={0.2} name="MSN Group" strokeWidth={2} />
              <Area type="monotone" dataKey="wcm" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} name="WinCommerce" strokeWidth={2} />
              <Area type="monotone" dataKey="mch" stroke="#c5a44e" fill="#c5a44e" fillOpacity={0.1} name="Masan Consumer" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Key metrics */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-xs font-semibold text-slate-400 mb-3">FY2025 ACTUALS</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-slate-400">Revenue</span>
                <span className="text-lg font-bold text-white">VND 81.6T</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-slate-400">NPAT Pre-MI</span>
                <span className="text-lg font-bold text-emerald-400">VND 6,764B</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-slate-400">FCF</span>
                <span className="text-lg font-bold text-white">VND 9,309B</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-slate-400">WCM NPAT</span>
                <span className="text-lg font-bold text-emerald-400">VND 501B (+87x)</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-emerald-900/30 to-transparent border border-emerald-800/30 rounded-xl p-5">
            <h3 className="text-xs font-semibold text-emerald-400 mb-2">RECORD RESULTS</h3>
            <p className="text-sm text-slate-300">FY2025 NPAT reached <strong className="text-white">VND 6,764B</strong> &mdash; highest profit in Masan's history. 139% of base-case guidance achieved.</p>
          </div>
        </div>
      </div>

      {/* Digital 4P framework */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Digital 4P Platform &mdash; Where Our Projects Plug In</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { letter: 'P', title: 'Product Experience', desc: 'Dynamic assortment, SKU scoring, private label optimization', project: 'Project 2 & 4', color: '#2563eb' },
            { letter: 'P', title: 'Place (Omnichannel)', desc: 'AI-Hexagon site selection, O2O integration, GT digitization', project: 'Project 4', color: '#7c3aed' },
            { letter: 'P', title: 'Price (Dynamic)', desc: 'ML elasticity models, markdown optimization, real-time pricing engine', project: 'Project 1', color: '#00614a' },
            { letter: 'P', title: 'Promotion (Personalized)', desc: 'Hyper-personalized offers via WiN, RFM segmentation, propensity models', project: 'Project 3', color: '#c5a44e' },
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="absolute -top-1 -left-1 w-6 h-6 rounded flex items-center justify-center text-xs font-black text-white" style={{ backgroundColor: item.color }}>
                {item.letter}
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4 pt-6 border border-slate-700/50 h-full">
                <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                <p className="text-xs text-slate-400 mb-2">{item.desc}</p>
                <div className="text-xs px-2 py-0.5 rounded-full inline-block" style={{ backgroundColor: item.color + '20', color: item.color }}>
                  {item.project}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
