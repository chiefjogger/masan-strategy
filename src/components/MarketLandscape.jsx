import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts'
import { COMPETITORS, STORE_EXPANSION } from '../data/constants'

const storeData = COMPETITORS.map(c => ({ name: c.name, stores: c.stores, color: c.color }))

const marketSplit = [
  { name: 'General Trade', value: 73, color: '#64748b' },
  { name: 'Modern Trade', value: 17, color: '#00614a' },
  { name: 'E-commerce', value: 10, color: '#2563eb' },
]

// Revenue comparison — BHX actually exceeds WCM in revenue despite fewer stores
const revenueCompare = [
  { name: 'Bach Hoa Xanh', revenue: 41.0, color: '#f59e0b' },
  { name: 'WinCommerce', revenue: 39.0, color: '#00614a' },
  { name: 'Co.opmart', revenue: 12.0, color: '#dc2626' },
  { name: 'AEON Vietnam', revenue: 8.0, color: '#2563eb' },
  { name: 'Central Retail', revenue: 6.0, color: '#7c3aed' },
]

export default function MarketLandscape() {
  return (
    <div>
      <div className="mb-6">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">MARKET LANDSCAPE</div>
        <h2 className="text-3xl font-bold text-white">Vietnam Retail: $163B Market, GT Still 73%</h2>
      </div>

      {/* Top stats row */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Retail Market Size', value: '$163B', sub: 'FY2025, 5.1% CAGR to 2030' },
          { label: 'GDP Growth', value: '7.1%', sub: '2024 actual, 8% target 2025' },
          { label: 'GT Share of Grocery', value: '~73%', sub: '1.4M mom-and-pop shops' },
          { label: 'MT Penetration', value: '12-27%', sub: 'vs. 30-50% Thailand/Indonesia' },
          { label: 'Middle Class by 2030', value: '50%', sub: 'of population, from 35%' },
        ].map((s, i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Store count vs Revenue — key insight */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Store Network Size</h3>
          <p className="text-xs text-slate-500 mb-3">WCM leads on stores but BHX opens 2-3/day in 2025</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={storeData} layout="vertical" margin={{ left: 0, right: 10 }}>
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#e2e8f0', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                return (
                  <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                    <span className="text-white font-semibold">{payload[0].payload.name}: </span>
                    <span className="text-emerald-400">{payload[0].value.toLocaleString()} stores</span>
                  </div>
                )
              }} />
              <Bar dataKey="stores" radius={[0, 4, 4, 0]} barSize={18}>
                {storeData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          {/* Critical callout */}
          <div className="mt-3 bg-yellow-900/20 border border-yellow-800/30 rounded-lg p-2">
            <p className="text-xs text-yellow-300 font-semibold">Key Threat: BHX exceeded WCM revenue by 5% in FY2024 (VND 41T vs 39T) despite fewer stores. Higher rev/store (VND 19.3B vs 8.5B).</p>
          </div>
        </div>

        {/* Revenue comparison */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Revenue by Retailer (VND T)</h3>
          <p className="text-xs text-slate-500 mb-3">BHX #1 in grocery revenue despite 2x fewer stores</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueCompare} layout="vertical" margin={{ left: 0, right: 10 }}>
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#e2e8f0', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                return (
                  <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                    <span className="text-white font-semibold">{payload[0].payload.name}: </span>
                    <span className="text-emerald-400">VND {payload[0].value}T</span>
                  </div>
                )
              }} />
              <Bar dataKey="revenue" radius={[0, 4, 4, 0]} barSize={18}>
                {revenueCompare.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-3 mt-2 text-xs text-slate-500">
            <span>Euromonitor: BHX ~3% | WCM ~2% of total grocery retail</span>
          </div>
        </div>

        {/* Opportunity sizing */}
        <div className="bg-gradient-to-b from-masan-green/10 to-transparent border border-masan-green/30 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-masan-green mb-3">Why WCM Wins Long-Term</h3>
          <div className="space-y-3 text-sm">
            <div>
              <div className="text-white font-semibold mb-1">Ecosystem Moat</div>
              <p className="text-xs text-slate-400">MCH brands + MeatDeli + Phuc Long + Techcombank + WiN loyalty. BHX has none of this. Vertical integration = margin advantage.</p>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Regulatory Tailwind</div>
              <p className="text-xs text-slate-400">Lump-sum tax abolition (Jan 2026) + food safety law tightening disadvantage 1.4M small retailers. Structural shift to MT accelerates.</p>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Rural Frontier</div>
              <p className="text-xs text-slate-400">WCM rural daily sales at 90% of urban. 75% of new stores are rural. BHX remains South-focused.</p>
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Data Advantage</div>
              <p className="text-xs text-slate-400">11M+ WiN members (55% of sales). AI/ML on this data is the competitive weapon that BHX cannot replicate.</p>
            </div>
          </div>
        </div>
      </div>

      {/* WinCommerce expansion */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">WinCommerce Store Expansion Trajectory</h3>
        <p className="text-xs text-slate-500 mb-3">From 2,900 (2020) to 30,000 target (2030) &mdash; 769 net new stores in FY2025</p>
        <div className="flex items-end gap-2 h-32">
          {STORE_EXPANSION.map((s, i) => {
            const maxH = 30000
            const h = (s.count / maxH) * 100
            const isProjected = s.year.includes('E')
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-slate-400 font-mono">{(s.count / 1000).toFixed(1)}K</span>
                <div
                  className={`w-full rounded-t transition-all ${isProjected ? 'bg-masan-green/40 border border-dashed border-masan-green/60' : 'bg-masan-green'}`}
                  style={{ height: `${h}%`, minHeight: 4 }}
                />
                <span className="text-xs text-slate-500">{s.year}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5"><div className="w-3 h-2 rounded bg-masan-green" /> Actual</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-2 rounded bg-masan-green/40 border border-dashed border-masan-green/60" /> Projected</div>
          <span>|</span>
          <span>90.3% at EBITDA breakeven | WCM NPAT: VND 501B (+87x YoY) | Lowest breakeven point in SEA</span>
        </div>
      </div>
    </div>
  )
}
