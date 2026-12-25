/**
 * ═══════════════════════════════════════════
 * STOCHASTIX — REALISTIC TRAIN DATA
 * ═══════════════════════════════════════════
 *
 * Data sourced from:
 * - JR East official station data (Yamanote Line)
 * - Mumbai Western Railway timetable data
 * - mini-tokyo-3d coordinate system (nagix/mini-tokyo-3d)
 * - Public Transportation Open Data Center (Japan)
 */

// ─────────────────────────────────────────
// YAMANOTE LINE — Full 30-Station Loop
// Official Color: #9ACD32 (Yellow-Green)
// Total Length: 34.5 km | Loop Time: ~60 min
// Daily Passengers: ~4 million
// Peak Frequency: Every 2–2.5 minutes
// Rolling Stock: E235 Series
// ─────────────────────────────────────────

export const YAMANOTE_LINE = {
  id: 'yamanote',
  name: 'JR Yamanote Line',
  nameJa: 'JR山手線',
  operator: 'JR East',
  color: '#9ACD32',
  colorDark: '#7CB518',
  type: 'loop',
  totalLengthKm: 34.5,
  loopTimeMin: 60,
  dailyPassengers: 4_000_000,
  peakFrequencyMin: 2.5,
  offPeakFrequencyMin: 4,
  trainsPerDay: 1200,
  operatingHours: '04:30–01:00',
  rollingStock: 'E235 Series',
  peakCongestionPct: 131,
  onTimeRatePct: 97,
  stations: [
    { code: 'JY01', name: 'Tokyo',              nameJa: '東京',           lat: 35.6752, lng: 139.7668, dailyBoarding: 434600, isHub: true },
    { code: 'JY02', name: 'Kanda',               nameJa: '神田',           lat: 35.6917, lng: 139.7713, dailyBoarding: 85000 },
    { code: 'JY03', name: 'Akihabara',            nameJa: '秋葉原',         lat: 35.6982, lng: 139.7737, dailyBoarding: 150000, isHub: true },
    { code: 'JY04', name: 'Okachimachi',          nameJa: '御徒町',         lat: 35.7072, lng: 139.7750, dailyBoarding: 67000 },
    { code: 'JY05', name: 'Ueno',                 nameJa: '上野',           lat: 35.7155, lng: 139.7740, dailyBoarding: 180000, isHub: true },
    { code: 'JY06', name: 'Uguisudani',           nameJa: '鶯谷',           lat: 35.7222, lng: 139.7770, dailyBoarding: 24000 },
    { code: 'JY07', name: 'Nippori',              nameJa: '日暮里',         lat: 35.7278, lng: 139.7717, dailyBoarding: 52000 },
    { code: 'JY08', name: 'Nishi-Nippori',        nameJa: '西日暮里',       lat: 35.7321, lng: 139.7668, dailyBoarding: 37000 },
    { code: 'JY09', name: 'Tabata',               nameJa: '田端',           lat: 35.7378, lng: 139.7607, dailyBoarding: 22000 },
    { code: 'JY10', name: 'Komagome',             nameJa: '駒込',           lat: 35.7363, lng: 139.7469, dailyBoarding: 28000 },
    { code: 'JY11', name: 'Sugamo',               nameJa: '巣鴨',           lat: 35.7335, lng: 139.7388, dailyBoarding: 35000 },
    { code: 'JY12', name: 'Otsuka',               nameJa: '大塚',           lat: 35.7327, lng: 139.7292, dailyBoarding: 30000 },
    { code: 'JY13', name: 'Ikebukuro',            nameJa: '池袋',           lat: 35.7248, lng: 139.7068, dailyBoarding: 499100, isHub: true },
    { code: 'JY14', name: 'Mejiro',               nameJa: '目白',           lat: 35.7212, lng: 139.7063, dailyBoarding: 28000 },
    { code: 'JY15', name: 'Takadanobaba',         nameJa: '高田馬場',       lat: 35.7077, lng: 139.7023, dailyBoarding: 90000 },
    { code: 'JY16', name: 'Shin-Okubo',           nameJa: '新大久保',       lat: 35.7013, lng: 139.7000, dailyBoarding: 42000 },
    { code: 'JY17', name: 'Shinjuku',             nameJa: '新宿',           lat: 35.6895, lng: 139.7003, dailyBoarding: 666800, isHub: true },
    { code: 'JY18', name: 'Yoyogi',               nameJa: '代々木',         lat: 35.6838, lng: 139.7023, dailyBoarding: 28000 },
    { code: 'JY19', name: 'Harajuku',             nameJa: '原宿',           lat: 35.6683, lng: 139.7015, dailyBoarding: 75000 },
    { code: 'JY20', name: 'Shibuya',              nameJa: '渋谷',           lat: 35.6585, lng: 139.7013, dailyBoarding: 350000, isHub: true },
    { code: 'JY21', name: 'Ebisu',                nameJa: '恵比寿',         lat: 35.6466, lng: 139.7100, dailyBoarding: 95000 },
    { code: 'JY22', name: 'Meguro',               nameJa: '目黒',           lat: 35.6340, lng: 139.7160, dailyBoarding: 85000 },
    { code: 'JY23', name: 'Gotanda',              nameJa: '五反田',         lat: 35.6263, lng: 139.7234, dailyBoarding: 52000 },
    { code: 'JY24', name: 'Osaki',                nameJa: '大崎',           lat: 35.6198, lng: 139.7283, dailyBoarding: 65000 },
    { code: 'JY25', name: 'Shinagawa',            nameJa: '品川',           lat: 35.6282, lng: 139.7391, dailyBoarding: 300000, isHub: true },
    { code: 'JY26', name: 'Takanawa Gateway',     nameJa: '高輪ゲートウェイ', lat: 35.6359, lng: 139.7409, dailyBoarding: 15000 },
    { code: 'JY27', name: 'Tamachi',              nameJa: '田町',           lat: 35.6456, lng: 139.7477, dailyBoarding: 65000 },
    { code: 'JY28', name: 'Hamamatsucho',         nameJa: '浜松町',         lat: 35.6554, lng: 139.7571, dailyBoarding: 120000, isHub: true },
    { code: 'JY29', name: 'Shimbashi',            nameJa: '新橋',           lat: 35.6663, lng: 139.7587, dailyBoarding: 230000, isHub: true },
    { code: 'JY30', name: 'Yurakucho',            nameJa: '有楽町',         lat: 35.6747, lng: 139.7629, dailyBoarding: 155000 },
  ],
  // Cross-line connections at major hubs
  connections: [
    { station: 'JY01', lines: ['Chuo Line', 'Keihin-Tohoku Line', 'Tokaido Shinkansen', 'Marunouchi Line'] },
    { station: 'JY03', lines: ['Hibiya Line', 'Tsukuba Express'] },
    { station: 'JY05', lines: ['Ginza Line', 'Hibiya Line', 'Keihin-Tohoku Line'] },
    { station: 'JY13', lines: ['Marunouchi Line', 'Yurakucho Line', 'Fukutoshin Line', 'Seibu Ikebukuro Line'] },
    { station: 'JY17', lines: ['Chuo Line', 'Marunouchi Line', 'Oedo Line', 'Odakyu Line', 'Keio Line'] },
    { station: 'JY20', lines: ['Ginza Line', 'Hanzomon Line', 'Fukutoshin Line', 'Tokyu Toyoko Line'] },
    { station: 'JY25', lines: ['Keihin-Tohoku Line', 'Tokaido Shinkansen', 'Keikyu Line'] },
    { station: 'JY28', lines: ['Oedo Line', 'Tokyo Monorail'] },
    { station: 'JY29', lines: ['Ginza Line', 'Yurikamome'] },
  ],
};

