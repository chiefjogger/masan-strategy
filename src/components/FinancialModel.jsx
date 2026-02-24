import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, AreaChart, Area } from 'recharts'
import { PROJECT_IMPACTS } from '../data/constants'

const waterfallData = [
  { name: 'FY2025\nEBITDA', value: 15200, total: 15200, color: '#64748b', type: 'base' },
  { name: 'Organic\nGrowth', value: 2280, total: 17480, color: '#334155', type: 'add' },
  { name: 'P1: Pricing', value: 390, total: 17870, color: '#00614a', type: 'add' },
  { name: 'P2: Demand', value: 468, total: 18338, color: '#2563eb', type: 'add' },
  { name: 'P3: Promo', value: 273, total: 18611, color: '#c5a44e', type: 'add' },
  { name: 'P4: GT', value: 375, total: 18986, color: '#7c3aed', type: 'add' },
  { name: 'P5: Strategy', value: 408, total: 19394, color: '#059669', type: 'add' },
  { name: 'FY2026E\nEBITDA', value: 19394, total: 19394, color: '#00614a', type: 'total' },
]

const scenarioData = [
  { scenario: 'No AI Projects', ebitda: 17480, npat: 7600, roe: 16, marketCap: 180000 },
  { scenario: 'Conservative', ebitda: 18450, npat: 8200, roe: 18, marketCap: 210000 },
  { scenario: 'Base Case', ebitda: 19394, npat: 8800, roe: 20, marketCap: 240000 },
  { scenario: 'Upside', ebitda: 21000, npat: 9800, roe: 22, marketCap: 280000 },
]

const yearlyImpact = [
  { year: 'H2 2026', p1: 195, p2: 234, p3: 100, p4: 100, p5: 204, total: 833 },
  { year: 'FY2027', p1: 490, p2: 590, p3: 350, p4: 470, p5: 510, total: 2410 },
  { year: 'FY2028', p1: 680, p2: 820, p3: 500, p4: 750, p5: 650, total: 3400 },
  { year: 'FY2029', p1: 850, p2: 1050, p3: 650, p4: 1100, p5: 800, total: 4450 },
  { year: 'FY2030', p1: 1100, p2: 1400, p3: 900, p4: 1500, p5: 1000, total: 5900 },
]

