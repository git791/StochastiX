# StochastiX 🌸 — Resilient Rail Simulation Engine

> **Watch a signal failure ripple through Tokyo or Mumbai rail, then recover it.**

**[Live Demo (GitHub Pages)](https://git791.github.io/StochastiX/)**

> [!NOTE]
> **Scripted Simulation:** StochastiX is a scripted, front-end simulation with preset stability, delay, and pricing figures designed to demonstrate cascading transit disruptions and recovery protocols—not a live backend ML model or real-time transit feed.

![StochastiX Normal → Chaos → Recovered Demo](docs/demo-flow.gif)

<details>
<summary>Static Dashboard Screenshot (Normal State)</summary>

![StochastiX Dashboard](docs/dashboard-normal.png)

</details>

StochastiX is an interactive transit infrastructure dashboard set against a Cherry Blossom (Sakura) visual theme. It demonstrates how transit networks respond to and recover from systemic disruption.

The simulation models two major world rail networks (displaying selected key stations on the SVG topology map for visual clarity):
1. **Tokyo Yamanote Line (JR East)**: A 30-station circular loop (12 key stations shown on map).
2. **Mumbai Suburban Railway (Western Line)**: A 15-station linear corridor (11 key stations shown on map).

---

## 🚀 How to Get Started (For Beginners)

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (**v20.19+ or v22.12+**) installed on your computer.

### Step 1: Install Dependencies
Open your terminal inside the project folder (`StochastiX`) and run:
```bash
npm install
```
This will download and install the required libraries, including React, Vite, Tailwind CSS, and Lucide React icons.

### Step 2: Start the Development Server
Run the local dev server with:
```bash
npm run dev
```
Once started, you will see a message in the terminal:
```
  ➜  Local:   http://localhost:5173/
```
Open your web browser and navigate to `http://localhost:5173/` to view the running dashboard!

### Step 3: Build for Production (Optional)
If you want to package the app for web deployment:
```bash
npm run build
```
This compiles the code into optimized, static HTML/JS/CSS files inside the `dist/` folder.

---

## 🎮 How to Use the Dashboard

1. **Select a Network**: Use the **Network Selector** in the left panel to toggle between the **Tokyo Yamanote Line** and the **Mumbai Suburban Railway**. The map, station lists, passenger numbers, and line stats will update instantly.
2. **Observe Ambient Operations (Idle State)**: You will see trains represented as pulsing dots moving along the tracks. The system log feed will tick with routine operational updates (such as sensor mesh diagnostics, energy regeneration data, and safety checks).
3. **Inject Systemic Chaos**: Click the red **"Inject Systemic Chaos"** button. This simulates a critical signaling failure at a hub junction:
   - The affected junction station will blink red with a `⚠ SIGNAL FAILURE` warning.
   - Rail lines connecting to it will turn warning-orange, representing propagating delay backpressure.
   - System Stability will drop from **98.4%** to **41.2%**, and the congestion badge will blink **CRITICAL CASCADE**.
   - Surge pricing (+15%) activates on the **congested route** to discourage additional passenger load.
   - Rapid-fire error and warning logs will flood the system feed.
4. **Trigger Recovery**: The **Intervention Protocol** card in the left column will activate and pulse with a gold border. Click the gold **"Execute Hybrid Intervention"** button:
   - The system initiates recovery procedures.
   - Upstream train consists are diverted to the dashed bypass route.
   - The ticket pricing on the bypass route drops by **-40%** to incentivize passengers to shift away from the bottleneck.
   - Redundant systems are activated, and security gates control platform flow.
   - Watch the Stability meter climb back up to **94.7%**, and observe the tracks glow green as the network recovers.

---

## 🏗️ Technical Architecture

StochastiX is built as a single-page application (SPA) using **Vite**, **React**, and **Tailwind CSS**. It is structured to decouple UI presentation from the simulation logic:

```mermaid
graph TD
    App[App.jsx: Core State Machine & Simulation Clock]
    TrainData[trainData.js: Static Network Specs & Log Templates]
    Header[Header.jsx: Stability & Delay KPIs]
    ControlPanel[ControlPanel.jsx: Network selector, Chaos & Recovery actions]
    NetworkGraph[NetworkGraph.jsx: SVG Map, animated trains, bypass tracks]
    ResultsPanel[ResultsPanel.jsx: Monospace log feed, yield valve, metrics]
    PetalAnimation[PetalAnimation.jsx: Sakura CSS falling animation]

    TrainData -->|Reads Config| App
    App -->|Triggers & State| Header
    App -->|Interactive Actions| ControlPanel
    App -->|Visual State| NetworkGraph
    App -->|Active Telemetry| ResultsPanel
    App -->|Ambient Overlay| PetalAnimation
```

### Component Breakdown
- **`src/data/trainData.js`**: Contains realistic station lists, coordinates, line descriptions, and templates for log messages (nominal, chaos, healing).
- **`src/App.jsx`**: Coordinates the state machine. It manages timers for ambient logs and transition delays, handles user click triggers, and animates the recovery rate. It also locks the viewport height so that panels scroll internally.
- **`src/components/Header.jsx`**: Displays overall network stats, stability bar, and prevented delay metrics.
- **`src/components/ControlPanel.jsx`**: Houses controls for swapping networks, initiating a crash (chaos), and triggering recovery (intervention).
- **`src/components/NetworkGraph.jsx`**: Draws the stylized rail line using SVG. It updates tracks and stations dynamically using colors, flashes, and moving train indicators based on the current state.
- **`src/components/ResultsPanel.jsx`**: Shows the monospace terminal logger, a dynamic ticket price visualizer (Yield Valve), and real-time passenger throughput stats.
- **`src/components/PetalAnimation.jsx`**: Injects 18 randomized cherry blossom HTML elements that drift down the screen using pure CSS keyframes.

---

## 📖 Glossary of Technical Terms

Here are the transport and systems engineering concepts modeled in StochastiX:

| Term | Simplified Explanation | Role in the App |
| :--- | :--- | :--- |
| **Stochastic Delay** | Delay that is random and unpredictable (from "stochastic," meaning random variable). It is caused by chaotic real-world inputs (like door-blocking passengers or sudden weather shifts). | The app's core model predicts how these random delays propagate down a queue of stations rather than assuming a perfect schedule. |
| **ATO (Automatic Train Operation)** | An automated train control system that manages train acceleration, speed regulation, and stopping at platforms. | Simulated as the core software layer operating the virtual train fleets. |
| **ATS-P (Automatic Train Stop - Pattern)** | A safety warning system that monitors train speeds relative to signals. If a train goes too fast, ATS-P automatically applies brakes in a pre-calculated pattern. | During chaos, ATS-P is triggered to restrict the speeds of delayed trains to a safe speed of 15 km/h. |
| **GTFS-RT (General Transit Feed Specification - Real Time)** | The international data standard used by transit agencies (like Tokyo Metro or Transport for London) to publish live train locations and delays. | The logs show telemetry synchronizing with live simulated GTFS feeds. |
| **Interlocking** | A safety system that locks track switches and signals. It prevents trains from ever being routed onto paths that cross another train's path. | A simulated interlocking relay fail is the root cause of the chaos cascade. |
| **Consist** | The technical name for the group of railcars coupled together to form a single operational train. | Represents the actual train units moving on the SVG map. |
| **Headway** | The time gap between two consecutive trains running in the same direction. | The simulation maintains short headways (~2.5 minutes) which is why delays propagate so quickly. |
| **Yield Valve (Pricing)** | Fares serving as a "valve"—choking off flow to overloaded hubs by rising, and pulling flow to bypass corridors by dropping. | Raising ticket fares at overloaded hubs (+15%) and lowering them on alternate bypasses (-40%) pulls passenger demand away from bottlenecks. |

## Team
- Mohammed Ayaan Adil Ahmed
- BiBi Sufiya Shariff

## License
This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