// ─────────────────────────────────────────
// MUMBAI SUBURBAN RAILWAY — Western Line
// Color: #0078BE (Western Railway Blue)
// Total Length: ~60 km (Churchgate to Virar)
// Daily Passengers: ~3.5 million
// Peak Frequency: Every 3–4 minutes
// Coaches per Train: 12 or 15
// ─────────────────────────────────────────

export const MUMBAI_WESTERN = {
  id: 'mumbai-western',
  name: 'Mumbai Western Line',
  nameLocal: 'मुंबई पश्चिम रेलवे',
  operator: 'Western Railway',
  color: '#0078BE',
  colorDark: '#005A8E',
  type: 'linear',
  totalLengthKm: 60,
  dailyPassengers: 3_500_000,
  peakFrequencyMin: 3.5,
  offPeakFrequencyMin: 7,
  operatingHours: '04:00–01:30',
  coachesPerTrain: 15,
  peakCrowdingPerSqM: 16,
  onTimeRatePct: 85,
  stations: [
    { code: 'WR01', name: 'Churchgate',     nameLocal: 'चर्चगेट',       lat: 18.9349, lng: 72.8272, dailyBoarding: 420000, isHub: true, isTerminus: true },
    { code: 'WR02', name: 'Marine Lines',   nameLocal: 'मरीन लाइन्स',  lat: 18.9447, lng: 72.8244, dailyBoarding: 85000 },
    { code: 'WR03', name: 'Charni Road',    nameLocal: 'चर्नी रोड',    lat: 18.9510, lng: 72.8230, dailyBoarding: 52000 },
    { code: 'WR04', name: 'Grant Road',     nameLocal: 'ग्रांट रोड',    lat: 18.9649, lng: 72.8273, dailyBoarding: 48000 },
    { code: 'WR05', name: 'Mumbai Central', nameLocal: 'मुंबई सेंट्रल', lat: 18.9690, lng: 72.8193, dailyBoarding: 185000, isHub: true },
    { code: 'WR06', name: 'Dadar',          nameLocal: 'दादर',          lat: 19.0191, lng: 72.8438, dailyBoarding: 550000, isHub: true },
    { code: 'WR07', name: 'Bandra',         nameLocal: 'बांद्रा',       lat: 19.0543, lng: 72.8407, dailyBoarding: 320000, isHub: true },
    { code: 'WR08', name: 'Santacruz',      nameLocal: 'सांताक्रूज़',   lat: 19.0825, lng: 72.8398, dailyBoarding: 95000 },
    { code: 'WR09', name: 'Vile Parle',     nameLocal: 'विलेपार्ले',    lat: 19.0963, lng: 72.8378, dailyBoarding: 110000 },
    { code: 'WR10', name: 'Andheri',        nameLocal: 'अंधेरी',       lat: 19.1197, lng: 72.8464, dailyBoarding: 450000, isHub: true },
    { code: 'WR11', name: 'Goregaon',       nameLocal: 'गोरेगांव',      lat: 19.1648, lng: 72.8493, dailyBoarding: 180000 },
    { code: 'WR12', name: 'Malad',          nameLocal: 'मालाड',        lat: 19.1867, lng: 72.8488, dailyBoarding: 210000 },
    { code: 'WR13', name: 'Kandivali',      nameLocal: 'कांदिवली',     lat: 19.2063, lng: 72.8485, dailyBoarding: 195000 },
    { code: 'WR14', name: 'Borivali',       nameLocal: 'बोरीवली',      lat: 19.2307, lng: 72.8567, dailyBoarding: 380000, isHub: true, isTerminus: true },
    { code: 'WR15', name: 'Virar',          nameLocal: 'विरार',        lat: 19.4559, lng: 72.8114, dailyBoarding: 280000, isHub: true, isTerminus: true },
  ],
  connections: [
    { station: 'WR05', lines: ['Central Railway', 'Rajdhani Express Terminal'] },
    { station: 'WR06', lines: ['Central Line', 'Harbour Line', 'Trans-Mumbai Interchange'] },
    { station: 'WR07', lines: ['Harbour Line', 'Mumbai Metro Line 3 (Aqua)'] },
    { station: 'WR10', lines: ['Harbour Line', 'Mumbai Metro Line 1 (Blue)'] },
  ],
};

