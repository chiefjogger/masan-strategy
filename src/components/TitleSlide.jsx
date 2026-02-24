export default function TitleSlide() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-masan-green/30 bg-masan-green/10 text-masan-green text-sm font-medium mb-8">
          CONFIDENTIAL
        </div>
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-tight">
        <span className="text-white">5 AI-Powered Projects</span>
        <br />
        <span className="bg-gradient-to-r from-masan-green to-emerald-400 bg-clip-text text-transparent">
          to Drive VND 1.8T+ EBITDA
        </span>
      </h1>

      <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
        A strategic roadmap for the incoming Director of Strategy & Development
        to leverage agentic AI coding and database access for transformational value creation
      </p>

      <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">VND 1.8T+</div>
          <div className="text-sm text-slate-500">Annual EBITDA Uplift</div>
          <div className="text-xs text-masan-green mt-1">90%+ Confidence</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">5</div>
          <div className="text-sm text-slate-500">Priority Projects</div>
          <div className="text-xs text-masan-green mt-1">1 Person + Claude Code</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">4-8 wks</div>
          <div className="text-sm text-slate-500">Time to First Value</div>
          <div className="text-xs text-masan-green mt-1">Batch Processing Only</div>
        </div>
      </div>

      <div className="flex items-center gap-6 text-sm text-slate-500">
        <span>Prepared for: Masan Group Corporation (HOSE: MSN)</span>
        <span className="text-slate-700">|</span>
        <span>February 2026</span>
        <span className="text-slate-700">|</span>
        <span>Duc Pham, Director of Strategy & Development</span>
      </div>

      <div className="mt-8 text-xs text-slate-600">
        Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">&#8594;</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Space</kbd> to navigate
      </div>
    </div>
  )
}
