'use strict';
/* FinalBoard – Communications Engineering study planner. Data lives in this browser (localStorage). */

// ---------- i18n  [en, ar] ----------
const TR = {
  appName:['FinalBoard','فاينل بورد'],
  tagline:['Communications Engineering · Study Planner','مخطط مذاكرة هندسة الاتصالات'],
  username:['Username','اسم المستخدم'], password:['Password','كلمة المرور'], confirm:['Confirm password','تأكيد كلمة المرور'],
  login:['Log in','تسجيل الدخول'], register:['Create account','إنشاء حساب'], logout:['Log out','تسجيل الخروج'],
  noAcc:["No account? Create one","معندكش حساب؟ أنشئ حساب"], haveAcc:['Have an account? Log in','عندك حساب؟ سجّل دخول'],
  authNote:['Accounts and data are stored only in this browser/device.','الحسابات والبيانات بتتخزن في المتصفح/الجهاز ده بس.'],
  errExists:['Username already taken','اسم المستخدم موجود بالفعل'], errBad:['Wrong username or password','اسم المستخدم أو كلمة المرور غلط'],
  errMatch:['Passwords do not match','كلمتا المرور غير متطابقتين'],
  welcomeTitle:['Welcome back','أهلاً بيك'], regTitle:['Create your account','أنشئ حسابك'],
  dashboard:['Dashboard','الرئيسية'], daily:['Daily','اليومي'], weekly:['Weekly','الأسبوعي'], biweekly:['Bi-weekly','كل أسبوعين'], monthly:['Monthly','الشهري'],
  study:['Study & Focus','المذاكرة والتركيز'], timetable:['Timetable','جدول المحاضرات'], habits:['Habits','العادات'], mood:['Mood & Health','المود والصحة'],
  notes:['Notes','الملاحظات'], cards:['Flashcards','فلاش كاردز'], formulas:['Formulas & Calculators','قوانين وحاسبات'], settings:['Settings','الإعدادات'],
  secPlan:['Planner','التخطيط'], secStudy:['Study tools','أدوات المذاكرة'], secLife:['Life','الحياة'],
  hello:['Hello','أهلاً'], today:['Today','النهاردة'], tasks:['Tasks','المهام'], addTask:['Add task','أضف مهمة'], taskPh:['What do you need to do?','عايز تعمل إيه؟'],
  subject:['Subject','المادة'], noSubject:['— none —','— بدون —'], priority:['Priority','الأولوية'], high:['High','عالية'], mid:['Medium','متوسطة'], low:['Low','منخفضة'],
  noTasks:['No tasks yet — add your first one','مفيش مهام لسه — ضيف أول مهمة'], doneOf:['done','مكتملة'],
  studyToday:['Study today (min)','مذاكرة النهاردة (دقيقة)'], streak:['Study streak (days)','أيام المذاكرة المتتالية'], tasksDone:['Tasks done today','مهام اتعملت النهاردة'],
  nextExam:['Next exam','أقرب امتحان'], daysLeft:['days left','يوم متبقي'], noExam:['No exam set','مفيش امتحان'],
  last7:['Study minutes – last 7 days','دقايق المذاكرة – آخر 7 أيام'], goals:['Goals','الأهداف'], addGoal:['Add goal','أضف هدف'], goalPh:['A goal for this period…','هدف للفترة دي…'],
  prev:['Prev','السابق'], next:['Next','التالي'], todayBtn:['Today','النهاردة'],
  dayNote:['Day journal','يوميات اليوم'], dayNotePh:['How was your day? What did you learn?','يومك كان عامل إيه؟ اتعلمت إيه؟'],
  moodQ:['How do you feel?','حاسس بإيه؟'], energy:['Energy (1-5)','الطاقة (1-5)'], sleep:['Sleep (hours)','النوم (ساعات)'], water:['Water (glasses)','المياه (أكواب)'],
  summary:['Summary','ملخص'], studyMin:['Study minutes','دقايق المذاكرة'], tasksTotal:['Tasks','المهام'],
  timer:['Focus timer','مؤقت التركيز'], focus:['Focus','تركيز'], brk:['Break','راحة'], start:['Start','ابدأ'], pause:['Pause','إيقاف'], reset:['Reset','إعادة'],
  focusMin:['Focus (min)','التركيز (دقيقة)'], brkMin:['Break (min)','الراحة (دقيقة)'], sessionSaved:['Session saved ✔','اتسجلت الجلسة ✔'],
  subjects:['Subjects & exams','المواد والامتحانات'], subjName:['Subject name','اسم المادة'], examDate:['Exam date','ميعاد الامتحان'], add:['Add','إضافة'], del:['Delete','حذف'],
  logManual:['Log study time','سجّل وقت مذاكرة'], minutes:['Minutes','دقايق'], log:['Log','سجّل'], perSubject:['This week by subject','الأسبوع ده حسب المادة'],
  noSubjects:['Add your subjects first (e.g. Signals, EM Waves, Digital Comm.)','ضيف موادك الأول (زي Signals, EM Waves, Digital Comm.)'],
  day:['Day','اليوم'], from:['From','من'], to:['To','إلى'], what:['Class / activity','المحاضرة / النشاط'], room:['Room (optional)','المكان (اختياري)'],
  habitName:['New habit','عادة جديدة'], habitPh:['e.g. Review notes, Exercise…','مثلاً: مراجعة، رياضة…'],
  moodTrend:['Mood – last 30 days','المود – آخر 30 يوم'], avgMood:['Average mood','متوسط المود'], avgSleep:['Average sleep','متوسط النوم'], avgWater:['Average water','متوسط المياه'],
  newNote:['New note','ملاحظة جديدة'], title:['Title','العنوان'], body:['Content','المحتوى'], save:['Save','حفظ'], search:['Search…','بحث…'], edit:['Edit','تعديل'], cancel:['Cancel','إلغاء'],
  front:['Front (question)','الوجه (سؤال)'], back:['Back (answer)','الخلف (إجابة)'], review:['Review','مراجعة'], flip:['Tap to flip','اضغط للقلب'], knew:['Got it','عرفتها'], again:['Again','تاني'],
  noCards:['No cards due — add some or come back later 🎉','مفيش كروت للمراجعة — ضيف كروت أو ارجع بعدين 🎉'], cardsLeft:['cards in deck','كروت في الدك'],
  calc:['Calculators','حاسبات'], formulaList:['Formula sheet','ورقة القوانين'],
  settingsLang:['Language','اللغة'], settingsTheme:['Theme','الثيم'], dark:['Dark','داكن'], light:['Light','فاتح'],
  export:['Export data','تصدير البيانات'], import:['Import data','استيراد البيانات'], wipe:['Erase all my data','مسح كل بياناتي'], sure:['Are you sure?','متأكد؟'], imported:['Imported ✔','تم الاستيراد ✔'],
  weekGoals:['Goals for this week','أهداف الأسبوع'], periodGoals:['Goals for this period','أهداف الفترة'],
  quote:['Small steps every day beat big plans never started.','خطوات صغيرة كل يوم أحسن من خطط كبيرة مبتبدأش.'],
  wd:[['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة']],
  moods:['😫','😕','😐','🙂','🤩'],
};
// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const pad = n => String(n).padStart(2, '0');
const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayStr = () => fmt(new Date());
const weekStart = d => addDays(d, -((d.getDay() + 1) % 7)); // weeks start Saturday
const ANCHOR = new Date(2024, 0, 6); // a Saturday
const biweekStart = d => { const w = weekStart(d); const n = Math.round((w - ANCHOR) / 6048e5); return n % 2 ? addDays(w, -7) : w; };
const lang = () => S.lang;
const t = k => { const v = TR[k]; return v ? v[S.lang === 'ar' ? 1 : 0] : k; };
const wdName = i => TR.wd[S.lang === 'ar' ? 1 : 0][i]; // i: 0 = Saturday
const locale = () => S.lang === 'ar' ? 'ar-EG' : 'en-GB';
const dateLabel = d => d.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const monthLabel = d => d.toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
const shortLabel = d => d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
const satIdx = d => (d.getDay() + 1) % 7;