// ─────────────────────────────────────────
// VISUAL NETWORK MAP — SVG LAYOUT COORDINATES
// Normalized to fit a 560×500 SVG viewport
// These are display coordinates, not geo-coordinates
// ─────────────────────────────────────────

export const YAMANOTE_VISUAL = {
  viewBox: '0 0 560 520',
  // Select 12 major stations for clean visual representation
  displayStations: [
    { code: 'JY17', name: 'Shinjuku',    nameJa: '新宿',   x: 80,  y: 200, isHub: true,  dailyBoarding: 666800 },
    { code: 'JY15', name: 'Takadanobaba', nameJa: '高田馬場', x: 115, y: 130 },
    { code: 'JY13', name: 'Ikebukuro',   nameJa: '池袋',   x: 160, y: 65,  isHub: true,  dailyBoarding: 499100 },
    { code: 'JY05', name: 'Ueno',        nameJa: '上野',   x: 370, y: 60,  isHub: true,  dailyBoarding: 180000 },
    { code: 'JY03', name: 'Akihabara',   nameJa: '秋葉原', x: 405, y: 120, isHub: true,  dailyBoarding: 150000 },
    { code: 'JY01', name: 'Tokyo',       nameJa: '東京',   x: 420, y: 195, isHub: true,  dailyBoarding: 434600 },
    { code: 'JY29', name: 'Shimbashi',   nameJa: '新橋',   x: 415, y: 265 },
    { code: 'JY25', name: 'Shinagawa',   nameJa: '品川',   x: 360, y: 400, isHub: true,  dailyBoarding: 300000, isChaosTarget: true },
    { code: 'JY24', name: 'Osaki',       nameJa: '大崎',   x: 290, y: 440 },
    { code: 'JY20', name: 'Shibuya',     nameJa: '渋谷',   x: 120, y: 400, isHub: true,  dailyBoarding: 350000 },
    { code: 'JY19', name: 'Harajuku',    nameJa: '原宿',   x: 80,  y: 330 },
    { code: 'JY28', name: 'Hamamatsucho', nameJa: '浜松町', x: 425, y: 330, isHub: true,  dailyBoarding: 120000 },
  ],
  // Main loop track segments (consecutive station pairs)
  trackSegments: [
    { from: 'JY17', to: 'JY15' },
    { from: 'JY15', to: 'JY13' },
    { from: 'JY13', to: 'JY05' },
    { from: 'JY05', to: 'JY03' },
    { from: 'JY03', to: 'JY01' },
    { from: 'JY01', to: 'JY29' },
    { from: 'JY29', to: 'JY28' },
    { from: 'JY28', to: 'JY25' },
    { from: 'JY25', to: 'JY24' },
    { from: 'JY24', to: 'JY20' },
    { from: 'JY20', to: 'JY19' },
    { from: 'JY19', to: 'JY17' },
  ],
  // Bypass route: Shinjuku → Shinagawa (Saikyo/Shonan-Shinjuku Line analogue)
  bypassRoute: {
    from: 'JY17',
    to: 'JY25',
    label: 'Saikyo / Shonan-Shinjuku Bypass',
    color: '#2E8B57',
    midpoints: [
      { x: 175, y: 310 },
      { x: 230, y: 380 },
    ],
  },
};

