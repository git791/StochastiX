import { Zap, Shield, MapPin, AlertOctagon, Network } from 'lucide-react';
import { locales } from '../data/locales';

const networks = [
  {
    id: 'yamanote',
    name: 'Tokyo Yamanote Line',
    nameLocal: '山手線',
    operator: 'JR East',
    icon: '🇯🇵',
    color: '#9ACD32',
    stats: '34.5 km loop · 30 stations',
  },
  {
    id: 'mumbai-western',
    name: 'Mumbai Suburban',
    nameLocal: 'पश्चिम रेलवे',
    operator: 'Western Railway',
    icon: '🇮🇳',
    color: '#0078BE',
    stats: '60 km linear · 15 stations',
  },
];

/**
 * ControlPanel — Column 1 (Left Side)
 *
 * Contains:
 * 1. Network Selector (Yamanote / Mumbai Western)
 * 2. Chaos Trigger button
 * 3. Intervention Approval card
 *
 * Props:
 *   selectedNetwork: 'yamanote' | 'mumbai-western'
 *   onNetworkChange: (networkId) => void
 *   systemState: 'idle' | 'chaos' | 'healing' | 'healed'
 *   onInjectChaos: () => void
 *   onExecuteIntervention: () => void
 */
export default function ControlPanel({
  selectedNetwork,
  onNetworkChange,
  systemState,
  onInjectChaos,
  onExecuteIntervention,
  lang
}) {
  const t = locales[lang];
  const isChaos = systemState === 'chaos';
  const isIdle = systemState === 'idle';
  const isHealing = systemState === 'healing';
  const interventionReady = isChaos;
  const interventionDisabled = !isChaos;
  const totalNodes = selectedNetwork === 'mumbai-western' ? 15 : 30;
  const degradedNodes = selectedNetwork === 'mumbai-western' ? 12 : 24;

  return (
    <div className="flex flex-col gap-4 h-full" id="control-panel">
      {/* ── Network Selector ─────────────── */}
      <div className="glass-panel p-4">
        <div className="flex items-center gap-2 mb-3">
          <Network className="w-4 h-4 text-plum-700/60" />
          <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest">
            {t.networkSelector}
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {networks.map(net => (
            <button
              key={net.id}
              onClick={() => isIdle && onNetworkChange(net.id)}
              disabled={!isIdle}
              aria-pressed={selectedNetwork === net.id}
              className={`network-radio text-left w-full ${selectedNetwork === net.id ? 'selected' : ''} ${!isIdle ? 'opacity-50 cursor-not-allowed' : ''}`}
              id={`network-select-${net.id}`}
            >
              <div className="radio-dot" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{net.icon}</span>
                  <span className="font-semibold text-sm text-plum-900 truncate">{lang === 'ja' ? net.nameLocal : net.name}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-plum-700/50 font-medium">{net.operator}</span>
                  <span className="text-plum-700/25">·</span>
                  <span className="text-xs text-plum-700/40 font-mono">{net.nameLocal}</span>
                </div>
                <div className="text-xs text-plum-700/35 mt-0.5">{net.stats}</div>
              </div>
              <div
                className="w-3 h-8 rounded-full flex-shrink-0"
                style={{ background: net.color, opacity: selectedNetwork === net.id ? 1 : 0.3 }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── Chaos Trigger ─────────────── */}
      <div className="glass-panel p-4">
        <div className="flex items-center gap-2 mb-3">
          <AlertOctagon className="w-4 h-4 text-chaos-red" />
          <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest">
            {t.chaosInjection}
          </h2>
        </div>

        <p className="text-xs text-plum-700/50 mb-3 leading-relaxed">
          {t.simulateDesc}
        </p>

        <button
          className="chaos-btn w-full flex items-center justify-center gap-2"
          onClick={onInjectChaos}
          disabled={!isIdle}
          id="btn-inject-chaos"
        >
          <Zap className="w-4 h-4" />
          <span>{t.injectSystemicChaos}</span>
        </button>

        {!isIdle && (
          <div className="mt-2 text-xs text-center text-plum-700/40 font-medium">
            {isChaos ? t.chaosActive : isHealing ? t.recoveryProg : t.sysRecovered}
          </div>
        )}
      </div>

      {/* ── Intervention Approval ─── */}
      <div
        className={`glass-panel p-4 intervention-card ${interventionReady ? 'active' : ''}`}
        id="intervention-card"
      >
        <div className="flex items-center gap-2 mb-3">
          <Shield className={`w-4 h-4 ${interventionReady ? 'text-gold-500' : 'text-plum-700/30'}`} />
          <h2 className={`text-xs font-bold uppercase tracking-widest ${interventionReady ? 'text-gold-600' : 'text-plum-700/40'}`}>
            {t.intervProtocol}
          </h2>
        </div>

        <div className={`p-3 rounded-lg mb-3 transition-all duration-500 ${interventionReady ? 'bg-amber-50 border border-amber-200' : 'bg-white/30 border border-transparent'}`}>
          <div className="flex items-start gap-2">
            <MapPin className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${interventionReady ? 'text-amber-600' : 'text-plum-700/25'}`} />
            <div>
              <p className={`text-xs font-semibold ${interventionReady ? 'text-amber-800' : 'text-plum-700/30'}`}>
                {t.hybridRecProtocol}
              </p>
              <p className={`text-xs mt-1 leading-relaxed ${interventionReady ? 'text-amber-700/70' : 'text-plum-700/20'}`}>
                {interventionReady
                  ? t.activateBypass
                  : t.noActiveInc}
              </p>
            </div>
          </div>
        </div>

        <button
          className="intervention-btn w-full flex items-center justify-center gap-2"
          onClick={onExecuteIntervention}
          disabled={interventionDisabled}
          id="btn-execute-intervention"
        >
          <Shield className="w-4 h-4" />
          <span>{t.execHybrid}</span>
        </button>
      </div>

      {/* ── Operational Readout ─────────── */}
      <div className="glass-panel p-4 flex-1">
        <h2 className="text-xs font-bold text-plum-800 uppercase tracking-widest mb-3">
          {t.engineStatus}
        </h2>
        <div className="space-y-2">
          {[
            { label: t.engineVersion, value: 'v3.4.1' },
            { label: t.model, value: t.stochasticDelayPred },
            { label: t.atoKernel, value: `v8.2.0 ${t.stable}` },
            { label: t.sensorMesh, value: isChaos ? `${degradedNodes}/${totalNodes} ${t.degraded}` : `${totalNodes}/${totalNodes} ${t.ok}` },
            { label: t.uptime, value: '99.97%' },
          ].map(item => (
            <div key={item.label} className="flex justify-between items-center">
              <span className="text-xs text-plum-700/45 font-medium">{item.label}</span>
              <span className={`text-xs font-mono font-semibold ${item.value.includes('DEGRADED') ? 'text-chaos-red' : 'text-cherry-800/70'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
