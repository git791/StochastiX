# StochastiX 🌸: Rail Disruption & Recovery Demo

> **Watch a signal failure ripple through Tokyo or Mumbai rail, then recover it.**

**[Live Demo (GitHub Pages)](https://git791.github.io/StochastiX/)**

> [!NOTE]
> **Scripted Simulation:** StochastiX is a scripted front-end simulation with preset stability, delay, and pricing numbers. It is a visual demo to show how delays spread and recover, not a live machine learning model or real-time transit feed.

![StochastiX Normal to Chaos to Recovered Demo](docs/demo-flow.gif)

<details>
<summary>Static Dashboard Screenshot (Normal State)</summary>

![StochastiX Dashboard](docs/dashboard-normal.png)

</details>

StochastiX is an interactive rail dashboard with a Cherry Blossom (Sakura) theme. It shows two busy commuter rail networks, displaying selected key stations on the map so the layout stays clean:
1. **Tokyo Yamanote Line (JR East)**: A 30-station loop (12 key stations shown on the map).
2. **Mumbai Suburban Railway (Western Line)**: A 15-station line (11 key stations shown on the map).

---

## 🚀 How to Get Started

### Requirements
Make sure [Node.js](https://nodejs.org/) (**v20.19+ or v22.12+**) is installed on your computer.

### Step 1: Install Packages
Open a terminal in the `StochastiX` folder and run:
```bash
npm install
```

### Step 2: Start the Local Server
Run:
```bash
npm run dev
```
Open the local URL printed in the terminal (usually `http://localhost:5173/StochastiX/`) in your browser.

### Step 3: Build for Production (Optional)
To create static files for hosting:
```bash
npm run build
```
This outputs the site into the `dist/` folder.

---

## 🎮 How to Use the Dashboard

1. **Pick a Network**: Use the **Network Selector** on the left to switch between **Tokyo Yamanote Line** and **Mumbai Suburban**.
2. **Watch Normal Operations**: Trains move along the tracks while the log feed shows routine system checks.
3. **Trigger a Disruption**: Click the red **"Inject Systemic Chaos"** button to simulate a signal failure at a major hub:
   - The affected hub flashes red with a `SIGNAL FAILURE` alert.
   - Connected tracks turn orange as delays spread.
   - System Stability drops from **98.4%** to **41.2%**, and Congestion switches to **CRITICAL CASCADE**.
   - Ticket pricing on the **congested route** rises by **+15%** to discourage extra riders.
   - Error and warning messages appear in the live log feed.
4. **Recover the Network**: Click the gold **"Execute Hybrid Intervention"** button:
   - Trains are rerouted onto the dashed bypass line.
   - Ticket pricing on the **bypass route** drops by **-40%** to encourage riders to take the alternate path.
   - Backup signal controllers take over and platform crowding eases.
   - Stability climbs back to **94.7%** and tracks glow green. After 12 seconds, the demo resets to normal.

---

## 🏗️ What Approach & Why This Approach

### What Approach
StochastiX uses a **scripted 4-state client-side state machine** (`idle` -> `chaos` -> `healing` -> `healed`) inside React:
- **Static Network Specs**: Station coordinates, bypass curves, and bilingual (`en`/`ja`) log templates live in `src/data/trainData.js`.
- **Custom SVG Topology**: `NetworkGraph.jsx` draws stations, track segments, and a dashed Bezier bypass route directly in SVG.
- **Timed Transitions**: Clicking **Inject Systemic Chaos** or **Execute Hybrid Intervention** drives deterministic state changes, log streams, and KPI updates.

### Why This Approach
- **Zero backend or API keys**: Everything runs in the browser, so the app can be hosted for free as a static site on GitHub Pages or Vercel.
- **Crisp at any size**: A normalized `560x520` SVG map avoids heavy map-tile libraries and keeps loop and linear rail topologies readable on both desktop and mobile.
- **Repeatable demos**: Preset stability, delay, and pricing values let anyone trigger and study a full disruption-to-recovery cycle in under 15 seconds.

### Important Code Snippets

**1. Chaos State Transition (`src/App.jsx`)**
```js
setSystemState('chaos');
setStability(41.2);
setCongestionLabel('CRITICAL CASCADE');
setPricingState('surge');
setPricingPct(15);
```

**2. Gradual Stability Recovery (`src/App.jsx`)**
```js
let currentStability = 41.2;
const stabilityInterval = setInterval(() => {
  currentStability += (94.7 - 41.2) / 15;
  if (currentStability >= 94.7) {
    currentStability = 94.7;
    clearInterval(stabilityInterval);
  }
  setStability(currentStability);
}, 200);
```

**3. SVG Bezier Bypass Route (`src/components/NetworkGraph.jsx`)**
```js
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
```

**4. Dynamic Yield Valve Pricing (`src/components/ResultsPanel.jsx`)**
```js
const getPricingLabel = () => {
  switch (pricingState) {
    case 'surge': return `${t.congestedRoute}: +${pricingPct}%`;
    case 'discount': return `${t.bypassRoute}: −${Math.abs(pricingPct)}%`;
    default: return t.standardPricing;
  }
};
```

### Component Breakdown

---

## 📖 Quick Glossary

| Term | Simple Meaning | Role in the App |
| :--- | :--- | :--- |
| **Stochastic Delay** | Random, unpredictable delays caused by real-world events like crowded doors or weather. | Scripted numbers show how a single failure causes delays to snowball. |
| **ATO (Automatic Train Operation)** | Software that helps control train speed and station stops. | Shown in the status panel and routine logs as the simulated control layer. |
| **ATS-P / ATP** | Safety systems that cap train speed if a signal is blocked. | Caps simulated train speed to 15 km/h during chaos. |
| **GTFS-RT** | A standard format transit agencies use to share live train locations. | Referenced in the logs to simulate live feed sync and desync. |
| **Interlocking** | Safety equipment that locks track switches so trains cannot cross paths. | A simulated interlocking failure triggers the chaos scenario. |
| **Consist** | A coupled group of train cars running together as one train. | Shown as moving dots along the track. |
| **Headway** | The time gap between two trains on the same line. | Short headways (2.5 to 3.5 min) mean one delay quickly affects trains behind it. |
| **Yield Valve (Pricing)** | Using fare changes to steer riders away from crowded lines. | Charges **+15%** on the congested route during chaos, then offers **-40%** on the bypass route during recovery. |

---

## Team
- Mohammed Ayaan Adil Ahmed
- BiBi Sufiya Shariff

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
