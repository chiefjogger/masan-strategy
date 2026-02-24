import { IMPLEMENTATION_TIMELINE, PROJECT_IMPACTS } from '../data/constants'

const projectColors = {
  1: '#00614a',
  2: '#2563eb',
  3: '#c5a44e',
  4: '#7c3aed',
  5: '#059669',
}

const projectNames = {
  1: 'Dynamic Pricing Engine',
  2: 'Demand Forecasting & Inventory AI',
  3: 'Personalized Promotion Engine',
  4: 'GT Analytics Platform',
  5: 'Strategic Decision Intelligence',
}

const phaseStyles = {
  data: { bg: 'bg-slate-600', label: 'Data' },
  model: { bg: 'bg-blue-600', label: 'Model' },
  pilot: { bg: 'bg-yellow-600', label: 'Pilot' },
  scale: { bg: 'bg-emerald-600', label: 'Scale' },
}

const maxWeek = 25

export default function Timeline() {
  const projects = [1, 2, 3, 4, 5]

  return (
    <div>
      <div className="mb-6">
        <div className="text-sm font-semibold text-masan-green tracking-widest mb-2">IMPLEMENTATION ROADMAP</div>
        <h2 className="text-3xl font-bold text-white">25-Week Phased Execution Plan</h2>
      </div>

      {/* Gantt chart */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Project Timeline (weeks)</h3>
          <div className="flex gap-3 text-xs">
            {Object.entries(phaseStyles).map(([key, style]) => (
              <div key={key} className="flex items-center gap-1.5">
                <div className={`w-3 h-2 rounded-sm ${style.bg}`} />
                <span className="text-slate-400">{style.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Week headers */}
        <div className="flex mb-1">
          <div className="w-48 shrink-0" />
          <div className="flex-1 flex">
            {Array.from({ length: maxWeek }, (_, i) => (
              <div key={i} className="flex-1 text-center">
                {(i + 1) % 4 === 0 && (
                  <span className="text-xs text-slate-600">{i + 1}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Month markers */}
        <div className="flex mb-2">
          <div className="w-48 shrink-0" />
          <div className="flex-1 flex">
            {['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'].map((m, i) => (
              <div key={i} className="text-xs text-slate-500 font-medium" style={{ width: `${(4/maxWeek)*100}%` }}>
                {m}
              </div>
            ))}
          </div>
        </div>

        {/* Project rows */}
        {projects.map((projectId) => {
          const phases = IMPLEMENTATION_TIMELINE.filter(t => t.project === projectId)
          return (
            <div key={projectId} className="flex items-center mb-2">
              <div className="w-48 shrink-0 flex items-center gap-2 pr-3">
                <div className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: projectColors[projectId] }}>
                  {projectId}
                </div>
                <span className="text-xs text-slate-300 truncate">{projectNames[projectId]}</span>
              </div>
              <div className="flex-1 relative h-7 bg-slate-900/50 rounded">
                {phases.map((phase, i) => {
                  const left = (phase.start / maxWeek) * 100
                  const width = (phase.duration / maxWeek) * 100
                  const style = phaseStyles[phase.type]
                  return (
                    <div
                      key={i}
                      className={`absolute top-0.5 h-6 rounded-sm ${style.bg} flex items-center justify-center overflow-hidden`}
                      style={{ left: `${left}%`, width: `${width}%`, opacity: 0.8 }}
                      title={`${phase.phase} (W${phase.start + 1}-W${phase.start + phase.duration})`}
                    >
                      <span className="text-xs text-white font-medium truncate px-1">{phase.phase}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Execution details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-3">Week 1-4: Quick Wins Phase</h3>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex gap-3">
              <span className="text-masan-green font-mono text-xs w-12 shrink-0">W1-2</span>
              <div>
                <strong className="text-white">Data Access & EDA</strong>
                <p className="text-xs text-slate-400 mt-0.5">Get database credentials. Run exploratory queries on POS data, WiN membership, supply chain tables. Map data schema. Identify data quality issues.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-masan-green font-mono text-xs w-12 shrink-0">W2-4</span>
              <div>
                <strong className="text-white">First Models Deployed</strong>
                <p className="text-xs text-slate-400 mt-0.5">P2: LightGBM demand forecaster on top 200 SKUs. P5: Automated KPI dashboard pulling live data. Both running as daily batch jobs.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-masan-green font-mono text-xs w-12 shrink-0">W4</span>
              <div>
                <strong className="text-white">First Results to Leadership</strong>
                <p className="text-xs text-slate-400 mt-0.5">Present forecast accuracy comparison (ML vs current ERP) and live KPI dashboard to CEO/CFO. Secure mandate to expand.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-3">Prerequisites & Dependencies</h3>
          <div className="space-y-2">
            {[
              { req: 'Database read access', priority: 'Critical', status: 'Day 1', detail: 'POS, inventory, WiN loyalty, supply chain DBs' },
              { req: 'Python runtime environment', priority: 'Critical', status: 'Day 1', detail: 'Laptop/server with pandas, sklearn, lightgbm' },
              { req: 'Category management buy-in', priority: 'High', status: 'Week 2', detail: 'For pricing pilot approval' },
              { req: 'WiN membership data access', priority: 'High', status: 'Week 3', detail: 'Customer transaction history linkage' },
              { req: 'GT distribution data audit', priority: 'Medium', status: 'Week 3', detail: 'Assess data completeness from 400K outlets' },
              { req: 'Store ops coordination', priority: 'Medium', status: 'Week 6', detail: 'For pilot store execution (pricing, inventory)' },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-3 text-xs bg-slate-900/50 rounded p-2 border border-slate-700/50">
                <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                  r.priority === 'Critical' ? 'bg-red-900/50 text-red-400' :
                  r.priority === 'High' ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-slate-700/50 text-slate-400'
                }`}>{r.priority}</span>
                <span className="text-white font-medium flex-1">{r.req}</span>
                <span className="text-slate-500">{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech stack */}
      <div className="bg-gradient-to-r from-masan-green/10 to-transparent border border-masan-green/30 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-masan-green mb-3">Technology Stack: Minimalist by Design</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { layer: 'Data Access', tools: 'SQL (direct DB queries)', note: 'No ETL pipeline needed' },
            { layer: 'ML / Analytics', tools: 'Python: pandas, LightGBM, scikit-learn, OR-Tools', note: 'Claude Code writes & iterates' },
            { layer: 'Orchestration', tools: 'Windows Task Scheduler / cron', note: 'Daily/weekly batch jobs' },
            { layer: 'Output', tools: 'CSV exports, Streamlit dashboards, auto-generated decks', note: 'Feeds existing workflows' },
          ].map((t, i) => (
            <div key={i} className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-xs font-semibold text-masan-green mb-1">{t.layer}</div>
              <div className="text-xs text-white">{t.tools}</div>
              <div className="text-xs text-slate-500 mt-1">{t.note}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-3">
          No Kubernetes. No Spark. No cloud infrastructure. Just SQL + Python + scheduled scripts. This is the entire tech stack needed to deliver VND 1.9T+ in annual EBITDA.
        </p>
      </div>
    </div>
  )
}