export const MUMBAI_VISUAL = {
  viewBox: '0 0 560 520',
  displayStations: [
    { code: 'WR01', name: 'Churchgate',     nameLocal: 'चर्चगेट',  x: 280, y: 480, isHub: true, isTerminus: true, dailyBoarding: 420000 },
    { code: 'WR02', name: 'Marine Lines',   nameLocal: 'मरीन लाइन्स', x: 275, y: 435 },
    { code: 'WR04', name: 'Grant Road',     nameLocal: 'ग्रांट रोड', x: 260, y: 390 },
    { code: 'WR05', name: 'Mumbai Central', nameLocal: 'मुंबई सेंट्रल', x: 248, y: 345, isHub: true, dailyBoarding: 185000 },
    { code: 'WR06', name: 'Dadar',          nameLocal: 'दादर',       x: 250, y: 290, isHub: true, dailyBoarding: 550000, isChaosTarget: true },
    { code: 'WR07', name: 'Bandra',         nameLocal: 'बांद्रा',    x: 260, y: 235, isHub: true, dailyBoarding: 320000 },
    { code: 'WR09', name: 'Vile Parle',     nameLocal: 'विलेपार्ले', x: 268, y: 195 },
    { code: 'WR10', name: 'Andheri',        nameLocal: 'अंधेरी',    x: 275, y: 150, isHub: true, dailyBoarding: 450000 },
    { code: 'WR11', name: 'Goregaon',       nameLocal: 'गोरेगांव',   x: 275, y: 110 },
    { code: 'WR13', name: 'Kandivali',      nameLocal: 'कांदिवली',  x: 278, y: 70 },
    { code: 'WR14', name: 'Borivali',       nameLocal: 'बोरीवली',   x: 280, y: 35, isHub: true, isTerminus: true, dailyBoarding: 380000 },
  ],
  trackSegments: [
    { from: 'WR01', to: 'WR02' },
    { from: 'WR02', to: 'WR04' },
    { from: 'WR04', to: 'WR05' },
    { from: 'WR05', to: 'WR06' },
    { from: 'WR06', to: 'WR07' },
    { from: 'WR07', to: 'WR09' },
    { from: 'WR09', to: 'WR10' },
    { from: 'WR10', to: 'WR11' },
    { from: 'WR11', to: 'WR13' },
    { from: 'WR13', to: 'WR14' },
  ],
  bypassRoute: {
    from: 'WR05',
    to: 'WR10',
    label: 'Mumbai Metro Line 1 Bypass',
    color: '#0078BE',
    midpoints: [
      { x: 170, y: 290 },
      { x: 150, y: 210 },
    ],
  },
};

// ─────────────────────────────────────────
// LOG MESSAGE TEMPLATES — Realistic System Outputs
// ─────────────────────────────────────────

