'use strict';
/* FinalBoard – Communications Engineering study & life planner. All data lives in this browser (localStorage). */

// ---------- i18n  [en, ar] ----------
const TR = {
  appName:['FinalBoard','فاينل بورد'], tagline:['Communications Engineering · Study & Life Planner','مخطط المذاكرة والحياة · هندسة الاتصالات'],
  username:['Username','اسم المستخدم'], password:['Password','كلمة المرور'], confirm:['Confirm password','تأكيد كلمة المرور'],
  login:['Log in','تسجيل الدخول'], register:['Create account','إنشاء حساب'], logout:['Log out','خروج'],
  noAcc:['No account? Create one','معندكش حساب؟ أنشئ حساب'], haveAcc:['Have an account? Log in','عندك حساب؟ سجّل دخول'],
  authNote:['Accounts and data are stored only in this browser/device.','الحسابات والبيانات بتتخزن في المتصفح/الجهاز ده بس.'],
  errExists:['Username already taken','اسم المستخدم موجود بالفعل'], errBad:['Wrong username or password','اسم المستخدم أو كلمة المرور غلط'], errMatch:['Passwords do not match','كلمتا المرور غير متطابقتين'],
  welcomeTitle:['Welcome back','أهلاً بيك'], regTitle:['Create your account','أنشئ حسابك'],
  todo:['To-Do','المهام'], focus:['Pomodoro','بومودورو'], subjTab:['Subjects','المواد'],
  fAll:['All','الكل'], fActive:['Active','متبقية'], fDone:['Done','تمت'], toTomorrow:['Tomorrow','بكرة'], toToday:['Today','النهاردة'], clearDone:['Clear done','امسح المنتهية'], carried:['Carried over','متأجلة من قبل'], todoTitle:['Daily to-do','قايمة اليوم'], allClear:['All clear! 🎉','خلصت كل حاجة! 🎉'], longBrk:['Long break','راحة طويلة'], longMin:['Long break (min)','راحة طويلة (د)'], sound:['Sound','الصوت'], sessionsToday:['Sessions today','جلسات النهاردة'], focusToday:['Focus today (min)','تركيز النهاردة (د)'], cycleOf:['4 sessions → long break','4 جلسات ← راحة طويلة'],
  home:['Home','الرئيسية'], day:['Day','اليوم'], plan:['Plan','الخطة'], study:['Study','المذاكرة'], me:['Me','أنا'], settings:['Settings','الإعدادات'],
  weekly:['Week','الأسبوع'], biweekly:['2 Weeks','أسبوعين'], monthly:['Month','الشهر'],
  timer:['Focus','تركيز'], timetable:['Timetable','الجدول'], cards:['Flashcards','فلاش كاردز'], formulas:['Formulas','القوانين'], notes:['Notes','ملاحظات'],
  year:['Year','السنة'], goals:['Goals','الأهداف'], habits:['Habits','العادات'], money:['Money','الفلوس'], lists:['Lists','القوايم'], mood:['Mood','المود'],
  hello:['Hello','أهلاً'], tasks:['Tasks','المهام'], addTask:['Add task','أضف مهمة'], taskPh:['What do you need to do?','عايز تعمل إيه؟'],
  subject:['Subject','المادة'], noSubject:['— none —','— بدون —'], high:['High','عالية'], mid:['Medium','متوسطة'], low:['Low','منخفضة'],
  noTasks:['No tasks yet','مفيش مهام لسه'], of:['of','من'], doneWord:['done','تم'],
  studyToday:['Study today (min)','مذاكرة النهاردة (د)'], streak:['Day streak','أيام متتالية'], todayDone:['Today','النهاردة'],
  nextExam:['Next exam','أقرب امتحان'], daysLeft:['days left','يوم متبقي'], noExam:['No exam set','مفيش امتحان'],
  last7:['Study minutes – last 7 days','دقايق المذاكرة – آخر 7 أيام'], addGoal:['Add','أضف'], goalPh:['A goal for this period…','هدف للفترة دي…'],
  prev:['Prev','السابق'], next:['Next','التالي'], todayBtn:['Today','النهاردة'],
  journal:['Journal','اليوميات'], journalPh:['How was your day? What did you learn?','يومك كان عامل إيه؟ اتعلمت إيه؟'], howFeel:['How do you feel?','حاسس بإيه؟'],
  energy:['Energy 1-5','الطاقة 1-5'], sleep:['Sleep (h)','النوم (س)'], water:['Water (cups)','المياه (أكواب)'],
  periodGoals:['Goals for this period','أهداف الفترة'], studyMin:['Study minutes','دقايق المذاكرة'], tasksTotal:['Tasks','المهام'],
  start:['Start','ابدأ'], pause:['Pause','إيقاف'], reset:['Reset','إعادة'], focusMin:['Focus (min)','التركيز (د)'], brkMin:['Break (min)','الراحة (د)'],
  focusW:['Focus','تركيز'], brk:['Break','راحة'], sessionSaved:['Session saved ✔','اتسجلت الجلسة ✔'],
  subjects:['Subjects & exams','المواد والامتحانات'], subjName:['Subject name','اسم المادة'], examDate:['Exam date','ميعاد الامتحان'], add:['Add','إضافة'],
  logManual:['Log study time','سجّل وقت مذاكرة'], minutes:['Minutes','دقايق'], log:['Log','سجّل'], perSubject:['This week by subject','الأسبوع ده حسب المادة'],
  noSubjects:['Add your subjects first (Signals, EM Waves, Digital Comm…)','ضيف موادك الأول (Signals, EM Waves, Digital Comm…)'],
  from:['From','من'], to:['To','إلى'], what:['Class / activity','المحاضرة / النشاط'], room:['Room (optional)','المكان (اختياري)'],
  habitName:['Habit name','اسم العادة'], newHabit:['New habit','عادة جديدة'], emoji:['Emoji','إيموجي'], consistency:['30-day rate','معدل 30 يوم'],
  moodTrend:['Mood – last 30 days','المود – آخر 30 يوم'], avgMood:['Avg mood','متوسط المود'], avgSleep:['Avg sleep','متوسط النوم'], avgWater:['Avg water','متوسط المياه'],
  newNote:['New note','ملاحظة جديدة'], title:['Title','العنوان'], body:['Content','المحتوى'], save:['Save','حفظ'], search:['Search…','بحث…'], edit:['Edit','تعديل'], cancel:['Cancel','إلغاء'],
  front:['Front (question)','الوجه (سؤال)'], back:['Back (answer)','الخلف (إجابة)'], review:['Review','مراجعة'], flip:['Tap to flip','اضغط للقلب'], knew:['Got it','عرفتها'], again:['Again','تاني'],
  noCards:['No cards due 🎉','مفيش كروت للمراجعة 🎉'], deck:['in deck','في الدك'],
  calc:['Calculators','حاسبات'], formulaList:['Formula sheet','ورقة القوانين'],
  lang:['Language','اللغة'], theme:['Theme','الثيم'], dark:['Dark','داكن'], light:['Light','فاتح'], currency:['Currency','العملة'],
  export:['Export data','تصدير البيانات'], import:['Import data','استيراد البيانات'], wipe:['Erase all my data','مسح كل بياناتي'], sure:['Are you sure?','متأكد؟'], imported:['Imported ✔','تم الاستيراد ✔'],
  daysToGo:['days to go','يوم متبقي'], oneLine:['One line for the year','جملة واحدة للسنة'], yearPh:['This is the year I…','السنة دي هبقى فيها…'],
  gAll:['All','الكل'], gStudy:['Study','مذاكرة'], gHealth:['Health','صحة'], gMoney:['Money','فلوس'], gGrowth:['Growth','تطوير'], gPeople:['People','ناس'], gWork:['Work','شغل'],
  goalName:['Goal (e.g. Finish 20 lectures)','الهدف (مثلاً: خلّص 20 محاضرة)'], target:['Target','الهدف الرقمي'], unit:['Unit','الوحدة'], cat:['Category','التصنيف'], noGoals:['No goals yet — set your first one','مفيش أهداف — حط أول هدف'],
  moneyIn:['Money in','داخل'], moneyOut:['Money out','خارج'], kept:['Kept in','الصافي في'], whatFor:['What was it for?','كان لإيه؟'], amount:['Amount','المبلغ'], out:['Out','مصروف'], inn:['In','دخل'],
  cFood:['Food','أكل'], cTransport:['Transport','مواصلات'], cFun:['Fun','ترفيه'], cStudy:['Study','مذاكرة'], cBills:['Bills','فواتير'], cOther:['Other','أخرى'], cIncome:['Income','دخل'],
  newList:['New list','قايمة جديدة'], listName:['List name (Books, Places…)','اسم القايمة (كتب، أماكن…)'], addItem:['Add item…','أضف عنصر…'],
  quote:['Small steps every day beat big plans never started.','خطوات صغيرة كل يوم أحسن من خطط كبيرة مبتبدأش.'],
  wd:[['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة']],
  wdl:[['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'],['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة']],
};
const FACES = ['😞','🙁','😐','🙂','😄'];
const COLORS = ['#3f4fb5','#2f8f4e','#2a86c8','#b8452f','#2b8a86','#3652b0','#7a8a2c','#8a4fb8','#c0702a','#c0406a'];
const SEED_HABITS = [['😴','Sleep 8 hours','نوم 8 ساعات',0],['🥗','Eat healthy','أكل صحي',1],['💧','Drink 2L water','2 لتر مياه',2],['🏋️','Workout','تمرين',3],['🧘','Reflection','تأمل ومراجعة',4],['📖','Study','مذاكرة',5],['🗓️',"Plan tomorrow's tasks",'خطط مهام بكرة',6]];
const GCATS = ['gStudy','gHealth','gMoney','gGrowth','gPeople','gWork'], GCOL = { gStudy: '#3b5bdb', gHealth: '#e8590c', gMoney: '#2f9e44', gGrowth: '#ae3ec9', gPeople: '#1098ad', gWork: '#d6336c' };
const MCATS = ['cFood','cTransport','cFun','cStudy','cBills','cOther'];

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
const ANCHOR = new Date(2024, 0, 6);
const biweekStart = d => { const w = weekStart(d); return Math.round((w - ANCHOR) / 6048e5) % 2 ? addDays(w, -7) : w; };
const satIdx = d => (d.getDay() + 1) % 7;
const isAr = () => S.lang === 'ar';
const t = k => { const v = TR[k]; return v ? v[isAr() ? 1 : 0] : k; };
const wdShort = i => TR.wd[isAr() ? 1 : 0][i], wdLong = i => TR.wdl[isAr() ? 1 : 0][i];
const locale = () => isAr() ? 'ar-EG' : 'en-GB';
const dateLabel = d => d.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' });
const monthLabel = d => d.toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
const shortLabel = d => d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
const num = n => Number(n).toLocaleString(locale());