export default function FinancialModel() {
  return (
    <div>
      <div className="mb-6">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">FINANCIAL MODEL</div>
        <h2 className="text-3xl font-bold text-white">Consolidated Impact: VND 1.9T+ Annual EBITDA Uplift</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Waterfall chart */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">EBITDA Bridge: FY2025 &rarr; FY2026E (VND Bn)</h3>
          <p className="text-xs text-slate-500 mb-3">AI projects add VND 1,914B on top of 15% organic growth</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={waterfallData} margin={{ left: 0, right: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#94a3b8', fontSize: 9 }}
                axisLine={false}
                interval={0}
                height={40}
              />
              <YAxis
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 22000]}
                tickFormatter={v => `${(v/1000).toFixed(0)}K`}
              />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const d = payload[0].payload
                return (
                  <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                    <div className="text-white font-semibold">{d.name.replace('\n', ' ')}</div>
                    <div className="text-emerald-400">
                      {d.type === 'add' ? '+' : ''}VND {d.value.toLocaleString()}B
                    </div>
                    {d.type === 'add' && <div className="text-slate-400">Running total: VND {d.total.toLocaleString()}B</div>}
                  </div>
                )
              }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={32}>
                {waterfallData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Scenario table */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Scenario Analysis: FY2026E</h3>
          <p className="text-xs text-slate-500 mb-3">Impact on key financial metrics across scenarios</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left text-xs text-slate-500 font-medium pb-2">Scenario</th>
                <th className="text-right text-xs text-slate-500 font-medium pb-2">EBITDA</th>
                <th className="text-right text-xs text-slate-500 font-medium pb-2">NPAT</th>
                <th className="text-right text-xs text-slate-500 font-medium pb-2">ROE</th>
                <th className="text-right text-xs text-slate-500 font-medium pb-2">Mkt Cap</th>
              </tr>
            </thead>
            <tbody>
              {scenarioData.map((s, i) => (
                <tr key={i} className={`border-b border-slate-700/50 ${s.scenario === 'Base Case' ? 'bg-masan-green/5' : ''}`}>
                  <td className={`py-2.5 text-sm ${s.scenario === 'Base Case' ? 'text-masan-green font-semibold' : 'text-slate-300'}`}>
                    {s.scenario}
                  </td>
                  <td className="text-right text-sm text-white py-2.5">{(s.ebitda / 1000).toFixed(1)}T</td>
                  <td className="text-right text-sm text-white py-2.5">{(s.npat / 1000).toFixed(1)}T</td>
                  <td className="text-right text-sm py-2.5">
                    <span className={s.roe >= 20 ? 'text-emerald-400' : 'text-slate-400'}>{s.roe}%</span>
                  </td>
                  <td className="text-right text-sm text-white py-2.5">{(s.marketCap / 1000).toFixed(0)}T</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 pt-4 border-t border-slate-700">
            <h4 className="text-xs text-slate-400 mb-2">Key Assumptions</h4>
            <ul className="space-y-1 text-xs text-slate-500">
              <li>&bull; Organic growth: 15% revenue, flowing through at 35% incremental margin</li>
              <li>&bull; AI project impacts: phased rollout (50% of full-year in FY2026, 100% by FY2027)</li>
              <li>&bull; Market cap: implied at 12-14x forward EBITDA (in-line with SEA retail peers)</li>
              <li>&bull; OGSM target: Top 5 VN market cap = ~VND 250T (~$10B) = achievable in base case</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Multi-year trajectory */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
        <h3 className="text-sm font-semibold text-white mb-1">Cumulative AI Project EBITDA Impact (VND Bn)</h3>
        <p className="text-xs text-slate-500 mb-3">Projects compound as models improve, store count grows, and GT penetration deepens</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={yearlyImpact}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(1)}T`} />
            <Tooltip content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null
              return (
                <div className="bg-slate-900 border border-slate-700 rounded p-2 text-xs">
                  <div className="text-white font-semibold mb-1">{label}</div>
                  {payload.map((p, i) => (
                    <div key={i} style={{ color: p.color }}>{p.name}: VND {p.value}B</div>
                  ))}
                </div>
              )
            }} />
            <Area type="monotone" dataKey="p1" stackId="1" stroke="#00614a" fill="#00614a" fillOpacity={0.6} name="P1: Pricing" />
            <Area type="monotone" dataKey="p2" stackId="1" stroke="#2563eb" fill="#2563eb" fillOpacity={0.6} name="P2: Demand" />
            <Area type="monotone" dataKey="p3" stackId="1" stroke="#c5a44e" fill="#c5a44e" fillOpacity={0.6} name="P3: Promo" />
            <Area type="monotone" dataKey="p4" stackId="1" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.6} name="P4: GT" />
            <Area type="monotone" dataKey="p5" stackId="1" stroke="#059669" fill="#059669" fillOpacity={0.6} name="P5: Strategy" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-3 text-xs">
          {[
            { name: 'P1: Pricing', color: '#00614a' },
            { name: 'P2: Demand', color: '#2563eb' },
            { name: 'P3: Promo', color: '#c5a44e' },
            { name: 'P4: GT', color: '#7c3aed' },
            { name: 'P5: Strategy', color: '#059669' },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: l.color }} />
              <span className="text-slate-400">{l.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ROI summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Investment', value: 'VND 2.2B', sub: 'Across all 5 projects (Y1)', detail: 'Mostly compute + data access' },
          { label: 'Year 1 EBITDA Return', value: 'VND 1,914B', sub: '870x ROI', detail: 'Base case, phased rollout' },
          { label: 'By FY2030', value: 'VND 5,900B', sub: 'Cumulative annual run-rate', detail: 'Compounds with store growth' },
          { label: 'NPV (5yr, 12% WACC)', value: 'VND 14.2T', sub: '$570M in equity value', detail: 'Conservative DCF' },
        ].map((m, i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-center">
            <div className="text-xs text-slate-500 mb-1">{m.label}</div>
            <div className="text-2xl font-bold text-white mb-0.5">{m.value}</div>
            <div className="text-sm text-emerald-400">{m.sub}</div>
            <div className="text-xs text-slate-500 mt-1">{m.detail}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
