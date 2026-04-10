const PLAN = {
  1:{name:'Month 1',sub:'Rebuilding Foundation',
    days:[
      {day:'Day 1',title:'Chest & Triceps',color:'badge-accent',exercises:['Bench Press 3×10','Incline DB Press 3×10','Push-ups 3×15','Tricep Pushdowns 3×12']},
      {day:'Day 2',title:'Back & Biceps',color:'badge-cyan',exercises:['Lat Pulldowns 3×12','Seated Rows 3×12','DB Rows 3×10','Bicep Curls 3×12']},
      {day:'Day 3',title:'Rest / Light Jog',color:'badge-rest',exercises:['10–15 min easy jog','Full body stretching']},
      {day:'Day 4',title:'Shoulders & Abs',color:'badge-purple',exercises:['DB Shoulder Press 3×12','Lateral Raises 3×15','Plank 3×45s','Crunches 3×20']},
      {day:'Day 5',title:'Legs',color:'badge-accent',exercises:['Squats 3×12','Leg Press 3×15','Hamstring Curls 3×12','Calf Raises 3×20']},
      {day:'Day 6',title:'Light Jog / Sports',color:'badge-rest',exercises:['15–20 min jog or sports activity']},
      {day:'Day 7',title:'Full Rest',color:'badge-rest',exercises:['Rest & Recovery','Light walking optional']},
    ]},
  2:{name:'Month 2',sub:'Strength & Growth',
    days:[
      {day:'Day 1',title:'Chest & Triceps',color:'badge-accent',exercises:['Incline Bench 4×8','Flat DB Press 3×10','Dips 3×12','Cable Pushdown 3×15']},
      {day:'Day 2',title:'Back & Biceps',color:'badge-cyan',exercises:['Deadlift (light) 3×8','Pull-ups 3×8','Barbell Row 3×10','Hammer Curls 3×12']},
      {day:'Day 3',title:'Legs',color:'badge-purple',exercises:['Squats 4×10','Leg Press 4×12','Lunges 3×12','Leg Curl 3×12']},
      {day:'Day 4',title:'Shoulders',color:'badge-accent',exercises:['OHP 4×8','Arnold Press 3×10','Face Pulls 3×15','Shrugs 3×15']},
      {day:'Day 5',title:'Arms & Abs',color:'badge-cyan',exercises:['Barbell Curl 4×10','Skull Crushers 3×10','Hanging Leg Raise 3×15','Ab Wheel 3×12']},
      {day:'Day 6',title:'Light Running',color:'badge-rest',exercises:['15–20 min jog']},
      {day:'Day 7',title:'Rest',color:'badge-rest',exercises:['Rest & Recovery']},
    ]},
  3:{name:'Month 3',sub:'Physique Development',
    days:[
      {day:'Day 1',title:'Chest (Supersets)',color:'badge-accent',exercises:['Bench + Flyes superset 4×10','Incline Press 4×10','Push-ups to failure','Cable Crossovers 3×15']},
      {day:'Day 2',title:'Back (Drop Sets)',color:'badge-cyan',exercises:['Pull-ups 4×8','Weighted Row drop set','Lat Pulldown 4×10','Face Pulls 3×15']},
      {day:'Day 3',title:'Legs (Volume)',color:'badge-purple',exercises:['Squat 5×8','Romanian DL 4×10','Leg Extension 4×12','Standing Calf Raise 5×20']},
      {day:'Day 4',title:'Shoulders',color:'badge-accent',exercises:['OHP 4×8','Superset: Lateral + Front Raise','Bent-over Raise 3×15','Upright Row 3×12']},
      {day:'Day 5',title:'Arms & Abs',color:'badge-cyan',exercises:['21s Curls 3 sets','Close-grip Bench 4×10','Plank variations 3×60s','Dragon Flag 3×8']},
      {day:'Day 6',title:'Run 20–25 min',color:'badge-rest',exercises:['20–25 min moderate pace run']},
      {day:'Day 7',title:'Rest',color:'badge-rest',exercises:['Rest & Recovery']},
    ]},
  4:{name:'Month 4',sub:'Conditioning Peak',
    days:[
      {day:'Day 1',title:'Chest (Peak)',color:'badge-accent',exercises:['Bench Press 5×5','Weighted Dips 4×8','Incline Flyes 3×12','Cable Crossover 3×15']},
      {day:'Day 2',title:'Back (Peak)',color:'badge-cyan',exercises:['Deadlift 4×5','Weighted Pull-ups 4×6','Bent-over Row 4×8','Farmer Carry 3×30m']},
      {day:'Day 3',title:'Legs (Peak)',color:'badge-purple',exercises:['Squat 5×5','Bulgarian Split Squat 3×10','Nordic Curl 3×8','Box Jump 3×10']},
      {day:'Day 4',title:'Shoulders (Peak)',color:'badge-accent',exercises:['OHP 5×5','Lateral Raise 4×15','Arnold Press 3×10','Upright Row 3×12']},
      {day:'Day 5',title:'Arms & Core',color:'badge-cyan',exercises:['Barbell Curl 4×8','Tricep Dips 4×12','Advanced Core Circuit','Dragon Flag 3×10']},
      {day:'Day 6',title:'Run 3–5 km',color:'badge-rest',exercises:['3–5 km steady run']},
      {day:'Day 7',title:'Active Recovery',color:'badge-rest',exercises:['Light walk or yoga session']},
    ]},
};