// ---------- state & storage ----------
const S = { user: null, data: null, lang: 'ar', theme: 'dark', route: 'home', tab: { plan: 'weekly', study: 'subjTab', me: 'year' }, todoF: 'all', date: todayStr(), off: { weekly: 0, biweekly: 0, monthly: 0 }, authMode: 'login', cardFlip: false, editNote: null, noteQ: '', gcat: 'all', addHabit: false, mm: 0 };
const defData = () => ({ tasks: [], moods: {}, goals: [], subjects: [], sessions: [], habits: [], notes: [], cards: [], timetable: [], dayNotes: {}, settings: { focus: 25, brk: 5, long: 15, sound: true, currency: 'EGP' }, ygoals: [], money: [], lists: [], year: { line: '' }, seeded: false });
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const save = () => { if (S.user) lsSet('fb_data_' + S.user, S.data); };
const savePref = () => lsSet('fb_pref', { lang: S.lang, theme: S.theme });
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const toast = m => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, 2200); };
const D = () => S.data;

// ---------- svg bits ----------
const logoSvg = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="var(--glass2)" stroke="var(--gb)"/><path d="M32 24v26M24 50h16M32 24l-8 26M32 24l8 26M27 38h10" stroke="var(--text)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="19" r="3.6" fill="var(--ring)"/><path class="sig" d="M23 14a12 12 0 0 0 0 10M41 14a12 12 0 0 1 0 10" stroke="var(--ring)" stroke-width="3" fill="none" stroke-linecap="round"/><path class="sig sig2" d="M17 10a19 19 0 0 0 0 18M47 10a19 19 0 0 1 0 18" stroke="var(--ring)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const logoHtml = () => `${logoSvg}<span>FinalBoard</span>`;
function ring(p, size = 56, sw = 5, label) {
  p = Math.max(0, Math.min(100, Math.round(p))); const r = (size - sw) / 2, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle class="rt" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${sw}"/><circle class="rp" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${sw}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-size="${size * .27}">${label ?? p + '%'}</text></svg>`;
}
const heroSvg = `<svg class="bgs" viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6ee8"/><stop offset=".45" stop-color="#b678d8"/><stop offset=".75" stop-color="#f6a3a0"/><stop offset="1" stop-color="#ffd1a1"/></linearGradient></defs>
<rect width="400" height="420" fill="url(#sky)"/><circle cx="285" cy="270" r="30" fill="#fff4c4"/>
<g stroke="#2a2260" stroke-width="4" fill="none" stroke-linecap="round"><path d="M92 360V230M72 360l20-130 20 130M80 320h24M84 280h16"/></g><circle cx="92" cy="224" r="6" fill="#fff4c4"/>
<g stroke="#fff4c4" stroke-width="3" fill="none" stroke-linecap="round"><path class="sig" d="M76 214a22 22 0 0 0 0 20M108 214a22 22 0 0 1 0 20"/><path class="sig sig2" d="M66 206a34 34 0 0 0 0 36M118 206a34 34 0 0 1 0 36"/></g>
<path d="M0 330q50-24 100 0t100 0t100 0t100 0V420H0z" fill="#4aa3b8"/><path d="M0 360q50-20 100 0t100 0t100 0t100 0V420H0z" fill="#f1dfc4"/><path d="M0 390q60-16 120 0t120 0t160 0V420H0z" fill="#d9a85f"/></svg>`;

// ---------- stats helpers ----------
const subjName = id => (D().subjects.find(s => s.id === id) || {}).name || '';
const subjColor = id => (D().subjects.find(s => s.id === id) || {}).color || 'var(--ring)';
const minutesOn = ds => D().sessions.filter(s => s.date === ds).reduce((a, s) => a + s.min, 0);
const minutesRange = (a, b) => D().sessions.filter(s => s.date >= a && s.date <= b).reduce((x, s) => x + s.min, 0);
const tasksOn = ds => D().tasks.filter(x => x.date === ds);
const hName = h => h.n ? h.n[isAr() ? 'ar' : 'en'] : h.name;
function dayProgress(ds) { const tk = tasksOn(ds), hs = D().habits; const total = tk.length + hs.length, done = tk.filter(x => x.done).length + hs.filter(h => h.days[ds]).length; return { done, total, pct: total ? done / total * 100 : 0 }; }
function streak() { let n = 0, d = new Date(); const act = ds => minutesOn(ds) > 0 || dayProgress(ds).done > 0; if (!act(fmt(d))) d = addDays(d, -1); while (act(fmt(d))) { n++; d = addDays(d, -1); } return n; }
const daysUntil = ds => Math.ceil((parse(ds) - parse(todayStr())) / 864e5);

// ---------- navigation ----------
const NAV = [['home', '🏠'], ['day', '☀️'], ['todo', '✅'], ['focus', '⏱️'], ['plan', '🗓️'], ['study', '🎓'], ['me', '👤']];
const TABS = {
  plan: [['weekly'], ['biweekly'], ['monthly']],
  study: [['subjTab'], ['timetable'], ['cards'], ['formulas'], ['notes']],
  me: [['year'], ['goals'], ['habits'], ['money'], ['lists'], ['mood']],
};
const pills = r => TABS[r] ? `<div class="pills">${TABS[r].map(([k]) => `<button class="${S.tab[r] === k ? 'on' : ''}" data-a="tab" data-r="${r}" data-id="${k}">${t(k)}</button>`).join('')}</div>` : '';
function renderNav() { $('#nav').innerHTML = NAV.map(n => `<button class="${S.route === n[0] ? 'on' : ''}" data-a="go" data-id="${n[0]}"><span>${n[1]}</span>${t(n[0])}</button>`).join(''); }
function go(r) { S.route = r; render(); window.scrollTo(0, 0); }

// ---------- shared components ----------
const taskItem = x => `<li class="item ${x.done ? 'done' : ''}"><input type="checkbox" ${x.done ? 'checked' : ''} data-a="toggleTask" data-id="${x.id}">
  <span class="tx">${esc(x.text)}</span>${x.subject ? `<span class="tag" style="color:${subjColor(x.subject)}">${esc(subjName(x.subject))}</span>` : ''}
  <span class="tag p-${x.prio || 'mid'}">${t(x.prio || 'mid')}</span><button class="x" data-a="delTask" data-id="${x.id}">✕</button></li>`;