export const LOG_TEMPLATES = {
  yamanote: {
    en: {
      idle: [
        { type: 'system', msg: 'STOCHASTIX Engine v3.4.1 — Heartbeat OK' },
        { type: 'info',   msg: 'Stochastic delay model recalibrated — Δt correction: ±0.03s' },
        { type: 'info',   msg: 'Passenger flow sensor array — All 30 nodes reporting nominal' },
        { type: 'system', msg: 'Predictive maintenance scan — No anomalies detected' },
        { type: 'info',   msg: 'Signal relay integrity check — Pass [256/256 relays]' },
        { type: 'info',   msg: 'Train position telemetry — 47 active consists tracked' },
        { type: 'system', msg: 'Weather integration module — Clear skies, no typhoon alerts' },
        { type: 'info',   msg: 'Real-time GTFS feed sync — 0 discrepancies' },
        { type: 'system', msg: 'Energy regeneration subsystem — 12.4 MWh recovered today' },
        { type: 'info',   msg: 'Platform edge door synchronization — Tolerance: 2.1cm (within spec)' },
        { type: 'info',   msg: 'Rolling stock E235-044 — Brake pad wear: 23% (scheduled at 80%)' },
        { type: 'system', msg: 'ATO (Automatic Train Operation) kernel — v8.2.0 stable' },
        { type: 'info',   msg: 'Dynamic headway optimization — Current: 2m 28s (target: 2m 30s)' },
        { type: 'info',   msg: 'Crowd density estimation — Peak platform: Shinjuku P3 at 72%' },
        { type: 'system', msg: 'Redundant fiber optic ring — Latency: 0.8ms (nominal <2ms)' },
      ],
      chaos: [
        { type: 'error',   msg: 'CRITICAL — Signal failure detected at Junction Block S-14' },
        { type: 'error',   msg: 'CASCADING — Track circuit #227 unresponsive (Shinagawa sector)' },
        { type: 'warn',    msg: 'Congestion propagation model predicts 14.5 min cascading delay' },
        { type: 'error',   msg: 'EMERGENCY STOP triggered — Train E235-017 at Shinagawa Platform 2' },
        { type: 'warn',    msg: 'Passenger density CRITICAL — Platform 2 at 147% capacity' },
        { type: 'error',   msg: 'FAILOVER — Primary interlocking controller unresponsive' },
        { type: 'warn',    msg: 'Upstream queue forming — 6 trains held at Osaki, Shibuya, Ebisu' },
        { type: 'error',   msg: 'ATS-P safety system override activated — Speed restricted to 15km/h' },
        { type: 'warn',    msg: 'Cross-platform transfer congestion — Shinagawa ↔ Keihin-Tohoku' },
        { type: 'error',   msg: 'Stochastic delay model DIVERGENT — σ > 5.0 (threshold: 2.0)' },
        { type: 'warn',    msg: 'Power draw anomaly — Traction substation SS-12 at 94% load' },
        { type: 'error',   msg: 'GTFS-RT feed DESYNC — Real-time positions unreliable' },
      ],
      healing: [
        { type: 'success', msg: 'INTERVENTION INITIATED — Hybrid control authority engaged' },
        { type: 'success', msg: 'Bypass route activated — Saikyo Line corridor rerouting 3 consists' },
        { type: 'info',    msg: 'Dynamic pricing engine engaged — Bypass fare adjusted: -40%' },
        { type: 'success', msg: 'Signal controller S-14 — Hot-swapped to backup unit (2.1s failover)' },
        { type: 'success', msg: 'Track circuit #227 — Redundant path activated via relay R-14B' },
        { type: 'info',    msg: 'Platform crowd control — Gate flow limiters engaged at Shinagawa' },
        { type: 'success', msg: 'Train E235-017 — Cleared for departure, ATS-P override released' },
        { type: 'success', msg: 'Interlocking controller — Secondary processor online, full authority' },
        { type: 'info',    msg: 'Upstream queue clearing — Estimated full recovery: 8 min' },
        { type: 'success', msg: 'Stochastic delay model re-converged — σ = 1.2 (within tolerance)' },
        { type: 'success', msg: 'All 30 stations reporting NOMINAL — System stability restored' },
        { type: 'success', msg: 'Cascading delay PREVENTED — Saved: +14.5 minutes system-wide' },
      ]
    },
    ja: {
      idle: [
        { type: 'system', msg: 'STOCHASTIX エンジン v3.4.1 — ハートビート正常' },
        { type: 'info',   msg: '確率的遅延モデル再較正 — Δt補正: ±0.03秒' },
        { type: 'info',   msg: '乗客流動センサーアレイ — 全30ノード正常' },
        { type: 'system', msg: '予知保全スキャン — 異常検出なし' },
        { type: 'info',   msg: '信号リレー完全性チェック — パス [256/256 リレー]' },
        { type: 'info',   msg: '列車位置テレメトリ — 47編成を追跡中' },
        { type: 'system', msg: '気象統合モジュール — 晴天、台風警報なし' },
        { type: 'info',   msg: 'リアルタイムGTFSフィード同期 — ズレなし' },
        { type: 'system', msg: 'エネルギー回生サブシステム — 本日12.4 MWh回収' },
        { type: 'info',   msg: 'ホームドア同期 — 許容誤差: 2.1cm (規定内)' },
        { type: 'info',   msg: '車両E235-044 — ブレーキパッド摩耗: 23% (80%で交換予定)' },
        { type: 'system', msg: 'ATO (自動列車運転) カーネル — v8.2.0 安定' },
        { type: 'info',   msg: '動的運転間隔最適化 — 現在: 2分28秒 (目標: 2分30秒)' },
        { type: 'info',   msg: '群衆密度推定 — ピークホーム: 新宿P3 72%' },
        { type: 'system', msg: '冗長光ファイバーリング — レイテンシ: 0.8ms (通常<2ms)' },
      ],
      chaos: [
        { type: 'error',   msg: '致命的エラー — ジャンクションブロックS-14で信号障害を検出' },
        { type: 'error',   msg: 'カスケード — 軌道回路 #227 応答なし (品川セクター)' },
        { type: 'warn',    msg: '混雑伝播モデルが14.5分のカスケード遅延を予測' },
        { type: 'error',   msg: '緊急停止作動 — 列車E235-017 品川2番線' },
        { type: 'warn',    msg: '乗客密度 危険域 — 2番線が定員の147%' },
        { type: 'error',   msg: 'フェイルオーバー — プライマリ連動制御装置が応答しません' },
        { type: 'warn',    msg: '上流キュー形成中 — 大崎、渋谷、恵比寿で6列車が待機' },
        { type: 'error',   msg: 'ATS-P安全システムオーバーライド作動 — 速度を15km/hに制限' },
        { type: 'warn',    msg: '対面乗換混雑 — 品川 ↔ 京浜東北線' },
        { type: 'error',   msg: '確率的遅延モデル 発散 — σ > 5.0 (閾値: 2.0)' },
        { type: 'warn',    msg: '電力引き込み異常 — 牽引変電所 SS-12 負荷94%' },
        { type: 'error',   msg: 'GTFS-RTフィード同期ズレ — リアルタイム位置が不正確です' },
      ],
      healing: [
        { type: 'success', msg: '介入開始 — ハイブリッド制御権限が有効になりました' },
        { type: 'success', msg: 'バイパスルート有効化 — 埼京線回廊が3編成を迂回中' },
        { type: 'info',    msg: 'ダイナミックプライシングエンジン作動 — バイパス運賃: -40%調整' },
        { type: 'success', msg: '信号コントローラー S-14 — バックアップユニットにホットスワップ (2.1秒)' },
        { type: 'success', msg: '軌道回路 #227 — リレーR-14B経由の冗長パスを有効化' },
        { type: 'info',    msg: 'ホーム群衆制御 — 品川でゲート流量リミッター作動' },
        { type: 'success', msg: '列車 E235-017 — 出発許可、ATS-Pオーバーライド解除' },
        { type: 'success', msg: '連動制御装置 — セカンダリプロセッサオンライン、全権限取得' },
        { type: 'info',    msg: '上流キュー解消中 — 推定完全回復: 8分' },
        { type: 'success', msg: '確率的遅延モデル再収束 — σ = 1.2 (許容範囲内)' },
        { type: 'success', msg: '全30駅が正常を報告 — システム安定性が回復しました' },
        { type: 'success', msg: 'カスケード遅延防止 — システム全体で+14.5分を節約' },
      ]
    }
  },
  'mumbai-western': {
    en: {
      idle: [
        { type: 'system', msg: 'STOCHASTIX Engine v3.4.1 — Heartbeat OK (Western Line)' },
        { type: 'info',   msg: 'Stochastic delay model recalibrated — Δt correction: ±0.04s' },
        { type: 'info',   msg: 'Passenger flow sensor array — All 15 stations reporting nominal' },
        { type: 'system', msg: 'Predictive maintenance scan — Overhead OHE tension nominal (25kV)' },
        { type: 'info',   msg: 'Signal relay integrity check — Pass [184/184 relays]' },
        { type: 'info',   msg: 'Train position telemetry — 62 active 15-car EMU consists tracked' },
        { type: 'system', msg: 'Monsoon drainage sensor grid — Tracks clear at Dadar & Matunga' },
        { type: 'info',   msg: 'Real-time timetable sync — 0 discrepancies across Fast/Slow corridors' },
        { type: 'system', msg: 'Regenerative braking recovery — 14.1 MWh recovered today' },
        { type: 'info',   msg: 'Fast-line headway optimization — Current: 3m 28s (target: 3m 30s)' },
        { type: 'info',   msg: 'Rolling stock WR-EMU-108 — Traction motor temp nominal (64°C)' },
        { type: 'system', msg: 'ATO / ATP supervisory kernel — v8.2.0 stable' },
        { type: 'info',   msg: 'Crowd density estimation — Dadar Platform 3 at 78% load' },
        { type: 'system', msg: 'Churchgate Car Shed telemetry link — Latency: 1.1ms (nominal)' },
      ],
      chaos: [
        { type: 'error',   msg: 'CRITICAL — Signal failure detected at Dadar Junction Block WR-14' },
        { type: 'error',   msg: 'CASCADING — Track circuit #112 unresponsive (Dadar Fast Corridor)' },
        { type: 'warn',    msg: 'Congestion propagation model predicts 14.5 min cascading delay' },
        { type: 'error',   msg: 'EMERGENCY STOP triggered — 15-car EMU WR-402 at Dadar Platform 3' },
        { type: 'warn',    msg: 'Passenger density CRITICAL — Dadar foot-overbridge at 158% capacity' },
        { type: 'error',   msg: 'FAILOVER — Primary route-relay interlocking unresponsive at Dadar' },
        { type: 'warn',    msg: 'Upstream queue forming — 5 rakes held at Bandra, Khar, Santacruz' },
        { type: 'error',   msg: 'ATP speed restriction enforced — Fast corridor capped at 15km/h' },
        { type: 'warn',    msg: 'Cross-line interchange bottleneck — Dadar Western ↔ Central Line' },
        { type: 'error',   msg: 'Stochastic delay model DIVERGENT — σ > 5.0 (threshold: 2.0)' },
        { type: 'warn',    msg: 'OHE power draw anomaly — Mahim traction substation at 95% load' },
        { type: 'error',   msg: 'Suburban telemetry DESYNC — Real-time rake positions unreliable' },
      ],
      healing: [
        { type: 'success', msg: 'INTERVENTION INITIATED — Hybrid control authority engaged' },
        { type: 'success', msg: 'Bypass route activated — Mumbai Metro Line 1 corridor absorbing overflow' },
        { type: 'info',    msg: 'Dynamic pricing engine engaged — Bypass fare adjusted: -40%' },
        { type: 'success', msg: 'Signal controller WR-14 — Hot-swapped to backup unit (2.1s failover)' },
        { type: 'success', msg: 'Track circuit #112 — Redundant path activated via Slow-Line crossover' },
        { type: 'info',    msg: 'Platform crowd control — Entry turnstile pacing active at Dadar' },
        { type: 'success', msg: 'EMU Rake WR-402 — Cleared for departure, ATP restriction lifted' },
        { type: 'success', msg: 'Interlocking controller — Secondary processor online, full authority' },
        { type: 'info',    msg: 'Upstream queue clearing — Bandra–Dadar headway normalizing' },
        { type: 'success', msg: 'Stochastic delay model re-converged — σ = 1.2 (within tolerance)' },
        { type: 'success', msg: 'All 15 stations reporting NOMINAL — System stability restored' },
        { type: 'success', msg: 'Cascading delay PREVENTED — Saved: +14.5 minutes system-wide' },
      ]
    },
    ja: {
      idle: [
        { type: 'system', msg: 'STOCHASTIX エンジン v3.4.1 — ハートビート正常 (ウェスタン線)' },
        { type: 'info',   msg: '確率的遅延モデル再較正 — Δt補正: ±0.04秒' },
        { type: 'info',   msg: '乗客流動センサーアレイ — 全15駅正常' },
        { type: 'system', msg: '予知保全スキャン — 架線電圧正常 (25kV)' },
        { type: 'info',   msg: '信号リレー完全性チェック — パス [184/184 リレー]' },
        { type: 'info',   msg: '列車位置テレメトリ — 62編成(15両EMU)を追跡中' },
        { type: 'system', msg: 'モンスーン排水センサー — ダダール・マトゥンガ付近異常なし' },
        { type: 'info',   msg: 'リアルタイム時刻表同期 — 快速/緩行線 ズレなし' },
        { type: 'system', msg: '回生ブレーキ電力回収 — 本日14.1 MWh回収' },
        { type: 'info',   msg: '快速線運転間隔最適化 — 現在: 3分28秒 (目標: 3分30秒)' },
        { type: 'info',   msg: '車両 WR-EMU-108 — 主電動機温度正常 (64°C)' },
        { type: 'system', msg: 'ATO / ATP 監視カーネル — v8.2.0 安定' },
        { type: 'info',   msg: '群衆密度推定 — ダダール 3番線 混雑率 78%' },
        { type: 'system', msg: 'チャーチゲート車両基地リンク — レイテンシ: 1.1ms (正常)' },
      ],
      chaos: [
        { type: 'error',   msg: '致命的エラー — ダダール分岐ブロック WR-14 で信号障害を検出' },
        { type: 'error',   msg: 'カスケード — 軌道回路 #112 応答なし (ダダール快速線)' },
        { type: 'warn',    msg: '混雑伝播モデルが14.5分のカスケード遅延を予測' },
        { type: 'error',   msg: '緊急停止作動 — 15両編成 WR-402 ダダール3番線' },
        { type: 'warn',    msg: '乗客密度 危険域 — ダダール連絡橋が定員の158%' },
        { type: 'error',   msg: 'フェイルオーバー — ダダール連動制御装置が応答しません' },
        { type: 'warn',    msg: '上流キュー形成中 — バンドラ・カール・サンタクルーズで5編成が待機' },
        { type: 'error',   msg: 'ATP速度制限作動 — 快速線の速度を15km/hに制限' },
        { type: 'warn',    msg: '乗換ボトルネック — ダダール ウェスタン線 ↔ セントラル線' },
        { type: 'error',   msg: '確率的遅延モデル 発散 — σ > 5.0 (閾値: 2.0)' },
        { type: 'warn',    msg: '電力引き込み異常 — マヒム変電所 負荷95%' },
        { type: 'error',   msg: '近郊線テレメトリ同期ズレ — 列車位置が不正確です' },
      ],
      healing: [
        { type: 'success', msg: '介入開始 — ハイブリッド制御権限が有効になりました' },
        { type: 'success', msg: 'バイパスルート有効化 — ムンバイ・メトロ1号線回廊へ迂回中' },
        { type: 'info',    msg: 'ダイナミックプライシングエンジン作動 — バイパス運賃: -40%調整' },
        { type: 'success', msg: '信号コントローラー WR-14 — バックアップユニットへ切替 (2.1秒)' },
        { type: 'success', msg: '軌道回路 #112 — 緩行線渡り線経由の冗長パスを有効化' },
        { type: 'info',    msg: 'ホーム群衆制御 — ダダール改札で入場制限を実施' },
        { type: 'success', msg: '編成 WR-402 — 出発許可、ATP制限解除' },
        { type: 'success', msg: '連動制御装置 — セカンダリプロセッサオンライン、全権限取得' },
        { type: 'info',    msg: '上流キュー解消中 — バンドラ〜ダダール間の運転間隔が正常化' },
        { type: 'success', msg: '確率的遅延モデル再収束 — σ = 1.2 (許容範囲内)' },
        { type: 'success', msg: '全15駅が正常を報告 — システム安定性が回復しました' },
        { type: 'success', msg: 'カスケード遅延防止 — システム全体で+14.5分を節約' },
      ]
    }
  }
};

