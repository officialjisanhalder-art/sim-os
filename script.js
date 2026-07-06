/*
  SimOS - Core OS Scheduler Engine
  Author: Jisan Halder
  Implements CPU scheduling algorithms: FCFS, SJF, SRTF, Round Robin, and Priority.
*/

// DOM Elements
const algoSelect   = document.getElementById('algoSelect');
const quantumGroup = document.getElementById('quantumGroup');
const timeQuantum  = document.getElementById('timeQuantum');
const arrivalInput = document.getElementById('arrivalTime');
const burstInput   = document.getElementById('burstTime');
const priorityInput = document.getElementById('priority');
const priorityInputGroup = document.getElementById('priorityInputGroup');
const processForm  = document.getElementById('processForm');
const startBtn     = document.getElementById('startBtn');
const clearBtn     = document.getElementById('clearBtn');
const clockVal     = document.getElementById('clockVal');
const cpuCore      = document.getElementById('cpuCore');
const activeProcId = document.getElementById('activeProcId');
const activeProcTime = document.getElementById('activeProcTime');
const readyQueue   = document.getElementById('readyQueue');
const ganttChart   = document.getElementById('ganttChart');
const metricsTableBody = document.getElementById('metricsTableBody');
const attVal       = document.getElementById('attVal');
const awtVal       = document.getElementById('awtVal');

// Presets Elements
const preset1Btn = document.getElementById('preset1');
const preset2Btn = document.getElementById('preset2');

// Processes List Data
let processes = [];
let pidCounter = 1;
let simTimer = null;

// Preset configs
const presets = {
  A: [
    { pid: 'P1', arrival: 0, burst: 4, priority: 2 },
    { pid: 'P2', arrival: 1, burst: 2, priority: 1 },
    { pid: 'P3', arrival: 2, burst: 5, priority: 3 },
    { pid: 'P4', arrival: 3, burst: 1, priority: 4 }
  ],
  B: [
    { pid: 'P1', arrival: 0, burst: 8, priority: 3 },
    { pid: 'P2', arrival: 1, burst: 4, priority: 1 },
    { pid: 'P3', arrival: 2, burst: 9, priority: 2 },
    { pid: 'P4', arrival: 3, burst: 5, priority: 4 },
    { pid: 'P5', arrival: 4, burst: 2, priority: 5 }
  ]
};

// Colors map for visual Gantt blocks
const colorPalette = [
  '#00f2fe', // Cyan
  '#ffa502', // Orange
  '#2ed573', // Green
  '#a855f7', // Purple
  '#ff4757', // Red
  '#1e90ff', // Blue
  '#eccc68', // Light yellow
  '#ff6b81'  // Pink
];

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadPreset('A');
});

// Toggle priority input based on selected algorithm
function handleAlgoChange() {
  const algo = algoSelect.value;
  
  // Show priority inputs only for Priority scheduling
  if (algo.includes('priority')) {
    priorityInputGroup.style.display = 'block';
    document.querySelectorAll('.priority-col').forEach(c => c.style.display = '');
  } else {
    priorityInputGroup.style.display = 'none';
    document.querySelectorAll('.priority-col').forEach(c => c.style.display = 'none');
  }

  // Show time quantum input only for Round Robin
  if (algo === 'rr') {
    quantumGroup.style.display = 'block';
  } else {
    quantumGroup.style.display = 'none';
  }
}

// Preset Loader
function loadPreset(key) {
  processes = JSON.parse(JSON.stringify(presets[key]));
  pidCounter = processes.length + 1;
  renderProcessesTable();
}

// Render inputs table
function renderProcessesTable(runningPid = null) {
  metricsTableBody.innerHTML = '';
  
  processes.forEach((p) => {
    const row = document.createElement('tr');
    if (p.pid === runningPid) row.className = 'row-active';

    const ct = p.completion !== undefined ? p.completion : '—';
    const tat = p.turnaround !== undefined ? p.turnaround : '—';
    const wt = p.waiting !== undefined ? p.waiting : '—';

    row.innerHTML = `
      <td class="row-pid">${p.pid}</td>
      <td>${p.arrival}s</td>
      <td>${p.burst}s</td>
      ${algoSelect.value.includes('priority') ? `<td>${p.priority}</td>` : ''}
      <td>${ct}${typeof ct === 'number' ? 's' : ''}</td>
      <td>${tat}${typeof tat === 'number' ? 's' : ''}</td>
      <td>${wt}${typeof wt === 'number' ? 's' : ''}</td>
    `;
    metricsTableBody.appendChild(row);
  });
}