// ---------- state & storage ----------
const S = { user: null, data: null, lang: 'ar', theme: 'dark', route: 'dashboard', date: todayStr(), off: { weekly: 0, biweekly: 0, monthly: 0 }, authMode: 'login', cardFlip: false, editNote: null, noteQ: '' };
const defData = () => ({ tasks: [], moods: {}, goals: [], subjects: [], sessions: [], habits: [], notes: [], cards: [], timetable: [], dayNotes: {}, settings: { focus: 25, brk: 5 } });
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const save = () => { if (S.user) lsSet('fb_data_' + S.user, S.data); };
const savePref = () => lsSet('fb_pref', { lang: S.lang, theme: S.theme });
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const toast = m => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, 2200); };

// ---------- logo ----------
const logoSvg = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="var(--bg2)" stroke="var(--line)"/><path d="M32 24v26M24 50h16M32 24l-8 26M32 24l8 26M27 38h10" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="19" r="3.6" fill="var(--accent2)"/><path class="sig" d="M23 14a12 12 0 0 0 0 10M41 14a12 12 0 0 1 0 10" stroke="var(--accent2)" stroke-width="3" fill="none" stroke-linecap="round"/><path class="sig sig2" d="M17 10a19 19 0 0 0 0 18M47 10a19 19 0 0 1 0 18" stroke="var(--accent2)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const logoHtml = () => `${logoSvg}<span><b>Final</b>Board</span>`;

// ---------- stats helpers ----------
const D = () => S.data;
const subjName = id => (D().subjects.find(s => s.id === id) || {}).name || '';
const subjColor = id => (D().subjects.find(s => s.id === id) || {}).color || 'var(--accent)';
const minutesOn = ds => D().sessions.filter(s => s.date === ds).reduce((a, s) => a + s.min, 0);
const minutesRange = (a, b) => D().sessions.filter(s => s.date >= a && s.date <= b).reduce((x, s) => x + s.min, 0);
const tasksOn = ds => D().tasks.filter(x => x.date === ds);
function streak() {
  let n = 0, d = new Date();
  const active = ds => minutesOn(ds) > 0 || tasksOn(ds).some(x => x.done);
  if (!active(fmt(d))) d = addDays(d, -1);
  while (active(fmt(d))) { n++; d = addDays(d, -1); }
  return n;
}
const daysUntil = ds => Math.ceil((parse(ds) - parse(todayStr())) / 864e5);

// ---------- navigation ----------
const NAV = [
  ['dashboard', '🏠'], ['_secPlan'], ['daily', '📅'], ['weekly', '🗓️'], ['biweekly', '📆'], ['monthly', '🗒️'],
  ['_secStudy'], ['study', '⏱️'], ['timetable', '🏫'], ['cards', '🧠'], ['formulas', '📡'], ['notes', '📝'],
  ['_secLife'], ['habits', '✅'], ['mood', '😊'], ['settings', '⚙️'],
];
function renderNav() {
  $('#nav').innerHTML = NAV.map(n => n[0][0] === '_' ? `<div class="sep">${t(n[0].slice(1))}</div>` :
    `<button class="${S.route === n[0] ? 'on' : ''}" data-a="go" data-id="${n[0]}"><span>${n[1]}</span>${t(n[0])}</button>`).join('');
}
function go(r) { S.route = r; $('#side').classList.remove('open'); render(); window.scrollTo(0, 0); }

// ---------- views ----------
const taskItem = x => `<li class="item ${x.done ? 'done' : ''}"><input type="checkbox" ${x.done ? 'checked' : ''} data-a="toggleTask" data-id="${x.id}">
  <span class="tx">${esc(x.text)}</span>${x.subject ? `<span class="tag" style="color:${subjColor(x.subject)}">${esc(subjName(x.subject))}</span>` : ''}
  <span class="tag p-${x.prio || 'mid'}">${t(x.prio || 'mid')}</span><button class="x" data-a="delTask" data-id="${x.id}">✕</button></li>`;
const prioOrder = { high: 0, mid: 1, low: 2 };
const sortTasks = a => [...a].sort((p, q) => (p.done - q.done) || (prioOrder[p.prio || 'mid'] - prioOrder[q.prio || 'mid']));
const subjOptions = () => `<option value="">${t('noSubject')}</option>` + D().subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
const bars = (items) => { const mx = Math.max(1, ...items.map(i => i.v)); return `<div class="bars">${items.map(i => `<div><span>${i.v}</span><i style="height:${Math.round(i.v / mx * 100)}%"></i><span>${esc(i.l)}</span></div>`).join('')}</div>`; };

