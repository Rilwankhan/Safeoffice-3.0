/* ═══════════════════════════════════════════════════════
   SAFEOFFICE — Enterprise Security Platform
   app.js
═══════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════════════
//  DATA STORE
// ═══════════════════════════════════════════════════════
const CREDENTIALS = { username: 'Safeoffice', password: 'Safeoffice2023' };

const EMPLOYEES = [
  { id:1, name:'James Morrison', dept:'Finance',     score:87, risk:'CRITICAL', color:'var(--red)',    init:'JM', avatar:'linear-gradient(135deg,#ff3a3a,#cc2222)',  devices:3, logins:8, files:847, lastSeen:'2 min ago',  ip:'192.168.1.45', location:'New York', status:'FLAGGED' },
  { id:2, name:'Rachel Chen',    dept:'IT',          score:72, risk:'HIGH',     color:'var(--orange)', init:'RC', avatar:'linear-gradient(135deg,#ff8c00,#cc7000)',  devices:2, logins:4, files:23,  lastSeen:'18 min ago', ip:'10.0.2.33',    location:'London',   status:'INVESTIGATING' },
  { id:3, name:'Amit Patel',     dept:'Legal',       score:68, risk:'HIGH',     color:'var(--orange)', init:'AP', avatar:'linear-gradient(135deg,#ffd700,#cc9900)',  devices:1, logins:2, files:12,  lastSeen:'31 min ago', ip:'172.16.0.8',   location:'Mumbai',   status:'MONITORING' },
  { id:4, name:'Karen Williams', dept:'HR',          score:41, risk:'MEDIUM',   color:'var(--yellow)', init:'KW', avatar:'linear-gradient(135deg,#00d4ff,#0099cc)',  devices:2, logins:3, files:7,   lastSeen:'1 hr ago',   ip:'10.0.5.12',    location:'Berlin',   status:'MONITORING' },
  { id:5, name:'Miguel Torres',  dept:'Engineering', score:18, risk:'LOW',      color:'var(--green)',  init:'MT', avatar:'linear-gradient(135deg,#00e676,#00b359)',  devices:2, logins:2, files:4,   lastSeen:'2 hr ago',   ip:'10.1.2.7',     location:'Austin',   status:'SAFE' },
];

const ALERTS = [
  { sev:'CRITICAL', type:'Mass file download — 847 files',      emp:'J. Morrison', dept:'Finance',     time:'2 min ago',  status:'ACTIVE' },
  { sev:'HIGH',     type:'After-hours login detected',          emp:'R. Chen',     dept:'IT',          time:'18 min ago', status:'ACTIVE' },
  { sev:'HIGH',     type:'USB device connected',                emp:'A. Patel',    dept:'Legal',       time:'31 min ago', status:'INVESTIGATING' },
  { sev:'MEDIUM',   type:'Unusual application sequence',        emp:'K. Williams', dept:'HR',          time:'1 hr ago',   status:'MONITORING' },
  { sev:'MEDIUM',   type:'Excessive clipboard activity',        emp:'M. Torres',   dept:'Engineering', time:'2 hr ago',   status:'MONITORING' },
  { sev:'LOW',      type:'New browser extension installed',     emp:'S. Lee',      dept:'Marketing',   time:'3 hr ago',   status:'RESOLVED' },
  { sev:'LOW',      type:'VPN disconnect loop',                 emp:'D. Kumar',    dept:'Sales',       time:'4 hr ago',   status:'RESOLVED' },
  { sev:'LOW',      type:'Off-network file access attempt',     emp:'B. Jackson',  dept:'Operations',  time:'5 hr ago',   status:'RESOLVED' },
];

const LOG_EVENTS = [
  { time:'14:45:22', type:'FILE', msg:'J.Morrison — read /Finance/Q4_Budget.xlsx (4.2MB)',              lvl:'warn' },
  { time:'14:44:11', type:'AUTH', msg:'R.Chen — login from 10.0.2.33 (London, UK)',                    lvl:'ok' },
  { time:'14:43:55', type:'USB',  msg:'A.Patel — USB device SanDisk 32GB connected at WS-LEG-0011',    lvl:'crit' },
  { time:'14:42:30', type:'NET',  msg:'J.Morrison — outbound to dropbox.com blocked by DLP',           lvl:'crit' },
  { time:'14:41:18', type:'FILE', msg:'K.Williams — delete /HR/Terminated_Q3.csv',                     lvl:'warn' },
  { time:'14:40:07', type:'AUTH', msg:'Unknown IP 45.33.2.11 — login attempt blocked (3 fails)',        lvl:'crit' },
  { time:'14:39:44', type:'NET',  msg:'M.Torres — DNS query suspicious-cdn-node.io flagged',           lvl:'warn' },
  { time:'14:38:22', type:'RISK', msg:'J.Morrison — risk score elevated to 87 (threshold: 60)',         lvl:'crit' },
  { time:'14:37:10', type:'FILE', msg:'R.Chen — access /IT/Admin/Passwords.txt BLOCKED',               lvl:'crit' },
  { time:'14:36:05', type:'AUTH', msg:'S.Kumar — MFA challenge completed successfully',                 lvl:'ok' },
];

const THREATS = [
  { sev:'CRITICAL', title:'Insider Threat — Data Exfiltration',      desc:'James Morrison attempting mass file download + USB transfer. 847 files accessed in 8 minutes.',    user:'J. Morrison', dept:'Finance',     time:'11:22 AM', ai:94.2 },
  { sev:'CRITICAL', title:'Ransomware Behavior Detected',             desc:'Rapid sequential file encryption pattern detected on endpoint WS-ENG-0044. Process: svhost32.exe', user:'M. Torres',   dept:'Engineering', time:'11:18 AM', ai:87.1 },
  { sev:'HIGH',     title:'After-Hours Unauthorized Access',          desc:'Login from unrecognized device at 02:34 AM. No MFA completed. Geo anomaly: Vietnam.',               user:'R. Chen',     dept:'IT',          time:'02:34 AM', ai:76.4 },
  { sev:'HIGH',     title:'Suspicious USB Data Transfer',             desc:'14.3GB transferred to removable media in under 4 minutes. File types: .pdf, .xlsx, .docx',          user:'A. Patel',    dept:'Legal',       time:'09:23 AM', ai:71.9 },
  { sev:'HIGH',     title:'Privilege Escalation Attempt',             desc:'User attempted to access admin API endpoints 23 times. Automated block enforced.',                   user:'Unknown',     dept:'—',           time:'08:45 AM', ai:68.3 },
  { sev:'MEDIUM',   title:'Multiple Failed Login Attempts',           desc:'12 failed attempts in 4 minutes. Account temporarily locked. Possible brute force.',                 user:'D. Kumar',    dept:'Sales',       time:'Yesterday', ai:52.1 },
  { sev:'MEDIUM',   title:'Abnormal File Download Volume',            desc:'3x above baseline file download volume. Spread across 14 different folders.',                         user:'K. Williams', dept:'HR',          time:'Yesterday', ai:48.7 },
];

const TATTOO_DATA = [
  { file:'Q4_Report.xlsx',     recipient:'ext@gmail.com',      time:'14:22:11', id:'NFT-00847-A2F', status:'TATTOOED' },
  { file:'Payroll_2024.xlsx',  recipient:'vendor@acme.com',    time:'13:45:02', id:'NFT-00846-B7C', status:'TATTOOED' },
  { file:'Contract_Draft.docx',recipient:'legal@partner.com',  time:'12:31:55', id:'NFT-00845-C1D', status:'RETRIEVED' },
  { file:'Budget_Final.xlsx',  recipient:'unknown',            time:'11:27:33', id:'NFT-00844-D4E', status:'MATCH' },
  { file:'Strategy_2025.pptx', recipient:'board@company.com',  time:'10:15:44', id:'NFT-00843-E8F', status:'TATTOOED' },
  { file:'HR_Database.csv',    recipient:'BLOCKED',            time:'09:55:12', id:'NFT-00842-F2G', status:'BLOCKED' },
];

const CLIPBOARD_DATA = [
  { time:'14:45:22', app:'📊 Excel',    type:'TEXT',       size:'2.4 KB', sens:'SENSITIVE', status:'AUTO-PURGED', user:'J.Morrison' },
  { time:'14:38:11', app:'🌐 Chrome',   type:'URL',        size:'0.1 KB', sens:'SAFE',      status:'AUTO-PURGED', user:'K.Williams' },
  { time:'14:31:05', app:'🔐 Pass Mgr', type:'CREDENTIAL', size:'0.3 KB', sens:'SENSITIVE', status:'AUTO-PURGED', user:'R.Chen' },
  { time:'14:22:44', app:'📧 Outlook',  type:'TEXT',       size:'5.2 KB', sens:'SAFE',      status:'AUTO-PURGED', user:'M.Torres' },
  { time:'14:15:33', app:'💻 Terminal', type:'API KEY',    size:'0.2 KB', sens:'SENSITIVE', status:'AUTO-PURGED', user:'J.Morrison' },
  { time:'14:08:17', app:'📝 Word',     type:'FILE PATH',  size:'0.1 KB', sens:'SAFE',      status:'AUTO-PURGED', user:'A.Patel' },
  { time:'14:01:09', app:'🌐 Chrome',   type:'SSN PATTERN',size:'0.1 KB', sens:'SENSITIVE', status:'AUTO-PURGED', user:'J.Morrison' },
];

const RBAC_ROLES = [
  { role:'SOC Analyst',        users:12, level:'FULL READ + RESPOND', modules:'All 7 Modules',               reviewed:'Jan 15 2025' },
  { role:'CISO',               users:2,  level:'FULL ADMINISTRATOR',  modules:'All + Admin',                 reviewed:'Jan 15 2025' },
  { role:'IT Administrator',   users:8,  level:'PARTIAL ACCESS',      modules:'Dashboard, Threat, Admin',    reviewed:'Dec 2024' },
  { role:'HR Department',      users:5,  level:'ANONYMIZED ONLY',     modules:'Reports (anonymized)',         reviewed:'Nov 2024' },
  { role:'Compliance Officer', users:3,  level:'REPORTS ONLY',        modules:'Reports, Analytics (read-only)', reviewed:'Jan 2025' },
];

const THRESHOLDS = [
  { name:'Alert Trigger Threshold',   val:60, desc:'Risk alerts generated when score exceeds this value',        min:1,  max:100, modified:'Jan 15 2025' },
  { name:'Auto-Isolation Trigger',    val:85, desc:'Device isolated from network when score exceeds this',       min:50, max:100, modified:'Jan 22 2025' },
  { name:'Account Suspension',        val:90, desc:'User account auto-suspended above this score',               min:60, max:100, modified:'Dec 10 2024' },
  { name:'File Shadow Activation',    val:70, desc:'Shadow vault begins recording above this score',             min:30, max:100, modified:'Feb 01 2025' },
  { name:'Clipboard Purge Sensitivity',val:45, desc:'Sensitivity for detecting/purging clipboard content',       min:1,  max:100, modified:'Feb 15 2025' },
];

const ADMIN_MONITORS = [
  { icon:'🖥', name:'Application Monitoring',    desc:'Tracks app launch and usage patterns',      on:true },
  { icon:'🌐', name:'Network Traffic Analysis',  desc:'Monitors connection destinations',          on:true },
  { icon:'📋', name:'Clipboard Surveillance',    desc:'Detects sensitive clipboard content',       on:true },
  { icon:'🔌', name:'USB Device Tracking',       desc:'Alerts on removable media connection',      on:true },
  { icon:'🖨', name:'Print Job Monitoring',      desc:'Logs all print activity',                  on:true },
  { icon:'🔍', name:'Browser Activity',          desc:'Tracks web navigation metadata',            on:true },
  { icon:'📁', name:'File Operation Tracking',   desc:'Monitors file read, write, delete',         on:true },
  { icon:'🔐', name:'Login Auth Monitoring',     desc:'Tracks all authentication events',          on:true },
  { icon:'📧', name:'Email Metadata Analysis',   desc:'Monitors email sending patterns',           on:true },
  { icon:'☁',  name:'Cloud Upload Detection',    desc:'Blocks unauthorized cloud uploads',         on:true },
];

const DLP_RULES = [
  { name:'PII Detection',       count:312, label:'events blocked' },
  { name:'Credit Card Numbers', count:47,  label:'patterns detected' },
  { name:'SSN Patterns',        count:23,  label:'occurrences blocked' },
  { name:'API Keys / Secrets',  count:89,  label:'exposures stopped' },
  { name:'Source Code',         count:156, label:'exfil attempts' },
  { name:'Medical Records',     count:8,   label:'violations flagged' },
  { name:'Financial Data',      count:201, label:'transfers blocked' },
  { name:'Password Patterns',   count:34,  label:'detected' },
  { name:'Passport Numbers',    count:12,  label:'blocked' },
];

const VAULT_DATA = [
  { path:'/Finance/Q4_Projections/...', status:'ACTIVE',    vault:'SV-03', user:'J.Morrison', ago:'0s' },
  { path:'/Legal/Contracts/2024/...',   status:'ACTIVE',    vault:'SV-01', user:'A.Patel',    ago:'2s' },
  { path:'/HR/Payroll/...',             status:'SYNCING',   vault:'SV-02', user:'K.Williams', ago:'5s' },
  { path:'/IT/Admin/Configs/...',       status:'ACTIVE',    vault:'SV-04', user:'R.Chen',     ago:'1s' },
  { path:'/Engineering/Source/...',     status:'COMPLETED', vault:'SV-05', user:'M.Torres',   ago:'1hr' },
];

const REPORT_CARDS_DATA = [
  { type:'WEEKLY',     title:'Security Intelligence Report',  desc:'Week of Feb 24–Mar 05, 2026',         date:'Mar 05 2026' },
  { type:'INCIDENT',   title:'INC-2024-8847 Report',          desc:'James Morrison — Insider Threat',     date:'Mar 05 2026' },
  { type:'COMPLIANCE', title:'SOC2 Type II Report',           desc:'Q1 2026 Compliance Assessment',       date:'Feb 28 2026' },
  { type:'AUDIT',      title:'Audit Trail Export',            desc:'All events — Last 30 days',           date:'Mar 05 2026' },
  { type:'WEEKLY',     title:'Employee Risk Scorecards',      desc:'892 employees — Risk distribution',   date:'Mar 04 2026' },
  { type:'COMPLIANCE', title:'GDPR Compliance Report',        desc:'Data handling & retention audit',     date:'Feb 28 2026' },
];

// ═══════════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════════
const state = {
  currentPage: 'dashboard',
  alertCount:  14,
  selectedEmp: null,
  thresholdVals: THRESHOLDS.map(t => t.val),
};

// ═══════════════════════════════════════════════════════
//  LOGIN / LOGOUT
// ═══════════════════════════════════════════════════════
function doLogin() {
  const u   = document.getElementById('login-user').value.trim();
  const p   = document.getElementById('login-pass').value.trim();
  const err = document.getElementById('login-error');

  if (!u || !p) { err.style.display = 'block'; err.textContent = '⚠ Please enter username and password.'; return; }

  if (u === CREDENTIALS.username && p === CREDENTIALS.password) {
    err.style.display = 'none';
    sessionStorage.setItem('isLoggedIn', 'true');
    const ls = document.getElementById('login-screen');
    ls.style.opacity = '0'; ls.style.transition = 'opacity 0.5s';
    setTimeout(() => {
      ls.style.display = 'none';
      document.getElementById('app').style.display = 'block';
      initApp();
    }, 500);
  } else {
    err.style.display = 'block';
    err.textContent = '⚠ Invalid credentials. Access denied.';
    document.getElementById('login-pass').value = '';
  }
}

function doLogout() {
  sessionStorage.removeItem('isLoggedIn');
  sessionStorage.removeItem('currentPage');
  document.getElementById('app').style.display = 'none';
  const ls = document.getElementById('login-screen');
  ls.style.display = 'flex'; ls.style.opacity = '1';
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  closeAllDropdowns();
}

// Password toggle
function togglePassword() {
  const passInput = document.getElementById('login-pass');
  const eyeIcon = document.getElementById('toggle-eye');
  if (passInput.type === 'password') {
    passInput.type = 'text';
    eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle><line x1="1" y1="1" x2="23" y2="23"></line>';
  } else {
    passInput.type = 'password';
    eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
  }
}

// Check session on page load
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('isLoggedIn') === 'true') {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    initApp();
    const savedPage = sessionStorage.getItem('currentPage');
    if (savedPage && savedPage !== 'dashboard') {
      navigateTo(savedPage);
    }
  }
});

// Keyboard login
document.getElementById('login-user').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('login-pass').focus(); });
document.getElementById('login-pass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

// ═══════════════════════════════════════════════════════
//  APP INIT
// ═══════════════════════════════════════════════════════
function initApp() {
  initClock();
  initAlerts();
  initNotifications();
  initEmployeeList();
  initLiveLog();
  initThreats();
  initHeatmap();
  initGeo();
  initRBAC();
  initThresholds();
  initAdminToggles();
  initDLPRules();
  initClipboardTable();
  initTattooTable();
  initVaultList();
  initDeviceList();
  initScreenshots();
  initKeystroke();
  initReportCards();
  initDeptChart();
  initWeeklyChart();
  initPulseCanvas();
  setReportGenTime();
  populateGeoDots();
  startSessionTimer();
  setTimeout(initAlertDistributionAnimation, 800);

  ['click','keydown','mousemove'].forEach(ev => {
    document.addEventListener(ev, () => {
      if (sessionSeconds < 7*60 - 10) {
        sessionSeconds = 7 * 60;
        const bar = document.getElementById('session-timer-bar');
        if (bar && sessionSeconds > 120) bar.style.display = 'none';
      }
    }, { passive: true });
  });

  setTimeout(() => showToast('System Active', 'All 15 monitoring agents online', 'success'), 1200);
  setTimeout(() => showToast('Critical Alert', 'J.Morrison: Mass file download detected', 'error'), 3500);
  setTimeout(() => showToast('AI Engine', 'Behavioral analysis running — 5 employees under watch', 'info'), 6000);

  setInterval(tickLiveLog,   3500);
  setInterval(tickLastUpdate, 3000);
  setInterval(animateRiskVal, 8000);
  setInterval(() => {
    const el = document.getElementById('currently-active');
    if (el) el.textContent = 640 + Math.floor(Math.random()*15);
  }, 5000);
}

// ═══════════════════════════════════════════════════════
//  CLOCK
// ═══════════════════════════════════════════════════════
function initClock() {
  function tick() {
    const el = document.getElementById('header-clock');
    if (el) el.textContent = new Date().toLocaleTimeString('en-US', { hour12: false });
  }
  tick();
  setInterval(tick, 1000);
}

function tickLastUpdate() {
  const el = document.getElementById('last-update');
  if (el) el.textContent = (Math.floor(Math.random() * 5) + 1) + 's ago';
}

function animateRiskVal() {
  const el = document.getElementById('org-risk-val');
  if (!el) return;
  const target = 40 + Math.floor(Math.random() * 8);
  el.textContent = target;
  el.style.color = target > 60 ? 'var(--red)' : target > 40 ? 'var(--orange)' : 'var(--yellow)';
}

// ═══════════════════════════════════════════════════════
//  ALERTS TABLE
// ═══════════════════════════════════════════════════════
function initAlerts() { renderAlerts(ALERTS); }

function renderAlerts(data) {
  const tbody = document.getElementById('alerts-tbody');
  if (!tbody) return;
  tbody.innerHTML = data.map((a, i) => `
    <tr class="alert-row-${a.sev.toLowerCase()}">
      <td><span class="sev sev-${a.sev.toLowerCase()}">${a.sev}</span></td>
      <td style="color:var(--text-primary);font-weight:500;">${a.type}</td>
      <td>${a.emp}</td>
      <td>${a.dept}</td>
      <td style="font-family:var(--font-mono);font-size:11px;">${a.time}</td>
      <td><span class="status-pill pill-${getStatusClass(a.status)}">${a.status}</span></td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="investigateAlert(${i})" style="margin-right:4px;">Investigate</button>
        <button class="btn btn-sm btn-secondary" onclick="dismissAlert(${i})">Dismiss</button>
      </td>
    </tr>
  `).join('');
}

function getStatusClass(s) {
  return s === 'ACTIVE' ? 'active' : s === 'INVESTIGATING' ? 'invest' : s === 'MONITORING' ? 'monitor' : 'resolved';
}

function filterAlerts(q) {
  if (!q) { renderAlerts(ALERTS); return; }
  renderAlerts(ALERTS.filter(a =>
    a.type.toLowerCase().includes(q.toLowerCase()) ||
    a.emp.toLowerCase().includes(q.toLowerCase()) ||
    a.dept.toLowerCase().includes(q.toLowerCase())
  ));
}

function investigateAlert(i) {
  const a = ALERTS[i];
  document.getElementById('inc-modal-title').textContent = a.type;
  document.getElementById('inc-modal-sub').textContent = `${a.emp} · ${a.dept} · ${a.time}`;
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="display:flex;gap:10px;margin-bottom:16px;">
      <span class="sev sev-${a.sev.toLowerCase()}">${a.sev}</span>
      <span class="status-pill pill-${getStatusClass(a.status)}">${a.status}</span>
    </div>
    <p style="font-size:12px;color:var(--text-secondary);margin-bottom:16px;">
      Behavioral analysis and automated response actions for this incident.
    </p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-danger btn-sm" onclick="closeModal('incident-modal');showToast('Device Isolated','${a.emp} device removed from network','error')">🛡 Isolate Device</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Account','Account suspension queued','warning')">🚫 Suspend Account</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Shadow Mode','Shadow file operation mode enabled','info')">👁 Shadow Mode</button>
      <button class="btn btn-success btn-sm" onclick="closeModal('incident-modal');showToast('Report','Incident report generated','success')">📄 Generate Report</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

function dismissAlert(i) {
  ALERTS[i].status = 'RESOLVED';
  renderAlerts(ALERTS);
  showToast('Alert Dismissed', ALERTS[i].type + ' marked resolved', 'success');
  const cnt = ALERTS.filter(a => a.status !== 'RESOLVED').length;
  state.alertCount = cnt;
  document.getElementById('alert-badge').textContent = cnt;
  document.getElementById('nav-alert-badge').textContent = cnt;
}

function exportAlerts() { showToast('Export', 'Alert data exported to alerts_report.csv', 'success'); }

// ═══════════════════════════════════════════════════════
//  NOTIFICATIONS DROPDOWN
// ═══════════════════════════════════════════════════════
function initNotifications() {
  const list = document.getElementById('notif-list');
  ALERTS.filter(a => a.status === 'ACTIVE' || a.status === 'INVESTIGATING').slice(0, 5).forEach(a => {
    list.innerHTML += `
      <div class="notif-item">
        <div class="notif-icon" style="background:${a.sev==='CRITICAL'?'rgba(255,58,58,0.1)':a.sev==='HIGH'?'rgba(255,140,0,0.1)':'rgba(255,215,0,0.1)'};">
          ${a.sev==='CRITICAL'?'🔴':a.sev==='HIGH'?'🟠':'🟡'}
        </div>
        <div class="notif-body">
          <div class="notif-title">${a.type}</div>
          <div class="notif-desc">${a.emp} · ${a.dept}</div>
          <div class="notif-time">${a.time}</div>
        </div>
      </div>`;
  });
}

function markAllRead() {
  state.alertCount = 0;
  document.getElementById('alert-badge').textContent = '0';
  document.getElementById('nav-alert-badge').textContent = '0';
  closeAllDropdowns();
  showToast('Alerts', 'All alerts marked as read', 'success');
}

// ═══════════════════════════════════════════════════════
//  EMPLOYEE INTEL
// ═══════════════════════════════════════════════════════
function initEmployeeList() { renderEmployeeList(EMPLOYEES); }

function renderEmployeeList(data) {
  const wrap = document.getElementById('emp-list-wrap');
  if (!wrap) return;
  wrap.innerHTML = `<div class="emp-list">${data.map(e => `
    <div class="emp-item ${state.selectedEmp === e.id ? 'selected' : ''}" onclick="selectEmployee(${e.id})">
      <div class="emp-avatar" style="background:${e.avatar};color:white;">${e.init}</div>
      <div class="emp-info">
        <div class="emp-name">${e.name}</div>
        <div class="emp-dept">${e.dept}</div>
      </div>
      <div>
        <div class="emp-score" style="color:${e.color};">${e.score}</div>
        <div style="font-size:9px;color:${e.color};text-align:center;">${e.risk}</div>
      </div>
    </div>`).join('')}</div>`;
}

function filterEmployees(q) {
  renderEmployeeList(EMPLOYEES.filter(e =>
    e.name.toLowerCase().includes(q.toLowerCase()) || e.dept.toLowerCase().includes(q.toLowerCase())
  ));
}

function sortEmployees(by) {
  const sorted = [...EMPLOYEES].sort((a, b) => {
    if (by === 'risk') return b.score - a.score;
    if (by === 'name') return a.name.localeCompare(b.name);
    if (by === 'dept') return a.dept.localeCompare(b.dept);
    return 0;
  });
  renderEmployeeList(sorted);
}

function selectEmployee(id) {
  state.selectedEmp = id;
  renderEmployeeList(EMPLOYEES);
  const e = EMPLOYEES.find(x => x.id === id);
  document.getElementById('emp-empty-state').style.display = 'none';
  const detail = document.getElementById('emp-detail-content');
  detail.style.display = 'block';

  const r = e.score;
  const circ = 2 * Math.PI * 42;
  const offset = circ * (1 - r / 100);
  const col = r > 70 ? 'var(--red)' : r > 40 ? 'var(--orange)' : 'var(--green)';

  detail.innerHTML = `
    <div class="card" style="margin-bottom:12px;">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
        <div style="width:56px;height:56px;border-radius:50%;background:${e.avatar};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:white;flex-shrink:0;">${e.init}</div>
        <div>
          <div style="font-size:16px;font-weight:700;color:var(--text-primary);">${e.name}</div>
          <div style="font-size:12px;color:var(--text-secondary);">${e.dept} Department</div>
          <div style="margin-top:4px;"><span class="sev sev-${e.risk.toLowerCase()}">${e.risk} RISK</span></div>
        </div>
        <div style="margin-left:auto;text-align:center;">
          <svg width="80" height="80" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(26,45,74,0.8)" stroke-width="8"/>
            <circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="8"
              stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round"
              transform="rotate(-90 50 50)" style="filter:drop-shadow(0 0 6px ${col})"/>
            <text x="50" y="46" text-anchor="middle" fill="${col}" font-size="20" font-family="Rajdhani" font-weight="700">${r}</text>
            <text x="50" y="60" text-anchor="middle" fill="#4a6080" font-size="9">/100</text>
          </svg>
        </div>
      </div>
      <div class="grid-3" style="gap:8px;margin-bottom:14px;">
        <div style="background:var(--bg-secondary);padding:10px;border-radius:3px;text-align:center;border:1px solid var(--border);">
          <div style="font-family:var(--font-head);font-size:22px;font-weight:700;color:var(--accent);">${e.devices}</div>
          <div style="font-size:10px;color:var(--text-dim);">Devices</div>
        </div>
        <div style="background:var(--bg-secondary);padding:10px;border-radius:3px;text-align:center;border:1px solid var(--border);">
          <div style="font-family:var(--font-head);font-size:22px;font-weight:700;color:var(--accent);">${e.logins}</div>
          <div style="font-size:10px;color:var(--text-dim);">Logins Today</div>
        </div>
        <div style="background:var(--bg-secondary);padding:10px;border-radius:3px;text-align:center;border:1px solid var(--border);">
          <div style="font-family:var(--font-head);font-size:22px;font-weight:700;color:${e.score>50?'var(--red)':'var(--green)'};">${e.files}</div>
          <div style="font-size:10px;color:var(--text-dim);">File Ops</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
        <div><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;"><span>Behavioral Deviation</span><span style="color:${e.color};">${e.score}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${e.score}%;background:${e.color};"></div></div></div>
        <div><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;"><span>Policy Compliance</span><span style="color:var(--green);">${100 - e.score}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${100 - e.score}%;background:var(--green);"></div></div></div>
      </div>
      <div style="font-size:10px;color:var(--text-dim);margin-bottom:10px;">IP: ${e.ip} · Location: ${e.location} · Last Seen: ${e.lastSeen}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-danger btn-sm" onclick="showToast('Isolation','${e.name} device isolated','error')">&#128737; Isolate</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Shadow Mode','Shadow mode enabled for ${e.name}','warning')">&#128065; Shadow</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Report','Employee risk report generated','success')">&#128196; Report</button>
        <button class="btn btn-sm" style="background:rgba(0,212,255,0.1);color:var(--accent);border:1px solid rgba(0,212,255,0.25);" onclick="showToast('Timeline','Activity timeline loaded','info')">&#128197; Timeline</button>
        <button class="btn btn-sm" style="background:rgba(255,140,0,0.15);color:var(--orange);border:1px solid rgba(255,140,0,0.35);font-weight:700;" onclick="holdAccess(${e.id},'${e.name}')">&#128274; Hold Access</button>
        <button class="btn btn-sm" style="background:rgba(255,58,58,0.15);color:var(--red);border:1px solid rgba(255,58,58,0.35);font-weight:700;" onclick="stopAccess(${e.id},'${e.name}')">&#128683; Stop Access</button>
      </div>
    </div>`;
}

// ═══════════════════════════════════════════════════════
//  LIVE LOG
// ═══════════════════════════════════════════════════════
function initLiveLog() {
  const log = document.getElementById('live-log');
  if (!log) return;
  LOG_EVENTS.forEach(e => addLogEntry(e));
}

function addLogEntry(e) {
  const log = document.getElementById('live-log');
  if (!log) return;
  const colors = { ok:'var(--green)', warn:'var(--orange)', crit:'var(--red)' };
  const typeColors = { FILE:'var(--accent)', AUTH:'var(--green)', NET:'var(--orange)', USB:'var(--red)', RISK:'var(--red)' };
  const div = document.createElement('div');
  div.className = 'log-entry';
  div.innerHTML = `
    <span class="log-time">${e.time}</span>
    <span class="log-type" style="color:${typeColors[e.type] || 'var(--text-secondary)'};">${e.type}</span>
    <span class="log-msg"  style="color:${colors[e.lvl]    || 'var(--text-secondary)'};">${e.msg}</span>`;
  log.insertBefore(div, log.firstChild);
  while (log.children.length > 30) log.removeChild(log.lastChild);
}

function tickLiveLog() {
  if (state.currentPage !== 'monitoring') return;
  const pool = [
    { time: new Date().toLocaleTimeString('en-US',{hour12:false}), type:'FILE', msg:'J.Morrison — accessed /Finance/Budget_Q4.xlsx',                              lvl:'warn' },
    { time: new Date().toLocaleTimeString('en-US',{hour12:false}), type:'NET',  msg:'Outbound connection to 45.33.2.11 flagged by firewall',                     lvl:'crit' },
    { time: new Date().toLocaleTimeString('en-US',{hour12:false}), type:'AUTH', msg:'R.Chen — session renewed from 10.0.2.33',                                   lvl:'ok' },
    { time: new Date().toLocaleTimeString('en-US',{hour12:false}), type:'RISK', msg:`AI engine: J.Morrison score now ${80 + Math.floor(Math.random()*18)}/100`,  lvl:'crit' },
    { time: new Date().toLocaleTimeString('en-US',{hour12:false}), type:'USB',  msg:'USB write operation: 847 files — A.Patel',                                  lvl:'crit' },
  ];
  addLogEntry(pool[Math.floor(Math.random() * pool.length)]);
}

function filterLog(type) {
  const log = document.getElementById('live-log');
  if (!log) return;
  Array.from(log.children).forEach(entry => {
    const typeEl = entry.querySelector('.log-type');
    entry.style.display = (type === 'all' || !typeEl || typeEl.textContent.trim() === type) ? 'flex' : 'none';
  });
}

function clearLog() {
  const log = document.getElementById('live-log');
  if (log) { log.innerHTML = ''; showToast('Log Cleared', 'Activity log cleared', 'info'); }
}

function exportMonitoringLog() { showToast('Export', 'Activity log exported to activity_log.csv', 'success'); }

// ═══════════════════════════════════════════════════════
//  THREATS
// ═══════════════════════════════════════════════════════
function initThreats() { renderThreats(THREATS); }

function renderThreats(data) {
  const feed = document.getElementById('threat-feed');
  if (!feed) return;
  const cols = { CRITICAL:'var(--red)', HIGH:'var(--orange)', MEDIUM:'var(--yellow)', LOW:'var(--accent)' };
  feed.innerHTML = data.map(t => `
    <div class="threat-item" style="border-left-color:${cols[t.sev]}" onclick="showThreatDetail('${t.title.replace(/'/g,"\\'").replace(/"/g,'&quot;')}')">
      <div class="threat-body">
        <div class="threat-title">${t.title}</div>
        <div class="threat-desc">${t.desc}</div>
        <div class="threat-meta">
          <span>${t.user}</span><span>${t.dept}</span><span>${t.time}</span>
          <span style="color:${cols[t.sev]};">AI: ${t.ai}%</span>
        </div>
      </div>
      <div style="flex-shrink:0;"><span class="sev sev-${t.sev.toLowerCase()}">${t.sev}</span></div>
    </div>`).join('');
}

function filterThreats(level) {
  if (level === 'all')      { renderThreats(THREATS); return; }
  if (level === 'critical') { renderThreats(THREATS.filter(t => t.sev === 'CRITICAL')); return; }
  if (level === 'high')     { renderThreats(THREATS.filter(t => t.sev === 'CRITICAL' || t.sev === 'HIGH')); return; }
}

function showThreatDetail(title) {
  const t = THREATS.find(x => x.title === title);
  if (!t) return;
  document.getElementById('inc-modal-title').textContent = t.title;
  document.getElementById('inc-modal-sub').textContent = `${t.user} · ${t.dept} · AI Confidence: ${t.ai}%`;
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="margin-bottom:16px;"><span class="sev sev-${t.sev.toLowerCase()}">${t.sev}</span></div>
    <p style="font-size:12px;color:var(--text-secondary);margin-bottom:16px;">${t.desc}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-danger btn-sm" onclick="showToast('Isolation','Device isolated from network','error')">🛡 Isolate Device</button>
      <button class="btn btn-secondary btn-sm" onclick="showToast('Suspended','Account suspended','warning')">🚫 Suspend Account</button>
      <button class="btn btn-success btn-sm" onclick="closeModal('incident-modal');showToast('Report','Incident report generated','success')">📄 Generate Report</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

function runThreatScan() {
  showToast('Threat Scan', 'Deep scan initiated across all 1,247 endpoints...', 'info');
  setTimeout(() => showToast('Scan Complete', '2 new threats detected. View Threat Feed.', 'warning'), 3000);
}

function exportThreats() { showToast('Export', 'Threat data exported to threats_report.csv', 'success'); }

// ═══════════════════════════════════════════════════════
//  HEATMAP
// ═══════════════════════════════════════════════════════
function initHeatmap() {
  const wrap = document.getElementById('heatmap-wrap');
  if (!wrap) return;
  const depts = ['Finance','IT','Legal','HR','Eng.','Mktg.','Sales','Ops.'];
  const days  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  wrap.innerHTML = depts.map(dept => `
    <div style="display:flex;align-items:center;gap:4px;margin-bottom:4px;">
      <div style="width:50px;text-align:right;font-size:10px;color:var(--text-dim);flex-shrink:0;">${dept}</div>
      <div style="display:flex;gap:4px;flex:1;">
        ${days.map(d => {
          const v = Math.floor(Math.random() * 100);
          const c = v > 80 ? 'rgba(255,58,58,0.85)' : v > 60 ? 'rgba(255,140,0,0.65)' : v > 40 ? 'rgba(255,215,0,0.5)' : v > 20 ? 'rgba(0,212,255,0.3)' : 'rgba(0,230,118,0.2)';
          return `<div class="heatmap-cell" style="background:${c};flex:1;height:20px;"><div class="heatmap-tooltip">${dept} ${d}: ${v}/100</div></div>`;
        }).join('')}
      </div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════
//  GEOLOCATION — Enhanced with click detail
// ═══════════════════════════════════════════════════════
const GEO_LOCS = [
  {x:'18%',y:'40%',color:'var(--red)',    city:'Austin, TX',    user:'J.Morrison', status:'FLAGGED',    ip:'192.168.1.45', risk:'CRITICAL', activity:'847 files accessed in 8 min'},
  {x:'52%',y:'26%',color:'var(--orange)', city:'London, UK',    user:'R.Chen',     status:'SUSPICIOUS', ip:'10.0.2.33',   risk:'HIGH',     activity:'After-hours login detected'},
  {x:'70%',y:'44%',color:'var(--orange)', city:'Mumbai, IN',    user:'A.Patel',    status:'MONITORING', ip:'172.16.0.8',  risk:'HIGH',     activity:'USB device connected'},
  {x:'55%',y:'28%',color:'var(--green)',  city:'Berlin, DE',    user:'K.Williams', status:'SAFE',       ip:'10.0.5.12',   risk:'MEDIUM',   activity:'Normal activity'},
  {x:'57%',y:'22%',color:'var(--red)',    city:'Unknown (VPN)', user:'Unknown',    status:'BLOCKED',    ip:'45.33.2.11',  risk:'CRITICAL', activity:'Unauthorized login attempt'},
  {x:'20%',y:'38%',color:'var(--green)',  city:'New York, US',  user:'M.Torres',   status:'SAFE',       ip:'10.1.2.7',    risk:'LOW',      activity:'Normal activity'},
];

function initGeo() { populateGeoDots(); }

function populateGeoDots() {
  const wrap = document.getElementById('geo-dots-wrap');
  if (!wrap) return;
  wrap.innerHTML = GEO_LOCS.map((l,i) => `
    <div onclick="showGeoDetail(${i})" title="${l.user} — ${l.city} (${l.status})"
      style="position:absolute;left:${l.x};top:${l.y};width:14px;height:14px;border-radius:50%;background:${l.color};transform:translate(-50%,-50%);cursor:pointer;z-index:2;box-shadow:0 0 8px ${l.color};">
      <div style="position:absolute;inset:-8px;border-radius:50%;border:2px solid ${l.color};animation:ripple 2s ease-out infinite;opacity:0.6;"></div>
    </div>`).join('');
}

function showGeoDetail(i) {
  const l = GEO_LOCS[i];
  const sc = {FLAGGED:'var(--red)',SUSPICIOUS:'var(--orange)',MONITORING:'var(--yellow)',SAFE:'var(--green)',BLOCKED:'var(--red)'}[l.status]||'var(--accent)';
  document.getElementById('inc-modal-title').textContent = 'Access Location: ' + l.city;
  document.getElementById('inc-modal-sub').textContent = l.user + ' — IP: ' + l.ip;
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px;">
      <div style="background:var(--bg-secondary);border:1px solid var(--border);padding:12px;border-radius:4px;text-align:center;">
        <div style="font-size:20px;margin-bottom:4px;">&#128205;</div>
        <div style="font-size:12px;font-weight:700;color:var(--text-primary);">${l.city}</div>
        <div style="font-size:10px;color:var(--text-dim);">Location</div>
      </div>
      <div style="background:var(--bg-secondary);border:1px solid var(--border);padding:12px;border-radius:4px;text-align:center;">
        <div style="font-size:20px;margin-bottom:4px;">&#128100;</div>
        <div style="font-size:12px;font-weight:700;color:var(--text-primary);">${l.user}</div>
        <div style="font-size:10px;color:var(--text-dim);">User</div>
      </div>
      <div style="background:var(--bg-secondary);border:1px solid ${sc};padding:12px;border-radius:4px;text-align:center;">
        <div style="font-size:20px;margin-bottom:4px;">&#128274;</div>
        <div style="font-size:12px;font-weight:700;color:${sc};">${l.status}</div>
        <div style="font-size:10px;color:var(--text-dim);">Status</div>
      </div>
    </div>
    <div style="background:var(--bg-secondary);border:1px solid var(--border);border-radius:4px;padding:12px;margin-bottom:14px;font-size:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div><span style="color:var(--text-dim);">IP Address:</span> <span style="font-family:monospace;color:var(--accent);">${l.ip}</span></div>
      <div><span style="color:var(--text-dim);">Risk Level:</span> <span style="color:${sc};font-weight:600;">${l.risk}</span></div>
      <div style="grid-column:1/-1;"><span style="color:var(--text-dim);">Recent Activity:</span> <span style="color:var(--text-secondary);">${l.activity}</span></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-sm btn-danger" onclick="closeModal('incident-modal');showToast('Blocked','IP ${l.ip} blocked','error')">Block IP</button>
      <button class="btn btn-sm btn-secondary" onclick="showToast('Watchlist','Added to watchlist','warning')">Add to Watchlist</button>
      <button class="btn btn-sm btn-secondary" onclick="closeModal('incident-modal')">Close</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

// ═══════════════════════════════════════════════════════
//  RBAC
// ═══════════════════════════════════════════════════════
function initRBAC() {
  const tbody = document.getElementById('rbac-tbody');
  if (!tbody) return;
  tbody.innerHTML = RBAC_ROLES.map((r, i) => `
    <tr>
      <td style="color:var(--text-primary);font-weight:600;">${r.role}</td>
      <td>${r.users} users</td>
      <td><span class="sev ${r.level.includes('FULL') ? 'sev-critical' : r.level.includes('PARTIAL') ? 'sev-medium' : 'sev-low'}">${r.level}</span></td>
      <td style="font-size:11px;">${r.modules}</td>
      <td style="font-family:var(--font-mono);font-size:10px;">${r.reviewed}</td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="editRBACRole(${i})" style="margin-right:4px;">Edit</button>
        ${r.role !== 'CISO' ? `<button class="btn btn-sm btn-secondary" onclick="showToast('Review','Role review scheduled','info')">Review</button>` : ''}
      </td>
    </tr>`).join('');
}

function editRBACRole(i) {
  const r = RBAC_ROLES[i];
  document.getElementById('inc-modal-title').textContent = 'Edit Role: ' + r.role;
  document.getElementById('inc-modal-sub').textContent = r.users + ' users · ' + r.level;
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Role Name</label><input class="form-input" value="${r.role}" /></div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Access Level</label>
        <select class="form-select"><option>FULL ADMINISTRATOR</option><option>FULL READ + RESPOND</option><option>PARTIAL ACCESS</option><option>ANONYMIZED ONLY</option><option>REPORTS ONLY</option></select>
      </div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Modules</label><input class="form-input" value="${r.modules}" /></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn btn-secondary" onclick="closeModal('incident-modal')">Cancel</button>
        <button class="btn btn-primary" onclick="closeModal('incident-modal');showToast('RBAC','Role permissions updated successfully','success')">Save Changes</button>
      </div>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

function addRole() {
  document.getElementById('inc-modal-title').textContent = 'Create New Role';
  document.getElementById('inc-modal-sub').textContent = 'Define permissions for a new access role';
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Role Name</label><input class="form-input" placeholder="e.g. Security Auditor" /></div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Access Level</label>
        <select class="form-select"><option>FULL ADMINISTRATOR</option><option>FULL READ + RESPOND</option><option>PARTIAL ACCESS</option><option>ANONYMIZED ONLY</option><option>REPORTS ONLY</option></select>
      </div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Allowed Modules</label><input class="form-input" placeholder="Dashboard, Threat, Reports..." /></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn btn-secondary" onclick="closeModal('incident-modal')">Cancel</button>
        <button class="btn btn-primary" onclick="closeModal('incident-modal');showToast('RBAC','New role created successfully','success')">Create Role</button>
      </div>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

// ═══════════════════════════════════════════════════════
//  THRESHOLDS & ADMIN CONTROLS
// ═══════════════════════════════════════════════════════
function initThresholds() {
  const wrap = document.getElementById('threshold-ranges');
  if (!wrap) return;
  wrap.innerHTML = THRESHOLDS.map((t, i) => `
    <div class="range-group">
      <div class="range-header">
        <div><div class="range-label">${t.name}</div><div class="range-desc">${t.desc}</div></div>
        <div class="range-val" id="range-val-${i}">${t.val}</div>
      </div>
      <input type="range" min="${t.min}" max="${t.max}" value="${t.val}" oninput="updateRange(${i},this.value)" />
      <div style="font-size:10px;color:var(--text-dim);margin-top:4px;">Last modified: ${t.modified}</div>
    </div>`).join('');
}

function updateRange(i, v) {
  state.thresholdVals[i] = v;
  const el = document.getElementById('range-val-' + i);
  if (el) el.textContent = v;
}

function initAdminToggles() {
  const wrap = document.getElementById('admin-toggles');
  if (!wrap) return;
  wrap.innerHTML = ADMIN_MONITORS.map((m, i) => `
    <div class="monitor-toggle-item">
      <div class="monitor-toggle-icon">${m.icon}</div>
      <div class="monitor-toggle-info">
        <div class="monitor-toggle-name">${m.name}</div>
        <div class="monitor-toggle-desc">${m.desc}</div>
      </div>
      <label class="toggle"><input type="checkbox" ${m.on ? 'checked' : ''} onchange="toggleAdminMonitor(${i},this)"><div class="toggle-slider"></div></label>
    </div>`).join('');
}

function toggleAdminMonitor(i, el) {
  ADMIN_MONITORS[i].on = el.checked;
  showToast('Monitor ' + (el.checked ? 'Enabled' : 'Disabled'), ADMIN_MONITORS[i].name + ' ' + (el.checked ? 'activated' : 'deactivated'), el.checked ? 'success' : 'warning');
}

function toggleMonitor(el, name) {
  showToast('Monitor ' + (el.checked ? 'Enabled' : 'Disabled'), name + ' ' + (el.checked ? 'is now active' : 'has been paused'), el.checked ? 'success' : 'warning');
}

function showConfirmModal() { document.getElementById('confirm-modal').classList.add('open'); }

function applyChanges() {
  closeModal('confirm-modal');
  showToast('Thresholds Applied', 'All monitoring thresholds updated across 892 active sessions', 'success');
}

function exportConfig() {
  const now = new Date().toLocaleString();
  const thresholdRows = THRESHOLDS.map((t,i) => `<tr style="border-bottom:1px solid #ddd;"><td style="padding:8px 12px;">${t.name}</td><td style="padding:8px 12px;">${state.thresholdVals[i]||t.val}</td><td style="padding:8px 12px;font-size:11px;color:#666;">${t.desc}</td></tr>`).join('');
  const monitorRows = ADMIN_MONITORS.map(m => `<tr style="border-bottom:1px solid #ddd;"><td style="padding:8px 12px;">${m.icon} ${m.name}</td><td style="padding:8px 12px;color:${m.on?'#00e676':'#e67e22'};font-weight:700;">${m.on?'ACTIVE':'INACTIVE'}</td><td style="padding:8px 12px;font-size:11px;color:#666;">${m.desc}</td></tr>`).join('');
  const html = `<!DOCTYPE html><html><head><title>SafeOffice Configuration Export</title>
  <style>body{font-family:Arial,sans-serif;margin:30px;color:#1a1a2e;}h1{color:#0a1628;border-bottom:3px solid #00d4ff;padding-bottom:10px;}.conf{color:#c0392b;font-size:11px;text-align:center;letter-spacing:2px;font-weight:700;margin:4px 0 20px;}table{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:30px;}th{background:#0a1628;color:#00d4ff;padding:10px 12px;text-align:left;}tr:nth-child(even){background:#f5f9ff;}.info{background:#e8f4f8;padding:12px;border-left:4px solid #00d4ff;margin:20px 0;font-size:12px;}@media print{body{margin:0;}}</style></head>
  <body><h1>&#9881; SafeOffice System Configuration</h1><div class="conf">CONFIDENTIAL — SYSTEM ADMINISTRATORS ONLY</div>
  <p style="font-size:12px;color:#666;">Exported: ${now} &bull; Admin: Dharshini &bull; Version: v4.2.1</p>
  <div class="info"><strong>System Status:</strong> 1,247 Endpoints &bull; 892 Users &bull; AI Confidence: 94.2% &bull; 156 Active Policies</div>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Risk Threshold Configuration</h2>
  <table><tr><th>Threshold Name</th><th>Value</th><th>Description</th></tr>${thresholdRows}</table>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Monitoring Controls</h2>
  <table><tr><th>Monitor</th><th>Status</th><th>Description</th></tr>${monitorRows}</table>
  <script>window.onload=()=>window.print();<\/script></body></html>`;
  const blob = new Blob([html], {type:'text/html'});
  window.open(URL.createObjectURL(blob), '_blank');
  showToast('Config Export', 'Configuration opened — Print > Save as PDF', 'success');
}

// ═══════════════════════════════════════════════════════
//  DLP RULES
// ═══════════════════════════════════════════════════════
function initDLPRules() {
  const wrap = document.getElementById('dlp-rules-grid');
  if (!wrap) return;
  wrap.innerHTML = DLP_RULES.map(r => `
    <div class="dlp-rule">
      <div class="dlp-rule-name">${r.name}</div>
      <div class="dlp-rule-count">${r.count}</div>
      <div class="dlp-rule-label">${r.label}</div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════
//  CLIPBOARD TABLE
// ═══════════════════════════════════════════════════════
function initClipboardTable() {
  const tbody = document.getElementById('clipboard-tbody');
  if (!tbody) return;
  tbody.innerHTML = CLIPBOARD_DATA.map(c => `
    <tr>
      <td style="font-family:var(--font-mono);font-size:10px;">${c.time}</td>
      <td>${c.app}</td>
      <td style="font-family:var(--font-mono);font-size:10px;">${c.type}</td>
      <td>${c.size}</td>
      <td><span class="sev ${c.sens === 'SENSITIVE' ? 'sev-high' : 'sev-safe'}">${c.sens}</span></td>
      <td style="font-size:10px;color:var(--text-dim);">${c.status}</td>
      <td style="font-size:11px;">${c.user}</td>
    </tr>`).join('');
}

// ═══════════════════════════════════════════════════════
//  TATTOO TABLE
// ═══════════════════════════════════════════════════════
function initTattooTable() {
  const tbody = document.getElementById('tattoo-tbody');
  if (!tbody) return;
  tbody.innerHTML = TATTOO_DATA.map(t => {
    const sc = t.status === 'MATCH' ? 'sev-critical' : t.status === 'BLOCKED' ? 'sev-high' : t.status === 'RETRIEVED' ? 'sev-medium' : 'sev-safe';
    return `<tr>
      <td style="color:var(--text-primary);font-weight:500;">${t.file}</td>
      <td style="font-family:var(--font-mono);font-size:10px;">${t.recipient}</td>
      <td style="font-family:var(--font-mono);font-size:10px;">${t.time}</td>
      <td style="font-family:var(--font-mono);font-size:10px;color:var(--accent);">${t.id}</td>
      <td><span class="sev ${sc}">${t.status}</span></td>
      <td><button class="btn btn-sm btn-secondary" onclick="traceFile('${t.file}')">Trace</button></td>
    </tr>`;
  }).join('');
}

function traceFile(name) { showToast('File Trace', 'Initiating trace for ' + name + ' — Tattoo ID verified', 'info'); }

// ═══════════════════════════════════════════════════════
//  VAULT
// ═══════════════════════════════════════════════════════
function initVaultList() {
  const wrap = document.getElementById('vault-list');
  if (!wrap) return;
  const statusColor = { ACTIVE:'var(--green)', SYNCING:'var(--accent)', COMPLETED:'var(--text-dim)', PAUSED:'var(--orange)' };
  wrap.innerHTML = VAULT_DATA.map(v => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:3px;margin-bottom:6px;">
      <div style="font-size:13px;color:var(--text-primary);flex:1;font-family:var(--font-mono);">📁 ${v.path}</div>
      <div class="status-pill" style="background:rgba(0,0,0,0.2);color:${statusColor[v.status]};border:1px solid ${statusColor[v.status]};font-size:10px;">↻ ${v.status}</div>
      <div style="font-size:11px;color:var(--text-dim);">→ ${v.vault}</div>
      <div style="font-size:11px;color:var(--text-secondary);">${v.user}</div>
      <div style="font-size:10px;color:var(--text-dim);">${v.ago}</div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════
//  DEVICES
// ═══════════════════════════════════════════════════════
function initDeviceList() {
  const wrap = document.getElementById('device-list');
  if (!wrap) return;
  const devices = [
    { icon:'&#128187;', name:'WS-FIN-0234 — James Morrison', detail:'Windows 11 · 192.168.1.45 · Finance',     ip:'192.168.1.45', status:'CRITICAL' },
    { icon:'&#128421;', name:'WS-IT-0012 — Rachel Chen',     detail:'macOS Sonoma · 10.0.2.33 · IT Dept',      ip:'10.0.2.33',   status:'SAFE' },
    { icon:'&#128187;', name:'WS-LEG-0011 — Amit Patel',     detail:'Windows 11 · 172.16.0.8 · Legal',         ip:'172.16.0.8',  status:'ELEVATED' },
    { icon:'&#128187;', name:'WS-HR-0088 — Karen Williams',  detail:'Windows 10 · 10.0.5.12 · HR',             ip:'10.0.5.12',   status:'SAFE' },
    { icon:'&#128421;', name:'WS-ENG-0044 — Miguel Torres',  detail:'Ubuntu 22.04 · 10.1.2.7 · Engineering',   ip:'10.1.2.7',    status:'SAFE' },
  ];
  wrap.innerHTML = devices.map(d => `
    <div class="device-item">
      <div class="device-icon">${d.icon}</div>
      <div class="device-info"><div class="device-name">${d.name}</div><div class="device-detail">${d.detail}</div></div>
      <span class="sev ${d.status==='CRITICAL'?'sev-critical':d.status==='ELEVATED'?'sev-high':'sev-safe'}">${d.status}</span>
      <button class="btn btn-sm btn-${d.status==='CRITICAL'?'danger':'secondary'}" onclick="lockDevice('${d.name.replace(/'/g,'\\$')}','${d.ip}')">${d.status==='CRITICAL'?'Lock Now':'Monitor'}</button>
    </div>`).join('');
}

function lockDevice(name, ip) {
  document.getElementById('inc-modal-title').textContent = 'Remote Device Lock';
  document.getElementById('inc-modal-sub').textContent = name + ' — ' + ip;
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="margin-bottom:14px;font-size:12px;color:var(--text-secondary);">Initiating remote lock on <strong style="color:var(--text-primary);">${name}</strong>...</div>
    <div style="display:flex;flex-direction:column;gap:8px;" id="lock-steps">
      <div id="ls0" style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-secondary);">
        <span style="width:16px;height:16px;border:2px solid rgba(0,212,255,0.3);border-top-color:var(--accent);border-radius:50%;display:inline-block;animation:spin 0.8s linear infinite;flex-shrink:0;"></span> Sending lock command to endpoint agent...
      </div>
      <div id="ls1" style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-dim);opacity:0.3;">
        <span style="width:16px;height:16px;background:var(--border);border-radius:50%;display:inline-block;flex-shrink:0;"></span> Terminating active sessions...
      </div>
      <div id="ls2" style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-dim);opacity:0.3;">
        <span style="width:16px;height:16px;background:var(--border);border-radius:50%;display:inline-block;flex-shrink:0;"></span> Encrypting local storage...
      </div>
      <div id="ls3" style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-dim);opacity:0.3;">
        <span style="width:16px;height:16px;background:var(--border);border-radius:50%;display:inline-block;flex-shrink:0;"></span> Logging to audit trail...
      </div>
    </div>
    <div id="lock-done" style="display:none;margin-top:14px;padding:12px;background:rgba(0,230,118,0.08);border:1px solid rgba(0,230,118,0.25);border-radius:4px;">
      <div style="font-size:13px;font-weight:700;color:var(--green);">&#128274; Device Locked Successfully</div>
      <div style="font-size:11px;color:var(--text-secondary);margin-top:4px;">Lock ID: LK-${Math.floor(Math.random()*90000+10000)} · Employee notified · Audit trail updated</div>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-top:12px;">
      <button class="btn btn-secondary" onclick="closeModal('incident-modal')">Close</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
  const msgs = ['Sending lock command...','Terminating sessions...','Encrypting storage...','Logging to audit trail...'];
  for (let i = 1; i < 4; i++) {
    setTimeout(() => {
      const prev = document.getElementById('ls'+(i-1));
      if (prev) { prev.style.color='var(--green)'; prev.querySelector('span').style.cssText='width:16px;height:16px;border-radius:50%;background:var(--green);display:inline-flex;align-items:center;justify-content:center;color:#000;font-size:10px;font-weight:700;flex-shrink:0;'; prev.querySelector('span').textContent='&#10003;'; }
      const cur = document.getElementById('ls'+i);
      if (cur) { cur.style.opacity='1'; cur.style.color='var(--text-secondary)'; cur.querySelector('span').style.cssText='width:16px;height:16px;border:2px solid rgba(0,212,255,0.3);border-top-color:var(--accent);border-radius:50%;display:inline-block;animation:spin 0.8s linear infinite;flex-shrink:0;'; }
    }, i*700);
  }
  setTimeout(() => {
    const last = document.getElementById('ls3');
    if (last) { last.style.color='var(--green)'; last.style.opacity='1'; }
    const done = document.getElementById('lock-done');
    if (done) done.style.display = 'block';
  }, 4*700);
}
function blockUSB()      { showToast('USB Blocked', 'SanDisk 32GB blocked and logged for A.Patel', 'error'); }

// ═══════════════════════════════════════════════════════
//  SCREENSHOTS — Realistic
// ═══════════════════════════════════════════════════════
const SCREENSHOTS = [
  {user:'J.Morrison',time:'14:22:11',risk:94,label:'Mass file copy to USB',  flag:'CRITICAL',color:'var(--red)',    desc:'847 files copied from /Finance/ to removable USB. DLP triggered.'},
  {user:'J.Morrison',time:'14:18:33',risk:91,label:'Dropbox upload attempt', flag:'CRITICAL',color:'var(--red)',    desc:'Attempted to upload 14.3GB to personal Dropbox. Blocked by DLP.'},
  {user:'A.Patel',   time:'14:10:05',risk:78,label:'USB device connected',   flag:'HIGH',    color:'var(--orange)', desc:'SanDisk 32GB USB inserted. File transfer detected within 45 seconds.'},
  {user:'R.Chen',    time:'13:55:22',risk:73,label:'After-hours access',     flag:'HIGH',    color:'var(--orange)', desc:'Login at 02:34 AM from unrecognized device. No MFA completed.'},
  {user:'J.Morrison',time:'13:44:17',risk:89,label:'Credential access',      flag:'HIGH',    color:'var(--orange)', desc:'Password manager accessed — 23 stored credentials viewed in sequence.'},
  {user:'K.Williams',time:'13:31:09',risk:52,label:'Bulk HR file deletion',  flag:'MEDIUM',  color:'var(--yellow)', desc:'/HR/Terminated_Q3.csv and 12 related files permanently deleted.'},
  {user:'A.Patel',   time:'13:22:44',risk:71,label:'Archive created',        flag:'HIGH',    color:'var(--orange)', desc:'ZIP archive of contract files created. Transfer destination unknown.'},
  {user:'R.Chen',    time:'13:10:55',risk:68,label:'VPN client launched',    flag:'MEDIUM',  color:'var(--yellow)', desc:'Third-party VPN client launched — policy violation detected.'},
];

function initScreenshots() {
  const grid = document.getElementById('screenshot-grid');
  if (!grid) return;
  grid.innerHTML = SCREENSHOTS.map((s,i) => {
    const bars = Array.from({length:5},(_,j)=>`<div style="background:rgba(0,212,255,0.12);height:7px;border-radius:2px;margin-bottom:3px;width:${50+j*9}%;"></div>`).join('');
    return `<div onclick="viewScreenshot(${i})" style="cursor:pointer;border:1px solid ${s.risk>80?'var(--red)':s.risk>60?'var(--orange)':'var(--yellow)'};border-radius:6px;overflow:hidden;background:var(--bg-secondary);transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
      <div style="position:relative;height:76px;background:linear-gradient(135deg,#0a1628,#0d1f3c);padding:8px;">
        <div style="display:flex;gap:3px;margin-bottom:5px;"><div style="width:7px;height:7px;border-radius:50%;background:#ff5f57;"></div><div style="width:7px;height:7px;border-radius:50%;background:#febc2e;"></div><div style="width:7px;height:7px;border-radius:50%;background:#28c840;"></div></div>
        ${bars}
        <div style="position:absolute;top:6px;right:6px;background:${s.color};color:white;font-size:8px;padding:2px 5px;border-radius:2px;font-weight:700;">${s.flag}</div>
        <div style="position:absolute;bottom:3px;left:7px;font-size:8px;color:rgba(0,212,255,0.5);font-family:monospace;">${s.risk}/100</div>
      </div>
      <div style="padding:5px 8px;background:var(--bg-card);">
        <div style="font-size:10px;font-weight:600;color:var(--text-primary);">${s.user}</div>
        <div style="font-size:9px;color:${s.color};">${s.label}</div>
        <div style="font-size:9px;color:var(--text-dim);">${s.time}</div>
      </div>
    </div>`;
  }).join('');
}

function viewScreenshot(i) {
  const s = SCREENSHOTS[i];
  document.getElementById('inc-modal-title').textContent = 'Screenshot Evidence — ' + s.user;
  document.getElementById('inc-modal-sub').textContent = s.time + ' · Risk: ' + s.risk + '/100 · AI-triggered';
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="background:linear-gradient(135deg,#0a1628,#0d1f3c);height:160px;border-radius:4px;position:relative;overflow:hidden;margin-bottom:14px;padding:14px;border:2px solid rgba(255,58,58,0.4);">
      <div style="display:flex;gap:4px;margin-bottom:10px;"><div style="width:9px;height:9px;border-radius:50%;background:#ff5f57;"></div><div style="width:9px;height:9px;border-radius:50%;background:#febc2e;"></div><div style="width:9px;height:9px;border-radius:50%;background:#28c840;"></div><span style="font-size:10px;color:rgba(255,255,255,0.3);margin-left:8px;font-family:monospace;">WS-FIN-${1000+i} — ${s.user}</span></div>
      ${Array.from({length:7},(_,j)=>`<div style="background:rgba(0,212,255,${0.06+j*0.02});height:9px;border-radius:2px;margin-bottom:4px;width:${45+j*7}%;"></div>`).join('')}
      <div style="position:absolute;top:10px;right:10px;background:var(--red);color:white;font-size:10px;padding:3px 8px;border-radius:3px;font-weight:700;letter-spacing:1px;">EVIDENCE CAPTURED</div>
      <div style="position:absolute;bottom:6px;right:10px;font-size:9px;color:rgba(255,255,255,0.25);font-family:monospace;">SHA256:a3f2e1c4...</div>
    </div>
    <div style="padding:10px;background:rgba(255,58,58,0.06);border:1px solid rgba(255,58,58,0.2);border-radius:4px;margin-bottom:12px;">
      <div style="font-size:11px;font-weight:700;color:var(--red);margin-bottom:4px;">&#9888; Activity Detected</div>
      <div style="font-size:12px;color:var(--text-secondary);">${s.desc}</div>
    </div>
    <div style="font-size:11px;color:var(--text-dim);margin-bottom:12px;">Evidence ID: EVD-${2024000+i} · AES-256 · Chain of Custody: MAINTAINED</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-sm btn-danger" onclick="showToast('Isolated','Endpoint locked','error')">Isolate Device</button>
      <button class="btn btn-sm btn-secondary" onclick="showToast('Vault','Evidence secured','success')">Store Evidence</button>
      <button class="btn btn-sm btn-secondary" onclick="exportPDF()">Export PDF</button>
      <button class="btn btn-sm btn-secondary" onclick="closeModal('incident-modal')">Close</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

// ═══════════════════════════════════════════════════════
//  KEYSTROKE ANALYSIS
// ═══════════════════════════════════════════════════════
function initKeystroke() { loadKeystrokeData('morrison'); }

function loadKeystrokeData(emp) {
  const disp = document.getElementById('keystroke-display');
  if (!disp) return;
  const patterns = {
    morrison: ['[Ctrl+A]','[Ctrl+C]','P','a','y','r','o','l','l','.','x','l','s','x','[Ctrl+V]','[Ctrl+S]','[Alt+Tab]','[Ctrl+Z]','[Del]','[Del]','[Del]','[Ctrl+C]'],
    chen:     ['S','S','H',' ','r','o','o','t','@','s','e','r','v','e','r','-','0','1','-','p','r','o','d','[Enter]'],
    patel:    ['C','o','n','t','r','a','c','t','_','C','o','p','y','.','p','d','f','[Ctrl+C]','[Ctrl+V]'],
  };
  const keys = patterns[emp] || patterns.morrison;
  disp.innerHTML = keys.map(k => `<span class="key-chip ${k.includes('Ctrl') || k.includes('Alt') || k.includes('Del') ? 'suspicious' : ''}">${k}</span>`).join('');
}

// ═══════════════════════════════════════════════════════
//  REPORT CARDS
// ═══════════════════════════════════════════════════════
function initReportCards() {
  const wrap = document.getElementById('report-cards');
  if (!wrap) return;
  wrap.innerHTML = REPORT_CARDS_DATA.map((r, i) => `
    <div class="report-card" onclick="downloadReport('${r.type.toLowerCase()}')">
      <div class="report-type-badge">${r.type}</div>
      <div class="report-title">${r.title}</div>
      <div class="report-meta">${r.desc}</div>
      <div style="font-size:10px;color:var(--text-dim);margin-top:4px;">📅 ${r.date}</div>
      <div style="display:flex;gap:6px;margin-top:8px;">
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();exportPDF()">PDF</button>
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();exportCSV()">CSV</button>
      </div>
    </div>`).join('');
}

function downloadReport(type)  { showToast('Report Generated', type.toUpperCase() + ' report ready', 'success'); }

function exportPDF() {
  const now = new Date().toLocaleString();
  const alertRows = ALERTS.map(a =>
    `<tr style="border-bottom:1px solid #ddd;"><td style="padding:6px 10px;color:${a.sev==='CRITICAL'?'#c0392b':a.sev==='HIGH'?'#e67e22':'#f39c12'};">${a.sev}</td><td style="padding:6px 10px;">${a.type}</td><td style="padding:6px 10px;">${a.emp}</td><td style="padding:6px 10px;">${a.dept}</td><td style="padding:6px 10px;">${a.time}</td><td style="padding:6px 10px;">${a.status}</td></tr>`
  ).join('');
  const html = `<!DOCTYPE html><html><head><title>SafeOffice Security Report</title>
  <style>body{font-family:Arial,sans-serif;margin:30px;color:#1a1a2e;}h1{color:#0a1628;border-bottom:3px solid #00d4ff;padding-bottom:10px;}.badge{background:#00d4ff;color:#000;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;}table{width:100%;border-collapse:collapse;font-size:12px;}th{background:#0a1628;color:#00d4ff;padding:8px 10px;text-align:left;}tr:nth-child(even){background:#f5f9ff;}.conf{color:#c0392b;font-size:11px;text-align:center;letter-spacing:2px;font-weight:700;margin:4px 0 20px;}@media print{body{margin:0;}}</style></head>
  <body><h1>&#128737; SafeOffice Security Report</h1><div class="conf">CONFIDENTIAL — AUTHORIZED PERSONNEL ONLY</div>
  <p style="font-size:12px;color:#666;">Generated: ${now} &bull; Admin: Dharshini &bull; Build: v4.2.1</p>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Executive Summary</h2>
  <p style="font-size:13px;line-height:1.7;">This week: <strong>223 security events</strong> across 1,247 endpoints and 892 users. DLP blocked <strong>847 violations</strong>. Mean detection time improved 18% to 4.2 minutes. AI confidence: <strong>94.2%</strong>.</p>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Active Alerts</h2>
  <table><tr><th>Severity</th><th>Type</th><th>Employee</th><th>Dept</th><th>Time</th><th>Status</th></tr>${alertRows}</table>
  <script>window.onload=()=>window.print();<\/script></body></html>`;
  const blob = new Blob([html], {type:'text/html'});
  window.open(URL.createObjectURL(blob), '_blank');
  showToast('PDF Export', 'Report opened — Print > Save as PDF', 'success');
}

function exportCSV() {
  const headers = ['Severity','Alert Type','Employee','Department','Time','Status'];
  const rows = ALERTS.map(a => [a.sev, '"'+a.type+'"', a.emp, a.dept, a.time, a.status]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'safeoffice_report_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
  showToast('CSV Export', 'Report downloaded as CSV', 'success');
}

function scheduleReport() {
  document.getElementById('inc-modal-title').textContent = 'Schedule Automated Report';
  document.getElementById('inc-modal-sub').textContent = 'Configure automatic report generation and delivery';
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Report Type</label>
        <select class="form-select"><option>Weekly Security Intelligence</option><option>Monthly Compliance</option><option>Incident Summary</option><option>Audit Trail</option></select></div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Frequency</label>
        <select class="form-select"><option>Every Monday 08:00 AM</option><option>Daily at 09:00 AM</option><option>First of every month</option></select></div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Deliver to</label>
        <input class="form-input" value="dharshini@safeoffice.com, ciso@safeoffice.com" /></div>
      <div><label style="font-size:11px;color:var(--text-secondary);display:block;margin-bottom:4px;">Format</label>
        <select class="form-select"><option>PDF (Encrypted)</option><option>CSV</option><option>Both PDF + CSV</option></select></div>
      <div style="padding:10px;background:rgba(0,230,118,0.06);border:1px solid rgba(0,230,118,0.2);border-radius:3px;font-size:11px;color:var(--green);">
        &#10003; Next report: Monday, Mar 09 at 08:00 AM UTC
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn btn-secondary" onclick="closeModal('incident-modal')">Cancel</button>
        <button class="btn btn-primary" onclick="closeModal('incident-modal');showToast('Scheduled','Report schedule saved','success')">Save Schedule</button>
      </div>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

function generateReport() {
  showToast('Generating', 'Building comprehensive security report...', 'info');
  setTimeout(() => {
    const now = new Date().toLocaleString();
    const alertRows = ALERTS.map(a =>
      `<tr style="border-bottom:1px solid #ddd;"><td style="padding:6px 10px;color:${a.sev==='CRITICAL'?'#c0392b':a.sev==='HIGH'?'#e67e22':'#f39c12'};">${a.sev}</td><td style="padding:6px 10px;">${a.type}</td><td style="padding:6px 10px;">${a.emp}</td><td style="padding:6px 10px;">${a.dept}</td><td style="padding:6px 10px;">${a.time}</td><td style="padding:6px 10px;">${a.status}</td></tr>`
    ).join('');
    const html = `<!DOCTYPE html><html><head><title>SafeOffice Security Report</title>
    <style>body{font-family:Arial,sans-serif;margin:30px;color:#1a1a2e;}h1{color:#0a1628;border-bottom:3px solid #00d4ff;padding-bottom:10px;}.conf{color:#c0392b;font-size:11px;text-align:center;letter-spacing:2px;font-weight:700;margin:4px 0 20px;}table{width:100%;border-collapse:collapse;font-size:12px;}th{background:#0a1628;color:#00d4ff;padding:8px 10px;text-align:left;}tr:nth-child(even){background:#f5f9ff;}@media print{body{margin:0;}}</style></head>
    <body><h1>&#128737; SafeOffice Security Intelligence Report</h1><div class="conf">CONFIDENTIAL — AUTHORIZED PERSONNEL ONLY</div>
    <p style="font-size:12px;color:#666;">Generated: ${now} &bull; Admin: Dharshini &bull; Build: v4.2.1</p>
    <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Executive Summary</h2>
    <p style="font-size:13px;line-height:1.7;">This week: <strong>223 security events</strong> across 1,247 endpoints and 892 users. DLP blocked <strong>847 violations</strong>. Mean detection time improved 18% to 4.2 minutes. AI confidence: <strong>94.2%</strong>.</p>
    <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Active Alerts</h2>
    <table><tr><th>Severity</th><th>Type</th><th>Employee</th><th>Dept</th><th>Time</th><th>Status</th></tr>${alertRows}</table>
    <script>window.onload=()=>window.print();<\/script></body></html>`;
    const blob = new Blob([html], {type:'text/html'});
    window.open(URL.createObjectURL(blob), '_blank');
    showToast('Complete', 'Security report opened — Print > Save as PDF', 'success');
  }, 1500);
}

function shareCISO() { showToast('Shared', 'Report shared with CISO via encrypted email', 'success'); }

function setReportGenTime() {
  const el = document.getElementById('report-gen-time');
  if (el) el.textContent = new Date().toLocaleString();
}

// ═══════════════════════════════════════════════════════
//  DEPARTMENT CHART (Analytics)
// ═══════════════════════════════════════════════════════
function initDeptChart() {
  const wrap = document.getElementById('dept-risk-chart');
  if (!wrap) return;
  const depts = [
    { name:'Finance',     val:87, color:'var(--red)' },
    { name:'IT',          val:72, color:'var(--orange)' },
    { name:'Legal',       val:68, color:'var(--orange)' },
    { name:'HR',          val:41, color:'var(--yellow)' },
    { name:'Engineering', val:28, color:'var(--accent)' },
    { name:'Marketing',   val:22, color:'var(--green)' },
    { name:'Sales',       val:35, color:'var(--yellow)' },
    { name:'Operations',  val:19, color:'var(--green)' },
  ];
  wrap.innerHTML = depts.map(d => `
    <div class="dept-bar-row">
      <div class="dept-name">${d.name}</div>
      <div class="dept-bar-wrap"><div class="dept-bar-fill" style="width:${d.val}%;background:${d.color};"><span class="dept-bar-val">${d.val}</span></div></div>
    </div>`).join('');
}

function changeAnalyticsPeriod(p) { /* handled above */ }
function exportAnalytics() {
  const now = new Date().toLocaleString();
  const depts = [
    { name:'Finance',     val:87, color:'#c0392b' },
    { name:'IT',          val:72, color:'#e67e22' },
    { name:'Legal',       val:68, color:'#e67e22' },
    { name:'HR',          val:41, color:'#f39c12' },
    { name:'Engineering', val:28, color:'#00d4ff' },
    { name:'Marketing',   val:22, color:'#00e676' },
    { name:'Sales',       val:35, color:'#f39c12' },
    { name:'Operations',  val:19, color:'#00e676' },
  ];
  const deptRows = depts.map(d => `<tr style="border-bottom:1px solid #ddd;"><td style="padding:8px 12px;">${d.name}</td><td style="padding:8px 12px;"><div style="background:#f0f0f0;height:20px;border-radius:3px;position:relative;"><div style="background:${d.color};height:100%;width:${d.val}%;border-radius:3px;"></div></div></td><td style="padding:8px 12px;font-weight:700;color:${d.color};">${d.val}</td></tr>`).join('');
  const html = `<!DOCTYPE html><html><head><title>SafeOffice Analytics Report</title>
  <style>body{font-family:Arial,sans-serif;margin:30px;color:#1a1a2e;}h1{color:#0a1628;border-bottom:3px solid #00d4ff;padding-bottom:10px;}.conf{color:#c0392b;font-size:11px;text-align:center;letter-spacing:2px;font-weight:700;margin:4px 0 20px;}table{width:100%;border-collapse:collapse;font-size:12px;}th{background:#0a1628;color:#00d4ff;padding:10px 12px;text-align:left;}tr:nth-child(even){background:#f5f9ff;}@media print{body{margin:0;}}</style></head>
  <body><h1>&#128202; SafeOffice Visual Analytics Report</h1><div class="conf">CONFIDENTIAL — AUTHORIZED PERSONNEL ONLY</div>
  <p style="font-size:12px;color:#666;">Generated: ${now} &bull; Admin: Dharshini &bull; Build: v4.2.1</p>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;">Department Risk Scores</h2>
  <table><tr><th>Department</th><th>Risk Level</th><th>Score</th></tr>${deptRows}</table>
  <h2 style="font-size:14px;border-left:4px solid #00d4ff;padding-left:10px;margin-top:30px;">Security Event Summary</h2>
  <p style="font-size:13px;line-height:1.7;"><strong>Critical Events:</strong> 3 (Immediate action required)<br><strong>High Severity:</strong> 5 (Review within 24 hours)<br><strong>Resolved This Week:</strong> 23 (Auto-handled by AI engine)</p>
  <script>window.onload=()=>window.print();<\/script></body></html>`;
  const blob = new Blob([html], {type:'text/html'});
  window.open(URL.createObjectURL(blob), '_blank');
  showToast('PDF Export', 'Analytics report opened — Print > Save as PDF', 'success');
}