// =========================================================
//  📅 CORE CPU SCHEDULING ALGORITHMS
// =========================================================

// Calculate FCFS Scheduling
function runFCFS() {
  // Sort by arrival time
  let list = JSON.parse(JSON.stringify(processes));
  list.sort((a, b) => a.arrival - b.arrival);

  let currentTime = 0;
  let timeline = [];

  list.forEach(p => {
    if (currentTime < p.arrival) {
      // Idle CPU block
      timeline.push({ pid: 'IDLE', start: currentTime, end: p.arrival, color: 'rgba(255,255,255,0.05)' });
      currentTime = p.arrival;
    }
    const start = currentTime;
    currentTime += p.burst;
    timeline.push({ pid: p.pid, start, end: currentTime });

    // Update process metrics
    const original = processes.find(op => op.pid === p.pid);
    original.completion = currentTime;
    original.turnaround = original.completion - original.arrival;
    original.waiting = original.turnaround - original.burst;
  });

  return timeline;
}

// Calculate SJF (Non-preemptive)
function runSJF() {
  let list = JSON.parse(JSON.stringify(processes));
  let currentTime = 0;
  let timeline = [];
  let completed = 0;
  const total = list.length;

  while (completed < total) {
    // Find all processes arrived by current time
    let available = list.filter(p => p.arrival <= currentTime && p.completion === undefined);

    if (available.length === 0) {
      // Find the next arriving process
      let nextArrivals = list.filter(p => p.completion === undefined);
      if (nextArrivals.length > 0) {
        let minArrival = Math.min(...nextArrivals.map(p => p.arrival));
        timeline.push({ pid: 'IDLE', start: currentTime, end: minArrival, color: 'rgba(255,255,255,0.05)' });
        currentTime = minArrival;
        continue;
      }
      break;
    }

    // Pick shortest burst job
    available.sort((a, b) => a.burst - b.burst);
    let job = available[0];

    const start = currentTime;
    currentTime += job.burst;
    timeline.push({ pid: job.pid, start, end: currentTime });
    job.completion = currentTime;
    completed++;

    // Update metrics
    const original = processes.find(op => op.pid === job.pid);
    original.completion = currentTime;
    original.turnaround = original.completion - original.arrival;
    original.waiting = original.turnaround - original.burst;
    
    // Mark as completed in temporary array
    const tempIndex = list.findIndex(p => p.pid === job.pid);
    list[tempIndex].completion = currentTime;
  }

  return timeline;
}

// Calculate SRTF (Shortest Remaining Time First - Preemptive SJF)
function runSRTF() {
  let list = JSON.parse(JSON.stringify(processes));
  list.forEach(p => p.remaining = p.burst);

  let currentTime = 0;
  let timeline = [];
  let completed = 0;
  const total = list.length;
  let lastPid = null;
  let blockStart = 0;

  while (completed < total) {
    let available = list.filter(p => p.arrival <= currentTime && p.remaining > 0);

    if (available.length === 0) {
      if (lastPid !== 'IDLE' && lastPid !== null) {
        timeline.push({ pid: lastPid, start: blockStart, end: currentTime });
      }
      // CPU Idle until next arrival
      let nextArrivals = list.filter(p => p.remaining > 0);
      if (nextArrivals.length > 0) {
        let minArrival = Math.min(...nextArrivals.map(p => p.arrival));
        if (lastPid === 'IDLE') {
          // Merge idle blocks
          currentTime = minArrival;
        } else {
          blockStart = currentTime;
          currentTime = minArrival;
          lastPid = 'IDLE';
        }
        continue;
      }
      break;
    }

    // Sort by remaining burst time
    available.sort((a, b) => a.remaining - b.remaining);
    let job = available[0];

    if (job.pid !== lastPid) {
      if (lastPid !== null) {
        timeline.push({ pid: lastPid, start: blockStart, end: currentTime });
      }
      blockStart = currentTime;
      lastPid = job.pid;
    }

    // Run for 1s slice
    job.remaining--;
    currentTime++;

    if (job.remaining === 0) {
      completed++;
      const original = processes.find(op => op.pid === job.pid);
      original.completion = currentTime;
      original.turnaround = original.completion - original.arrival;
      original.waiting = original.turnaround - original.burst;
    }
  }

  if (lastPid !== null) {
    timeline.push({ pid: lastPid, start: blockStart, end: currentTime });
  }

  return timeline;
}