let state = {
  logs: [],
  startWeight: 47,
  targetWeight: 56.5,
  currentMonth: 1
};

let workoutStatus = null;
let wChart, rChart, cChart;

function loadState() {
  try {
    const s = localStorage.getItem('fitTransform');
    if (s) Object.assign(state, JSON.parse(s));
  } catch(e) {}
}

function saveState() {
  try { localStorage.setItem('fitTransform', JSON.stringify(state)); } catch(e) {}
}

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

function getTodayLog() {
  return state.logs.find(l => l.date === getTodayKey());
}

function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (btn) btn.classList.add('active');
  if (id === 'plan') renderPlan();
  if (id === 'progress') renderProgress();
  if (id === 'dash') renderDash();
}

function calcStreak() {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 120; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const l = state.logs.find(x => x.date === key);
    if (l && (l.workout === 'done' || l.workout === 'rest')) streak++;
    else if (i > 0) break;
  }
  return streak;
}

function renderDash() {
  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-US', {weekday:'long',month:'long',day:'numeric'});
  const log = getTodayLog();
  const w = log ? log.weight : state.startWeight;
  document.getElementById('dash-weight').textContent = w.toFixed(1);
  document.getElementById('current-weight-tag') && (document.getElementById('current-weight-tag').textContent = w.toFixed(1) + ' kg');

  const gained = w - state.startWeight;
  const total = state.targetWeight - state.startWeight;
  const pct = Math.min(100, Math.max(0, (gained / total) * 100));
  document.getElementById('dash-prog-fill').style.width = pct.toFixed(0) + '%';
  document.getElementById('prog-pct').textContent = pct.toFixed(0) + '% to goal';
  document.getElementById('dash-to-goal').textContent = (state.targetWeight - w).toFixed(1) + ' kg to target · Keep pushing';

  document.getElementById('streak-val').textContent = calcStreak();
  document.getElementById('workouts-done').textContent = state.logs.filter(l => l.workout === 'done').length;
  document.getElementById('run-today').textContent = (log ? log.run || 0 : 0).toFixed(1) + ' km';
  document.getElementById('cal-today').textContent = log ? log.calories || 0 : 0;

  const dots = document.getElementById('week-dots');
  dots.innerHTML = '';
  const days = ['M','T','W','T','F','S','S'];
  const today = new Date();
  const dayOfWeek = (today.getDay() + 6) % 7;
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - (dayOfWeek - i));
    const key = d.toISOString().split('T')[0];
    const l = state.logs.find(x => x.date === key);
    const dot = document.createElement('div');
    dot.className = 'streak-dot' + (l && l.workout === 'done' ? ' done' : '') + (i === dayOfWeek ? ' today' : '');
    dot.textContent = days[i];
    dots.appendChild(dot);
  }

  const month = state.currentMonth || 1;
  const plan = PLAN[month];
  const dIdx = (new Date().getDay() + 6) % 7;
  const todayPlan = plan.days[dIdx];
  document.getElementById('today-workout').textContent = todayPlan.title;
  document.getElementById('today-phase').textContent = 'Month ' + month;
  const cardios = {1:'10–15 min light jog',2:'15–20 min jog',3:'20–25 min run',4:'3–5 km run'};
  document.getElementById('today-cardio').textContent = 'Cardio: ' + cardios[month];
}

function renderPlan() {
  const tabs = document.getElementById('phase-tabs');
  const content = document.getElementById('plan-content');
  tabs.innerHTML = '';
  [1,2,3,4].forEach(m => {
    const t = document.createElement('button');
    t.className = 'phase-tab' + (m === state.currentMonth ? ' active' : '');
    t.textContent = PLAN[m].name;
    t.onclick = () => { state.currentMonth = m; saveState(); renderPlan(); };
    tabs.appendChild(t);
  });
  const plan = PLAN[state.currentMonth];
  content.innerHTML = '';
  const info = document.createElement('div');
  info.className = 'card';
  info.innerHTML = `<div style="font-family:var(--font-display);font-size:18px;font-weight:800;margin-bottom:4px">${plan.name}</div><div style="font-size:13px;color:var(--text2)">${plan.sub}</div>`;
  content.appendChild(info);
  plan.days.forEach(d => {
    const div = document.createElement('div');
    div.className = 'workout-day';
    div.innerHTML = `<div class="workout-day-header"><div class="workout-day-title">${d.day} · ${d.title}</div><span class="badge ${d.color}">${d.day}</span></div>
    <ul class="exercise-list">${d.exercises.map(e => `<li class="exercise-item"><div class="exercise-dot"></div><span>${e}</span></li>`).join('')}</ul>`;
    content.appendChild(div);
  });
}