// ═══════════════════════════════════════════════════════
//  PULSE CANVAS — Continuous Wave Animation
// ═══════════════════════════════════════════════════════
let pulseAnimFrame = null;
let pulseOffset = 0;

function initPulseCanvas() {
  const canvas = document.getElementById('pulse-canvas');
  if (!canvas) return;
  const wrap = document.getElementById('pulse-canvas-wrap');
  canvas.width  = wrap.offsetWidth || 600;
  canvas.height = 120;
  if (pulseAnimFrame) cancelAnimationFrame(pulseAnimFrame);
  animatePulse(canvas);
}

function animatePulse(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  function frame() {
    pulseOffset += 0.04;
    ctx.clearRect(0, 0, W, H);
    const waves = [
      { amp:22, freq:0.06, phase:pulseOffset,       alpha:0.7, color:'0,212,255' },
      { amp:14, freq:0.10, phase:pulseOffset*1.3,   alpha:0.4, color:'0,212,255' },
      { amp:30, freq:0.04, phase:pulseOffset*0.7,   alpha:0.2, color:'100,200,255' },
    ];
    waves.forEach((w, wi) => {
      const pts = [];
      for (let i = 0; i <= W; i += 2) {
        const y = H*0.52 + Math.sin(i*w.freq + w.phase)*w.amp + Math.sin(i*w.freq*2.1 + w.phase*1.7)*(w.amp*0.4);
        pts.push({x:i, y});
      }
      ctx.beginPath();
      ctx.moveTo(0, H);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, `rgba(${w.color},${w.alpha*0.35})`);
      grad.addColorStop(1, `rgba(${w.color},0)`);
      ctx.fillStyle = grad; ctx.fill();
      if (wi === 0) {
        ctx.beginPath();
        pts.forEach((p,i) => i===0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
        ctx.strokeStyle = `rgba(${w.color},0.85)`; ctx.lineWidth = 1.8; ctx.stroke();
        [Math.floor(W*0.32), Math.floor(W*0.65)].forEach((xi, di) => {
          const pi = Math.floor(xi/2);
          if (pts[pi]) {
            ctx.beginPath(); ctx.arc(pts[pi].x, pts[pi].y, 5, 0, Math.PI*2);
            ctx.fillStyle = di===0 ? 'rgba(255,140,0,0.9)' : 'rgba(255,58,58,0.9)'; ctx.fill();
            ctx.beginPath(); ctx.arc(pts[pi].x, pts[pi].y, 9, 0, Math.PI*2);
            ctx.strokeStyle = di===0 ? 'rgba(255,140,0,0.4)' : 'rgba(255,58,58,0.4)'; ctx.lineWidth=1.5; ctx.stroke();
          }
        });
      }
    });
    pulseAnimFrame = requestAnimationFrame(frame);
  }
  frame();
}

