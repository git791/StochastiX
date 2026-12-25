import { useEffect, useRef } from 'react';
import { Terminal, TrendingDown, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { locales } from '../data/locales';

/**
 * ResultsPanel — Column 3 (Right Side)
 *
 * Contains:
 * 1. Live Log Feed (scrolling monospace terminal ticker)
 * 2. Dynamic Yield Valve (ticket pricing card)
 * 3. Real-time operational metrics
 *
 * Props:
 *   systemState: 'idle' | 'chaos' | 'healing' | 'healed'
 *   logs: Array<{ type: string, msg: string, timestamp: string }>
 *   pricingState: 'standard' | 'surge' | 'discount'
 *   pricingPct: number
 */
export default function ResultsPanel({ systemState, logs, pricingState, pricingPct, lang }) {
  const t = locales[lang];
  const logContainerRef = useRef(null);
  const isChaos = systemState === 'chaos';
  const isHealing = systemState === 'healing';
  const isHealed = systemState === 'healed';
  const isRecovered = isHealing || isHealed;

  // Auto-scroll log feed to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      const el = logContainerRef.current;
      el.scrollTop = el.scrollHeight;
    }
  }, [logs]);

  // Pricing display
  const getPricingLabel = () => {
    switch (pricingState) {
      case 'surge': return `${t.congestedRoute}: +${pricingPct}%`;
      case 'discount': return `${t.bypassRoute}: −${Math.abs(pricingPct)}%`;
      default: return t.standardPricing;
    }
  };

  const getPricingColor = () => {
    switch (pricingState) {
      case 'surge': return 'text-chaos-red';
      case 'discount': return 'text-moss-600';
      default: return 'text-cherry-700';
    }
  };

  // Compute throughput metrics
  const throughput = isChaos ? 12400 : isRecovered ? 43800 : 45200;
  const avgDelay = isChaos ? '8.3 min' : isRecovered ? '0.4 min' : '0.2 min';
  const trainOnTime = isChaos ? '41%' : isRecovered ? '94.7%' : '97.2%';

  return (
    <div className="flex flex-col gap-4 h-full" id="results-panel">
      {/* ── Live Log Feed ─────────────── */}
      <div className="glass-panel p-4 flex flex-col" style={{ flex: '1 1 55%', minHeight: '250px', maxHeight: '400px' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-plum-700/60" />
            <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest">
              {t.sysLogFeed}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${isChaos ? 'bg-chaos-red' : 'bg-moss-500'} animate-pulse`} />
            <span className="text-xs text-plum-700/40 font-mono">
              {logs.length} {t.entries}
            </span>
          </div>
        </div>

        <div
          ref={logContainerRef}
          className="terminal-feed flex-1 overflow-y-auto"
          id="log-feed"
          style={{ minHeight: '0' }}
        >
          {logs.map((log, i) => (
            <div key={i} className={`log-entry ${log.type}`}>
              <span className="timestamp">[{log.timestamp}]</span>
              <span>{lang === 'ja' ? log.msgJa : log.msgEn}</span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="log-entry system">
              <span>{t.initEngine}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Dynamic Yield Valve ────────── */}
      <div className={`yield-card ${pricingState === 'surge' ? 'surge' : pricingState === 'discount' ? 'discount' : ''}`} id="yield-valve">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className={`w-4 h-4 ${pricingState === 'surge' ? 'text-chaos-red' : pricingState === 'discount' ? 'text-moss-600' : 'text-plum-700/60'}`} />
          <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest">
            {t.dynamicYieldValve}
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className={`text-lg font-black ${getPricingColor()}`} style={{ fontFamily: "'Outfit', 'Shippori Mincho', monospace" }}>
              {getPricingLabel()}
            </p>
            <p className="text-xs text-plum-700/40 mt-1">
              {pricingState === 'surge'
                ? t.demandOverflow
                : pricingState === 'discount'
                  ? t.reroutingIncentive
                  : t.balancedDemand}
            </p>
          </div>
          <div className="flex-shrink-0 ml-3">
            {pricingState === 'surge' ? (
              <TrendingUp className="w-8 h-8 text-chaos-red opacity-30" />
            ) : pricingState === 'discount' ? (
              <TrendingDown className="w-8 h-8 text-moss-400 opacity-40" />
            ) : (
              <BarChart3 className="w-8 h-8 text-cherry-400 opacity-20" />
            )}
          </div>
        </div>

        {/* Pricing bars visualization */}
        <div className="mt-3 flex items-end gap-1 h-8">
          {[65, 78, 55, 82, 45, 90, 70, 88, 60, 75, 95, 50].map((h, i) => {
            const barH = pricingState === 'surge'
              ? h * 0.7 + ((i * 7) % 30)
              : pricingState === 'discount'
                ? h * 0.5
                : h * 0.6;
            return (
              <div
                key={i}
                className="flex-1 rounded-t transition-all duration-700"
                style={{
                  height: `${barH}%`,
                  background: pricingState === 'surge'
                    ? `rgba(219, 90, 107, ${0.15 + (i / 12) * 0.2})`
                    : pricingState === 'discount'
                      ? `rgba(34, 197, 94, ${0.1 + (i / 12) * 0.2})`
                      : `rgba(215, 38, 96, ${0.06 + (i / 12) * 0.1})`,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* ── Real-Time Metrics ─────────── */}
      <div className="glass-panel p-4">
        <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest mb-3">
          {t.throughputMetrics}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-plum-700/40 font-medium">{t.paxHour}</p>
            <p className={`text-lg font-black tabular-nums ${isChaos ? 'text-chaos-red' : 'text-plum-800'}`}
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {throughput.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-plum-700/40 font-medium">{t.avgDelay}</p>
            <p className={`text-lg font-black ${isChaos ? 'text-chaos-red' : 'text-plum-800'}`}
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {avgDelay}
            </p>
          </div>
          <div>
            <p className="text-xs text-plum-700/40 font-medium">{t.onTimeRate}</p>
            <p className={`text-lg font-black tabular-nums ${isChaos ? 'text-chaos-red' : 'text-moss-600'}`}
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {trainOnTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-plum-700/40 font-medium">{t.activeConsists}</p>
            <p className="text-lg font-black text-plum-800 tabular-nums"
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {isChaos ? 31 : 47}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