function renderProgress() {
  const curW = parseFloat(document.getElementById('dash-weight').textContent) || state.startWeight;
  const gained = curW - state.startWeight;
  const rem = state.targetWeight - curW;
  document.getElementById('gained-val').textContent = gained.toFixed(1) + ' kg';
  document.getElementById('remaining-val').textContent = Math.max(0, rem).toFixed(1) + ' kg';
  document.getElementById('days-in-val').textContent = Math.max(1, state.logs.length);
  document.getElementById('current-weight-tag').textContent = curW.toFixed(1) + ' kg';

  const logs = state.logs.slice(-30);
  const wLabels = logs.length ? logs.map(l => l.date.slice(5)) : [getTodayKey().slice(5)];
  const wData = logs.length ? logs.map(l => l.weight || state.startWeight) : [state.startWeight];
  const runData = logs.length ? logs.map(l => l.run || 0) : [0];

  if (wChart) wChart.destroy();
  wChart = new Chart(document.getElementById('weightChart'), {
    type: 'line',
    data: {labels: wLabels, datasets: [
      {label:'Weight',data:wData,borderColor:'#c8ff00',backgroundColor:'rgba(200,255,0,0.07)',pointBackgroundColor:'#c8ff00',tension:0.4,fill:true,pointRadius:3},
      {label:'Target',data:wLabels.map(()=>state.targetWeight),borderColor:'rgba(124,58,237,0.4)',borderDash:[4,4],pointRadius:0,fill:false}
    ]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#9999bb',font:{size:10},maxTicksLimit:6},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{ticks:{color:'#9999bb',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'},min:44}}}
  });

  if (rChart) rChart.destroy();
  rChart = new Chart(document.getElementById('runChart'), {
    type: 'bar',
    data: {labels: wLabels, datasets: [{label:'km',data:runData,backgroundColor:'rgba(6,182,212,0.6)',borderRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#9999bb',font:{size:10},maxTicksLimit:6},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{ticks:{color:'#9999bb',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}}}}
  });

  const weekData = [], weekLabels = [];
  for (let w = 0; w < 8; w++) {
    const start = new Date();
    start.setDate(start.getDate() - (7 * (7 - w)));
    let count = 0;
    for (let d = 0; d < 7; d++) {
      const dd = new Date(start);
      dd.setDate(dd.getDate() + d);
      const key = dd.toISOString().split('T')[0];
      if (state.logs.find(l => l.date === key && l.workout === 'done')) count++;
    }
    weekData.push(count);
    weekLabels.push('Wk ' + (w + 1));
  }
  if (cChart) cChart.destroy();
  cChart = new Chart(document.getElementById('consistencyChart'), {
    type: 'bar',
    data: {labels: weekLabels, datasets: [{label:'Sessions',data:weekData,
      backgroundColor: weekData.map(v => v >= 5 ? 'rgba(200,255,0,0.7)' : v >= 3 ? 'rgba(124,58,237,0.6)' : 'rgba(255,100,100,0.4)'),
      borderRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:'#9999bb',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{max:7,ticks:{color:'#9999bb',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}}}}
  });
}

function toggleWorkout(v) {
  workoutStatus = v;
  ['done','skip','rest'].forEach(x => {
    document.getElementById('btn-' + x).classList.toggle('selected', x === v);
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function saveLog() {
  const w = parseFloat(document.getElementById('inp-weight').value) || null;
  const run = parseFloat(document.getElementById('inp-run').value) || 0;
  const cal = parseInt(document.getElementById('inp-cal').value) || 0;
  const protein = parseInt(document.getElementById('inp-protein').value) || 0;
  const notes = document.getElementById('inp-notes').value;

  const key = getTodayKey();
  state.logs = state.logs.filter(l => l.date !== key);
  state.logs.push({date:key, weight:w||state.startWeight, run, calories:cal, protein, workout:workoutStatus||'rest', notes});
  state.logs.sort((a,b) => a.date.localeCompare(b.date));
  saveState();

  showToast('Progress saved! 💪');

  document.getElementById('inp-weight').value = '';
  document.getElementById('inp-run').value = '';
  document.getElementById('inp-cal').value = '';
  document.getElementById('inp-protein').value = '';
  document.getElementById('inp-notes').value = '';
  workoutStatus = null;
  ['done','skip','rest'].forEach(x => document.getElementById('btn-' + x).classList.remove('selected'));

  renderDash();
  showPage('dash', document.querySelectorAll('.nav-btn')[0]);
}

// Service worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

loadState();
renderDash();
