import { useState, useEffect, useCallback, useRef } from 'react';
import PetalAnimation from './components/PetalAnimation';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import NetworkGraph from './components/NetworkGraph';
import ResultsPanel from './components/ResultsPanel';
import { NETWORK_CHAOS_STATIONS, getLogTemplates, getNetworkById, getNetworkDisplayName } from './data/trainData';
import { locales } from './data/locales';

/**
 * App — Root component and state machine for StochastiX
 *
 * State Machine:
 *   idle → chaos → healing → healed
 *   healed → idle (reset)
 *
 * Manages all dashboard state and coordinates component interactions.
 */
export default function App() {
  // ── Core State ──────────────────────────
  const [systemState, setSystemState] = useState('idle');      // 'idle' | 'chaos' | 'healing' | 'healed'
  const [selectedNetwork, setSelectedNetwork] = useState('yamanote');
  const [stability, setStability] = useState(98.4);
  const [congestionLabel, setCongestionLabel] = useState('NOMINAL');
  const [delayPrevented, setDelayPrevented] = useState(0);
  const [pricingState, setPricingState] = useState('standard'); // 'standard' | 'surge' | 'discount'
  const [pricingPct, setPricingPct] = useState(0);
  const [logs, setLogs] = useState([]);
  const [lang, setLang] = useState('en');

  // Refs for interval cleanup & latest network selection
  const idleLogInterval = useRef(null);
  const chaosLogInterval = useRef(null);
  const selectedNetworkRef = useRef(selectedNetwork);

  useEffect(() => {
    selectedNetworkRef.current = selectedNetwork;
  }, [selectedNetwork]);

  // ── Timestamp Helper ────────────────────
  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  // ── Log Helpers ─────────────────────────
  const addLog = useCallback((type, msg) => {
    setLogs(prev => {
      let msgEn = '';
      let msgJa = '';
      if (typeof msg === 'string') {
        msgEn = msg;
        msgJa = msg;
      } else if (msg && typeof msg === 'object') {
        msgEn = msg.en || '';
        msgJa = msg.ja || '';
      }
      const newLogs = [...prev, { type, msgEn, msgJa, timestamp: getTimestamp() }];
      // Keep last 100 entries
      return newLogs.length > 100 ? newLogs.slice(-100) : newLogs;
    });
  }, []);

  const addRandomIdleLog = useCallback(() => {
    const netId = selectedNetworkRef.current;
    const idleEn = getLogTemplates(netId, 'en').idle;
    const idleJa = getLogTemplates(netId, 'ja').idle;
    const idx = Math.floor(Math.random() * idleEn.length);
    addLog(idleEn[idx].type, { en: idleEn[idx].msg, ja: idleJa[idx].msg });
  }, [addLog]);

  // ── Initialize with boot sequence ──────
  useEffect(() => {
    const bootSequence = [
      {
        type: 'system',
        msg: {
          en: 'STOCHASTIX — Boot Sequence Initiated',
          ja: 'STOCHASTIX — ブートシーケンス開始'
        },
        delay: 0
      },
      {
        type: 'info',
        msg: {
          en: `Network loaded: ${getNetworkDisplayName(selectedNetwork, 'en')}`,
          ja: `ネットワーク読み込み完了: ${getNetworkDisplayName(selectedNetwork, 'ja')}`
        },
        delay: 400
      },
      {
        type: 'system',
        msg: {
          en: `${locales.en.atoKernel} — Online`,
          ja: `${locales.ja.atoKernel} — オンライン`
        },
        delay: 800
      },
      {
        type: 'info',
        msg: {
          en: `${locales.en.stochasticDelayPred} — Calibrated (σ=0.8)`,
          ja: `${locales.ja.stochasticDelayPred} — 校正完了 (σ=0.8)`
        },
        delay: 1200
      },
      {
        type: 'info',
        msg: {
          en: 'Real-time GTFS feed synchronized — 0 discrepancies',
          ja: 'リアルタイムGTFSフィード同期完了 — 異常なし'
        },
        delay: 1600
      },
      {
        type: 'system',
        msg: {
          en: 'All subsystems nominal. Engine ready.',
          ja: '全サブシステム正常。エンジン準備完了。'
        },
        delay: 2000
      },
    ];

    bootSequence.forEach(({ type, msg, delay }) => {
      setTimeout(() => addLog(type, msg), delay);
    });

    // Start idle log ticker after boot
    const startDelay = setTimeout(() => {
      idleLogInterval.current = setInterval(addRandomIdleLog, 3000 + Math.random() * 2000);
    }, 2500);

    return () => {
      clearTimeout(startDelay);
      if (idleLogInterval.current) clearInterval(idleLogInterval.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Chaos Injection Handler ─────────────
  const handleInjectChaos = useCallback(() => {
    if (systemState !== 'idle') return;

    // Stop idle logs
    if (idleLogInterval.current) {
      clearInterval(idleLogInterval.current);
      idleLogInterval.current = null;
    }

    // Transition to chaos
    setSystemState('chaos');
    setStability(41.2);
    setCongestionLabel('CRITICAL CASCADE');
    setPricingState('surge');
    setPricingPct(15);

    // Inject chaos logs in rapid succession
    const chaosLogsEn = getLogTemplates(selectedNetwork, 'en').chaos;
    const chaosLogsJa = getLogTemplates(selectedNetwork, 'ja').chaos;
    chaosLogsEn.forEach((tmplEn, i) => {
      const tmplJa = chaosLogsJa[i];
      setTimeout(() => addLog(tmplEn.type, { en: tmplEn.msg, ja: tmplJa.msg }), i * 350);
    });

    // Continue with periodic chaos warnings
    const chaosStations = NETWORK_CHAOS_STATIONS[selectedNetwork] || NETWORK_CHAOS_STATIONS.yamanote;
    chaosLogInterval.current = setInterval(() => {
      const coin = Math.random();
      if (coin < 0.33) {
        const val = (Math.random() * 20 + 10).toFixed(1);
        addLog('warn', {
          en: `Congestion backpressure: ${val} train-minutes accumulated`,
          ja: `混雑バックプレッシャー: 列車遅延累計 ${val} 分`
        });
      } else if (coin < 0.66) {
        const station = chaosStations[Math.floor(Math.random() * chaosStations.length)];
        const cap = (120 + Math.random() * 40).toFixed(0);
        addLog('error', {
          en: `Platform density ALERT — ${station.en} at ${cap}% capacity`,
          ja: `ホーム混雑警告 — ${station.ja} 混雑率 ${cap}%`
        });
      } else {
        const sector = Math.floor(Math.random() * 20 + 1);
        const load = (85 + Math.random() * 10).toFixed(1);
        addLog('warn', {
          en: `Power grid sector SS-${sector} — Load: ${load}%`,
          ja: `送電網セクター SS-${sector} — 負荷: ${load}%`
        });
      }
    }, 2500);
  }, [systemState, selectedNetwork, addLog]);

  // ── Intervention Handler ────────────────
  const handleExecuteIntervention = useCallback(() => {
    if (systemState !== 'chaos') return;

    // Stop chaos logs
    if (chaosLogInterval.current) {
      clearInterval(chaosLogInterval.current);
      chaosLogInterval.current = null;
    }

    // Phase 1: Healing begins
    setSystemState('healing');
    addLog('success', {
      en: 'INTERVENTION INITIATED — Hybrid control authority engaged',
      ja: '介入開始 — ハイブリッド制御権限が有効になりました'
    });

    // Phase 2: Gradual recovery over 3 seconds
    const healingLogsEn = getLogTemplates(selectedNetwork, 'en').healing;
    const healingLogsJa = getLogTemplates(selectedNetwork, 'ja').healing;
    const nodeCount = getNetworkById(selectedNetwork).line.stations.length;
    healingLogsEn.forEach((tmplEn, i) => {
      const tmplJa = healingLogsJa[i];
      setTimeout(() => addLog(tmplEn.type, { en: tmplEn.msg, ja: tmplJa.msg }), (i + 1) * 400);
    });

    // Animate stability recovery
    let currentStability = 41.2;
    const stabilityInterval = setInterval(() => {
      currentStability += (94.7 - 41.2) / 15;
      if (currentStability >= 94.7) {
        currentStability = 94.7;
        clearInterval(stabilityInterval);
      }
      setStability(currentStability);
    }, 200);

    // Phase 3: Fully healed after healing logs complete
    setTimeout(() => {
      setSystemState('healed');
      setStability(94.7);
      setCongestionLabel('STABILIZED');
      setDelayPrevented(14.5);
      setPricingState('discount');
      setPricingPct(40);

      addLog('success', '═══════════════════════════════════════');
      addLog('success', {
        en: `FULL RECOVERY ACHIEVED — All ${nodeCount} nodes nominal`,
        ja: `完全回復達成 — 全${nodeCount}ノードが正常値に戻りました`
      });
      addLog('success', {
        en: 'Cascading delay prevented: +14.5 min system-wide',
        ja: 'カスケード遅延防止成功: システム全体で+14.5分を節約'
      });
      addLog('success', '═══════════════════════════════════════');

      // Resume idle logs after a short pause
      setTimeout(() => {
        idleLogInterval.current = setInterval(addRandomIdleLog, 4000 + Math.random() * 2000);
      }, 3000);
    }, healingLogsEn.length * 400 + 800);

    // Allow reset after healed
    setTimeout(() => {
      // The user can switch networks or re-inject chaos after a cooldown
    }, healingLogsEn.length * 400 + 4000);
  }, [systemState, selectedNetwork, addLog, addRandomIdleLog]);

  // ── Network Change Handler ──────────────
  const handleNetworkChange = useCallback((networkId) => {
    if (systemState !== 'idle') return;
    setSelectedNetwork(networkId);
    addLog('info', {
      en: `Network switched: ${getNetworkDisplayName(networkId, 'en')}`,
      ja: `ネットワーク切り替え: ${getNetworkDisplayName(networkId, 'ja')}`
    });
    addLog('system', {
      en: 'Recalibrating stochastic model for new topology...',
      ja: '新しいトポロジーの確率的モデルを再較正中...'
    });
    setTimeout(() => {
      addLog('info', {
        en: 'Model recalibration complete — Ready',
        ja: 'モデル再較正完了 — 準備完了'
      });
    }, 1200);
  }, [systemState, addLog]);

  // ── Reset (when healed, allow re-triggering after delay) ──
  useEffect(() => {
    if (systemState === 'healed') {
      const resetTimer = setTimeout(() => {
        setSystemState('idle');
        setStability(98.4);
        setCongestionLabel('NOMINAL');
        setPricingState('standard');
        setPricingPct(0);
        addLog('system', {
          en: 'System fully restored — Ready for next simulation',
          ja: 'システム完全復旧 — 次のシミュレーションの準備完了'
        });
      }, 12000); // Auto-reset after 12s

      return () => clearTimeout(resetTimer);
    }
  }, [systemState, addLog]);

  // ── Cleanup on unmount ──────────────────
  useEffect(() => {
    return () => {
      if (idleLogInterval.current) clearInterval(idleLogInterval.current);
      if (chaosLogInterval.current) clearInterval(chaosLogInterval.current);
    };
  }, []);

  // ── Render ──────────────────────────────
  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: 'var(--color-surface-base)' }}
    >
      {/* Falling petals background */}
      <PetalAnimation />

      {/* Main content (above petals) */}
      <div className="relative h-full min-h-screen" style={{ zIndex: 2 }}>
        <div className="max-w-[1600px] mx-auto px-4 py-4 flex flex-col gap-4 min-h-full">
          {/* ── Header ──────────────────── */}
          <Header
            systemState={systemState}
            stability={stability}
            congestionLabel={congestionLabel}
            delayPrevented={delayPrevented}
            networkName={getNetworkDisplayName(selectedNetwork, lang)}
            nodeCount={selectedNetwork === 'mumbai-western' ? 15 : 30}
            lang={lang}
            setLang={setLang}
          />

          {/* ── 3-Column Layout ─────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-4 flex-1 min-h-0">
            {/* Column 1: Controls */}
            <ControlPanel
              selectedNetwork={selectedNetwork}
              onNetworkChange={handleNetworkChange}
              systemState={systemState}
              onInjectChaos={handleInjectChaos}
              onExecuteIntervention={handleExecuteIntervention}
              lang={lang}
            />

            {/* Column 2: Network Graph (Hero) */}
            <NetworkGraph
              selectedNetwork={selectedNetwork}
              systemState={systemState}
              lang={lang}
            />

            {/* Column 3: Results & Data */}
            <ResultsPanel
              systemState={systemState}
              logs={logs}
              pricingState={pricingState}
              pricingPct={pricingPct}
              lang={lang}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