function vDashboard() {
  const td = todayStr(), tk = tasksOn(td), dn = tk.filter(x => x.done).length;
  const ex = D().subjects.filter(s => s.exam && daysUntil(s.exam) >= 0).sort((a, b) => a.exam.localeCompare(b.exam))[0];
  const last7 = [...Array(7)].map((_, i) => { const d = addDays(new Date(), i - 6); return { l: wdName(satIdx(d)).slice(0, 3), v: minutesOn(fmt(d)) }; });
  const pct = tk.length ? Math.round(dn / tk.length * 100) : 0;
  return `<div class="card"><h3>${t('hello')} ${esc(S.user)} 👋</h3><div class="muted">${dateLabel(new Date())}</div><div class="tiny muted" style="margin-top:6px">“${t('quote')}”</div></div>
  <div class="grid g4">
    <div class="card stat"><span class="v">${minutesOn(td)}</span><span class="l">${t('studyToday')}</span></div>
    <div class="card stat"><span class="v">${dn}/${tk.length}</span><span class="l">${t('tasksDone')}</span><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="card stat"><span class="v">🔥 ${streak()}</span><span class="l">${t('streak')}</span></div>
    <div class="card stat"><span class="v">${ex ? daysUntil(ex.exam) : '—'}</span><span class="l">${ex ? esc(ex.name) + ' · ' + t('daysLeft') : t('noExam')}</span></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>${t('today')} · ${t('tasks')}</h3><ul class="list">${tk.length ? sortTasks(tk).map(taskItem).join('') : `<li class="empty">${t('noTasks')}</li>`}</ul>
      <div style="margin-top:10px"><button class="btn sm" data-a="go" data-id="daily">${t('addTask')} →</button></div></div>
    <div class="card"><h3>${t('last7')}</h3>${bars(last7)}</div>
  </div>`;
}

function vDaily() {
  const ds = S.date, d = parse(ds), tk = D().tasks.filter(x => x.date === ds), m = D().moods[ds] || {};
  const dn = tk.filter(x => x.done).length, gs = D().goals.filter(g => g.period === 'day' && g.key === ds);
  const tt = D().timetable.filter(e => e.day === satIdx(d)).sort((a, b) => a.start.localeCompare(b.start));
  return `<div class="card datenav"><button class="btn sm" data-a="dayShift" data-id="-1">‹ ${t('prev')}</button><div class="ttl">${dateLabel(d)}</div>
    <button class="btn sm" data-a="dayShift" data-id="1">${t('next')} ›</button><button class="btn sm" data-a="dayToday">${t('todayBtn')}</button><input type="date" style="width:auto" value="${ds}" data-c="pickDay"></div>
  <div class="grid g2">
   <div class="card"><h3>${t('tasks')} <span class="muted tiny">(${dn}/${tk.length} ${t('doneOf')})</span></h3>
     <form data-f="addTask" class="row" style="margin-bottom:10px"><input class="grow" name="text" required placeholder="${t('taskPh')}">
       <select name="subject" style="width:auto">${subjOptions()}</select><select name="prio" style="width:auto"><option value="mid">${t('mid')}</option><option value="high">${t('high')}</option><option value="low">${t('low')}</option></select>
       <button class="btn primary">${t('addTask')}</button></form>
     <ul class="list">${tk.length ? sortTasks(tk).map(taskItem).join('') : `<li class="empty">${t('noTasks')}</li>`}</ul></div>
   <div class="grid">
     <div class="card"><h3>${t('moodQ')}</h3><div class="moods">${TR.moods.map((e, i) => `<button class="${m.mood === i + 1 ? 'on' : ''}" data-a="setMood" data-id="${i + 1}">${e}</button>`).join('')}</div>
       <div class="row" style="margin-top:12px"><label class="grow">${t('energy')}<input type="number" min="1" max="5" value="${m.energy ?? ''}" data-c="mfield" data-k="energy"></label>
       <label class="grow">${t('sleep')}<input type="number" min="0" max="24" step="0.5" value="${m.sleep ?? ''}" data-c="mfield" data-k="sleep"></label>
       <label class="grow">${t('water')}<input type="number" min="0" max="30" value="${m.water ?? ''}" data-c="mfield" data-k="water"></label></div></div>
     <div class="card"><h3>${t('goals')}</h3>${goalForm('day', ds)}${goalList(gs)}</div>
   </div></div>
  <div class="grid g2">
    <div class="card"><h3>${t('timetable')}</h3>${tt.length ? `<ul class="list">${tt.map(e => `<li class="item"><span class="mono tiny">${e.start}–${e.end}</span><span class="tx">${esc(e.text)} ${e.room ? '· ' + esc(e.room) : ''}</span></li>`).join('')}</ul>` : `<div class="empty">—</div>`}</div>
    <div class="card"><h3>${t('dayNote')}</h3><textarea data-c="dayNote" placeholder="${t('dayNotePh')}">${esc(D().dayNotes[ds] || '')}</textarea>
      <div class="tiny muted" style="margin-top:6px">${t('studyMin')}: <b class="mono">${minutesOn(ds)}</b></div></div>
  </div>`;
}
const goalForm = (period, key) => `<form data-f="addGoal" data-period="${period}" data-key="${key}" class="row" style="margin-bottom:8px"><input class="grow" name="text" required placeholder="${t('goalPh')}"><button class="btn sm primary">${t('addGoal')}</button></form>`;
const goalList = gs => `<ul class="list">${gs.length ? gs.map(g => `<li class="item ${g.done ? 'done' : ''}"><input type="checkbox" ${g.done ? 'checked' : ''} data-a="toggleGoal" data-id="${g.id}"><span class="tx">${esc(g.text)}</span><button class="x" data-a="delGoal" data-id="${g.id}">✕</button></li>`).join('') : `<li class="empty">—</li>`}</ul>`;