// Calculate Priority (Non-preemptive)
function runPriority() {
  let list = JSON.parse(JSON.stringify(processes));
  let currentTime = 0;
  let timeline = [];
  let completed = 0;
  const total = list.length;

  while (completed < total) {
    let available = list.filter(p => p.arrival <= currentTime && p.completion === undefined);

    if (available.length === 0) {
      let nextArrivals = list.filter(p => p.completion === undefined);
      if (nextArrivals.length > 0) {
        let minArrival = Math.min(...nextArrivals.map(p => p.arrival));
        timeline.push({ pid: 'IDLE', start: currentTime, end: minArrival, color: 'rgba(255,255,255,0.05)' });
        currentTime = minArrival;
        continue;
      }
      break;
    }

    // Pick highest priority (Lower priority number = higher priority)
    available.sort((a, b) => a.priority - b.priority);
    let job = available[0];

    const start = currentTime;
    currentTime += job.burst;
    timeline.push({ pid: job.pid, start, end: currentTime });
    job.completion = currentTime;
    completed++;

    const original = processes.find(op => op.pid === job.pid);
    original.completion = currentTime;
    original.turnaround = original.completion - original.arrival;
    original.waiting = original.turnaround - original.burst;

    const tempIndex = list.findIndex(p => p.pid === job.pid);
    list[tempIndex].completion = currentTime;
  }

  return timeline;
}

// Calculate Round Robin (RR)
function runRoundRobin() {
  const quantum = parseInt(timeQuantum.value);
  let list = JSON.parse(JSON.stringify(processes));
  list.sort((a, b) => a.arrival - b.arrival);
  list.forEach(p => p.remaining = p.burst);

  let currentTime = 0;
  let timeline = [];
  let queue = [];
  let completed = 0;
  const total = list.length;
  
  // Track processes loaded in queue
  let inQueue = new Set();

  // Helper to load newly arrived jobs into RR ready queue
  function queueNewArrivals() {
    list.forEach(p => {
      if (p.arrival <= currentTime && p.remaining > 0 && !inQueue.has(p.pid)) {
        queue.push(p);
        inQueue.add(p.pid);
      }
    });
  }

  currentTime = Math.min(...list.map(p => p.arrival));
  if (currentTime > 0) {
    timeline.push({ pid: 'IDLE', start: 0, end: currentTime, color: 'rgba(255,255,255,0.05)' });
  }

  queueNewArrivals();

  while (completed < total) {
    if (queue.length === 0) {
      // Find next arrival
      const remainingJobs = list.filter(p => p.remaining > 0);
      if (remainingJobs.length > 0) {
        const nextArrival = Math.min(...remainingJobs.map(p => p.arrival));
        timeline.push({ pid: 'IDLE', start: currentTime, end: nextArrival, color: 'rgba(255,255,255,0.05)' });
        currentTime = nextArrival;
        queueNewArrivals();
        continue;
      }
      break;
    }

    let job = queue.shift();
    const slice = Math.min(quantum, job.remaining);
    
    const start = currentTime;
    currentTime += slice;
    job.remaining -= slice;

    timeline.push({ pid: job.pid, start, end: currentTime });

    // Load any jobs that arrived while this one ran
    queueNewArrivals();

    if (job.remaining > 0) {
      // Put back in queue line
      queue.push(job);
    } else {
      completed++;
      const original = processes.find(op => op.pid === job.pid);
      original.completion = currentTime;
      original.turnaround = original.completion - original.arrival;
      original.waiting = original.turnaround - original.burst;
    }
  }

  return timeline;
}

// =========================================================
//  🎬 SIMULATOR RUNNER & ANIMATION ENGINE
// =========================================================