const prioOrder = { high: 0, mid: 1, low: 2 };
const sortTasks = a => [...a].sort((p, q) => (p.done - q.done) || (prioOrder[p.prio || 'mid'] - prioOrder[q.prio || 'mid']));
const subjOptions = () => `<option value="">${t('noSubject')}</option>` + D().subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
const bars = items => { const mx = Math.max(1, ...items.map(i => i.v)); return `<div class="bars">${items.map(i => `<div><span>${i.v}</span><i style="height:${Math.round(i.v / mx * 100)}%"></i><span>${esc(i.l)}</span></div>`).join('')}</div>`; };
const goalForm = (period, key) => `<form data-f="addGoal" data-period="${period}" data-key="${key}" class="row" style="margin-bottom:10px"><input class="grow" name="text" required placeholder="${t('goalPh')}"><button class="btn sm primary">${t('addGoal')}</button></form>`;
const goalList = gs => `<ul class="list">${gs.length ? gs.map(g => `<li class="item ${g.done ? 'done' : ''}"><input type="checkbox" ${g.done ? 'checked' : ''} data-a="toggleGoal" data-id="${g.id}"><span class="tx">${esc(g.text)}</span><button class="x" data-a="delGoal" data-id="${g.id}">✕</button></li>`).join('') : `<li class="empty">—</li>`}</ul>`;
function weekStrip() {
  const ws = weekStart(parse(S.date)), td = todayStr();
  return `<div class="card strip" style="padding:10px">${[...Array(7)].map((_, i) => { const d = addDays(ws, i), ds = fmt(d), p = dayProgress(ds), m = D().moods[ds];
    return `<div class="sd ${ds === S.date ? 'on' : ''} ${ds === td ? 'today' : ''}" data-a="pickDate" data-id="${ds}"><b>${wdShort(i)} ${d.getDate()}</b>${ring(p.pct, 46, 4)}<span class="face">${m && m.mood ? FACES[m.mood - 1] : ''}</span></div>`; }).join('')}</div>`;
}

// ---------- HOME ----------
function vHome() {
  const td = todayStr(), p = dayProgress(td), tk = tasksOn(td);
  const ex = D().subjects.filter(s => s.exam && daysUntil(s.exam) >= 0).sort((a, b) => a.exam.localeCompare(b.exam))[0];
  const last7 = [...Array(7)].map((_, i) => { const d = addDays(new Date(), i - 6); return { l: wdShort(satIdx(d)), v: minutesOn(fmt(d)) }; });
  const hs = D().habits;
  return `<div class="card"><div class="ch" style="margin:0">${t('hello')} ${esc(S.user)} 👋</div><div class="muted">${dateLabel(new Date())}</div><div class="tiny muted" style="margin-top:6px">“${t('quote')}”</div></div>
  <div class="grid g4">
    <div class="card stat">${ring(p.pct, 70, 6)}<div><div class="v">${p.done}/${p.total}</div><div class="l">${t('todayDone')}</div></div></div>
    <div class="card stat"><div><div class="v">${num(minutesOn(td))}</div><div class="l">${t('studyToday')}</div></div></div>
    <div class="card stat"><div><div class="v">🔥 ${streak()}</div><div class="l">${t('streak')}</div></div></div>
    <div class="card stat"><div><div class="v">${ex ? daysUntil(ex.exam) : '—'}</div><div class="l">${ex ? esc(ex.name) + ' · ' + t('daysLeft') : t('noExam')}</div></div></div>
  </div>
  ${hs.length ? `<div class="card"><div class="ch">${t('habits')}<button class="btn sm" data-a="go" data-id="day">${t('day')} →</button></div><div class="tiles">${hs.map(h => habitTile(h, td)).join('')}</div></div>` : ''}
  <div class="grid g2">
    <div class="card"><div class="ch">${t('tasks')}<button class="btn sm" data-a="go" data-id="day">${t('addTask')} →</button></div><ul class="list">${tk.length ? sortTasks(tk).map(taskItem).join('') : `<li class="empty">${t('noTasks')}</li>`}</ul></div>
    <div class="card"><div class="ch">${t('last7')}</div>${bars(last7)}</div>
  </div>`;
}

// ---------- DAY ----------
function habitTile(h, ds) {
  const done = !!h.days[ds];
  return `<div class="tile ${done ? 'done' : ''}" style="background:${h.color || COLORS[0]}" data-a="toggleHab" data-id="${h.id}" data-d="${ds}"><span class="ck">${done ? '✓' : ''}</span><span class="ic">${esc(h.icon || '⭐')}</span><span class="nm">${esc(hName(h))}</span></div>`;
}
function vDay() {
  const ds = S.date, d = parse(ds), tk = tasksOn(ds), m = D().moods[ds] || {}, p = dayProgress(ds), gs = D().goals.filter(g => g.period === 'day' && g.key === ds);
  const tt = D().timetable.filter(e => e.day === satIdx(d)).sort((a, b) => a.start.localeCompare(b.start));
  return `${weekStrip()}
  <div class="row between"><div><div class="ch" style="margin:0;font-size:1.5rem">${dateLabel(d)}</div><span class="muted">${p.done} ${t('of')} ${p.total}</span></div>
    <div class="row"><button class="btn sm" data-a="dayShift" data-id="-7">‹ ${t('prev')}</button><button class="btn sm" data-a="dayShift" data-id="7">${t('next')} ›</button><button class="btn sm" data-a="dayToday">${t('todayBtn')}</button><input type="date" style="width:auto" value="${ds}" data-c="pickDay"></div></div>
  <div class="tiles">${D().habits.map(h => habitTile(h, ds)).join('')}<div class="tile add" data-a="toggleAddHabit">＋</div></div>
  ${S.addHabit ? `<form data-f="addHabit" class="card row"><input name="icon" placeholder="${t('emoji')}" style="width:80px" maxlength="4" value="⭐"><input class="grow" name="name" required placeholder="${t('habitName')}"><input type="color" name="color" value="${COLORS[S.data.habits.length % COLORS.length]}"><button class="btn primary">${t('add')}</button></form>` : ''}
  <div class="grid g2">
    <div class="card"><div class="ch">${t('tasks')}<span class="muted tiny">${tk.filter(x => x.done).length}/${tk.length}</span></div>
      <form data-f="addTask" class="row" style="margin-bottom:10px"><input class="grow" name="text" required placeholder="${t('taskPh')}"><select name="subject" style="width:auto">${subjOptions()}</select><select name="prio" style="width:auto"><option value="mid">${t('mid')}</option><option value="high">${t('high')}</option><option value="low">${t('low')}</option></select><button class="btn primary">${t('addTask')}</button></form>
      <ul class="list">${tk.length ? sortTasks(tk).map(taskItem).join('') : `<li class="empty">${t('noTasks')}</li>`}</ul></div>
    <div class="card"><div class="ch">${t('journal')}</div>
      <div class="moodbar">${FACES.map((e, i) => `<button class="${m.mood === i + 1 ? 'on' : ''}" data-a="setMood" data-id="${i + 1}">${e}</button>`).join('')}</div>
      <textarea style="margin-top:12px" data-c="dayNote" placeholder="${t('journalPh')}">${esc(D().dayNotes[ds] || '')}</textarea>
      <div class="row" style="margin-top:10px"><label class="grow">${t('energy')}<input type="number" min="1" max="5" value="${m.energy ?? ''}" data-c="mfield" data-k="energy"></label><label class="grow">${t('sleep')}<input type="number" min="0" max="24" step="0.5" value="${m.sleep ?? ''}" data-c="mfield" data-k="sleep"></label><label class="grow">${t('water')}<input type="number" min="0" max="30" value="${m.water ?? ''}" data-c="mfield" data-k="water"></label></div></div>
  </div>
  <div class="grid g2">
    <div class="card"><div class="ch">${t('goals')}</div>${goalForm('day', ds)}${goalList(gs)}</div>
    <div class="card"><div class="ch">${t('timetable')} · ${wdLong(satIdx(d))}</div>${tt.length ? `<ul class="list">${tt.map(e => `<li class="item"><span class="mono tiny">${e.start}–${e.end}</span><span class="tx">${esc(e.text)}${e.room ? ' · ' + esc(e.room) : ''}</span></li>`).join('')}</ul>` : `<div class="empty">—</div>`}
      <div class="tiny muted" style="margin-top:8px">${t('studyMin')}: <b class="mono">${minutesOn(ds)}</b></div></div>
  </div>`;
}