function periodInfo(type) {
  const off = S.off[type], now = new Date();
  if (type === 'weekly') { const s = addDays(weekStart(now), off * 7); return { start: s, days: 7, key: fmt(s), label: `${shortLabel(s)} – ${shortLabel(addDays(s, 6))}`, pad: 0 }; }
  if (type === 'biweekly') { const s = addDays(biweekStart(now), off * 14); return { start: s, days: 14, key: fmt(s), label: `${shortLabel(s)} – ${shortLabel(addDays(s, 13))}`, pad: 0 }; }
  const f = new Date(now.getFullYear(), now.getMonth() + off, 1), n = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
  return { start: f, days: n, key: `${f.getFullYear()}-${pad(f.getMonth() + 1)}`, label: monthLabel(f), pad: satIdx(f) };
}
function vPeriod(type) {
  const p = periodInfo(type), end = addDays(p.start, p.days - 1), a = fmt(p.start), b = fmt(end);
  const tk = D().tasks.filter(x => x.date >= a && x.date <= b), dn = tk.filter(x => x.done).length, td = todayStr();
  const cells = [...Array(p.pad)].map(() => `<div class="day blank"></div>`);
  for (let i = 0; i < p.days; i++) {
    const d = addDays(p.start, i), ds = fmt(d), tt = tasksOn(ds), dd = tt.filter(x => x.done).length, mi = minutesOn(ds), mo = D().moods[ds];
    cells.push(`<div class="day ${ds === td ? 'today' : ''}" data-a="openDay" data-id="${ds}"><span class="n">${d.getDate()} ${mo ? TR.moods[mo.mood - 1] || '' : ''}</span>
      ${tt.length ? `<span>${dd}/${tt.length} ✔</span><div class="bar"><i style="width:${Math.round(dd / tt.length * 100)}%"></i></div>` : ''}${mi ? `<span class="muted">⏱ ${mi}</span>` : ''}</div>`);
  }
  const heads = [...Array(7)].map((_, i) => `<div class="h">${wdName(i).slice(0, S.lang === 'ar' ? 6 : 3)}</div>`).join('');
  const gs = D().goals.filter(g => g.period === type && g.key === p.key);
  return `<div class="card datenav"><button class="btn sm" data-a="perShift" data-t="${type}" data-id="-1">‹ ${t('prev')}</button><div class="ttl">${p.label}</div>
    <button class="btn sm" data-a="perShift" data-t="${type}" data-id="1">${t('next')} ›</button><button class="btn sm" data-a="perShift" data-t="${type}" data-id="0">${t('todayBtn')}</button></div>
  <div class="grid g3"><div class="card stat"><span class="v">${dn}/${tk.length}</span><span class="l">${t('tasksTotal')} ${t('doneOf')}</span><div class="bar"><i style="width:${tk.length ? Math.round(dn / tk.length * 100) : 0}%"></i></div></div>
    <div class="card stat"><span class="v">${minutesRange(a, b)}</span><span class="l">${t('studyMin')}</span></div>
    <div class="card stat"><span class="v">${gs.filter(g => g.done).length}/${gs.length}</span><span class="l">${t('goals')}</span></div></div>
  <div class="card"><div class="cal">${heads}${cells.join('')}</div></div>
  <div class="card"><h3>${t('periodGoals')}</h3>${goalForm(type, p.key)}${goalList(gs)}</div>`;
}

// ----- Pomodoro (runtime state) -----
const P = { mode: 'focus', remaining: 25 * 60, running: false, end: 0, subject: '', timer: null };
const pomoLen = () => (P.mode === 'focus' ? D().settings.focus : D().settings.brk) * 60;
const mmss = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
function beep() { try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); setTimeout(() => { o.stop(); c.close(); }, 600); } catch {} }
function pomoTick() {
  if (!P.running) return;
  P.remaining = Math.max(0, (P.end - Date.now()) / 1000);
  const el = $('#pomoTime'); if (el) el.textContent = mmss(P.remaining);
  if (P.remaining <= 0) {
    P.running = false; clearInterval(P.timer); beep();
    if (P.mode === 'focus') { D().sessions.push({ id: uid(), date: todayStr(), subject: P.subject, min: D().settings.focus }); save(); toast(t('sessionSaved')); }
    P.mode = P.mode === 'focus' ? 'brk' : 'focus'; P.remaining = pomoLen(); render();
  }
}
function vStudy() {
  const now = new Date(), a = fmt(weekStart(now)), b = fmt(addDays(weekStart(now), 6));
  const per = D().subjects.map(s => ({ l: s.name.slice(0, 8), v: D().sessions.filter(x => x.subject === s.id && x.date >= a && x.date <= b).reduce((q, x) => q + x.min, 0) }));
  return `<div class="grid g2">
   <div class="card pomo"><h3>${t('timer')}</h3>
     <div><span class="chip ${P.mode === 'focus' ? 'on' : ''}">${t('focus')}</span><span class="chip ${P.mode === 'brk' ? 'on' : ''}">${t('brk')}</span></div>
     <div class="time" id="pomoTime">${mmss(P.remaining)}</div>
     <label style="text-align:start">${t('subject')}<select data-c="pomoSubj">${subjOptions().replace(`value="${P.subject}"`, `value="${P.subject}" selected`)}</select></label>
     <div class="row" style="justify-content:center"><button class="btn primary" data-a="pomoToggle">${P.running ? t('pause') : t('start')}</button><button class="btn" data-a="pomoReset">${t('reset')}</button></div>
     <div class="row" style="margin-top:12px"><label class="grow">${t('focusMin')}<input type="number" min="1" max="120" value="${D().settings.focus}" data-c="setFocus"></label><label class="grow">${t('brkMin')}<input type="number" min="1" max="60" value="${D().settings.brk}" data-c="setBrk"></label></div></div>
   <div class="grid">
     <div class="card"><h3>${t('subjects')}</h3>
       <form data-f="addSubject" class="row" style="margin-bottom:8px"><input class="grow" name="name" required placeholder="${t('subjName')}"><input type="date" name="exam" style="width:auto" title="${t('examDate')}"><input type="color" name="color" value="#22d3ee"><button class="btn primary sm">${t('add')}</button></form>
       ${D().subjects.length ? `<ul class="list">${D().subjects.map(s => `<li class="item"><span class="tag" style="color:${s.color}">●</span><span class="tx">${esc(s.name)}</span>${s.exam ? `<span class="tag ${daysUntil(s.exam) <= 7 ? 'p-high' : 'p-low'}">${daysUntil(s.exam) >= 0 ? daysUntil(s.exam) + ' ' + t('daysLeft') : s.exam}</span>` : ''}<button class="x" data-a="delSubject" data-id="${s.id}">✕</button></li>`).join('')}</ul>` : `<div class="empty">${t('noSubjects')}</div>`}</div>
     <div class="card"><h3>${t('logManual')}</h3><form data-f="logStudy" class="row"><select name="subject" class="grow">${subjOptions()}</select><input name="min" type="number" min="1" max="600" required placeholder="${t('minutes')}" style="width:110px"><button class="btn primary sm">${t('log')}</button></form></div>
   </div></div>
   <div class="card"><h3>${t('perSubject')}</h3>${per.length ? bars(per) : `<div class="empty">—</div>`}</div>`;
}