// ═══════════════════════════════════════════════════════
//  WEEKLY CHART — Period Aware
// ═══════════════════════════════════════════════════════
const CHART_PERIODS = {
  week:    { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets:[
    {data:[45,78,62,91,55,30,24],color:'rgba(255,58,58,0.8)'},
    {data:[12,23,8,31,15,4,3],  color:'rgba(255,140,0,0.8)'},
    {data:[28,44,38,52,41,18,12],color:'rgba(255,215,0,0.6)'},
    {data:[8,15,10,22,12,6,4],  color:'rgba(0,230,118,0.8)'},
  ]},
  month:   { labels:['Wk 1','Wk 2','Wk 3','Wk 4'], datasets:[
    {data:[210,340,280,420],color:'rgba(255,58,58,0.8)'},
    {data:[55,89,62,134],  color:'rgba(255,140,0,0.8)'},
    {data:[128,196,171,238],color:'rgba(255,215,0,0.6)'},
    {data:[38,67,55,98],   color:'rgba(0,230,118,0.8)'},
  ]},
  quarter: { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], datasets:[
    {data:[820,760,940,870,920,1100,980,1050,890,930,810,770],color:'rgba(255,58,58,0.8)'},
    {data:[210,190,240,220,235,280,255,270,230,245,205,195], color:'rgba(255,140,0,0.8)'},
    {data:[510,480,590,545,580,690,615,660,570,595,510,490], color:'rgba(255,215,0,0.6)'},
    {data:[155,145,178,165,172,205,190,198,170,178,155,148], color:'rgba(0,230,118,0.8)'},
  ]},
};