// ---------- PLAN ----------
function periodInfo(type) {
  const off = S.off[type], now = new Date();
  if (type === 'weekly') { const s = addDays(weekStart(now), off * 7); return { start: s, days: 7, key: fmt(s), label: `${shortLabel(s)} – ${shortLabel(addDays(s, 6))}`, pad: 0 }; }
  if (type === 'biweekly') { const s = addDays(biweekStart(now), off * 14); return { start: s, days: 14, key: fmt(s), label: `${shortLabel(s)} – ${shortLabel(addDays(s, 13))}`, pad: 0 }; }
  const f = new Date(now.getFullYear(), now.getMonth() + off, 1), n = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
  return { start: f, days: n, key: `${f.getFullYear()}-${pad(f.getMonth() + 1)}`, label: monthLabel(f), pad: satIdx(f) };
}
function vPeriod(type) {
  const p = periodInfo(type), a = fmt(p.start), b = fmt(addDays(p.start, p.days - 1)), td = todayStr();
  const tk = D().tasks.filter(x => x.date >= a && x.date <= b), dn = tk.filter(x => x.done).length, gs = D().goals.filter(g => g.period === type && g.key === p.key);
  const cells = [...Array(p.pad)].map(() => `<div class="day blank"></div>`);
  for (let i = 0; i < p.days; i++) { const d = addDays(p.start, i), ds = fmt(d), pr = dayProgress(ds), mi = minutesOn(ds), mo = D().moods[ds];
    cells.push(`<div class="day ${ds === td ? 'today' : ''}" data-a="openDay" data-id="${ds}"><span class="n">${d.getDate()} ${mo && mo.mood ? FACES[mo.mood - 1] : ''}</span>${pr.total ? `<span>${pr.done}/${pr.total}</span><div class="bar"><i style="width:${Math.round(pr.pct)}%"></i></div>` : ''}${mi ? `<span style="opacity:.7">⏱ ${mi}</span>` : ''}</div>`); }
  const heads = [...Array(7)].map((_, i) => `<div class="h">${wdShort(i)}</div>`).join('');
  return `<div class="card datenav"><button class="btn sm" data-a="perShift" data-t="${type}" data-id="-1">‹ ${t('prev')}</button><div class="ttl">${p.label}</div><button class="btn sm" data-a="perShift" data-t="${type}" data-id="1">${t('next')} ›</button><button class="btn sm" data-a="perShift" data-t="${type}" data-id="0">${t('todayBtn')}</button></div>
  <div class="grid g3"><div class="card stat">${ring(tk.length ? dn / tk.length * 100 : 0, 64, 6)}<div><div class="v">${dn}/${tk.length}</div><div class="l">${t('tasksTotal')}</div></div></div>
    <div class="card stat"><div><div class="v">${num(minutesRange(a, b))}</div><div class="l">${t('studyMin')}</div></div></div>
    <div class="card stat">${ring(gs.length ? gs.filter(g => g.done).length / gs.length * 100 : 0, 64, 6)}<div><div class="v">${gs.filter(g => g.done).length}/${gs.length}</div><div class="l">${t('goals')}</div></div></div></div>
  <div class="card"><div class="cal">${heads}${cells.join('')}</div></div>
  <div class="card"><div class="ch">${t('periodGoals')}</div>${goalForm(type, p.key)}${goalList(gs)}</div>`;
}
const vPlan = () => pills('plan') + vPeriod(S.tab.plan);