function vTimetable() {
  const cols = [...Array(7)].map((_, i) => {
    const es = D().timetable.filter(e => e.day === i).sort((a, b) => a.start.localeCompare(b.start));
    return `<div class="card"><h3>${wdName(i)}</h3>${es.length ? `<ul class="list">${es.map(e => `<li class="item"><span class="mono tiny">${e.start}–${e.end}</span><span class="tx">${esc(e.text)}${e.room ? ' · ' + esc(e.room) : ''}</span><button class="x" data-a="delTT" data-id="${e.id}">✕</button></li>`).join('')}</ul>` : `<div class="empty">—</div>`}</div>`;
  }).join('');
  return `<div class="card"><h3>${t('add')}</h3><form data-f="addTT" class="row"><select name="day" style="width:auto">${[...Array(7)].map((_, i) => `<option value="${i}">${wdName(i)}</option>`).join('')}</select>
    <label style="margin:0">${t('from')}<input type="time" name="start" required value="09:00"></label><label style="margin:0">${t('to')}<input type="time" name="end" required value="10:30"></label>
    <input class="grow" name="text" required placeholder="${t('what')}"><input name="room" placeholder="${t('room')}" style="width:150px"><button class="btn primary">${t('add')}</button></form></div>
    <div class="grid g3">${cols}</div>`;
}

function vHabits() {
  const ws = weekStart(new Date()), days = [...Array(7)].map((_, i) => addDays(ws, i));
  return `<div class="card"><h3>${t('habits')}</h3><form data-f="addHabit" class="row" style="margin-bottom:10px"><input class="grow" name="name" required placeholder="${t('habitPh')}"><button class="btn primary">${t('add')}</button></form>
  ${D().habits.length ? `<table class="t"><tr><th>${t('habitName')}</th>${days.map(d => `<th>${wdName(satIdx(d)).slice(0, 3)}<br><span class="tiny muted">${d.getDate()}</span></th>`).join('')}<th>🔥</th><th></th></tr>
   ${D().habits.map(h => { let s = 0, d = new Date(); if (!h.days[fmt(d)]) d = addDays(d, -1); while (h.days[fmt(d)]) { s++; d = addDays(d, -1); }
     return `<tr><td>${esc(h.name)}</td>${days.map(d => `<td><input type="checkbox" ${h.days[fmt(d)] ? 'checked' : ''} data-a="toggleHabit" data-id="${h.id}" data-d="${fmt(d)}"></td>`).join('')}<td class="mono">${s}</td><td><button class="x" data-a="delHabit" data-id="${h.id}">✕</button></td></tr>`; }).join('')}</table>` : `<div class="empty">—</div>`}</div>`;
}

function vMood() {
  const days = [...Array(30)].map((_, i) => addDays(new Date(), i - 29)), ms = days.map(d => D().moods[fmt(d)]).filter(Boolean);
  const avg = k => { const v = ms.map(m => +m[k]).filter(x => x > 0); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : '—'; };
  return `<div class="grid g3"><div class="card stat"><span class="v">${avg('mood')}</span><span class="l">${t('avgMood')} (1-5)</span></div><div class="card stat"><span class="v">${avg('sleep')}</span><span class="l">${t('avgSleep')}</span></div><div class="card stat"><span class="v">${avg('water')}</span><span class="l">${t('avgWater')}</span></div></div>
  <div class="card"><h3>${t('moodTrend')}</h3><div style="display:grid;grid-template-columns:repeat(10,1fr);gap:6px">${days.map(d => { const m = D().moods[fmt(d)]; return `<div class="mood-cell" title="${fmt(d)}" style="cursor:pointer" data-a="openDay" data-id="${fmt(d)}">${m && m.mood ? TR.moods[m.mood - 1] : `<span class="tiny muted">${d.getDate()}</span>`}</div>`; }).join('')}</div></div>
  <div class="card"><h3>${t('sleep')}</h3>${bars(days.slice(-14).map(d => ({ l: String(d.getDate()), v: +((D().moods[fmt(d)] || {}).sleep || 0) })))}</div>`;
}

