import { Activity, AlertTriangle, ShieldCheck, Train, Radio, Globe } from 'lucide-react';
import { locales } from '../data/locales';

/**
 * Header — Full-width top bar with title and 3 KPI metric blocks.
 *
 * Props:
 *   systemState: 'idle' | 'chaos' | 'healing' | 'healed'
 *   stability: number (percentage)
 *   congestionLabel: string
 *   delayPrevented: number (minutes)
 *   networkName: string
 */
export default function Header({ systemState, stability, congestionLabel, delayPrevented, networkName, nodeCount = 30, lang, setLang }) {
  const t = locales[lang];
  const isChaos = systemState === 'chaos';
  const isHealed = systemState === 'healed' || systemState === 'healing';

  return (
    <header className="glass-panel-static px-6 py-4" id="header-main">
      {/* Top Row: Title + Active Network */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Train className="w-5 h-5 text-cherry-700" strokeWidth={2.5} />
            <h1
              className="text-lg font-extrabold tracking-wider uppercase"
              style={{
                color: 'var(--color-plum-700)',
                fontFamily: "'Marcellus', 'Noto Sans JP', serif",
                letterSpacing: '0.12em',
              }}
            >
              StochastiX
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
            aria-label="Toggle language between English and Japanese"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/40 border border-sakura-200 hover:bg-white/60 transition-colors text-cherry-800"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="text-xs font-bold text-plum-800">{lang === 'en' ? 'JP' : 'EN'}</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/40 border border-sakura-200">
            <Radio className="w-3.5 h-3.5 text-cherry-500 animate-pulse" />
            <span className="text-xs font-semibold text-plum-800 tracking-wide uppercase">
              {networkName}
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/30">
            <div className={`w-2 h-2 rounded-full ${isChaos ? 'bg-chaos-red animate-pulse' : 'bg-moss-500'}`} />
            <span className="text-xs font-medium text-plum-700 tracking-wide">
              {isChaos ? t.alert : t.live}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* KPI 1: System Stability */}
        <div className={`kpi-block ${isChaos ? 'critical' : isHealed ? 'healed' : ''}`} id="kpi-stability">
          <div className="flex items-center gap-2 mb-2">
            <Activity className={`w-4 h-4 ${isChaos ? 'text-chaos-red' : 'text-moss-600'}`} />
            <span className="text-xs font-semibold text-plum-700/60 uppercase tracking-widest">
              {t.sysStability}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`text-3xl font-black tabular-nums ${isChaos ? 'text-chaos-red' : isHealed ? 'text-moss-600' : 'text-moss-600'}`}
              style={{ fontFamily: "'Outfit', 'Shippori Mincho', monospace" }}
            >
              {stability.toFixed(1)}
            </span>
            <span className={`text-lg font-bold ${isChaos ? 'text-chaos-red opacity-80' : 'text-moss-500'}`}>%</span>
          </div>
          <div className="mt-2 h-1.5 bg-white/50 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${stability}%`,
                background: isChaos
                  ? 'linear-gradient(90deg, #db5a6b, #e28d73)'
                  : 'linear-gradient(90deg, #22c55e, #4ade80)',
              }}
            />
          </div>
        </div>

        {/* KPI 2: Active Congestion */}
        <div className={`kpi-block ${isChaos ? 'critical' : ''}`} id="kpi-congestion">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className={`w-4 h-4 ${isChaos ? 'text-chaos-red' : 'text-moss-600'}`} />
            <span className="text-xs font-semibold text-plum-700/60 uppercase tracking-widest">
              {t.activeCongestion}
            </span>
          </div>
          <div className="mt-1">
            {isChaos ? (
              <span className="badge badge-red text-sm">{lang === 'ja' ? t.criticalCascade : congestionLabel}</span>
            ) : isHealed ? (
              <span className="badge badge-green text-sm">{t.stabilized}</span>
            ) : (
              <span className="badge badge-green text-sm">{lang === 'ja' ? t.nominal : congestionLabel}</span>
            )}
          </div>
          <p className="text-xs text-plum-700/40 mt-2 font-medium">
            {isChaos
              ? t.multiNodeProp
              : isHealed
                ? t.nodesWithinTol
                : t.meshHealthy.replace('{count}', nodeCount)}
          </p>
        </div>

        {/* KPI 3: Stochastic Delay Prevented */}
        <div className={`kpi-block ${isHealed ? 'healed' : ''}`} id="kpi-delay">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className={`w-4 h-4 ${isHealed ? 'text-moss-600' : 'text-cherry-500'}`} />
            <span className="text-xs font-semibold text-plum-700/60 uppercase tracking-widest">
              {t.stochasticDelayPrev}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`text-3xl font-black tabular-nums ${isHealed ? 'text-moss-600' : 'text-plum-800'}`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {delayPrevented > 0 ? '+' : ''}{delayPrevented.toFixed(1)}
            </span>
            <span className="text-sm font-semibold text-plum-700/50">{t.mins}</span>
          </div>
          <p className="text-xs text-plum-700/40 mt-2 font-medium">
            {isHealed ? t.hybridIntervSuccess : t.cumulSinceStart}
          </p>
        </div>
      </div>
    </header>
  );
}
