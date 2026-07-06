<div align="center">

<!-- Banner Generator -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0e121c&height=220&section=header&text=💻%20SimOS%20💻&fontSize=55&fontColor=00f2fe&animation=twinkle&desc=CPU%20Scheduling%20Algorithms%20Visualizer&descAlignY=65&descAlign=50" width="100%"/>

<br/>

<!-- Animated Typing Subtitle -->
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=00F2FE&center=true&vCenter=true&width=500&lines=Visualizing+FCFS%2C+SJF%2C+SRTF%2C+RR;Calculates+AWT+%26+ATT+diagnostics;Interactive+Gantt+charts+timeline" alt="Typing SVG" />

<br/>

<!-- Tech Badges -->
[![🌐 Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Click_Here-00f2fe?style=for-the-badge&logoColor=05070a)](https://officialjisanhalder-art.github.io/sim-os/)
&nbsp;
[![GitHub Repo](https://img.shields.io/badge/Code-Repository-00f2fe?style=for-the-badge&logo=github)](https://github.com/officialjisanhalder-art/sim-os)
&nbsp;
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<br/>

*Sensing operating systems fundamentals. Walk through FCFS, SJF, SRTF, Priority, and Round Robin Gantt charts.* ⚡

</div>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

<div align="center">

```
   ██████╗██████╗ ██╗   ██╗    ███████╗ ██████╗██╗  ██╗███████╗██████╗ 
  ██╔════╝██╔══██╗██║   ██║    ██╔════╝██╔════╝██║  ██║██╔════╝██╔══██╗
  ██║     ██████╔╝██║   ██║    ███████╗██║     ███████║█████╗  ██║  ██║
  ██║     ██╔═══╝ ██║   ██║    ╚════██║██║     ██╔══██║██╔══╝  ██║  ██║
  ╚██████╗██║     ╚██████╔╝    ███████║╚██████╗██║  ██║███████╗██████╔╝
   ╚═════╝╚═╝      ╚═════╝     ╚══════╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═════╝ 
```

</div>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 🧠 Scheduling Core Formulas

Operating Systems measure CPU efficiency based on two primary metrics:

1. **Turnaround Time (TAT)**: The total time taken from process submission/arrival to its final completion.
   $$\text{Turnaround Time} = \text{Completion Time} - \text{Arrival Time}$$
2. **Waiting Time (WT)**: The total time a process spends waiting in the Ready Queue.
   $$\text{Waiting Time} = \text{Turnaround Time} - \text{Burst Time}$$

SimOS calculates these values dynamically for all active processes, generating the **Average Turnaround Time (ATT)** and **Average Waiting Time (AWT)**.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 🚀 Key Features

- **5 Scheduling Algorithms** — FCFS, Shortest Job First (Non-preemptive), SRTF (Preemptive SJF), Priority (Non-preemptive), and Round Robin.
- **Dynamic Gantt Timeline** — Generates and appends color-coded timeline blocks dynamically as the system clock ticks.
- **CPU Core Status HUD** — Visual indicator showing the active running process or IDLE state.
- **Sliding Ready Queue Cards** — Renders waiting process list slots in RAM in real-time.
- **Diagnostic Table Summary** — Comprehensive layout mapping AT, BT, CT, TAT, and WT columns.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 🛠️ Stack Structure

```
Client interface  →  HTML5 Layouts, Cyan Oscilloscope grids, Timeline flexboxes
Scheduler engine  →  Process sorting logic, Round Robin quantums, Gantt chart appenders
```

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 📂 Repository blueprint

```
sim-os/
├── index.html     # Dashboard layout panel views
├── style.css      # Cyberpunk terminal grids stylesheet
├── script.js      # Scheduling algorithm solvers, ready queue & Gantt chart managers
└── README.md      # This file
```

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 🚀 Run locally

Open this project on your system with these easy steps:

```bash
# 1. Clone the project
git clone https://github.com/officialjisanhalder-art/sim-os.git

# 2. Enter directory
cd sim-os

# 3. Open index.html directly in your browser
```

No installations required. Pure client-side scheduler simulation.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

## 🔮 Upcoming Milestones

- [ ] 🚥 Multilevel Queue (MLQ) scheduling simulation
- [ ] 👥 Thread scheduling thread-locks demonstration
- [ ] 🧠 Virtual memory paging (LRU, FIFO, Optimal) page-faults visualizer
- [ ] 🔒 Semaphore lock-unlock synchronization animations

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a68c7c10b.gif" width="100%">

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0e121c&height=120&section=footer" width="100%"/>

**Crafted with ❤️ by [Jisan Halder](https://github.com/officialjisanhalder-art)**

*Show your support by dropping a Star if you liked this project! ⭐*

</div>
