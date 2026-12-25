import { useMemo } from 'react';
import { getNetworkById } from '../data/trainData';
import { locales } from '../data/locales';

/**
 * NetworkGraph — Column 2 (Center / Hero Element)
 *
 * Renders an SVG-based stylized network map with:
 * - Station nodes (circles) with names and codes
 * - Track segments connecting stations
 * - Bypass route (dashed alternate path)
 * - Chaos / healing state animations
 * - Moving train indicators
 *
 * Props:
 *   selectedNetwork: string (e.g., 'yamanote')
 *   systemState: 'idle' | 'chaos' | 'healing' | 'healed'
 *   lang: string
 */
export default function NetworkGraph({ selectedNetwork, systemState, lang }) {
  const t = locales[lang];
  const { line, visual } = useMemo(
    () => getNetworkById(selectedNetwork),
    [selectedNetwork]
  );

  const isChaos = systemState === 'chaos';
  const isHealing = systemState === 'healing';
  const isHealed = systemState === 'healed';
  const isRecovered = isHealing || isHealed;

  const stationMap = useMemo(() => {
    const map = {};
    visual.displayStations.forEach(s => { map[s.code] = s; });
    return map;
  }, [visual]);

  // Determine track color
  const getTrackColor = (segment) => {
    if (isChaos) {
      const chaosTarget = visual.displayStations.find(s => s.isChaosTarget);
      if (chaosTarget && (segment.from === chaosTarget.code || segment.to === chaosTarget.code)) {
        return '#e28d73'; // Soft blossom warning orange/coral
      }
      return '#e28d7366'; // Faded warning orange
    }
    if (isRecovered) return '#4ade80'; // Green healed
    return line.color;
  };

  const getTrackClass = (segment) => {
    if (isChaos) {
      const chaosTarget = visual.displayStations.find(s => s.isChaosTarget);
      if (chaosTarget && (segment.from === chaosTarget.code || segment.to === chaosTarget.code)) {
        return 'track-line chaos';
      }
    }
    if (isRecovered) return 'track-line healed';
    return 'track-line';
  };

  // Station node color
  const getStationFill = (station) => {
    if (isChaos && station.isChaosTarget) return '#db5a6b'; // Soft blossom warning red/rose
    if (isRecovered) return '#22c55e';
    return station.isHub ? '#db2777' : '#f472b6';
  };

  const getStationStroke = (station) => {
    if (isChaos && station.isChaosTarget) return '#db5a6b'; // Soft blossom warning red/rose
    if (isRecovered) return '#16a34a';
    return station.isHub ? '#9d174d' : '#ec4899';
  };

  // Build bezier path for bypass
  const bypassPath = useMemo(() => {
    const bp = visual.bypassRoute;
    const from = stationMap[bp.from];
    const to = stationMap[bp.to];
    if (!from || !to) return '';

    if (bp.midpoints && bp.midpoints.length === 2) {
      return `M ${from.x} ${from.y} C ${bp.midpoints[0].x} ${bp.midpoints[0].y}, ${bp.midpoints[1].x} ${bp.midpoints[1].y}, ${to.x} ${to.y}`;
    }
    return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  }, [visual, stationMap]);

  // Train position animation
  const trainPositions = useMemo(() => {
    if (visual.trackSegments.length < 3) return [];
    return [
      { segIdx: 1, offset: 0.4 },
      { segIdx: 4, offset: 0.6 },
      { segIdx: 7, offset: 0.3 },
      { segIdx: 10, offset: 0.5 },
    ].filter(t => t.segIdx < visual.trackSegments.length);
  }, [visual]);



  return (
    <div className="glass-panel p-4 h-full flex flex-col" id="network-graph">
      {/* Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-sm font-bold text-plum-800 uppercase tracking-widest">
            {t.networkTopology}
          </h2>
          <p className="text-[11px] text-plum-700/50">
            {t.selectedStationsNote
              .replace('{shown}', visual.displayStations.length)
              .replace('{total}', line.stations.length)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/40">
            <span className="text-xs font-semibold text-plum-700">{line.stations.length}</span>
            <span className="text-xs text-plum-700/60 font-medium">{t.stations}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/40">
            <span className="text-xs font-semibold text-plum-700">{line.totalLengthKm}</span>
            <span className="text-xs text-plum-700/60 font-medium">km</span>
          </div>
          <div className="px-2 py-1 rounded bg-white/40">
            <span className="text-xs text-plum-700/60 font-medium uppercase tracking-wider">
              {line.type === 'loop' ? t.loop : t.linear}
            </span>
          </div>
        </div>
      </div>

      {/* SVG Map */}
      <div className="flex-1 relative rounded-xl overflow-hidden bg-white/30 border border-sakura-100 min-h-[360px]">
        <svg
          viewBox={visual.viewBox}
          className="w-full h-full absolute inset-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <marker id="train-marker" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5">
              <circle cx="5" cy="5" r="4" fill={isChaos ? '#e28d73' : isRecovered ? '#22c55e' : line.color} />
            </marker>
          </defs>

          {/* Background grid */}
          <g opacity="0.04">
            {Array.from({ length: 20 }, (_, i) => (
              <line key={`vg-${i}`} x1={i * 28} y1="0" x2={i * 28} y2="520" stroke="#9d174d" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 20 }, (_, i) => (
              <line key={`hg-${i}`} x1="0" y1={i * 26} x2="560" y2={i * 26} stroke="#9d174d" strokeWidth="0.5" />
            ))}
          </g>

          {/* Track Segments */}
          {visual.trackSegments.map((seg, i) => {
            const from = stationMap[seg.from];
            const to = stationMap[seg.to];
            if (!from || !to) return null;

            return (
              <line
                key={`track-${i}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={getTrackColor(seg)}
                strokeWidth={3}
                strokeLinecap="round"
                className={getTrackClass(seg)}
                filter={isRecovered ? 'url(#glow-green)' : undefined}
              />
            );
          })}

          {/* Bypass Route */}
          <path
            d={bypassPath}
            fill="none"
            stroke={isChaos ? '#e28d7388' : isRecovered ? '#22c55e' : visual.bypassRoute.color}
            strokeWidth={2.5}
            strokeDasharray="8 4"
            strokeLinecap="round"
            opacity={isRecovered ? 1 : 0.6}
            filter={isRecovered ? 'url(#glow-green)' : undefined}
            className="transition-all duration-700"
          />

          {/* Animated Train Dots */}
          {!isChaos && trainPositions.map((tp, i) => {
            const seg = visual.trackSegments[tp.segIdx];
            if (!seg) return null;
            const from = stationMap[seg.from];
            const to = stationMap[seg.to];
            if (!from || !to) return null;

            const x = from.x + (to.x - from.x) * tp.offset;
            const y = from.y + (to.y - from.y) * tp.offset;

            return (
              <g key={`train-${i}`}>
                <circle cx={x} cy={y} r="4" fill={isRecovered ? '#22c55e' : line.color} opacity="0.9" />
              </g>
            );
          })}

          {/* Station Nodes */}
          {visual.displayStations.map(st => {
            const isChaosNode = isChaos && st.isChaosTarget;
            const nodeRadius = st.isHub ? 10 : 7;

            return (
              <g key={st.code} className={isChaosNode ? 'station-node chaos-target' : 'station-node'}>
                <circle cx={st.x} cy={st.y} r={nodeRadius + 3} fill="none" stroke={getStationStroke(st)} strokeWidth={1.5} opacity={0.3} filter={isChaosNode ? 'url(#glow-red)' : undefined} />
                <circle cx={st.x} cy={st.y} r={nodeRadius} fill={getStationFill(st)} stroke="white" strokeWidth={2} filter={isChaosNode ? 'url(#glow-red)' : isRecovered ? 'url(#glow-green)' : undefined} className="transition-all duration-600" />
                
                {st.isHub && (
                  <text x={st.x} y={st.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="5.5" fill="white" fontFamily="var(--font-family)" fontWeight="700">
                    {st.code.replace(/[A-Z]+/, '')}
                  </text>
                )}

                <text x={st.x} y={st.y + nodeRadius + 14} textAnchor="middle" fontSize={st.isHub ? "16" : "12"} fontWeight={st.isHub ? "700" : "500"} className="fill-cherry-900 drop-shadow-sm" fontFamily="var(--font-family)" opacity={0.8}>
                  {lang === 'ja' ? (st.nameJa || st.nameLocal || st.name) : st.name}
                </text>

                <text x={st.x} y={st.y + nodeRadius + 24} textAnchor="middle" fontSize={st.isHub ? "10" : "9"} className="fill-plum-700/60" fontFamily="'Shippori Mincho', sans-serif" opacity={0.4}>
                  {lang === 'ja' ? st.name : (st.nameJa || st.nameLocal || st.name)}
                </text>

                {isChaosNode && (
                  <g>
                    <text x={st.x} y={st.y - nodeRadius - 12} textAnchor="middle" fontSize="7" fill="#db5a6b" fontFamily="var(--font-family)" fontWeight="800" className="animate-pulse">
                      ⚠ {t.signalFailure}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Legend */}
          <g transform="translate(10, 485)">
            <rect x="0" y="0" width="180" height="28" rx="6" fill="white" fillOpacity="0.5" />
            <circle cx="16" cy="14" r="4" fill="#db2777" />
            <text x="26" y="17" fontSize="7" className="fill-plum-700" fontFamily="var(--font-family)">{t.hub}</text>
            <circle cx="90" cy="14" r="3" fill="#f472b6" />
            <text x="98" y="17" fontSize="7" className="fill-plum-700" fontFamily="var(--font-family)">{t.station}</text>
          </g>
        </svg>

        {/* State overlay label */}
        {isChaos && (
          <div className="absolute inset-0 bg-red-900/10 backdrop-blur-[2px] flex items-center justify-center z-10 transition-opacity duration-1000">
            <div className="bg-red-500/90 text-white px-6 py-3 rounded-full font-bold shadow-[0_0_30px_rgba(239,68,68,0.5)] border border-red-400 flex items-center gap-2 animate-pulse">
              {t.cascadeInProgress}
            </div>
          </div>
        )}
        {isRecovered && (
          <div className="absolute inset-0 bg-moss-900/10 backdrop-blur-[1px] flex items-center justify-center z-10 transition-opacity duration-1000">
            <div className="bg-moss-500/90 text-white px-6 py-3 rounded-full font-bold shadow-[0_0_30px_rgba(34,197,94,0.4)] border border-moss-400 flex items-center gap-2">
              {t.networkStabilized}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
