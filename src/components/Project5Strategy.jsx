export default function Project5Strategy() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-chart-6 flex items-center justify-center text-xl font-black text-white">5</div>
        <div>
          <div className="text-sm font-semibold text-chart-6 tracking-widest mb-0.5">PROJECT 5</div>
          <h2 className="text-3xl font-bold text-white">Strategic Decision Intelligence System</h2>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">VND 408B</div>
            <div className="text-xs text-slate-500">Annual EBITDA impact (base)</div>
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-900/50 text-emerald-400 text-sm font-semibold">93% CI</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">What We Build</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-6/20 text-chart-6 flex items-center justify-center text-xs font-bold shrink-0">1</div>
                <div><strong className="text-white">Automated Financial Data Lake</strong> &mdash; Consolidate all entity-level P&Ls, KPIs, and operational metrics into a unified queryable system. Real-time group-level EBITDA tracking.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-6/20 text-chart-6 flex items-center justify-center text-xs font-bold shrink-0">2</div>
                <div><strong className="text-white">Scenario Modeling Engine</strong> &mdash; Monte Carlo simulations for M&A, capex allocation, and store expansion decisions. Instantly model "what if we open 1,500 vs 1,000 stores in 2026?"</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-6/20 text-chart-6 flex items-center justify-center text-xs font-bold shrink-0">3</div>
                <div><strong className="text-white">Board Deck Automation</strong> &mdash; Generate investor-ready presentations and OGSM progress reports automatically from live data. Eliminate weeks of manual PowerPoint work.</div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded bg-chart-6/20 text-chart-6 flex items-center justify-center text-xs font-bold shrink-0">4</div>
                <div><strong className="text-white">Capital Allocation Optimizer</strong> &mdash; ROI ranking of every investment dollar across: new stores, GT expansion, brand marketing, tech infra, M&A. Maximize ROIC across the portfolio.</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-900/20 to-transparent border border-emerald-800/30 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-chart-6 mb-2">Why This Fits Your Profile Perfectly</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p><strong className="text-white">TPG experience:</strong> LBO modeling, S$2.3Bn transaction execution &mdash; apply PE-grade financial rigor to every capital decision at Masan.</p>
              <p><strong className="text-white">Marathon CEO experience:</strong> You've deployed OpenAI APIs, managed 40-person engineering teams, and scaled to $10M ARR. You understand what "agentic coding" can actually deliver.</p>
              <p><strong className="text-white">Claude Code multiplier:</strong> What used to take a 3-person FP&A team 2 weeks (building a board deck) can now be done in hours. SQL queries, financial models, visualizations &mdash; all automated.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Decision Intelligence Use Cases</h3>
            <div className="space-y-3">
              {[
                {
                  question: '"Should we prioritize North or South for 2026 expansion?"',
                  approach: 'AI-Hexagon scoring + store-level economics data → region-level ROIC comparison with 95% CI bounds',
                  value: 'Avoids $50-100M in misallocated capex',
                },
                {
                  question: '"What\'s the optimal private label mix for WinMart+?"',
                  approach: 'POS margin analysis + category elasticity + competitor benchmarking → optimal PL share by category',
                  value: '200-400bps gross margin improvement in PL categories',
                },
                {
                  question: '"Should we acquire regional GT distributor X?"',
                  approach: 'DCF + synergy model + route overlap analysis + outlet scoring → go/no-go with sensitivity tables',
                  value: 'PE-grade due diligence in days, not weeks',
                },
                {
                  question: '"How do we reach VND 250T revenue by 2030?"',
                  approach: 'Bottom-up model: stores × revenue/store + GT × penetration + MCH × category growth → gap analysis',
                  value: 'Identifies exactly where the 3x revenue gap needs to close',
                },
              ].map((uc, i) => (
                <div key={i} className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                  <div className="text-xs font-semibold text-white italic mb-1">{uc.question}</div>
                  <div className="text-xs text-slate-400 mb-1">{uc.approach}</div>
                  <div className="text-xs text-emerald-400">{uc.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Impact Mechanism</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 text-center">
                <div className="text-xl font-bold text-white">20%</div>
                <div className="text-xs text-slate-500">Better capital allocation decisions (vs. intuition-driven)</div>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 text-center">
                <div className="text-xl font-bold text-white">60hrs</div>
                <div className="text-xs text-slate-500">Monthly FP&A time savings from automation</div>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 text-center">
                <div className="text-xl font-bold text-white">4x</div>
                <div className="text-xs text-slate-500">Faster scenario analysis for board decisions</div>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 text-center">
                <div className="text-xl font-bold text-white">0.5%</div>
                <div className="text-xs text-slate-500">Group revenue to EBITDA from better decisions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