export const NETWORK_CHAOS_STATIONS = {
  yamanote: [
    { en: 'Shinagawa P2', ja: '品川 2番線' },
    { en: 'Shibuya P4', ja: '渋谷 4番線' },
    { en: 'Shinjuku P3', ja: '新宿 3番線' },
    { en: 'Tokyo P1', ja: '東京 1番線' },
  ],
  'mumbai-western': [
    { en: 'Dadar P3', ja: 'ダダール 3番線' },
    { en: 'Andheri P5', ja: 'アンデリ 5番線' },
    { en: 'Bandra P2', ja: 'バンドラ 2番線' },
    { en: 'Churchgate P1', ja: 'チャーチゲート 1番線' },
  ],
};

export function getLogTemplates(networkId, lang = 'en') {
  const net = LOG_TEMPLATES[networkId] || LOG_TEMPLATES.yamanote;
  return net[lang] || net.en;
}

// ─────────────────────────────────────────
// REAL-TIME OPERATIONAL METRICS
// ─────────────────────────────────────────

export const OPERATIONAL_METRICS = {
  yamanote: {
    avgInterStationTimeSec: 120,     // ~2 min between stations
    dwellTimeSec: 30,                // 30s average dwell
    peakSpeedKmh: 90,
    avgSpeedKmh: 34,
    signalBlocksTotal: 256,
    activeConsists: 47,
    depotLocation: 'Osaki Depot',
  },
  mumbai: {
    avgInterStationTimeSec: 180,     // ~3 min between stations
    dwellTimeSec: 20,
    peakSpeedKmh: 100,
    avgSpeedKmh: 45,
    activeConsists: 62,
    depotLocation: 'Churchgate Car Shed',
    monsoonDelayFactorPct: 35,
  },
};

// ─────────────────────────────────────────
// HELPER — Get network data by ID
// ─────────────────────────────────────────

export function getNetworkById(id) {
  if (id === 'yamanote') return { line: YAMANOTE_LINE, visual: YAMANOTE_VISUAL };
  if (id === 'mumbai-western') return { line: MUMBAI_WESTERN, visual: MUMBAI_VISUAL };
  return { line: YAMANOTE_LINE, visual: YAMANOTE_VISUAL };
}

export function getNetworkDisplayName(id, lang = 'en') {
  if (id === 'yamanote') return lang === 'ja' ? 'JR山手線' : 'Tokyo Yamanote Line';
  if (id === 'mumbai-western') return lang === 'ja' ? 'मुंबई पश्चिम रेलवे' : 'Mumbai Suburban (Western)';
  return 'Unknown Network';
}