function initWeeklyChart() {
  const canvas = document.getElementById('weekly-chart');
  if (!canvas) return;
  const wrap = document.getElementById('weekly-chart-wrap');
  canvas.width  = wrap.offsetWidth || 800;
  canvas.height = 200;
  drawWeeklyData(canvas, CHART_PERIODS.week);
  const labels = document.getElementById('weekly-labels');
  if (labels) labels.innerHTML = CHART_PERIODS.week.labels.map(d => `<div class="chart-label">${d}</div>`).join('');
}

function changeAnalyticsPeriod(p) {
  const canvas = document.getElementById('weekly-chart');
  if (!canvas) return;
  const wrap = document.getElementById('weekly-chart-wrap');
  canvas.width = wrap.offsetWidth || 800;
  canvas.height = 200;
  const data = CHART_PERIODS[p] || CHART_PERIODS.week;
  const labels = document.getElementById('weekly-labels');
  if (labels) labels.innerHTML = data.labels.map(d => `<div class="chart-label">${d}</div>`).join('');
  drawWeeklyData(canvas, data);
  showToast('Analytics', 'Showing ' + p.toUpperCase() + ' data', 'info');
}

function drawWeeklyData(canvas, data) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const maxVal = Math.max(...data.datasets.flatMap(d => d.data));
  const pad = 50, bw = (W - pad*2) / data.labels.length;
  [0,25,50,75,100].forEach(v => {
    const y = H - (v/100)*(H-20) - 10;
    ctx.strokeStyle='rgba(26,45,74,0.4)'; ctx.lineWidth=1; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(pad,y); ctx.lineTo(W-pad,y); ctx.stroke(); ctx.setLineDash([]);
  });
  data.datasets.forEach(ds => {
    ctx.beginPath();
    ds.data.forEach((v,i) => {
      const x = pad + i*bw + bw/2, y = H - (v/maxVal)*(H-20) - 10;
      i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    });
    ctx.strokeStyle=ds.color; ctx.lineWidth=2; ctx.stroke();
    ds.data.forEach((v,i) => {
      const x=pad+i*bw+bw/2, y=H-(v/maxVal)*(H-20)-10;
      ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fillStyle=ds.color; ctx.fill();
    });
  });
}