async function startSimulation() {
  if (processes.length === 0) return;
  
  clearInterval(simTimer);
  
  // 1. Calculate the final schedule timeline
  const algo = algoSelect.value;
  let timeline = [];

  if      (algo === 'fcfs')     timeline = runFCFS();
  else if (algo === 'sjf')      timeline = runSJF();
  else if (algo === 'srtf')     timeline = runSRTF();
  else if (algo === 'priority') timeline = runPriority();
  else if (algo === 'rr')       timeline = runRoundRobin();

  // 2. Clear visual containers
  ganttChart.innerHTML = '';
  readyQueue.innerHTML = '';
  
  // 3. Animate CPU clock and Gantt charts ticks
  let tick = 0;
  const maxTime = timeline[timeline.length - 1].end;

  cpuCore.classList.add('active');

  simTimer = setInterval(() => {
    clockVal.textContent = tick;

    // Check what is currently in CPU core
    const activeBlock = timeline.find(b => tick >= b.start && tick < b.end);
    if (activeBlock) {
      activeProcId.textContent = activeBlock.pid;
      activeProcTime.textContent = `${activeBlock.start}s - ${activeBlock.end}s`;
      
      // Highlight row currently inside CPU core
      renderProcessesTable(activeBlock.pid);
    } else {
      activeProcId.textContent = 'IDLE';
      activeProcTime.textContent = '—';
      renderProcessesTable(null);
    }

    // Check processes arrived but not yet completed (Simulated Ready Queue)
    const waitingList = processes.filter(p => p.arrival <= tick && (p.completion === undefined || p.completion > tick));
    const activePid = activeBlock ? activeBlock.pid : null;
    
    // Render Ready Queue cards
    readyQueue.innerHTML = '';
    waitingList.forEach(p => {
      if (p.pid !== activePid) {
        const card = document.createElement('div');
        card.className = 'queue-card';
        card.innerHTML = `
          <div class="q-pid">${p.pid}</div>
          <div class="q-burst">${p.burst}s left</div>
        `;
        readyQueue.appendChild(card);
      }
    });

    // Append Gantt block if a slice completes
    const blockEndIndex = timeline.findIndex(b => b.end === tick + 1);
    if (blockEndIndex !== -1) {
      const block = timeline[blockEndIndex];
      const duration = block.end - block.start;
      
      const blockDiv = document.createElement('div');
      blockDiv.className = 'gantt-block';
      blockDiv.style.width = `${duration * 28}px`; // scale width
      
      // Grab distinct color based on process index
      const colorIdx = block.pid === 'IDLE' ? -1 : processes.findIndex(p => p.pid === block.pid);
      blockDiv.style.backgroundColor = colorIdx === -1 ? 'rgba(255,255,255,0.06)' : colorPalette[colorIdx % colorPalette.length];
      if (colorIdx === -1) blockDiv.style.color = 'var(--text-muted)';
      
      blockDiv.innerHTML = `
        <span>${block.pid}</span>
        <span class="block-time start">${block.start}</span>
        <span class="block-time end">${block.end}</span>
      `;
      ganttChart.appendChild(blockDiv);
    }

    tick++;

    if (tick > maxTime) {
      clearInterval(simTimer);
      cpuCore.classList.remove('active');
      activeProcId.textContent = 'COMPLETE';
      activeProcTime.textContent = '—';
      readyQueue.innerHTML = '';
      
      // Final metrics calculations
      calculateAvgSummary();
      renderProcessesTable(null);
    }
  }, 1000); // 1-second ticks
}

// Calculate turnaround and waiting averages
function calculateAvgSummary() {
  const total = processes.length;
  const sumTAT = processes.reduce((acc, p) => acc + p.turnaround, 0);
  const sumWT = processes.reduce((acc, p) => acc + p.waiting, 0);

  attVal.textContent = `${(sumTAT / total).toFixed(2)}s`;
  awtVal.textContent = `${(sumWT / total).toFixed(2)}s`;
}

// Reset stats tables
function clearSimulation() {
  clearInterval(simTimer);
  processes = [];
  pidCounter = 1;
  clockVal.textContent = '0';
  activeProcId.textContent = 'IDLE';
  activeProcTime.textContent = '—';
  ganttChart.innerHTML = '';
  readyQueue.innerHTML = '';
  attVal.textContent = '0.00s';
  awtVal.textContent = '0.00s';
  renderProcessesTable();
}

// Event Listeners
function setupEventListeners() {
  algoSelect.addEventListener('change', () => {
    handleAlgoChange();
    clearSimulation();
  });

  // Submit process forms
  processForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const arrival = parseInt(arrivalInput.value);
    const burst = parseInt(burstInput.value);
    const priority = parseInt(priorityInput.value);

    processes.push({
      pid: `P${pidCounter++}`,
      arrival,
      burst,
      priority
    });

    renderProcessesTable();
    arrivalInput.value = '0';
    burstInput.value = '4';
  });

  startBtn.addEventListener('click', startSimulation);
  clearBtn.addEventListener('click', clearSimulation);

  // Preset button loaders
  preset1Btn.addEventListener('click', () => {
    clearSimulation();
    loadPreset('A');
  });

  preset2Btn.addEventListener('click', () => {
    clearSimulation();
    loadPreset('B');
  });
}
