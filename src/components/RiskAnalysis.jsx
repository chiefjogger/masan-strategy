export default function RiskAnalysis() {
  const risks = [
    {
      risk: 'Data Access Delays',
      probability: 'Medium',
      impact: 'High',
      mitigation: 'Secure executive sponsorship from CEO Danny Le on Day 1. Frame as OGSM Digital 4P execution. Prepare data access request package before onboarding.',
      color: '#c5a44e',
    },
    {
      risk: 'Data Quality Issues',
      probability: 'High',
      impact: 'Medium',
      mitigation: 'Budget 2 weeks for data cleaning in each project. Start with highest-quality data (POS transactions) and expand. Claude Code excels at writing data validation scripts.',
      color: '#dc2626',
    },
    {
      risk: 'Organizational Resistance',
      probability: 'Medium',
      impact: 'Medium',
      mitigation: 'Start with "decision support" framing, not "replacement." Category managers and store ops become customers of the outputs. Show quick wins in Week 4.',
      color: '#c5a44e',
    },
    {
      risk: 'Model Accuracy Below Benchmark',
      probability: 'Low',
      impact: 'Medium',
      mitigation: 'Start with proven approaches (LightGBM, log-log regression) that have 20+ years of retail validation. Even 60% of benchmark impact = massive ROI given near-zero cost.',
      color: '#00614a',
    },
    {
      risk: 'Overlap with Trusting Social / WINARE',
      probability: 'Medium',
      impact: 'Low',
      mitigation: 'These projects complement existing tech. Trusting Social focuses on fintech/credit. WINARE on store operations. Our focus: analytics layer on top of existing data.',
      color: '#c5a44e',
    },
    {
      risk: 'Scaling from Pilot to Full Network',
      probability: 'Medium',
      impact: 'Medium',
      mitigation: 'Design for batch processing from Day 1. Same SQL query that works for 50 stores works for 5,000. Partner with IT for production scheduling.',
      color: '#c5a44e',
    },
  ]

  return (
    <div>
      <div className="mb-6">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">RISK ANALYSIS & NEXT STEPS</div>
        <h2 className="text-3xl font-bold text-white">Derisked by Design: Batch Processing, Proven Models, Near-Zero Cost</h2>
      </div>

      {/* Risk matrix */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
        <h3 className="text-sm font-semibold text-white mb-4">Risk Assessment Matrix</h3>
        <div className="space-y-2">
          {risks.map((r, i) => (
            <div key={i} className="flex items-start gap-4 bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="shrink-0 w-20">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  r.probability === 'High' ? 'bg-red-900/50 text-red-400' :
                  r.probability === 'Medium' ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-green-900/50 text-green-400'
                }`}>{r.probability}</span>
              </div>
              <div className="shrink-0 w-16">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  r.impact === 'High' ? 'bg-red-900/50 text-red-400' :
                  r.impact === 'Medium' ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-green-900/50 text-green-400'
                }`}>{r.impact}</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-white mb-1">{r.risk}</div>
                <div className="text-xs text-slate-400">{r.mitigation}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Confidence framework */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-3">Why 90%+ Confidence</h3>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs font-semibold text-masan-green mb-1">Proven at Scale</div>
              <p className="text-xs text-slate-400">Every project uses techniques deployed by Walmart ($600B), Kroger ($150B), Tesco ($80B). These are not experimental &mdash; they are industry standard with 10+ years of production results.</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs font-semibold text-masan-green mb-1">Near-Zero Downside</div>
              <p className="text-xs text-slate-400">Total investment is VND 2.2B (~$90K) for tools and compute. Even if only 1 of 5 projects succeeds at 50% of projected impact, ROI exceeds 100x. The risk-reward is asymmetric.</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs font-semibold text-masan-green mb-1">Emerging Market Advantage</div>
              <p className="text-xs text-slate-400">Vietnamese retail competitors are less analytically sophisticated. Even basic ML models create outsized advantage. Wider price variation and less transparency create more headroom.</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs font-semibold text-masan-green mb-1">Conservative Benchmarks</div>
              <p className="text-xs text-slate-400">Our base case uses the low end of McKinsey/BCG ranges. Mid-range benchmark impact is 2-3x our projections. We deliberately model conservatively to maintain 90%+ CI.</p>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-masan-green/20 to-transparent border border-masan-green/30 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-masan-green mb-3">Immediate Next Steps (First 5 Days)</h3>
            <div className="space-y-2">
              {[
                { day: 'Day 1', action: 'Secure database read access credentials (POS, inventory, WiN, supply chain)', owner: 'Duc + IT' },
                { day: 'Day 1', action: 'Set up Python environment with Claude Code on work machine', owner: 'Duc' },
                { day: 'Day 2', action: 'Run exploratory queries: table schemas, row counts, date ranges, data quality audit', owner: 'Duc + Claude Code' },
                { day: 'Day 3', action: 'First LightGBM demand model on top 50 SKUs at 10 pilot stores', owner: 'Duc + Claude Code' },
                { day: 'Day 4', action: 'Automated KPI dashboard pulling live entity-level financials', owner: 'Duc + Claude Code' },
                { day: 'Day 5', action: 'Present to CEO: "Here is what the data says" + forecast accuracy proof of concept', owner: 'Duc' },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-3 text-xs">
                  <span className="text-masan-green font-mono w-10 shrink-0 font-semibold">{s.day}</span>
                  <span className="text-white flex-1">{s.action}</span>
                  <span className="text-slate-500 shrink-0 w-28 text-right">{s.owner}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Success Metrics (90-Day Review)</h3>
            <div className="space-y-2">
              {[
                { metric: 'Demand forecast WMAPE', target: '< 25%', baseline: '~40% (typical ERP)' },
                { metric: 'Pilot store waste reduction', target: '> 20%', baseline: 'Current perishable waste rate' },
                { metric: 'Price optimization coverage', target: 'Top 200 SKUs', baseline: 'Manual pricing only' },
                { metric: 'WiN segment activation', target: '3 targeted campaigns', baseline: 'Mass promotions only' },
                { metric: 'Automated reports delivered', target: '5 recurring dashboards', baseline: 'Manual Excel reports' },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-3 text-xs bg-slate-900/50 rounded p-2 border border-slate-700/50">
                  <span className="text-white font-medium flex-1">{m.metric}</span>
                  <span className="text-emerald-400 w-28 text-right font-semibold">{m.target}</span>
                  <span className="text-slate-500 w-36 text-right">{m.baseline}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Closing */}
      <div className="bg-gradient-to-r from-masan-green to-masan-dark rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-3">
          One Director. One AI. VND 1.9 Trillion in Annual EBITDA.
        </h3>
        <p className="text-sm text-emerald-200 max-w-2xl mx-auto mb-4">
          The convergence of Masan's unmatched data assets, proven ML techniques, and agentic coding capability
          creates a once-in-a-generation opportunity to drive transformational value from the Strategy & Development seat.
        </p>
        <div className="flex justify-center gap-8 text-sm">
          <div className="text-center">
            <div className="text-xl font-bold text-white">VND 1.9T+</div>
            <div className="text-emerald-200/70">Year 1 EBITDA</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-white">VND 5.9T</div>
            <div className="text-emerald-200/70">By FY2030</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-white">870x ROI</div>
            <div className="text-emerald-200/70">On VND 2.2B investment</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-white">90%+ CI</div>
            <div className="text-emerald-200/70">Proven benchmarks</div>
          </div>
        </div>
      </div>
    </div>
  )
}