// ═══════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════
function navigateTo(page) {
  closeAllDropdowns();
  state.currentPage = page;
  sessionStorage.setItem('currentPage', page);

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = document.getElementById('page-' + page);
  if (pageEl) { pageEl.classList.add('active'); pageEl.scrollTop = 0; }

  const navEl = document.querySelector(`[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  if (page === 'threats')   { initHeatmap(); setTimeout(initAIPanel, 150); }
  if (page === 'analytics') { initDeptChart(); initWeeklyChart(); }
}

function switchTab(el, section, tab) {
  el.closest('.tabs').querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  const prefixes = { monitoring:'mon', access:'acc', dp:'dp' };
  const prefix = prefixes[section] || section;
  document.querySelectorAll(`[id^="${prefix}-tab-"]`).forEach(t => t.style.display = 'none');

  const target = document.getElementById(`${prefix}-tab-${tab}`);
  if (target) target.style.display = 'block';
}

// ═══════════════════════════════════════════════════════
//  DROPDOWNS
// ═══════════════════════════════════════════════════════
function toggleDropdown(id) {
  const dd = document.getElementById(id);
  const wasOpen = dd.classList.contains('open');
  closeAllDropdowns();
  if (!wasOpen) dd.classList.add('open');
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
}

document.addEventListener('click', e => {
  if (!e.target.closest('.dropdown') && !e.target.closest('.header-btn') && !e.target.closest('.user-btn')) {
    closeAllDropdowns();
  }
});

// ═══════════════════════════════════════════════════════
//  MODALS
// ═══════════════════════════════════════════════════════
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });
});

// ═══════════════════════════════════════════════════════
//  TOAST SYSTEM
// ═══════════════════════════════════════════════════════
function showToast(title, msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success:'✅', error:'🔴', warning:'⚠️', info:'ℹ️' };
  const div = document.createElement('div');
  div.className = `toast ${type}`;
  div.innerHTML = `
    <span style="font-size:16px;">${icons[type] || 'ℹ️'}</span>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>`;
  container.appendChild(div);
  setTimeout(() => {
    div.style.opacity = '0'; div.style.transition = 'opacity 0.3s';
    setTimeout(() => div.remove(), 300);
  }, 4000);
}

// ═══════════════════════════════════════════════════════
//  MISC ACTIONS
// ═══════════════════════════════════════════════════════
function refreshDashboard()    { showToast('Refreshed', 'Dashboard data refreshed from all 1,247 endpoints', 'success'); animateRiskVal(); initPulseCanvas(); }
function toggleMFA(el, name)   { el.classList.toggle('active'); showToast('MFA Policy', name + (el.classList.contains('active') ? ' enabled' : ' disabled'), el.classList.contains('active') ? 'success' : 'warning'); }
function confirmWipePolicy(el) { if (el.checked) { showToast('⚠ Warning', 'Remote wipe policy enabled — Requires CISO approval', 'warning'); el.checked = false; } }
function editZone()            { showToast('Geo-fence', 'Zone editor opened', 'info'); }
function editPolicy()          { showToast('Policy Editor', 'Policy editor opened', 'info'); }

// Global ESC key handler
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeAllDropdowns();
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
  }
});

// ═══════════════════════════════════════════════════════
//  SESSION TIMER — 7 minutes (Change 2)
// ═══════════════════════════════════════════════════════
let sessionSeconds = 7 * 60;
let sessionInterval = null;

function startSessionTimer() {
  sessionSeconds = 7 * 60;
  clearInterval(sessionInterval);
  sessionInterval = setInterval(() => {
    sessionSeconds--;
    const mins = Math.floor(sessionSeconds / 60);
    const secs = sessionSeconds % 60;
    const countdown = document.getElementById('session-countdown');
    const progressBar = document.getElementById('session-progress-bar');
    const bar = document.getElementById('session-timer-bar');
    if (countdown) countdown.textContent = mins + ':' + String(secs).padStart(2,'0');
    if (progressBar) progressBar.style.width = ((sessionSeconds / (7*60)) * 100) + '%';
    if (sessionSeconds <= 120 && bar) {
      bar.style.display = 'flex';
      if (sessionSeconds === 120) showToast('Session Warning', 'Auto-logout in 2 minutes!', 'warning');
    }
    if (sessionSeconds <= 60 && countdown) countdown.style.color = 'var(--red)';
    if (sessionSeconds <= 0) {
      clearInterval(sessionInterval);
      showToast('Session Expired', 'Logging out for security...', 'error');
      setTimeout(doLogout, 2000);
    }
  }, 1000);
}

function extendSession() {
  sessionSeconds = 7 * 60;
  const bar = document.getElementById('session-timer-bar');
  if (bar) bar.style.display = 'none';
  showToast('Session Extended', 'Session extended for 7 more minutes', 'success');
}

// ═══════════════════════════════════════════════════════
//  PROFILE EDITING (Change 3)
// ═══════════════════════════════════════════════════════
function editProfile() {
  document.getElementById('profile-modal').classList.add('open');
}

function saveProfile() {
  const name = (document.getElementById('profile-name-input').value || '').trim();
  if (!name) { showToast('Error', 'Name cannot be empty', 'error'); return; }
  const parts = name.split(' ').filter(Boolean);
  const initials = parts.length >= 2 ? (parts[0][0] + parts[parts.length-1][0]).toUpperCase() : name.substring(0,2).toUpperCase();
  const avatarEl = document.getElementById('user-avatar-initials');
  const nameEl = document.getElementById('user-display-name');
  if (avatarEl) avatarEl.textContent = initials;
  if (nameEl) nameEl.textContent = name;
  closeModal('profile-modal');
  showToast('Profile Updated', 'Profile saved: ' + name + ' (' + initials + ')', 'success');
}

// ═══════════════════════════════════════════════════════
//  ALERT DISTRIBUTION ANIMATION (Change 5)
// ═══════════════════════════════════════════════════════
function initAlertDistributionAnimation() {
  document.querySelectorAll('.progress-fill').forEach(fill => {
    const w = fill.style.width;
    fill.style.width = '0';
    fill.style.transition = 'width 1.2s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => { fill.style.width = w; }, 100);
  });
}

// ═══════════════════════════════════════════════════════
//  EXPORT ALERTS CSV (Change 7)
// ═══════════════════════════════════════════════════════
function exportAlerts() {
  const headers = ['Severity','Alert Type','Employee','Department','Time','Status'];
  const rows = ALERTS.map(a => [a.sev, '"'+a.type+'"', a.emp, a.dept, a.time, a.status]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'safeoffice_alerts_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
  showToast('CSV Export', 'Alerts exported to CSV file', 'success');
}

// ═══════════════════════════════════════════════════════
//  EMPLOYEE — HOLD / STOP ACCESS (Change 9)
// ═══════════════════════════════════════════════════════
const accessHold = {};
function holdAccess(id, name) {
  if (accessHold[id]) {
    delete accessHold[id];
    showToast('Access Restored', name + "'s access has been restored", 'success');
  } else {
    accessHold[id] = true;
    showToast('Access Held', name + "'s access temporarily suspended — Pending review", 'warning');
  }
}
function stopAccess(id, name) {
  document.getElementById('inc-modal-title').textContent = 'Stop Access: ' + name;
  document.getElementById('inc-modal-sub').textContent = 'This will immediately revoke ALL access privileges';
  document.getElementById('inc-modal-body').innerHTML = `
    <div style="padding:14px;background:rgba(255,58,58,0.08);border:1px solid rgba(255,58,58,0.25);border-radius:4px;margin-bottom:16px;">
      <div style="font-size:13px;color:var(--red);font-weight:700;margin-bottom:6px;">&#9888; CRITICAL ACTION</div>
      <div style="font-size:12px;color:var(--text-secondary);">Stopping access for <strong style="color:var(--text-primary);">${name}</strong> will:<br>
        &bull; Immediately revoke all system access<br>
        &bull; Terminate all active sessions<br>
        &bull; Lock all associated accounts<br>
        &bull; Notify IT Security and HR</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn btn-secondary" onclick="closeModal('incident-modal')">Cancel</button>
      <button class="btn btn-danger" onclick="closeModal('incident-modal');showToast('Access Stopped','${name} access fully revoked — IT team notified','error')">Confirm Stop Access</button>
    </div>`;
  document.getElementById('incident-modal').classList.add('open');
}

// ═══════════════════════════════════════════════════════
//  AI BEHAVIORAL ANALYSIS — Multi-employee rotation (Change 12+13)
// ═══════════════════════════════════════════════════════
const AI_PREDICTIONS = [
  {name:'James Morrison', dept:'Finance',     score:94.2, risk:'CRITICAL', factors:['Mass data exfiltration (847 files)','USB device correlation','Off-hours access (02:34 AM)','Keystroke biometric mismatch 61%']},
  {name:'Rachel Chen',    dept:'IT',          score:76.4, risk:'HIGH',     factors:['Unauthorized access from Vietnam','No MFA completed','Admin endpoint 23 attempts','After-hours pattern anomaly']},
  {name:'Amit Patel',     dept:'Legal',       score:71.9, risk:'HIGH',     factors:['14.3 GB USB transfer in 4 min','Contract file compression','Off-network access attempt','After-hours printing']},
  {name:'Karen Williams', dept:'HR',          score:52.1, risk:'MEDIUM',   factors:['Bulk HR file deletion','3x baseline downloads','Sensitive folder access','Multiple failed auth']},
  {name:'Miguel Torres',  dept:'Engineering', score:48.7, risk:'MEDIUM',   factors:['Suspicious DNS query','Above-baseline clipboard','Unusual app sequence','New extension installed']},
];
let aiIndex = 0;
let aiInterval = null;

function initAIPanel() {
  aiIndex = 0;
  renderAIPanel(aiIndex);
  clearInterval(aiInterval);
  aiInterval = setInterval(() => {
    aiIndex = (aiIndex + 1) % AI_PREDICTIONS.length;
    renderAIPanel(aiIndex);
  }, 6000);
}

function renderAIPanel(idx) {
  const wrap = document.getElementById('ai-behavior-panel');
  if (!wrap) return;
  const p = AI_PREDICTIONS[idx];
  const col = p.risk === 'CRITICAL' ? 'var(--red)' : p.risk === 'HIGH' ? 'var(--orange)' : 'var(--yellow)';
  const circ = 2 * Math.PI * 36;
  const offset = circ * (1 - p.score / 100);
  wrap.style.opacity = '0'; wrap.style.transition = 'opacity 0.4s';
  setTimeout(() => {
    wrap.innerHTML = `
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:12px;">
        <svg width="88" height="88" viewBox="0 0 88 88" style="flex-shrink:0;">
          <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(26,45,74,0.8)" stroke-width="7"/>
          <circle cx="44" cy="44" r="36" fill="none" stroke="${col}" stroke-width="7"
            stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"
            transform="rotate(-90 44 44)" style="filter:drop-shadow(0 0 6px ${col});"/>
          <text x="44" y="40" text-anchor="middle" fill="${col}" font-size="17" font-family="Rajdhani" font-weight="700">${p.score}</text>
          <text x="44" y="52" text-anchor="middle" fill="#4a6080" font-size="9">THREAT %</text>
        </svg>
        <div style="flex:1;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">${p.name}</div>
            <span style="font-size:9px;padding:2px 7px;background:rgba(0,212,255,0.1);color:var(--accent);border:1px solid rgba(0,212,255,0.2);border-radius:2px;">${idx+1}/${AI_PREDICTIONS.length}</span>
          </div>
          <div style="font-size:11px;color:var(--text-secondary);margin-bottom:6px;">${p.dept} · <span class="sev sev-${p.risk.toLowerCase()}">${p.risk}</span></div>
          <div>${p.factors.map(f=>`<div style="font-size:11px;color:var(--text-secondary);margin-bottom:2px;display:flex;gap:5px;align-items:center;"><span style="color:${col};font-size:14px;">&#9679;</span>${f}</div>`).join('')}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn btn-danger btn-sm" onclick="showToast('Isolated','${p.name} device isolated','error')">&#128737; Isolate</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Suspended','Account suspended','warning')">&#128683; Suspend</button>
        <button class="btn btn-secondary btn-sm" onclick="holdAccess(${idx+1},'${p.name}')">&#128274; Block</button>
        <button class="btn btn-sm" style="background:rgba(0,212,255,0.1);color:var(--accent);border:1px solid rgba(0,212,255,0.2);" onclick="showToast('Report','AI risk report generated','success')">&#128196; Report</button>
        <button class="btn btn-sm btn-secondary" onclick="clearInterval(aiInterval);aiIndex=(aiIndex+1)%${AI_PREDICTIONS.length};renderAIPanel(aiIndex)">Next &#8594;</button>
      </div>`;
    wrap.style.opacity = '1';
  }, 200);
}