// ---------- STUDY ----------
const P = { mode: 'focus', remaining: 25 * 60, running: false, end: 0, subject: '', timer: null, count: 0 };
const modeMin = m => m === 'focus' ? D().settings.focus : m === 'long' ? D().settings.long : D().settings.brk;
const pomoLen = () => modeMin(P.mode) * 60;
const mmss = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
function beep() { if (!D().settings.sound) return; try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); setTimeout(() => { o.stop(); c.close(); }, 600); } catch {} }
const ARC = 2 * Math.PI * 112;
function pomoPaint() {
  const el = $('#pomoTime'), arc = $('#pomoArc'), full = pomoLen();
  if (el) el.textContent = mmss(P.remaining);
  if (arc) arc.setAttribute('stroke-dashoffset', ARC * (P.remaining / full));
  if (P.running) document.title = `${mmss(P.remaining)} · ${t('appName')}`;
}
function pomoTick() {
  if (!P.running) return;
  P.remaining = Math.max(0, (P.end - Date.now()) / 1000); pomoPaint();
  if (P.remaining <= 0) {
    P.running = false; clearInterval(P.timer); beep();
    if (P.mode === 'focus') { D().sessions.push({ id: uid(), date: todayStr(), subject: P.subject, min: D().settings.focus }); P.count++; save(); toast(t('sessionSaved')); P.mode = P.count % 4 === 0 ? 'long' : 'brk'; }
    else P.mode = 'focus';
    P.remaining = pomoLen(); document.title = `${t('appName')} · ${t('tagline')}`; render();
  }
}
function vFocus() {
  const td = todayStr(), ses = D().sessions.filter(s => s.date === td && s.min >= 1), now = new Date(), a = fmt(weekStart(now)), b = fmt(addDays(weekStart(now), 6));
  const per = D().subjects.map(s => ({ l: s.name.slice(0, 8), v: D().sessions.filter(x => x.subject === s.id && x.date >= a && x.date <= b).reduce((q, x) => q + x.min, 0) }));
  const full = pomoLen(), cyc = P.count % 4;
  return `<div class="grid g2">
   <div class="card pomo"><div><span class="chip ${P.mode === 'focus' ? 'on' : ''}">${t('focusW')}</span><span class="chip ${P.mode === 'brk' ? 'on' : ''}">${t('brk')}</span><span class="chip ${P.mode === 'long' ? 'on' : ''}">${t('longBrk')}</span></div>
     <div class="bigring"><svg viewBox="0 0 250 250"><circle cx="125" cy="125" r="112" fill="none" stroke="var(--track)" stroke-width="10"/><circle id="pomoArc" cx="125" cy="125" r="112" fill="none" stroke="var(--ring)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${ARC}" stroke-dashoffset="${ARC * (P.remaining / full)}" transform="rotate(-90 125 125)" style="transition:stroke-dashoffset .3s linear"/></svg><div class="time" id="pomoTime">${mmss(P.remaining)}</div></div>
     <div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i < cyc ? 'on' : ''}"></i>`).join('')}</div><div class="tiny muted" style="margin-bottom:12px">${t('cycleOf')}</div>
     <label style="text-align:start">${t('subject')}<select data-c="pomoSubj">${subjOptions().replace(`value="${P.subject}"`, `value="${P.subject}" selected`)}</select></label>
     <div class="row" style="justify-content:center"><button class="btn primary" data-a="pomoToggle">${P.running ? t('pause') : t('start')}</button><button class="btn" data-a="pomoReset">${t('reset')}</button><button class="btn" data-a="pomoSkip">⏭</button></div></div>
   <div class="grid">
     <div class="grid g2"><div class="card stat"><div><div class="v">${ses.length}</div><div class="l">${t('sessionsToday')}</div></div></div><div class="card stat"><div><div class="v">${num(minutesOn(td))}</div><div class="l">${t('focusToday')}</div></div></div></div>
     <div class="card"><div class="row" style="text-align:start"><label class="grow">${t('focusMin')}<input type="number" min="1" max="120" value="${D().settings.focus}" data-c="setFocus"></label><label class="grow">${t('brkMin')}<input type="number" min="1" max="60" value="${D().settings.brk}" data-c="setBrk"></label><label class="grow">${t('longMin')}<input type="number" min="1" max="90" value="${D().settings.long}" data-c="setLong"></label></div>
       <label style="display:flex;gap:8px;align-items:center;margin:0"><input type="checkbox" ${D().settings.sound ? 'checked' : ''} data-c="setSound"> ${t('sound')}</label></div>
     <div class="card"><div class="ch">${t('logManual')}</div><form data-f="logStudy" class="row"><select name="subject" class="grow">${subjOptions()}</select><input name="min" type="number" min="1" max="600" required placeholder="${t('minutes')}" style="width:110px"><button class="btn primary sm">${t('log')}</button></form></div>
   </div></div>
   <div class="card"><div class="ch">${t('perSubject')}</div>${per.length ? bars(per) : `<div class="empty">—</div>`}</div>`;
}
function vSubjects() {
  return `<div class="card"><div class="ch">${t('subjects')}</div>
    <form data-f="addSubject" class="row" style="margin-bottom:10px"><input class="grow" name="name" required placeholder="${t('subjName')}"><input type="date" name="exam" style="width:auto" title="${t('examDate')}"><input type="color" name="color" value="#7dd3fc"><button class="btn primary sm">${t('add')}</button></form>
    ${D().subjects.length ? `<ul class="list">${D().subjects.map(s => `<li class="item"><span class="dot" style="background:${s.color}"></span><span class="tx">${esc(s.name)}</span>${s.exam ? `<span class="tag ${daysUntil(s.exam) <= 7 ? 'p-high' : 'p-low'}">${daysUntil(s.exam) >= 0 ? daysUntil(s.exam) + ' ' + t('daysLeft') : s.exam}</span>` : ''}<button class="x" data-a="delSubject" data-id="${s.id}">✕</button></li>`).join('')}</ul>` : `<div class="empty">${t('noSubjects')}</div>`}</div>`;
}
function vTodo() {
  const ds = S.date, td = todayStr(), tk = tasksOn(ds), f = S.todoF, p = dayProgress(ds);
  const shown = sortTasks(tk).filter(x => f === 'all' || (f === 'done' ? x.done : !x.done));
  const old = ds === td ? D().tasks.filter(x => !x.done && x.date < td).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30) : [];
  const tomorrow = fmt(addDays(parse(ds), 1));
  const row = (x, carried) => `<li class="item ${x.done ? 'done' : ''}"><input type="checkbox" ${x.done ? 'checked' : ''} data-a="toggleTask" data-id="${x.id}"><span class="tx">${esc(x.text)}${carried ? ` <span class="tiny muted">· ${shortLabel(parse(x.date))}</span>` : ''}</span>${x.subject ? `<span class="tag" style="color:${subjColor(x.subject)}">${esc(subjName(x.subject))}</span>` : ''}<span class="tag p-${x.prio || 'mid'}">${t(x.prio || 'mid')}</span>${carried ? `<button class="mv" data-a="moveTask" data-id="${x.id}" data-d="${td}">${t('toToday')}</button>` : `<button class="mv" data-a="moveTask" data-id="${x.id}" data-d="${tomorrow}">${t('toTomorrow')} →</button>`}<button class="x" data-a="delTask" data-id="${x.id}">✕</button></li>`;
  return `<div class="card"><div class="todo-head">${ring(p.total ? tk.length ? tk.filter(x => x.done).length / tk.length * 100 : 0 : 0, 72, 6)}<div style="flex:1;min-width:160px"><div class="ch" style="margin:0;font-size:1.3rem">${t('todoTitle')}</div><div class="muted">${dateLabel(parse(ds))} · ${tk.filter(x => x.done).length}/${tk.length}</div></div>
      <div class="row"><button class="btn sm" data-a="dayShift" data-id="-1">‹</button><button class="btn sm" data-a="dayToday">${t('todayBtn')}</button><button class="btn sm" data-a="dayShift" data-id="1">›</button></div></div></div>
   <div class="card"><form data-f="addTask" class="qa"><input name="text" required placeholder="${t('taskPh')}" autofocus><select name="subject" style="width:auto">${subjOptions()}</select><select name="prio" style="width:auto"><option value="mid">${t('mid')}</option><option value="high">${t('high')}</option><option value="low">${t('low')}</option></select><button class="btn primary">${t('addTask')}</button></form></div>
   <div class="row between"><div class="chips">${[['all', 'fAll'], ['active', 'fActive'], ['done', 'fDone']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-a="todoF" data-id="${k}">${t(l)}</button>`).join('')}</div>${tk.some(x => x.done) ? `<button class="btn sm" data-a="clearDone">${t('clearDone')}</button>` : ''}</div>
   <div class="card"><ul class="list">${shown.length ? shown.map(x => row(x, false)).join('') : `<li class="empty">${tk.length && f !== 'done' ? t('allClear') : t('noTasks')}</li>`}</ul></div>
   ${old.length ? `<div class="card"><div class="ch">${t('carried')} <span class="muted tiny">${old.length}</span></div><ul class="list">${old.map(x => row(x, true)).join('')}</ul></div>` : ''}`;
}
function vTimetable() {
  const cols = [...Array(7)].map((_, i) => { const es = D().timetable.filter(e => e.day === i).sort((a, b) => a.start.localeCompare(b.start));
    return `<div class="card"><div class="ch">${wdLong(i)}</div>${es.length ? `<ul class="list">${es.map(e => `<li class="item"><span class="mono tiny">${e.start}–${e.end}</span><span class="tx">${esc(e.text)}${e.room ? ' · ' + esc(e.room) : ''}</span><button class="x" data-a="delTT" data-id="${e.id}">✕</button></li>`).join('')}</ul>` : `<div class="empty">—</div>`}</div>`; }).join('');
  return `<div class="card"><form data-f="addTT" class="row"><select name="day" style="width:auto">${[...Array(7)].map((_, i) => `<option value="${i}">${wdLong(i)}</option>`).join('')}</select>
    <label style="margin:0">${t('from')}<input type="time" name="start" required value="09:00"></label><label style="margin:0">${t('to')}<input type="time" name="end" required value="10:30"></label>
    <input class="grow" name="text" required placeholder="${t('what')}"><input name="room" placeholder="${t('room')}" style="width:150px"><button class="btn primary">${t('add')}</button></form></div><div class="grid g3">${cols}</div>`;
}
function dueCards() { const td = todayStr(); return D().cards.filter(c => !c.due || c.due <= td); }
function vCards() {
  const due = dueCards(), c = due[0];
  return `<div class="grid g2"><div class="card"><div class="ch">${t('review')}</div>${c ? `<div class="flash" data-a="flip">${S.cardFlip ? esc(c.back) : esc(c.front)}</div><div class="tiny muted" style="text-align:center;margin:8px">${S.cardFlip ? '' : t('flip')} · ${due.length} / ${D().cards.length}</div>
     ${S.cardFlip ? `<div class="row" style="justify-content:center"><button class="btn danger" data-a="cardAgain" data-id="${c.id}">${t('again')}</button><button class="btn primary" data-a="cardKnew" data-id="${c.id}">${t('knew')}</button></div>` : ''}` : `<div class="empty">${t('noCards')}</div>`}</div>
    <div class="card"><div class="ch">${t('add')} <span class="muted tiny">${D().cards.length} ${t('deck')}</span></div><form data-f="addCard"><label>${t('front')}<textarea name="front" rows="2" required></textarea></label><label>${t('back')}<textarea name="back" rows="2" required></textarea></label><button class="btn primary">${t('add')}</button></form>
    ${D().cards.length ? `<ul class="list" style="margin-top:12px;max-height:220px;overflow:auto">${D().cards.map(x => `<li class="item"><span class="tx">${esc(x.front)}</span><button class="x" data-a="delCard" data-id="${x.id}">✕</button></li>`).join('')}</ul>` : ''}</div></div>`;
}
const FORMULAS = [
  ['Shannon capacity','سعة شانون','C = B · log₂(1 + SNR)','Max error-free bit rate over a noisy channel','أقصى معدل بيانات بدون أخطاء في قناة بها ضوضاء'],
  ['Nyquist rate','معدل نايكويست','fs ≥ 2·fmax  |  Rb = 2B·log₂M','Minimum sampling rate / noiseless channel capacity','أقل معدل أخذ عينات / سعة قناة بدون ضوضاء'],
  ['dB conversions','تحويلات الديسيبل','dB = 10·log₁₀(P₂/P₁) = 20·log₁₀(V₂/V₁)','dBm = 10·log₁₀(P / 1mW)','dBm = 10·log₁₀(P / 1mW)'],
  ['Wavelength','الطول الموجي','λ = c / f   (c = 3×10⁸ m/s)','',''],
  ['Free-space path loss','فقد المسار في الفراغ','FSPL(dB) = 32.44 + 20log₁₀(d_km) + 20log₁₀(f_MHz)','',''],
  ['Friis transmission','معادلة فريس','Pr = Pt·Gt·Gr·(λ / 4πd)²','',''],
  ['AM modulation','تضمين AM','m = Am/Ac ; BW = 2·fm ; η = m²/(2+m²)','',''],
  ['FM / Carson’s rule','FM وقاعدة كارسون','β = Δf/fm ; BW ≈ 2(Δf + fm)','',''],
  ['Signal-to-noise','نسبة الإشارة للضوضاء','SNR(dB) = 10·log₁₀(Ps/Pn) ; Pn = k·T·B','k = 1.38×10⁻²³ J/K','k = 1.38×10⁻²³ J/K'],
  ['PCM bit rate','معدل PCM','Rb = fs · n ; SQNR ≈ 6.02n + 1.76 dB','',''],
  ['Baud vs bit rate','Baud و Bit rate','Rb = Rs · log₂M','M = number of symbols','M = عدد الرموز'],
  ['Spectral efficiency','كفاءة النطاق','η = Rb / B  (bit/s/Hz)','',''],
  ['BPSK BER','BER لـ BPSK','Pb = Q(√(2Eb/N0))','',''],
  ['Transmission line','خط النقل','Γ = (ZL−Z0)/(ZL+Z0) ; VSWR = (1+|Γ|)/(1−|Γ|)','',''],
  ['Skin depth','عمق الجلد','δ = 1/√(π f μ σ)','',''],
  ['Antenna gain','كسب الهوائي','G = η·(4π·Ae / λ²)','',''],
];
function vFormulas() {
  const calc = (id, title, fields) => `<div class="fm"><b>${title}</b>${fields.map(f => `<label>${f[1]}<input type="number" step="any" data-calc="${id}" data-n="${f[0]}"></label>`).join('')}<div class="res" id="res_${id}"></div></div>`;
  return `<div class="card"><div class="ch">${t('calc')}</div><div class="grid g3">
    ${calc('shannon', 'Shannon C = B·log₂(1+SNR)', [['b', 'B (Hz)'], ['snr', 'SNR (dB)']])}${calc('fspl', 'FSPL (dB)', [['d', 'd (km)'], ['f', 'f (MHz)']])}${calc('wl', 'λ = c/f', [['f', 'f (MHz)']])}
    ${calc('db', 'Ratio → dB (power)', [['r', 'P₂ / P₁']])}${calc('dbr', 'dB → ratio (power)', [['db', 'dB']])}${calc('pcm', 'PCM bit rate', [['fs', 'fs (Hz)'], ['n', 'bits/sample']])}</div></div>
  <div class="card"><div class="ch">${t('formulaList')}</div><div class="grid g2">${FORMULAS.map(f => `<div class="fm"><b>${isAr() ? f[1] : f[0]}</b><code>${f[2]}</code><span class="tiny muted">${isAr() ? f[4] : f[3]}</span></div>`).join('')}</div></div>`;
}
function runCalc(el) {
  const id = el.dataset.calc, box = el.closest('.fm'), v = n => parseFloat(box.querySelector(`[data-n=${n}]`).value), out = $('#res_' + id), ok = (...a) => a.every(isFinite); let r = '';
  if (id === 'shannon') { const b = v('b'), s = v('snr'); if (ok(b, s)) r = `C = ${(b * Math.log2(1 + 10 ** (s / 10)) / 1e6).toFixed(4)} Mbit/s`; }
  if (id === 'fspl') { const d = v('d'), f = v('f'); if (ok(d, f) && d > 0 && f > 0) r = `FSPL = ${(32.44 + 20 * Math.log10(d) + 20 * Math.log10(f)).toFixed(2)} dB`; }
  if (id === 'wl') { const f = v('f'); if (ok(f) && f > 0) r = `λ = ${(300 / f).toFixed(4)} m`; }
  if (id === 'db') { const x = v('r'); if (ok(x) && x > 0) r = `${(10 * Math.log10(x)).toFixed(3)} dB`; }
  if (id === 'dbr') { const x = v('db'); if (ok(x)) r = `× ${(10 ** (x / 10)).toPrecision(5)}`; }
  if (id === 'pcm') { const f = v('fs'), n = v('n'); if (ok(f, n)) r = `Rb = ${(f * n / 1e3).toFixed(2)} kbit/s · SQNR ≈ ${(6.02 * n + 1.76).toFixed(2)} dB`; }
  out.textContent = r;
}
function vNotes() {
  const e = D().notes.find(n => n.id === S.editNote), q = S.noteQ.toLowerCase();
  const list = D().notes.filter(n => !q || (n.title + n.body).toLowerCase().includes(q)).sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="grid g2"><div class="card"><div class="ch">${e ? t('edit') : t('newNote')}</div><form data-f="saveNote"><label>${t('title')}<input name="title" required value="${esc(e ? e.title : '')}"></label><label>${t('body')}<textarea name="body" rows="8">${esc(e ? e.body : '')}</textarea></label><div class="row"><button class="btn primary">${t('save')}</button>${e ? `<button type="button" class="btn" data-a="cancelNote">${t('cancel')}</button>` : ''}</div></form></div>
   <div class="card"><div class="ch">${t('notes')}</div><input placeholder="${t('search')}" value="${esc(S.noteQ)}" data-c="noteQ" style="margin-bottom:10px">
    <ul class="list">${list.length ? list.map(n => `<li class="item" style="align-items:flex-start"><span class="tx"><b>${esc(n.title)}</b><br><span class="tiny muted">${n.date}</span><br>${esc(n.body).replace(/\n/g, '<br>')}</span><button class="btn sm" data-a="editNote" data-id="${n.id}">${t('edit')}</button><button class="x" data-a="delNote" data-id="${n.id}">✕</button></li>`).join('') : `<li class="empty">—</li>`}</ul></div></div>`;
}
const vStudy = () => pills('study') + ({ subjTab: vSubjects, timetable: vTimetable, cards: vCards, formulas: vFormulas, notes: vNotes }[S.tab.study])();

// ---------- ME ----------
function vYear() {
  const y = new Date().getFullYear(), end = new Date(y, 11, 31), left = Math.max(0, Math.ceil((end - new Date()) / 864e5));
  const gs = D().ygoals, pct = gs.length ? gs.reduce((a, g) => a + Math.min(1, g.progress / g.target), 0) / gs.length * 100 : 0;
  return `<div class="hero">${heroSvg}<div class="in"><div class="yr">${y}</div><div style="font-weight:600;opacity:.9">${num(left)} ${t('daysToGo')}</div><div class="glassb"><div class="tiny" style="opacity:.8">${t('oneLine')}</div><input data-c="yearLine" value="${esc(D().year.line)}" placeholder="${t('yearPh')}"></div></div></div>
  <div class="grid g3"><div class="card stat">${ring(pct, 70, 6)}<div><div class="v">${gs.length}</div><div class="l">${t('goals')}</div></div></div>
    <div class="card stat"><div><div class="v">${D().habits.length}</div><div class="l">${t('habits')}</div></div></div>
    <div class="card stat"><div><div class="v">${num(D().sessions.reduce((a, s) => a + s.min, 0) / 60 | 0)}h</div><div class="l">${t('studyMin')}</div></div></div></div>`;
}
function vGoals() {
  const f = S.gcat, list = D().ygoals.filter(g => f === 'all' || g.cat === f);
  return `<div class="chips"><button class="${f === 'all' ? 'on' : ''}" data-a="gcat" data-id="all">${t('gAll')}</button>${GCATS.map(c => `<button class="${f === c ? 'on' : ''}" data-a="gcat" data-id="${c}">${t(c)}</button>`).join('')}</div>
  <div class="card"><form data-f="addYGoal" class="row"><input class="grow" name="text" required placeholder="${t('goalName')}"><select name="cat" style="width:auto">${GCATS.map(c => `<option value="${c}">${t(c)}</option>`).join('')}</select><input name="target" type="number" min="1" value="1" style="width:90px" title="${t('target')}"><input name="unit" placeholder="${t('unit')}" style="width:100px"><button class="btn primary">${t('add')}</button></form></div>
  <div class="grid g2">${list.length ? list.map(g => { const p = Math.min(100, g.progress / g.target * 100), col = GCOL[g.cat] || '#3b5bdb';
    return `<div class="card gcard">${ring(p, 60, 5)}<div class="info"><div class="t">${esc(g.text)}</div><div class="s">${t(g.cat)} · ${num(g.progress)} ${t('of')} ${num(g.target)} ${esc(g.unit || '')}</div></div><button class="plus" style="background:${col}" data-a="goalAdd" data-id="${g.id}" data-n="1">+1</button><button class="btn sm icon" data-a="goalAddN" data-id="${g.id}">…</button><button class="x" data-a="delYGoal" data-id="${g.id}">✕</button></div>`; }).join('') : `<div class="card empty" style="grid-column:1/-1">${t('noGoals')}</div>`}</div>`;
}
function vHabits() {
  const hs = D().habits, days30 = [...Array(30)].map((_, i) => fmt(addDays(new Date(), -i)));
  return `<div class="card"><form data-f="addHabit" class="row"><input name="icon" placeholder="${t('emoji')}" style="width:80px" maxlength="4" value="⭐"><input class="grow" name="name" required placeholder="${t('habitName')}"><input type="color" name="color" value="${COLORS[hs.length % COLORS.length]}"><button class="btn primary">${t('newHabit')}</button></form></div>
  <div class="card"><table class="t"><tr><th>${t('habits')}</th><th>🔥</th><th>${t('consistency')}</th><th></th></tr>${hs.map(h => { let s = 0, d = new Date(); if (!h.days[fmt(d)]) d = addDays(d, -1); while (h.days[fmt(d)]) { s++; d = addDays(d, -1); }
    const rate = Math.round(days30.filter(x => h.days[x]).length / 30 * 100);
    return `<tr><td><span class="dot" style="background:${h.color}"></span> ${esc(h.icon || '')} ${esc(hName(h))}</td><td class="mono">${s}</td><td>${ring(rate, 38, 4)}</td><td><button class="x" data-a="delHabit" data-id="${h.id}">✕</button></td></tr>`; }).join('')}</table></div>`;
}
function vMoney() {
  const cur = D().settings.currency, now = new Date(), ms = [...Array(6)].map((_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 0 + 1); const k = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; const it = D().money.filter(m => m.date.startsWith(k)); return { l: d.toLocaleDateString(locale(), { month: 'short' }), i: it.filter(m => m.type === 'in').reduce((a, m) => a + m.amount, 0), o: it.filter(m => m.type === 'out').reduce((a, m) => a + m.amount, 0) }; });
  const cur0 = ms[5], mx = Math.max(1, ...ms.flatMap(m => [m.i, m.o])), mn = now.toLocaleDateString(locale(), { month: 'long' });
  const list = [...D().money].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30);
  return `<div class="grid g2"><div class="card"><div class="muted">${t('kept')} ${mn}</div><div class="v mono" style="font-size:2.4rem;font-weight:800">${num(cur0.i - cur0.o)} <span class="muted" style="font-size:1rem">${esc(cur)}</span></div>
     <div class="row" style="gap:28px;margin-top:8px"><div><div class="tiny muted">${t('moneyIn')}</div><b class="mono">${num(cur0.i)}</b></div><div><div class="tiny muted">${t('moneyOut')}</div><b class="mono">${num(cur0.o)}</b></div></div></div>
     <div class="card"><div class="bars2">${ms.map(m => `<div class="g"><div class="pair"><i style="height:${Math.round(m.i / mx * 100)}%"></i><i class="o" style="height:${Math.round(m.o / mx * 100)}%"></i></div>${m.l}</div>`).join('')}</div></div></div>
  <div class="card"><form data-f="addMoney" class="row"><input class="grow" name="what" required placeholder="${t('whatFor')}"><select name="cat" style="width:auto">${MCATS.map(c => `<option value="${c}">${t(c)}</option>`).join('')}<option value="cIncome">${t('cIncome')}</option></select><input name="amount" type="number" min="0" step="any" required placeholder="${t('amount')}" style="width:120px"><select name="type" style="width:auto"><option value="out">${t('out')}</option><option value="in">${t('inn')}</option></select><button class="btn primary">${t('add')}</button></form></div>
  <div class="card"><ul class="list">${list.length ? list.map(m => `<li class="item"><span class="tx">${esc(m.what)}</span><span class="tag">${t(m.cat)}</span><span class="muted tiny">${shortLabel(parse(m.date))}</span><b class="mono" style="color:${m.type === 'in' ? 'var(--good)' : 'var(--text)'}">${m.type === 'in' ? '+' : '−'}${num(m.amount)}</b><button class="x" data-a="delMoney" data-id="${m.id}">✕</button></li>`).join('') : `<li class="empty">—</li>`}</ul></div>`;
}
function vLists() {
  return `<div class="card"><form data-f="addList" class="row"><input class="grow" name="name" required placeholder="${t('listName')}"><input type="color" name="color" value="${COLORS[(D().lists.length + 2) % COLORS.length]}"><button class="btn primary">${t('newList')}</button></form></div>
  <div class="grid g3">${D().lists.map(l => `<div class="card"><div class="ch"><span><span class="dot" style="background:${l.color}"></span> ${esc(l.name)}</span><span><span class="muted tiny">${l.items.filter(i => !i.done).length}</span> <button class="x" data-a="delList" data-id="${l.id}">✕</button></span></div>
    <ul class="list">${l.items.map(i => `<li class="item ${i.done ? 'done' : ''}"><input type="checkbox" ${i.done ? 'checked' : ''} data-a="toggleItem" data-id="${l.id}" data-i="${i.id}"><span class="tx">${esc(i.text)}</span><button class="x" data-a="delItem" data-id="${l.id}" data-i="${i.id}">✕</button></li>`).join('')}</ul>
    <form data-f="addItem" data-id="${l.id}" style="margin-top:10px"><input name="text" required placeholder="${t('addItem')}"></form></div>`).join('')}</div>`;
}
function vMood() {
  const days = [...Array(30)].map((_, i) => addDays(new Date(), i - 29)), ms = days.map(d => D().moods[fmt(d)]).filter(Boolean);
  const avg = k => { const v = ms.map(m => +m[k]).filter(x => x > 0); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : '—'; };
  return `<div class="grid g3"><div class="card stat"><div><div class="v">${avg('mood')}</div><div class="l">${t('avgMood')} (1-5)</div></div></div><div class="card stat"><div><div class="v">${avg('sleep')}</div><div class="l">${t('avgSleep')}</div></div></div><div class="card stat"><div><div class="v">${avg('water')}</div><div class="l">${t('avgWater')}</div></div></div></div>
  <div class="card"><div class="ch">${t('moodTrend')}</div><div style="display:grid;grid-template-columns:repeat(10,1fr);gap:8px">${days.map(d => { const m = D().moods[fmt(d)]; return `<div class="mood-cell" data-a="openDay" data-id="${fmt(d)}" title="${fmt(d)}">${m && m.mood ? FACES[m.mood - 1] : `<span class="tiny muted">${d.getDate()}</span>`}</div>`; }).join('')}</div></div>
  <div class="card"><div class="ch">${t('sleep')}</div>${bars(days.slice(-14).map(d => ({ l: String(d.getDate()), v: +((D().moods[fmt(d)] || {}).sleep || 0) })))}</div>`;
}
const vMe = () => pills('me') + ({ year: vYear, goals: vGoals, habits: vHabits, money: vMoney, lists: vLists, mood: vMood }[S.tab.me])();

// ---------- SETTINGS ----------
function vSettings() {
  return `<div class="grid g2"><div class="card"><div class="ch">${t('lang')}</div><div class="row"><button class="btn ${isAr() ? 'primary' : ''}" data-a="setLang" data-id="ar">العربية</button><button class="btn ${!isAr() ? 'primary' : ''}" data-a="setLang" data-id="en">English</button></div>
    <div class="ch" style="margin-top:18px">${t('theme')}</div><div class="row"><button class="btn ${S.theme === 'dark' ? 'primary' : ''}" data-a="setTheme" data-id="dark">🌙 ${t('dark')}</button><button class="btn ${S.theme === 'light' ? 'primary' : ''}" data-a="setTheme" data-id="light">☀️ ${t('light')}</button></div>
    <label style="margin-top:18px">${t('currency')}<input value="${esc(D().settings.currency)}" data-c="currency" maxlength="6" style="max-width:120px"></label></div>
    <div class="card"><div class="ch">${t('export')} / ${t('import')}</div><div class="row"><button class="btn" data-a="export">${t('export')}</button><label class="btn" style="margin:0;cursor:pointer;color:var(--text)">${t('import')}<input type="file" accept=".json" data-c="import" hidden></label></div>
    <div class="ch" style="margin-top:18px">${t('wipe')}</div><button class="btn danger" data-a="wipe">${t('wipe')}</button></div></div>`;
}

const VIEWS = { home: vHome, day: vDay, todo: vTodo, focus: vFocus, plan: vPlan, study: vStudy, me: vMe, settings: vSettings };
function applyShell() {
  const h = document.documentElement; h.lang = S.lang; h.dir = isAr() ? 'rtl' : 'ltr'; h.dataset.theme = S.theme; document.title = `${t('appName')} · ${t('tagline')}`;
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
  const lb = isAr() ? 'English' : 'العربية', tb = S.theme === 'dark' ? '☀️' : '🌙';
  ['#langBtn', '#authLang'].forEach(s => $(s).textContent = lb); ['#themeBtn', '#authTheme'].forEach(s => $(s).textContent = tb);
  $('#sideLogo').innerHTML = logoSvg; $('#authLogo').innerHTML = logoHtml();
  const reg = S.authMode === 'register';
  $('#authTitle').textContent = t(reg ? 'regTitle' : 'welcomeTitle'); $('#authSub').textContent = t('tagline'); $('#authBtn').textContent = t(reg ? 'register' : 'login'); $('#authSwitch').textContent = t(reg ? 'haveAcc' : 'noAcc'); $('#confirmRow').hidden = !reg;
}
function render() {
  applyShell(); if (!S.user) return;
  $('#uname').textContent = S.user; $('#avatar').textContent = S.user[0]; renderNav(); $('#pageTitle').textContent = t(S.route);
  $('#view').innerHTML = VIEWS[S.route]();
}

// ---------- auth ----------
function showAuth() { S.user = null; $('#app').hidden = true; $('#auth').hidden = false; render(); }
function showApp() { $('#auth').hidden = true; $('#app').hidden = false; render(); }
function openUser(u) {
  S.user = u; const d = Object.assign(defData(), lsGet('fb_data_' + u, {})); d.settings = Object.assign({ focus: 25, brk: 5, long: 15, sound: true, currency: 'EGP' }, d.settings); d.year = d.year || { line: '' };
  d.habits.forEach((h, i) => { h.icon = h.icon || '⭐'; h.color = h.color || COLORS[i % COLORS.length]; h.days = h.days || {}; });
  if (!d.seeded) { if (!d.habits.length) d.habits = SEED_HABITS.map(([icon, en, ar, c]) => ({ id: uid(), icon, name: en, n: { en, ar }, color: COLORS[c], days: {} })); d.seeded = true; }
  S.data = d; save(); localStorage.setItem('fb_session', u); P.running = false; P.mode = 'focus'; P.remaining = pomoLen(); S.route = 'home'; showApp();
}
$('#authForm').addEventListener('submit', async e => {
  e.preventDefault(); const f = new FormData(e.target), u = f.get('u').trim().toLowerCase(), p = f.get('p'), users = lsGet('fb_users', {}), err = $('#authErr'); err.textContent = '';
  const h = await sha(u + '|finalboard|' + p);
  if (S.authMode === 'register') { if (p !== f.get('p2')) return err.textContent = t('errMatch'); if (users[u]) return err.textContent = t('errExists'); users[u] = h; lsSet('fb_users', users); e.target.reset(); openUser(u); }
  else { if (users[u] !== h) return err.textContent = t('errBad'); e.target.reset(); openUser(u); }
});

// ---------- events ----------
const A = {
  go: el => go(el.dataset.id), tab: el => { S.tab[el.dataset.r] = el.dataset.id; render(); },
  toggleLang: () => { S.lang = isAr() ? 'en' : 'ar'; savePref(); render(); }, toggleTheme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; savePref(); render(); },
  setLang: el => { S.lang = el.dataset.id; savePref(); render(); }, setTheme: el => { S.theme = el.dataset.id; savePref(); render(); },
  authSwitch: () => { S.authMode = S.authMode === 'login' ? 'register' : 'login'; $('#authErr').textContent = ''; render(); },
  logout: () => { localStorage.removeItem('fb_session'); showAuth(); },
  dayShift: el => { S.date = fmt(addDays(parse(S.date), +el.dataset.id)); render(); }, dayToday: () => { S.date = todayStr(); render(); },
  pickDate: el => { S.date = el.dataset.id; render(); }, openDay: el => { S.date = el.dataset.id; go('day'); },
  perShift: el => { const n = +el.dataset.id; S.off[el.dataset.t] = n === 0 ? 0 : S.off[el.dataset.t] + n; render(); },
  toggleTask: el => { const x = D().tasks.find(i => i.id === el.dataset.id); x.done = !x.done; save(); render(); },
  delTask: el => { D().tasks = D().tasks.filter(i => i.id !== el.dataset.id); save(); render(); },
  toggleGoal: el => { const x = D().goals.find(i => i.id === el.dataset.id); x.done = !x.done; save(); render(); },
  delGoal: el => { D().goals = D().goals.filter(i => i.id !== el.dataset.id); save(); render(); },
  setMood: el => { const m = D().moods[S.date] = D().moods[S.date] || {}; m.mood = +el.dataset.id; save(); render(); },
  toggleHab: el => { const h = D().habits.find(i => i.id === el.dataset.id), d = el.dataset.d; h.days[d] ? delete h.days[d] : h.days[d] = true; save(); render(); },
  toggleAddHabit: () => { S.addHabit = !S.addHabit; render(); }, delHabit: el => { D().habits = D().habits.filter(i => i.id !== el.dataset.id); save(); render(); },
  pomoToggle: () => { if (P.running) { P.remaining = Math.max(0, (P.end - Date.now()) / 1000); P.running = false; clearInterval(P.timer); } else { P.running = true; P.end = Date.now() + P.remaining * 1000; P.timer = setInterval(pomoTick, 300); } render(); },
  moveTask: el => { D().tasks.find(i => i.id === el.dataset.id).date = el.dataset.d; save(); render(); },
  todoF: el => { S.todoF = el.dataset.id; render(); },
  clearDone: () => { D().tasks = D().tasks.filter(x => !(x.date === S.date && x.done)); save(); render(); },
  pomoSkip: () => { P.running = false; clearInterval(P.timer); P.mode = P.mode === 'focus' ? 'brk' : 'focus'; P.remaining = pomoLen(); render(); },
  pomoReset: () => { P.running = false; clearInterval(P.timer); P.remaining = pomoLen(); render(); },
  delSubject: el => { D().subjects = D().subjects.filter(i => i.id !== el.dataset.id); save(); render(); },
  delTT: el => { D().timetable = D().timetable.filter(i => i.id !== el.dataset.id); save(); render(); },
  editNote: el => { S.editNote = el.dataset.id; render(); }, cancelNote: () => { S.editNote = null; render(); },
  delNote: el => { D().notes = D().notes.filter(i => i.id !== el.dataset.id); save(); render(); },
  flip: () => { S.cardFlip = !S.cardFlip; render(); },
  cardKnew: el => { const c = D().cards.find(i => i.id === el.dataset.id); c.box = Math.min(5, (c.box || 1) + 1); c.due = fmt(addDays(new Date(), [0, 1, 2, 4, 8, 16][c.box])); S.cardFlip = false; save(); render(); },
  cardAgain: el => { const c = D().cards.find(i => i.id === el.dataset.id); c.box = 1; c.due = todayStr(); D().cards = [...D().cards.filter(i => i !== c), c]; S.cardFlip = false; save(); render(); },
  delCard: el => { D().cards = D().cards.filter(i => i.id !== el.dataset.id); save(); render(); },
  gcat: el => { S.gcat = el.dataset.id; render(); },
  goalAdd: el => { const g = D().ygoals.find(i => i.id === el.dataset.id); g.progress = Math.max(0, g.progress + +el.dataset.n); save(); render(); },
  goalAddN: el => { const g = D().ygoals.find(i => i.id === el.dataset.id), v = parseFloat(prompt('+ ?', '5')); if (isFinite(v)) { g.progress = Math.max(0, g.progress + v); save(); render(); } },
  delYGoal: el => { D().ygoals = D().ygoals.filter(i => i.id !== el.dataset.id); save(); render(); },
  delMoney: el => { D().money = D().money.filter(i => i.id !== el.dataset.id); save(); render(); },
  delList: el => { D().lists = D().lists.filter(i => i.id !== el.dataset.id); save(); render(); },
  toggleItem: el => { const i = D().lists.find(l => l.id === el.dataset.id).items.find(x => x.id === el.dataset.i); i.done = !i.done; save(); render(); },
  delItem: el => { const l = D().lists.find(l => l.id === el.dataset.id); l.items = l.items.filter(x => x.id !== el.dataset.i); save(); render(); },
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D(), null, 1)], { type: 'application/json' })); a.download = `finalboard-${S.user}-${todayStr()}.json`; a.click(); },
  wipe: () => { if (confirm(t('sure'))) { S.data = defData(); S.data.seeded = true; save(); render(); } },
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el && A[el.dataset.a]) A[el.dataset.a](el, e); });
const F = {
  addTask: f => D().tasks.push({ id: uid(), text: f.get('text').trim(), date: S.date, done: false, subject: f.get('subject'), prio: f.get('prio') }),
  addGoal: (f, form) => D().goals.push({ id: uid(), text: f.get('text').trim(), period: form.dataset.period, key: form.dataset.key, done: false }),
  addSubject: f => D().subjects.push({ id: uid(), name: f.get('name').trim(), exam: f.get('exam'), color: f.get('color') }),
  logStudy: f => { D().sessions.push({ id: uid(), date: todayStr(), subject: f.get('subject'), min: +f.get('min') }); toast(t('sessionSaved')); },
  addTT: f => D().timetable.push({ id: uid(), day: +f.get('day'), start: f.get('start'), end: f.get('end'), text: f.get('text').trim(), room: f.get('room').trim() }),
  addHabit: f => { D().habits.push({ id: uid(), icon: f.get('icon') || '⭐', name: f.get('name').trim(), color: f.get('color'), days: {} }); S.addHabit = false; },
  saveNote: f => { const e = D().notes.find(n => n.id === S.editNote); if (e) { e.title = f.get('title'); e.body = f.get('body'); } else D().notes.push({ id: uid(), title: f.get('title'), body: f.get('body'), date: todayStr() }); S.editNote = null; },
  addCard: f => D().cards.push({ id: uid(), front: f.get('front').trim(), back: f.get('back').trim(), box: 1, due: todayStr() }),
  addYGoal: f => D().ygoals.push({ id: uid(), text: f.get('text').trim(), cat: f.get('cat'), target: Math.max(1, +f.get('target') || 1), unit: f.get('unit').trim(), progress: 0 }),
  addMoney: f => D().money.push({ id: uid(), date: todayStr(), what: f.get('what').trim(), cat: f.get('cat'), amount: +f.get('amount'), type: f.get('type') }),
  addList: f => D().lists.push({ id: uid(), name: f.get('name').trim(), color: f.get('color'), items: [] }),
  addItem: (f, form) => D().lists.find(l => l.id === form.dataset.id).items.push({ id: uid(), text: f.get('text').trim(), done: false }),
};
document.addEventListener('submit', e => { const n = e.target.dataset.f; if (!n || !F[n]) return; e.preventDefault(); F[n](new FormData(e.target), e.target); save(); render(); });
document.addEventListener('change', e => {
  const el = e.target, c = el.dataset.c; if (!c) return;
  if (c === 'pickDay' && el.value) { S.date = el.value; render(); }
  if (c === 'mfield') { const m = D().moods[S.date] = D().moods[S.date] || {}; m[el.dataset.k] = el.value === '' ? undefined : +el.value; save(); }
  if (c === 'pomoSubj') P.subject = el.value;
  if (c === 'setSound') { D().settings.sound = el.checked; save(); }
  if (c === 'setFocus' || c === 'setBrk' || c === 'setLong') { D().settings[c === 'setFocus' ? 'focus' : c === 'setBrk' ? 'brk' : 'long'] = Math.max(1, +el.value || 25); save(); if (!P.running) { P.remaining = pomoLen(); render(); } }
  if (c === 'currency') { D().settings.currency = el.value.trim() || 'EGP'; save(); }
  if (c === 'import' && el.files[0]) el.files[0].text().then(txt => { try { S.data = Object.assign(defData(), JSON.parse(txt)); S.data.seeded = true; save(); toast(t('imported')); render(); } catch { toast('Invalid file'); } });
});
document.addEventListener('input', e => {
  const el = e.target, c = el.dataset.c;
  if (c === 'dayNote') { D().dayNotes[S.date] = el.value; save(); }
  if (c === 'yearLine') { D().year.line = el.value; save(); }
  if (c === 'noteQ') { S.noteQ = el.value; const pos = el.selectionStart; render(); const n = $('[data-c=noteQ]'); n.focus(); n.setSelectionRange(pos, pos); }
  if (el.dataset.calc) runCalc(el);
});

// ---------- boot ----------
(function boot() {
  const pref = lsGet('fb_pref', null);
  if (pref) { S.lang = pref.lang || 'ar'; S.theme = pref.theme || 'dark'; }
  const ses = localStorage.getItem('fb_session');
  if (ses && lsGet('fb_users', {})[ses]) openUser(ses); else showAuth();
})();