function vNotes() {
  const e = D().notes.find(n => n.id === S.editNote), q = S.noteQ.toLowerCase();
  const list = D().notes.filter(n => !q || (n.title + n.body).toLowerCase().includes(q)).sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="grid g2"><div class="card"><h3>${e ? t('edit') : t('newNote')}</h3><form data-f="saveNote"><label>${t('title')}<input name="title" required value="${esc(e ? e.title : '')}"></label>
    <label>${t('body')}<textarea name="body" rows="8">${esc(e ? e.body : '')}</textarea></label><div class="row"><button class="btn primary">${t('save')}</button>${e ? `<button type="button" class="btn" data-a="cancelNote">${t('cancel')}</button>` : ''}</div></form></div>
   <div class="card"><h3>${t('notes')}</h3><input placeholder="${t('search')}" value="${esc(S.noteQ)}" data-c="noteQ" style="margin-bottom:8px">
    <ul class="list">${list.length ? list.map(n => `<li class="item" style="align-items:flex-start"><span class="tx"><b>${esc(n.title)}</b><br><span class="tiny muted">${n.date}</span><br>${esc(n.body).replace(/\n/g, '<br>')}</span><button class="btn sm" data-a="editNote" data-id="${n.id}">${t('edit')}</button><button class="x" data-a="delNote" data-id="${n.id}">✕</button></li>`).join('') : `<li class="empty">—</li>`}</ul></div></div>`;
}

function dueCards() { const td = todayStr(); return D().cards.filter(c => !c.due || c.due <= td); }
function vCards() {
  const due = dueCards(), c = due[0];
  return `<div class="grid g2"><div class="card"><h3>${t('review')}</h3>${c ? `<div class="flash" data-a="flip">${S.cardFlip ? esc(c.back) : esc(c.front)}</div><div class="tiny muted" style="text-align:center;margin:6px">${S.cardFlip ? '' : t('flip')} · ${due.length} / ${D().cards.length}</div>
     ${S.cardFlip ? `<div class="row" style="justify-content:center"><button class="btn danger" data-a="cardAgain" data-id="${c.id}">${t('again')}</button><button class="btn primary" data-a="cardKnew" data-id="${c.id}">${t('knew')}</button></div>` : ''}` : `<div class="empty">${t('noCards')}</div>`}</div>
    <div class="card"><h3>${t('add')} (${D().cards.length} ${t('cardsLeft')})</h3><form data-f="addCard"><label>${t('front')}<textarea name="front" rows="2" required></textarea></label><label>${t('back')}<textarea name="back" rows="2" required></textarea></label><button class="btn primary">${t('add')}</button></form>
    ${D().cards.length ? `<ul class="list" style="margin-top:10px;max-height:220px;overflow:auto">${D().cards.map(x => `<li class="item"><span class="tx">${esc(x.front)}</span><button class="x" data-a="delCard" data-id="${x.id}">✕</button></li>`).join('')}</ul>` : ''}</div></div>`;
}

const FORMULAS = [
  ['Shannon capacity', 'سعة شانون', 'C = B · log₂(1 + SNR)', 'Max error-free bit rate over a noisy channel', 'أقصى معدل بيانات بدون أخطاء في قناة بها ضوضاء'],
  ['Nyquist rate', 'معدل نايكويست', 'fs ≥ 2·fmax  |  Rb = 2B·log₂M', 'Minimum sampling rate / noiseless channel capacity', 'أقل معدل أخذ عينات / سعة قناة بدون ضوضاء'],
  ['dB conversions', 'تحويلات الديسيبل', 'dB = 10·log₁₀(P₂/P₁) = 20·log₁₀(V₂/V₁)', 'dBm = 10·log₁₀(P / 1mW)', 'dBm = 10·log₁₀(P / 1mW)'],
  ['Wavelength', 'الطول الموجي', 'λ = c / f   (c = 3×10⁸ m/s)', '', ''],
  ['Free-space path loss', 'فقد المسار في الفراغ', 'FSPL(dB) = 32.44 + 20log₁₀(d_km) + 20log₁₀(f_MHz)', '', ''],
  ['Friis transmission', 'معادلة فريس', 'Pr = Pt·Gt·Gr·(λ / 4πd)²', '', ''],
  ['AM modulation index', 'معامل التضمين AM', 'm = Am/Ac  ;  BW = 2·fm  ;  η = m²/(2+m²)', '', ''],
  ['FM / Carson’s rule', 'FM وقاعدة كارسون', 'β = Δf/fm  ;  BW ≈ 2(Δf + fm)', '', ''],
  ['Signal-to-noise', 'نسبة الإشارة للضوضاء', 'SNR(dB) = 10·log₁₀(Ps/Pn)  ;  Pn = k·T·B', 'k = 1.38×10⁻²³ J/K', 'k = 1.38×10⁻²³ J/K'],
  ['PCM bit rate', 'معدل PCM', 'Rb = fs · n   ;   SQNR ≈ 6.02n + 1.76 dB', '', ''],
  ['Baud vs bit rate', 'Baud و Bit rate', 'Rb = Rs · log₂M', 'M = number of symbols', 'M = عدد الرموز'],
  ['Bandwidth-efficiency', 'كفاءة النطاق', 'η = Rb / B   (bit/s/Hz)', '', ''],
  ['Eb/N0 & BER (BPSK)', 'Eb/N0 و BER', 'Pb = Q(√(2Eb/N0))', '', ''],
  ['Transmission line', 'خط النقل', 'Γ = (ZL−Z0)/(ZL+Z0)  ;  VSWR = (1+|Γ|)/(1−|Γ|)', '', ''],
  ['Skin depth', 'عمق الجلد', 'δ = 1/√(π f μ σ)', '', ''],
  ['Antenna gain / dipole', 'كسب الهوائي', 'G = η·(4π·Ae / λ²)  ;  Ae = G·λ²/4π', '', ''],
];
function vFormulas() {
  const calc = (id, title, fields, hint) => `<div class="fm"><b>${title}</b>${fields.map(f => `<label>${f[1]}<input type="number" step="any" data-calc="${id}" data-n="${f[0]}"></label>`).join('')}<div class="res" id="res_${id}">${hint || ''}</div></div>`;
  return `<div class="card"><h3>${t('calc')}</h3><div class="grid g3">
    ${calc('shannon', 'Shannon C = B·log₂(1+SNR)', [['b', 'B (Hz)'], ['snr', 'SNR (dB)']])}
    ${calc('fspl', 'FSPL (dB)', [['d', 'd (km)'], ['f', 'f (MHz)']])}
    ${calc('wl', 'λ = c/f', [['f', 'f (MHz)']])}
    ${calc('db', 'Ratio → dB (power)', [['r', 'P₂ / P₁']])}
    ${calc('dbr', 'dB → ratio (power)', [['db', 'dB']])}
    ${calc('pcm', 'PCM bit rate', [['fs', 'fs (Hz)'], ['n', 'bits/sample']])}
  </div></div>
  <div class="card"><h3>${t('formulaList')}</h3><div class="grid g2">${FORMULAS.map(f => `<div class="fm"><b>${S.lang === 'ar' ? f[1] : f[0]}</b><code>${f[2]}</code><span class="tiny muted">${S.lang === 'ar' ? f[4] : f[3]}</span></div>`).join('')}</div></div>`;
}
function runCalc(el) {
  const id = el.dataset.calc, box = el.closest('.fm'), v = n => parseFloat(box.querySelector(`[data-n=${n}]`).value), out = $('#res_' + id);
  const ok = (...a) => a.every(x => isFinite(x)); let r = '';
  if (id === 'shannon') { const b = v('b'), s = v('snr'); if (ok(b, s)) r = `C = ${(b * Math.log2(1 + 10 ** (s / 10)) / 1e6).toFixed(4)} Mbit/s`; }
  if (id === 'fspl') { const d = v('d'), f = v('f'); if (ok(d, f) && d > 0 && f > 0) r = `FSPL = ${(32.44 + 20 * Math.log10(d) + 20 * Math.log10(f)).toFixed(2)} dB`; }
  if (id === 'wl') { const f = v('f'); if (ok(f) && f > 0) r = `λ = ${(300 / f).toFixed(4)} m`; }
  if (id === 'db') { const x = v('r'); if (ok(x) && x > 0) r = `${(10 * Math.log10(x)).toFixed(3)} dB`; }
  if (id === 'dbr') { const x = v('db'); if (ok(x)) r = `× ${(10 ** (x / 10)).toPrecision(5)}`; }
  if (id === 'pcm') { const f = v('fs'), n = v('n'); if (ok(f, n)) r = `Rb = ${(f * n / 1e3).toFixed(2)} kbit/s · SQNR ≈ ${(6.02 * n + 1.76).toFixed(2)} dB`; }
  out.textContent = r;
}

function vSettings() {
  return `<div class="grid g2"><div class="card"><h3>${t('settingsLang')}</h3><div class="row"><button class="btn ${S.lang === 'ar' ? 'primary' : ''}" data-a="setLang" data-id="ar">العربية</button><button class="btn ${S.lang === 'en' ? 'primary' : ''}" data-a="setLang" data-id="en">English</button></div>
    <h3 style="margin-top:16px">${t('settingsTheme')}</h3><div class="row"><button class="btn ${S.theme === 'dark' ? 'primary' : ''}" data-a="setTheme" data-id="dark">🌙 ${t('dark')}</button><button class="btn ${S.theme === 'light' ? 'primary' : ''}" data-a="setTheme" data-id="light">☀️ ${t('light')}</button></div></div>
    <div class="card"><h3>${t('export')} / ${t('import')}</h3><div class="row"><button class="btn" data-a="export">${t('export')}</button><label class="btn" style="margin:0;cursor:pointer">${t('import')}<input type="file" accept=".json" data-c="import" hidden></label></div>
    <h3 style="margin-top:16px">${t('wipe')}</h3><button class="btn danger" data-a="wipe">${t('wipe')}</button></div></div>`;
}

const VIEWS = { dashboard: vDashboard, daily: vDaily, weekly: () => vPeriod('weekly'), biweekly: () => vPeriod('biweekly'), monthly: () => vPeriod('monthly'), study: vStudy, timetable: vTimetable, habits: vHabits, mood: vMood, notes: vNotes, cards: vCards, formulas: vFormulas, settings: vSettings };

function applyShell() {
  const h = document.documentElement; h.lang = S.lang; h.dir = S.lang === 'ar' ? 'rtl' : 'ltr'; h.dataset.theme = S.theme;
  document.title = `${t('appName')} · ${t('tagline')}`;
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
  const lb = S.lang === 'ar' ? 'English' : 'العربية', tb = S.theme === 'dark' ? '☀️' : '🌙';
  ['#langBtn', '#authLang'].forEach(s => $(s).textContent = lb); ['#themeBtn', '#authTheme'].forEach(s => $(s).textContent = tb);
  $('#sideLogo').innerHTML = logoHtml(); $('#authLogo').innerHTML = logoHtml();
  const reg = S.authMode === 'register';
  $('#authTitle').textContent = t(reg ? 'regTitle' : 'welcomeTitle'); $('#authSub').textContent = t('tagline');
  $('#authBtn').textContent = t(reg ? 'register' : 'login'); $('#authSwitch').textContent = t(reg ? 'haveAcc' : 'noAcc'); $('#confirmRow').hidden = !reg;
}
function render() {
  applyShell();
  if (!S.user) return;
  $('#uname').textContent = S.user; $('#avatar').textContent = S.user[0];
  renderNav(); $('#pageTitle').textContent = t(S.route);
  $('#view').innerHTML = VIEWS[S.route]();
}

// ---------- auth ----------
function showAuth() { S.user = null; $('#app').hidden = true; $('#auth').hidden = false; render(); }
function showApp() { $('#auth').hidden = true; $('#app').hidden = false; render(); }
function openUser(u) {
  S.user = u; S.data = Object.assign(defData(), lsGet('fb_data_' + u, {})); S.data.settings = Object.assign({ focus: 25, brk: 5 }, S.data.settings);
  localStorage.setItem('fb_session', u); P.running = false; P.mode = 'focus'; P.remaining = pomoLen(); showApp();
}
$('#authForm').addEventListener('submit', async e => {
  e.preventDefault(); const f = new FormData(e.target), u = f.get('u').trim().toLowerCase(), p = f.get('p'), users = lsGet('fb_users', {}), err = $('#authErr'); err.textContent = '';
  const h = await sha(u + '|finalboard|' + p);
  if (S.authMode === 'register') {
    if (p !== f.get('p2')) return err.textContent = t('errMatch');
    if (users[u]) return err.textContent = t('errExists');
    users[u] = h; lsSet('fb_users', users); e.target.reset(); openUser(u);
  } else {
    if (users[u] !== h) return err.textContent = t('errBad');
    e.target.reset(); openUser(u);
  }
});

// ---------- events ----------
const A = {
  go: el => go(el.dataset.id), toggleSide: () => $('#side').classList.toggle('open'),
  toggleLang: () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; savePref(); render(); },
  toggleTheme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; savePref(); render(); },
  setLang: el => { S.lang = el.dataset.id; savePref(); render(); }, setTheme: el => { S.theme = el.dataset.id; savePref(); render(); },
  authSwitch: () => { S.authMode = S.authMode === 'login' ? 'register' : 'login'; $('#authErr').textContent = ''; render(); },
  logout: () => { localStorage.removeItem('fb_session'); showAuth(); },
  dayShift: el => { S.date = fmt(addDays(parse(S.date), +el.dataset.id)); render(); }, dayToday: () => { S.date = todayStr(); render(); },
  openDay: el => { S.date = el.dataset.id; go('daily'); },
  perShift: el => { const n = +el.dataset.id; S.off[el.dataset.t] = n === 0 ? 0 : S.off[el.dataset.t] + n; render(); },
  toggleTask: el => { const x = D().tasks.find(i => i.id === el.dataset.id); x.done = !x.done; save(); render(); },
  delTask: el => { D().tasks = D().tasks.filter(i => i.id !== el.dataset.id); save(); render(); },
  toggleGoal: el => { const x = D().goals.find(i => i.id === el.dataset.id); x.done = !x.done; save(); render(); },
  delGoal: el => { D().goals = D().goals.filter(i => i.id !== el.dataset.id); save(); render(); },
  setMood: el => { const m = D().moods[S.date] = D().moods[S.date] || {}; m.mood = +el.dataset.id; save(); render(); },
  pomoToggle: () => { if (P.running) { P.remaining = Math.max(0, (P.end - Date.now()) / 1000); P.running = false; clearInterval(P.timer); } else { P.running = true; P.end = Date.now() + P.remaining * 1000; P.timer = setInterval(pomoTick, 300); } render(); },
  pomoReset: () => { P.running = false; clearInterval(P.timer); P.remaining = pomoLen(); render(); },
  delSubject: el => { D().subjects = D().subjects.filter(i => i.id !== el.dataset.id); save(); render(); },
  delTT: el => { D().timetable = D().timetable.filter(i => i.id !== el.dataset.id); save(); render(); },
  toggleHabit: el => { const h = D().habits.find(i => i.id === el.dataset.id), d = el.dataset.d; h.days[d] ? delete h.days[d] : h.days[d] = true; save(); render(); },
  delHabit: el => { D().habits = D().habits.filter(i => i.id !== el.dataset.id); save(); render(); },
  editNote: el => { S.editNote = el.dataset.id; render(); }, cancelNote: () => { S.editNote = null; render(); },
  delNote: el => { D().notes = D().notes.filter(i => i.id !== el.dataset.id); save(); render(); },
  flip: () => { S.cardFlip = !S.cardFlip; render(); },
  cardKnew: el => { const c = D().cards.find(i => i.id === el.dataset.id); c.box = Math.min(5, (c.box || 1) + 1); c.due = fmt(addDays(new Date(), [0, 1, 2, 4, 8, 16][c.box])); S.cardFlip = false; save(); render(); },
  cardAgain: el => { const c = D().cards.find(i => i.id === el.dataset.id); c.box = 1; c.due = todayStr(); D().cards = [...D().cards.filter(i => i !== c), c]; S.cardFlip = false; save(); render(); },
  delCard: el => { D().cards = D().cards.filter(i => i.id !== el.dataset.id); save(); render(); },
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D(), null, 1)], { type: 'application/json' })); a.download = `finalboard-${S.user}-${todayStr()}.json`; a.click(); },
  wipe: () => { if (confirm(t('sure'))) { S.data = defData(); save(); render(); } },
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el && A[el.dataset.a]) A[el.dataset.a](el, e); });

const F = {
  addTask: f => { D().tasks.push({ id: uid(), text: f.get('text').trim(), date: S.date, done: false, subject: f.get('subject'), prio: f.get('prio') }); },
  addGoal: (f, form) => { D().goals.push({ id: uid(), text: f.get('text').trim(), period: form.dataset.period, key: form.dataset.key, done: false }); },
  addSubject: f => { D().subjects.push({ id: uid(), name: f.get('name').trim(), exam: f.get('exam'), color: f.get('color') }); },
  logStudy: f => { D().sessions.push({ id: uid(), date: todayStr(), subject: f.get('subject'), min: +f.get('min') }); toast(t('sessionSaved')); },
  addTT: f => { D().timetable.push({ id: uid(), day: +f.get('day'), start: f.get('start'), end: f.get('end'), text: f.get('text').trim(), room: f.get('room').trim() }); },
  addHabit: f => { D().habits.push({ id: uid(), name: f.get('name').trim(), days: {} }); },
  saveNote: f => { const e = D().notes.find(n => n.id === S.editNote); if (e) { e.title = f.get('title'); e.body = f.get('body'); } else D().notes.push({ id: uid(), title: f.get('title'), body: f.get('body'), date: todayStr() }); S.editNote = null; },
  addCard: f => { D().cards.push({ id: uid(), front: f.get('front').trim(), back: f.get('back').trim(), box: 1, due: todayStr() }); },
};
document.addEventListener('submit', e => { const n = e.target.dataset.f; if (!n || !F[n]) return; e.preventDefault(); F[n](new FormData(e.target), e.target); save(); render(); });

document.addEventListener('change', e => {
  const el = e.target, c = el.dataset.c; if (!c) return;
  if (c === 'pickDay' && el.value) { S.date = el.value; render(); }
  if (c === 'mfield') { const m = D().moods[S.date] = D().moods[S.date] || {}; m[el.dataset.k] = el.value === '' ? undefined : +el.value; save(); }
  if (c === 'pomoSubj') P.subject = el.value;
  if (c === 'setFocus' || c === 'setBrk') { D().settings[c === 'setFocus' ? 'focus' : 'brk'] = Math.max(1, +el.value || 25); save(); if (!P.running) { P.remaining = pomoLen(); render(); } }
  if (c === 'import' && el.files[0]) { el.files[0].text().then(txt => { try { S.data = Object.assign(defData(), JSON.parse(txt)); save(); toast(t('imported')); render(); } catch { toast('Invalid file'); } }); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.c === 'dayNote') { D().dayNotes[S.date] = el.value; save(); }
  if (el.dataset.c === 'noteQ') { S.noteQ = el.value; const pos = el.selectionStart; render(); const n = $('[data-c=noteQ]'); n.focus(); n.setSelectionRange(pos, pos); }
  if (el.dataset.calc) runCalc(el);
});

// ---------- boot ----------
(function boot() {
  const pref = lsGet('fb_pref', null);
  if (pref) { S.lang = pref.lang || 'ar'; S.theme = pref.theme || 'dark'; }
  else if (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) S.theme = 'light';
  const ses = localStorage.getItem('fb_session');
  if (ses && lsGet('fb_users', {})[ses]) openUser(ses); else showAuth();
})();
