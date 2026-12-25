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

## 🏗️ How It Is Built

StochastiX is a single-page React app built with **Vite** and **Tailwind CSS**:

- **`src/data/trainData.js`**: Holds station data, SVG map positions, and scripted log messages for both networks.
- **`src/App.jsx`**: Runs the demo state machine (`idle` -> `chaos` -> `healing` -> `healed`) and timers.
- **`src/components/Header.jsx`**: Shows the title, language toggle (EN/JP), active network, and top three KPI cards.
- **`src/components/ControlPanel.jsx`**: Holds the network selector, chaos button, recovery button, and engine status.
- **`src/components/NetworkGraph.jsx`**: Draws the SVG rail map, moving trains, bypass path, and failure/recovery overlays.
- **`src/components/ResultsPanel.jsx`**: Shows the scrolling log feed, dynamic pricing card, and throughput metrics.
- **`src/components/PetalAnimation.jsx`**: Renders falling cherry blossom petals using CSS animations.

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
